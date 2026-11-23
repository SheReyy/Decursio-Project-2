BlockEvents.rightClicked(e => {
    if (e.player.isCreative()) return
    if (e.block.id != 'ytech:grass_bed') return

    let bed = e.block

    let campfireIsWet = false
    let campfireIsValid = false
    let campfireIsInside = false

    for (let x = -16; x <= 16; x++) {
        for (let y = -4; y <= 4; y++) {
            for (let z = -16; z <= 16; z++) {
                let campfire = bed.offset(x, y, z)

                if (campfire.id != 'minecraft:campfire') continue

                if (e.level.isRainingAt(campfire.pos.above())) {
                    campfireIsWet = true
                    continue
                }

                if (campfire.properties.lit != 'true') continue

                if (global.calculateBlockEnclosure(campfire, 30)) {
                    campfireIsInside = true
                    continue
                }

                campfireIsValid = true
                break
            }

            if (campfireIsValid) break
        }

        if (campfireIsValid) break
    }

    let bedIsInsideBuilding = global.calculateBlockEnclosure(bed, 30)

    if (!bedIsInsideBuilding) {
        if (!campfireIsValid) {
            e.player.statusMessage = Text.translatable("It's not safe or comfortable here. I need a shelter and a covered campfire, outside")

        } else {
            e.player.statusMessage = Text.translatable("The fire is warm, but I still need a shelter for my bed")

        }
        e.cancel()

    } else if (!campfireIsValid) {
        if (campfireIsInside) {
            e.player.statusMessage = Text.translatable("*Cough* *Cough* The smoke.. IT'S BURNING MY THROAT!"

            )
        } else if (campfireIsWet) {
            e.player.statusMessage = Text.translatable("It's raining! I should cover my campfire")

        } else {
            e.player.statusMessage = Text.translatable("It's too cold! I need a campfire outside")

        }
        e.cancel()

    }
})
