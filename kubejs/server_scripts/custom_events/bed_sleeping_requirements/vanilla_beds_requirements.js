BlockEvents.rightClicked(e => {
    if (e.player.isCreative()) return
    let beds = [
        'minecraft:white_bed',
        'minecraft:orange_bed',
        'minecraft:magenta_bed',
        'minecraft:light_blue_bed',
        'minecraft:yellow_bed',
        'minecraft:lime_bed',
        'minecraft:pink_bed',
        'minecraft:gray_bed',
        'minecraft:light_gray_bed',
        'minecraft:cyan_bed',
        'minecraft:purple_bed',
        'minecraft:blue_bed',
        'minecraft:brown_bed',
        'minecraft:green_bed',
        'minecraft:red_bed',
        'minecraft:black_bed',
        'undergarden:depthrock_bed'
    ]


    if (beds.includes(e.block.id) || e.block.id == 'witchery:coffin') {
        let BedisInsideBuilding = global.calculateEnclosure(e.player, 15)

        if (!BedisInsideBuilding) {
            if (e.block.id == 'witchery:coffin') {
                e.player.statusMessage = Text.translatable("I can't sleep here! I'm a VAMPIRE, not some animal! I should shelter this coffin")
            } else {
                e.player.statusMessage = Text.translatable("It's not safe to sleep here. I should build a shelter around the bed")
            }
            e.cancel()
        }
    }
})
