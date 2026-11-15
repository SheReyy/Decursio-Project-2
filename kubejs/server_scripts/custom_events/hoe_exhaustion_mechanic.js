BlockEvents.rightClicked(e => {
    if (e.player.isCreative()) return
    const player = e.player
    const hoe = e.item
    const block = e.block
    const firstHoe = ['minecraft:wooden_hoe', 'minecraft:stone_hoe', 'firstworks:bone_hoe', 'firstworks:flint_hoe', 'ae2:nether_quartz_hoe', 'ae2:certus_quartz_hoe']
    const secondtHoe = ['ytech:copper_hoe', 'embers:lead_hoe', 'embers:silver_hoe', 'minecraft:golden_hoe', 'ytech:bronze_hoe']
    const thirdHoe = ['minecraft:iron_hoe', 'embers:dawnstone_hoe', 'immersiveengineering:hoe_steel', 'minecraft:diamond_hoe', 'minecraft:netherite_hoe']

    if (block.hasTag('minecraft:dirt')) {
        if (firstHoe.includes(hoe.id)) {
            if (player.foodLevel > 0) {
                player.foodLevel -= 4
            } else {
                player.attack(2)
                player.statusMessage = Text.translatable("I'm exhausted, I could really use a snack..")
                e.cancel()
            }
        } else if (secondtHoe.includes(hoe.id)) {
            if (player.foodLevel > 0) {
                player.foodLevel -= 2
            } else {
                player.attack(2)
                player.statusMessage = Text.translatable("I'm exhausted, I could really use a snack..")
                e.cancel()
            }
        } else if (thirdHoe.includes(hoe.id)) {
            if (player.foodLevel > 0) {
                player.foodLevel -= 1
            } else {
                player.attack(2)
                player.statusMessage = Text.translatable("I'm exhausted, I could really use a snack..")
                e.cancel()
            }
        }
    }
})