// priority: 100
// ============================================================================
// minecraft — Recipe Removals
// ============================================================================

ServerEvents.recipes(e => {
    const REMOVE_REGEX_IDS = [
        /^horsepowered:chopping\/(acacia|birch|cherry|jungle|mangrove|oak|spruce)_log_to_planks$/,
        /^minecraft:(black|blue|brown|cyan|gray|green|lime|magenta|orange|pink|purple|red|white|yellow)_bed$/,
    ]

    const REMOVE_IDS = [
        'emendatusenigmatica:ingot/from_nugget/copper',
        'enderio:sag_milling/cobbled_deepslate',
        'firstworks:grind_bone',
        'firstworks:tan_scraped_hide',
        'horsepowered:chopping/bamboo_block_to_planks',
        'horsepowered:chopping/crimson_stem_to_planks',
        'horsepowered:chopping/dark_oak_log_to_planks',
        'horsepowered:chopping/warped_stem_to_planks',
        'horsepowered:drying/kelp_to_dried_kelp',
        'horsepowered:drying/mud_to_dirt',
        'horsepowered:drying/rotten_flesh_to_leather',
        'horsepowered:drying/wet_sponge_to_sponge',
        'immersiveengineering:crafting/string',
        'immersiveengineering:crafting/torch',
        'immersiveengineering:crusher/glowstone',
        'mazusfurnaces:iron_furnace/recycle_gold',
        'mazusfurnaces:iron_furnace/recycle_iron',
        'mazusfurnaces:kiln/brick',
        'mazusfurnaces:kiln/glass',
        'mazusfurnaces_overgeared_compat:bloomery/recycle_copper',
        'mazusfurnaces_overgeared_compat:bloomery/recycle_gold',
        'mazusfurnaces_overgeared_compat:iron_furnace/recycle_copper',
        'minecraft:book',
        'minecraft:bread',
        'minecraft:brick',
        'minecraft:campfire',
        'minecraft:chain',
        'minecraft:crafting_table',
        'minecraft:flower_pot',
        'minecraft:golden_horse_armor',
        'minecraft:gunpowder',
        'minecraft:iron_boots',
        'minecraft:iron_chestplate',
        'minecraft:iron_helmet',
        'minecraft:iron_horse_armor',
        'minecraft:iron_leggings',
        'minecraft:iron_pickaxe',
        'minecraft:light_blue_bed',
        'minecraft:light_gray_bed',
        'minecraft:map',
        'minecraft:packed_mud',
        'minecraft:pumpkin_pie',
        'minecraft:saddle',
        'minecraft:shears',
        'minecraft:stone_hoe',
        'modern_industrialization:vanilla_recipes/chains',
        'overgeared:steel_axe_to_diamond_axe',
        'overgeared:steel_boots_to_diamond_boots',
        'overgeared:steel_chestplate_to_diamond_chestplate',
        'overgeared:steel_helmet_to_diamond_helmet',
        'overgeared:steel_hoe_to_diamond_hoe',
        'overgeared:steel_leggings_to_diamond_leggings',
        'overgeared:steel_pickaxe_to_diamond_pickaxe',
        'overgeared:steel_shovel_to_diamond_shovel',
        'overgeared:steel_sword_to_diamond_sword',
        'techreborn:centrifuge/soul_sand',
        'techreborn:centrifuge/soul_soil',
        'undergarden:torch_ditchbulb_paste',
        'minecraft:honeycomb_block',
        'minecraft:beehive',
        'ytech:beeswax',
        'horsepowered:grinding/honeycomb_block_to_honeycomb',
        'mekanism:crushing/honeycomb_from_block'
    ]

    REMOVE_REGEX_IDS.forEach(rx => e.remove({ id: rx }))
    REMOVE_IDS.forEach(id => e.remove({ id: id }))
})
