// ============================================================================
// astralsorcery — Recipes (Ported from KubeJS Studio)
// ============================================================================

ServerEvents.recipes(e => {
    const SHAPED_RECIPES = [
        {
            id: 'shaped/astrolabe',
            output: 'astralsorcery:astrolabe',
            pattern: ['ABA', 'CDE', 'ABA'],
            key: {
                A: '#c:ingots/brass',
                B: '#c:gems/aquamarine',
                C: 'thaumaturge:thaumometer',
                D: 'thaumaturge:mechanism_simple',
                E: 'minecraft:spyglass'
            }
        },
        {
            id: 'shaped/constellation_paper',
            output: 'astralsorcery:constellation_paper',
            pattern: ['AB ', 'BCB', ' BD'],
            key: {
                A: 'thaumaturge:thaumometer',
                B: 'thaumaturge:celestial_notes',
                C: 'astralsorcery:parchment',
                D: 'thaumaturge:scribing_tools'
            },
            mods: [
                ['keepIngredient', ['thaumaturge:thaumometer']],
                ['damageIngredient', ['thaumaturge:scribing_tools']],
                ['modifyResult', ['no_celestial_note_duplicates']]
            ]
        },
        {
            id: 'shaped/marble_bricks',
            output: Item.of('astralsorcery:marble_bricks', 10),
            pattern: ['ABA', 'BAB', 'ABA'],
            key: { A: 'astralsorcery:marble_raw', B: 'firstworks:mortar' }
        },
        {
            id: 'shaped/sooty_marble_bricks',
            output: Item.of('astralsorcery:sooty_marble_bricks', 10),
            pattern: ['ABA', 'BAB', 'ABA'],
            key: { A: 'astralsorcery:sooty_marble_raw', B: 'firstworks:mortar' }
        }
    ]

    const SHAPELESS_RECIPES = [
        {
            id: 'shapeless/aquamarine',
            output: Item.of('astralsorcery:aquamarine', 9),
            ingredients: ['emendatusenigmatica:aquamarine_block']
        }
    ]

    const CUSTOM_RECIPES = [
        {
            id: 'astralsorcery_altar_crafting/astrolabe',
            json: {
                type: 'astralsorcery:altar_crafting',
                base_focus_shatter_chance: 0,
                duration: 100,
                effects: [
                    'astralsorcery:default_central_beam',
                    'astralsorcery:default_lumen_input',
                    'astralsorcery:default_relay_input'
                ],
                grid: {
                    key: {
                        A: { type: 'item', ingredient: { tag: 'c:ingots/brass' } },
                        B: { type: 'item', ingredient: { tag: 'c:gems/aquamarine' } },
                        C: { type: 'item', ingredient: { item: 'thaumaturge:thaumometer' } },
                        D: {
                            type: 'item',
                            ingredient: { item: 'thaumaturge:mechanism_simple' }
                        },
                        E: { type: 'item', ingredient: { item: 'minecraft:spyglass' } }
                    },
                    pattern: ['ABA', 'CDE', 'ABA'],
                    relay_pattern: ['     ', '     ', '     ', '     ', '     ']
                },
                may_chain: true,
                only_night: true,
                output_modifiers: [],
                outputs: [{ count: 1, id: 'astralsorcery:astrolabe' }],
                required_additional_inputs: [],
                required_fluid: [],
                required_lumen: [],
                required_starlight: [],
                required_type: 'illumination'
            }
        },
        {
            id: 'astralsorcery_focal_combine/starmetal_ore',
            json: {
                type: 'astralsorcery:focal_combine',
                color: -15269633,
                duration: 500,
                inputs: [{ tag: 'c:ores/iron' }],
                outputs: [{ count: 1, id: 'astralsorcery:starmetal_ore' }]
            }
        },
        {
            id: 'astralsorcery_altar_crafting/attunement_altar',
            json: {
                type: 'astralsorcery:altar_crafting',
                base_focus_shatter_chance: 0,
                duration: 100,
                effects: [
                    'astralsorcery:default_altar_sparkle',
                    'astralsorcery:default_central_beam',
                    'astralsorcery:default_lumen_input',
                    'astralsorcery:default_relay_input'
                ],
                grid: {
                    key: {
                        C: { type: 'item', ingredient: { tag: 'astralsorcery:crystal' } },
                        F: {
                            type: 'item',
                            ingredient: { item: 'astralsorcery:focus_relay' }
                        },
                        G: { type: 'item', ingredient: { tag: 'c:ingots/gold' } },
                        M: { type: 'item', ingredient: { tag: 'c:ingots/starmetal' } },
                        R: {
                            type: 'item',
                            ingredient: { item: 'astralsorcery:marble_runed' }
                        },
                        S: {
                            type: 'item',
                            ingredient: { item: 'astralsorcery:resonating_gem' }
                        }
                    },
                    pattern: [' C ', 'M M', 'RFR'],
                    relay_pattern: ['     ', 'S   S', 'S   S', 'GG GG', 'RRRRR']
                },
                may_chain: false,
                only_night: true,
                output_modifiers: [],
                outputs: [{ count: 1, id: 'astralsorcery:attunement_altar' }],
                required_additional_inputs: [],
                required_fluid: [],
                required_lumen: [],
                required_starlight: [],
                required_type: 'resonance'
            }
        }
    ]

    SHAPED_RECIPES.forEach(r => {
        let rec = e
            .shaped(r.output, r.pattern, r.key)
            .id(`decursio_companion:${r.id}`)
        if (r.group) rec.group(r.group)
        if (r.mods) r.mods.forEach(mod => {
            let m = mod[0], a = mod[1]
            if (m == 'keepIngredient') rec.keepIngredient(a[0])
            else if (m == 'damageIngredient') a.length > 1 ? rec.damageIngredient(a[0], a[1]) : rec.damageIngredient(a[0])
            else if (m == 'replaceIngredient') rec.replaceIngredient(a[0], a[1])
            else if (m == 'modifyResult') rec.modifyResult(a[0])
            else if (m == 'xp') rec.xp(a[0])
            else if (m == 'cookingTime') rec.cookingTime(a[0])
        })
    })
    SHAPELESS_RECIPES.forEach(r => {
        let rec = e
            .shapeless(r.output, r.ingredients)
            .id(`decursio_companion:${r.id}`)
        if (r.group) rec.group(r.group)
        if (r.mods) r.mods.forEach(mod => {
            let m = mod[0], a = mod[1]
            if (m == 'keepIngredient') rec.keepIngredient(a[0])
            else if (m == 'damageIngredient') a.length > 1 ? rec.damageIngredient(a[0], a[1]) : rec.damageIngredient(a[0])
            else if (m == 'replaceIngredient') rec.replaceIngredient(a[0], a[1])
            else if (m == 'modifyResult') rec.modifyResult(a[0])
            else if (m == 'xp') rec.xp(a[0])
            else if (m == 'cookingTime') rec.cookingTime(a[0])
        })
    })
    CUSTOM_RECIPES.forEach(r => {
        e.custom(r.json).id(`decursio_companion:${r.id}`)
    })
})


ServerEvents.recipes(e => {
    let slabs = [
        {
            id: 'astralsorcery_infused_wood_slab_from_astralsorcery_infused_wood_planks',
            plank: 'astralsorcery:infused_wood_planks',
            slab: 'astralsorcery:infused_wood_slab'
        }
    ]

    slabs.forEach(recipe => {
        e.custom({
            type: 'ytech:chopping',
            ingredient: { item: recipe.plank },
            tool: { tag: 'minecraft:axes' },
            hitCount: 8,
            result: { id: recipe.slab, count: 2 }
        }).id('decursio_companion:chopping/' + recipe.id)
    })
})
