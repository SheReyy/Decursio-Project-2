BlockEvents.rightClicked(e => {
    if (e.player.isCreative()) return
    if (e.block.id != 'ytech:grass_bed') return

    let bed = e.block
    let camfireIsWet = false
    let campfireIsValid = false

    for (let x = -8; x <= 8; x++) {
        for (let y = 0; y <= 4; y++) {
            for (let z = -8; z <= 8; z++) {
                let campfire = bed.offset(x, y, z)

                if (campfire.id != 'minecraft:campfire') continue
                if (campfire.properties.lit != 'true') continue
                if (!campfire.up.canSeeSky) continue
                if (!e.level.isRainingAt(campfire.pos.above())) {
                    camfireIsWet = true
                } else continue

                campfireIsValid = true
                break
            }

            if (campfireIsValid) break
        }

        if (campfireIsValid) break
    }

    let bedIsInsideBuilding = global.calculateEnclosure(e.player, 30)


    if (!bedIsInsideBuilding) {
        if (!campfireIsValid) {
            e.player.statusMessage = Text.translatable("It's not safe or comfortable here. I need a shelter and a fire outside.")
        } else {
            e.player.statusMessage = Text.translatable("The fire is warm, but I still need a shelter for my bed.")
        }
        e.cancel()

    } else if (!campfireIsValid) {
        e.player.statusMessage = Text.translatable("Still can't sleep. It's too cold. I need campfire. At least my spawn point is now set.")
        e.player.setSpawnLocation(e.player.block.getUp())
        e.cancel()
    }
})