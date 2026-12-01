const HOE_EXHAUSTION_COST = {
    'minecraft:wooden_hoe': 4,
    'minecraft:stone_hoe': 4,
    'firstworks:bone_hoe': 4,
    'firstworks:flint_hoe': 4,
    'ae2:nether_quartz_hoe': 4,
    'ae2:certus_quartz_hoe': 4,

    'ytech:copper_hoe': 2,
    'embers:lead_hoe': 2,
    'embers:silver_hoe': 2,
    'minecraft:golden_hoe': 2,
    'ytech:bronze_hoe': 2,

    'minecraft:iron_hoe': 1,
    'embers:dawnstone_hoe': 1,
    'immersiveengineering:hoe_steel': 1,
    'minecraft:diamond_hoe': 1,
    'minecraft:netherite_hoe': 1
}

BlockEvents.rightClicked(e => {
    let cost = HOE_EXHAUSTION_COST[e.item.id]
    if (!cost) return

    let player = e.player
    if (player.isCreative()) return
    if (!e.block.hasTag('minecraft:dirt')) return

    if (player.foodLevel > 0) {
        player.foodLevel -= cost
    } else {
        player.attack(2)
        player.statusMessage = Text.translatable("I'm exhausted, I could really use a snack..")
        e.cancel()
    }
})
