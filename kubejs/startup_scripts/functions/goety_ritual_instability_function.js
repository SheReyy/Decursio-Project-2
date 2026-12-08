// This script was mabe by Gemini. Feel free to use it as you wish
// Global startup function to run custom instability effects on any Goety Dark Altar ritual
const GoetyInstabilityAuraHelper = Java.loadClass('com.leclowndu93150.thaumaturge.api.aura.AuraHelper')
const GoetyInstabilityFluxLightning = Java.loadClass('com.leclowndu93150.thaumaturge.content.aura.pressure.FluxLightning')
const GOETY_ACTIVE_UNSTABLE_ALTARS = {}

function goetyMatchesRecipePattern(idStr, pattern) {
    if (Array.isArray(pattern)) {
        for (let i = 0; i < pattern.length; i++) {
            if (goetyMatchesRecipePattern(idStr, pattern[i])) return true
        }
        return false
    }
    let p = String(pattern)
    if (p.indexOf('*') !== -1) {
        let parts = p.split('*')
        return idStr.startsWith(parts[0]) && idStr.endsWith(parts[parts.length - 1])
    }
    return idStr == p
}

global.runGoetyRitualInstability = (e, config) => {
    if (!e || !config || !config.recipe) return
    if (e.hand != 'MAIN_HAND') return

    let level = e.level
    let pos = e.block.pos
    let server = e.server
    let player = e.player
    let dimKey = `${level.dimension}|${pos.x},${pos.y},${pos.z}`

    // Wait 2 ticks so Goety's DarkAltarBlockEntity starts the ritual and sets currentRitualRecipeId
    server.scheduleInTicks(2, () => {
        let block = level.getBlock(pos)
        if (!block || block.id != 'goety:dark_altar' || !block.entity) return

        let recipeId = block.entity.currentRitualRecipeId
        if (!recipeId) return
        let idStr = String(recipeId)
        if (!goetyMatchesRecipePattern(idStr, config.recipe)) return

        if (GOETY_ACTIVE_UNSTABLE_ALTARS[dimKey]) return
        GOETY_ACTIVE_UNSTABLE_ALTARS[dimKey] = true

        // Optional weather change (rain / thunder)
        let wasRaining = level.isRaining()
        if (config.rain) {
            let weatherType = config.thunder ? 'thunder' : 'rain'
            server.runCommandSilent(`execute in ${level.dimension} run weather ${weatherType}`)
        }

        // Optional timed status messages (in seconds)
        if (player && Array.isArray(config.messages)) {
            for (let i = 0; i < config.messages.length; i++) {
                let msg = config.messages[i]
                let delayTicks = Math.max(1, Math.floor((msg.afterSeconds || 0) * 20))
                let textStr = msg.text
                let colorStr = msg.color || 'dark_purple'
                server.scheduleInTicks(delayTicks, () => {
                    if (GOETY_ACTIVE_UNSTABLE_ALTARS[dimKey]) {
                        player.statusMessage = Text.translatable(textStr).italic().color(colorStr)
                    }
                })
            }
        }

        let stages = config.stages || {}
        let finale = config.finale || {}
        let stepCount = 0
        let lastProgress = 0

        let spawnVisualBolt = (lx, ly, lz) => {
            let bolt = level.createEntity('minecraft:lightning_bolt')
            if (bolt) {
                bolt.setPos(lx, ly, lz)
                bolt.setVisualOnly(true)
                bolt.spawn()
            }
        }

        let runInstability = () => {
            let currentBlock = level.getBlock(pos)
            let be = currentBlock ? currentBlock.entity : null
            let activeId = be && be.currentRitualRecipeId ? String(be.currentRitualRecipeId) : null

            // Stop when altar is gone, ritual ended/cancelled, or emergency safety cap is hit
            if (!currentBlock || currentBlock.id != 'goety:dark_altar' || activeId != idStr || stepCount > 1000) {
                delete GOETY_ACTIVE_UNSTABLE_ALTARS[dimKey]

                // Restore clear weather if we started the rain and clearWeatherAfter is not false
                if (config.rain && config.clearWeatherAfter !== false && !wasRaining) {
                    server.runCommandSilent(`execute in ${level.dimension} run weather clear`)
                }

                // Finale when the ritual actually finished (not cancelled early)
                if (currentBlock && currentBlock.id == 'goety:dark_altar' && lastProgress >= 0.8) {
                    let cx = pos.x + 0.5
                    let cy = pos.y + 1.0
                    let cz = pos.z + 0.5
                    let strikePos = pos.above()

                    if (finale.flux > 0) {
                        GoetyInstabilityAuraHelper.polluteAura(level, pos, finale.flux, true)
                    }

                    if (finale.fluxLightning) {
                        GoetyInstabilityFluxLightning.flash(level, strikePos, true)
                        server.scheduleInTicks(10, () => GoetyInstabilityFluxLightning.flash(level, strikePos, false))
                        server.scheduleInTicks(15, () => GoetyInstabilityFluxLightning.flash(level, strikePos, false))
                    }

                    let visualBolts = finale.visualBolts || 0
                    if (visualBolts >= 1) spawnVisualBolt(cx, cy, cz)
                    for (let i = 1; i < visualBolts; i++) {
                        let bx = cx + (Math.random() * 5 - 2.5)
                        let bz = cz + (Math.random() * 5 - 2.5)
                        spawnVisualBolt(bx, pos.y, bz)
                    }

                    if (finale.explosionVisual) {
                        server.runCommandSilent(`execute in ${level.dimension} positioned ${cx} ${cy} ${cz} run particle minecraft:explosion_emitter ~ ~ ~ 0.8 0.5 0.8 0 3 force`)
                        server.runCommandSilent(`execute in ${level.dimension} positioned ${cx} ${cy} ${cz} run particle thaumaturge:taint_splosion ~ ~ ~ 1.4 1.0 1.4 0.12 40 force`)
                        server.runCommandSilent(`execute in ${level.dimension} positioned ${cx} ${cy} ${cz} run particle thaumaturge:pollution_fume ~ ~ ~ 1.6 1.0 1.6 0.08 45 force`)
                        server.runCommandSilent(`execute in ${level.dimension} positioned ${cx} ${cy} ${cz} run particle thaumaturge:curse_smoke ~ ~ ~ 1.2 0.8 1.2 0.06 30 force`)
                        server.runCommandSilent(`execute in ${level.dimension} positioned ${cx} ${cy} ${cz} run playsound minecraft:entity.generic.explode block @a ~ ~ ~ 1.8 0.65`)
                    }
                }
                return
            }

            stepCount++

            // Real ritual progress (0.0 -> 1.0); uses config.duration if given, otherwise reads Goety's recipe duration
            let recipe = be.getCurrentRitualRecipe()
            let totalDuration = config.duration || (recipe ? recipe.getDuration() : 80)
            let progress = totalDuration > 0 ? be.currentTime / totalDuration : 0.5
            lastProgress = progress

            // Pick stage (falls back cleanly if mid/late are omitted)
            let stage = stages.early || {}
            if (progress >= 0.70 && stages.late) stage = stages.late
            else if (progress >= 0.35 && stages.mid) stage = stages.mid

            // 1. Pollute Thaumaturge Aura with Flux
            if (stage.flux > 0) {
                GoetyInstabilityAuraHelper.polluteAura(level, pos, stage.flux, true)
            }

            // 2. Thaumaturge taint & pollution particles around the altar
            let cx = pos.x + 0.5
            let cy = pos.y + 1.2
            let cz = pos.z + 0.5
            let spread = stage.spread || 1.0

            if (stage.fumes > 0) {
                server.runCommandSilent(`execute in ${level.dimension} positioned ${cx} ${cy} ${cz} run particle thaumaturge:pollution_fume ~ ~ ~ ${spread} 0.6 ${spread} 0.05 ${stage.fumes} force`)
            }
            if (stage.smoke > 0) {
                server.runCommandSilent(`execute in ${level.dimension} positioned ${cx} ${cy} ${cz} run particle thaumaturge:curse_smoke ~ ~ ~ ${spread} 0.5 ${spread} 0.04 ${stage.smoke} force`)
            }
            if (stage.taintSplosion > 0) {
                server.runCommandSilent(`execute in ${level.dimension} positioned ${cx} ${cy} ${cz} run particle thaumaturge:taint_splosion ~ ~ ~ ${spread} 0.7 ${spread} 0.08 ${stage.taintSplosion} force`)
            }

            // 3. Visual lightning strikes randomly within 4 blocks of the altar
            if (stage.lightningChance > 0 && Math.random() < stage.lightningChance) {
                let bolts = (stage.doubleBoltChance > 0 && Math.random() < stage.doubleBoltChance) ? 2 : 1
                for (let i = 0; i < bolts; i++) {
                    let lx = cx + (Math.random() * 8 - 4)
                    let lz = cz + (Math.random() * 8 - 4)
                    spawnVisualBolt(lx, pos.y, lz)
                }
            }

            // 4. Non-destructive instability explosions randomly within 3 blocks of the altar
            if (stage.explosionChance > 0 && Math.random() < stage.explosionChance) {
                let ox = Math.floor(Math.random() * 7) - 3
                let oz = Math.floor(Math.random() * 7) - 3
                let ex = pos.x + ox + 0.5
                let ey = pos.y + 1.5
                let ez = pos.z + oz + 0.5

                let explodeBlock = level.getBlock(pos.offset(ox, 1, oz))
                if (explodeBlock) {
                    explodeBlock.explode({
                        strength: stage.explosionPower || 1.5,
                        causesFire: false,
                        mode: 'none'
                    })
                }

                server.runCommandSilent(`execute in ${level.dimension} positioned ${ex} ${ey} ${ez} run particle minecraft:explosion_emitter ~ ~ ~ 0.15 0.15 0.15 0 1 force`)
                server.runCommandSilent(`execute in ${level.dimension} positioned ${ex} ${ey} ${ez} run particle thaumaturge:taint_splosion ~ ~ ~ 0.5 0.5 0.5 0.08 14 force`)
                server.runCommandSilent(`execute in ${level.dimension} positioned ${ex} ${ey} ${ez} run playsound minecraft:entity.generic.explode block @a ~ ~ ~ 1.3 0.8`)
            }

            server.scheduleInTicks(stage.delay || 20, runInstability)
        }

        server.scheduleInTicks(20, runInstability)
    })
}