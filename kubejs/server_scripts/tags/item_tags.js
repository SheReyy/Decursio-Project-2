// item_tags.js (Ported from KubeJS Studio)
ServerEvents.tags('item', e => {
  e.removeAllTagsFrom('minecraft:honeycomb')
  e.removeAllTagsFrom('minecraft:honeycomb_block')
  e.removeAll('c:gems/bitumen')
  e.add(
    'c:gems/bitumen',
    'emendatusenigmatica:bitumen_gem',
    'immersivepetroleum:bitumen'
  )
  e.removeAll('c:bitumen')
  e.add('c:storage_blocks/charcoal', 'betterend:charcoal_block')
  e.add('c:gems/coke', 'immersiveengineering:coal_coke', 'railcraft:coal_coke')
  e.add('c:gems/petcoke', 'immersivepetroleum:petcoke')
  e.add('c:straws', 'farmersdelight:straw', 'firstworks:plant_fibre')
  e.add('firstworks:primitive_bindings', 'farmersdelight:rope')
  e.remove('c:strings', 'firstworks:twine')
  e.remove(
    'firstworks:refractory_materials',
    'firstworks:grog',
    'firstworks:refractory_brick',
    'firstworks:refractory_clay'
  )
  e.add('firstworks:workstation_igniters', 'horsepowered:flint_and_tinder')
  e.remove('firstworks:workstation_igniters', 'firstworks:fire_starter')
  e.removeAll('firstworks:primitive_copper')
  e.remove(
    'firstworks:heatable_items',
    'firstworks:annealed_copper_billet',
    'firstworks:cast_copper_billet',
    'minecraft:copper_ingot'
  )
  e.add('farmersdelight:straw_harvesters', 'firstworks:bone_knife')
  e.add(
    'farmersdelight:tools/knives',
    'firstworks:bone_knife',
    'ytech:copper_knife',
    'ytech:bronze_knife'
  )
  e.add('farmersdelight:enchantable/knife', 'firstworks:bone_knife')
  e.removeAll('c:knives')
  e.add(
    'c:knives',
    'ytech:bronze_knife',
    'ytech:copper_knife',
    'farmersdelight:flint_knife',
    'farmersdelight:golden_knife',
    'farmersdelight:diamond_knife',
    'farmersdelight:iron_knife',
    'farmersdelight:netherite_knife',
    'firstworks:bone_knife'
  )
  e.removeAll('c:knives/bronze')
  e.removeAll('c:knives/copper')
  e.removeAll('c:knives/flint')
  e.removeAll('c:knives/gold')
  e.removeAll('c:knives/iron')
  e.removeAll('c:knives/lead')
  e.removeAll('c:knives/tin')
  e.add('firstworks:primitive_knives', 'farmersdelight:flint_knife')
  e.remove(
    'firstworks:primitive_knives',
    'firstworks:flint_knife',
    'firstworks:copper_knife'
  )
  e.add(
    'c:leathers',
    'twilightforest:tanned_leather',
    'twilightforest:treated_leather',
    'witchery:nullified_leather'
  )
  e.remove('c:leathers', 'totemic:buffalo_hide')
  e.add(
    'firstworks:any_leather',
    'minecraft:rabbit_hide',
    'naturalist:hide',
    'totemic:buffalo_hide',
    'firstworks:raw_hide',
    'minecraft:leather',
    'twilightforest:treated_leather',
    'twilightforest:tanned_leather',
    'witchery:nullified_leather',
    'immersiveengineering:ersatz_leather'
  )
  e.removeAll('ytech:unlit_torch')
  e.removeAll('ytech:soul_fire_source')
  e.removeAll('ytech:sharp_flints')
  e.removeAll('ytech:fire_source')
  e.removeAll('c:hammers')
  e.add(
    'c:hammers',
    'overgeared:copper_smithing_hammer',
    'overgeared:smithing_hammer'
  )
  e.remove('minecraft:beds', 'ytech:grass_bed')
  e.add(
    'minecraft:stone_slabs',
    'ad_astra:chiseled_glacio_stone_slab',
    'ad_astra:chiseled_mars_stone_slab',
    'ad_astra:chiseled_mercury_stone_slab',
    'ad_astra:chiseled_moon_stone_slab',
    'ad_astra:chiseled_venus_stone_slab',
    'ad_astra:glacio_stone_brick_slab',
    'ad_astra:glacio_stone_slab',
    'ad_astra:mars_cobblestone_slab',
    'ad_astra:mars_stone_brick_slab',
    'ad_astra:mars_stone_slab',
    'ad_astra:mercury_stone_brick_slab',
    'ad_astra:mercury_stone_slab',
    'ad_astra:moon_stone_brick_slab',
    'ad_astra:moon_stone_slab',
    'ad_astra:polished_glacio_stone_slab',
    'ad_astra:polished_mars_stone_slab',
    'ad_astra:polished_mercury_stone_slab',
    'ad_astra:polished_moon_stone_slab',
    'ad_astra:polished_venus_stone_slab',
    'ad_astra:venus_stone_brick_slab',
    'ad_astra:venus_stone_slab',
    'ae2:sky_stone_brick_slab',
    'ae2:sky_stone_slab',
    'ae2:sky_stone_small_brick_slab',
    'ae2:smooth_sky_stone_slab',
    'cataclysm:azure_seastone_brick_slab',
    'cataclysm:azure_seastone_slab',
    'cataclysm:frosted_stone_brick_slab',
    'cataclysm:polished_azure_seastone_slab',
    'cataclysm:polished_end_stone_slab',
    'cataclysm:stone_tile_slab',
    'embers:ashen_stone_slab',
    'eternal_starlight:cobbled_grimstone_slab',
    'eternal_starlight:cobbled_voidstone_slab',
    'eternal_starlight:cut_twilight_sandstone_slab',
    'eternal_starlight:grimstone_brick_slab',
    'eternal_starlight:grimstone_slab',
    'eternal_starlight:grimstone_tile_slab',
    'eternal_starlight:polished_grimstone_slab',
    'eternal_starlight:polished_grimstone_tile_slab',
    'eternal_starlight:polished_springstone_slab',
    'eternal_starlight:polished_voidstone_slab',
    'eternal_starlight:springstone_brick_slab',
    'eternal_starlight:springstone_slab',
    'eternal_starlight:thermal_springstone_brick_slab',
    'eternal_starlight:thermal_springstone_slab',
    'eternal_starlight:twilight_sandstone_slab',
    'eternal_starlight:voidstone_brick_slab',
    'eternal_starlight:voidstone_slab',
    'eternal_starlight:voidstone_tile_slab',
    'goety:crypt_stone_polished_slab',
    'goety:crypt_stone_slab',
    'goety:end_stone_slab',
    'goety:end_stone_tile_slab',
    'goety:ominous_stone_brick_slab',
    'goety:ominous_stone_pavement_slab',
    'goety:ominous_stone_pillar_slab',
    'goety:ominous_stone_slab',
    'goety:ominous_stone_tile_slab',
    'goety:polished_dark_ominous_stone_slab',
    'goety:polished_ominous_stone_slab',
    'goety:shade_stone_bricks_slab',
    'goety:shade_stone_polished_slab',
    'goety:shade_stone_slab',
    'goety:siltstone_brick_slab',
    'goety:siltstone_pavement_slab',
    'goety:siltstone_slab',
    'goety:siltstone_tile_slab',
    'goety:smooth_end_stone_slab',
    'goety:smooth_siltstone_slab',
    'goety:snowy_siltstone_brick_slab',
    'legendary_monsters:ancient_dripstone_brick_slab',
    'goety:snowy_siltstone_brick_slight_slab',
    'legendary_monsters:ancient_dripstone_tile_slab',
    'legendary_monsters:cobbled_enderstone_slab',
    'legendary_monsters:enderstone_slab',
    'legendary_monsters:smooth_enderstone_slab',
    'legendary_monsters:enderstone_brick_slab',
    'minecraft:blackstone_slab',
    'minecraft:end_stone_brick_slab',
    'minecraft:mossy_stone_brick_slab',
    'minecraft:polished_blackstone_brick_slab',
    'minecraft:polished_blackstone_slab',
    'minecraft:smooth_stone_slab',
    'minecraft:stone_brick_slab',
    'minecraft:stone_slab',
    'naturalist:cut_shellstone_slab',
    'naturalist:shellstone_brick_slab',
    'naturalist:shellstone_slab',
    'naturalist:smooth_shellstone_slab',
    'pneumaticcraft:compressed_stone_slab',
    'pneumaticcraft:reinforced_stone_slab',
    'thaumaturge:slab_ancient',
    'thaumaturge:slab_ancient_tile',
    'thaumaturge:slab_arcane_stone',
    'thaumaturge:slab_eldritch',
    'thaumaturge:slab_eldritch_stone',
    'undergarden:shiverstone_brick_slab',
    'undergarden:shiverstone_slab'
  )
  e.remove('c:pickaxes/antler', 'ytech:antler_pickaxe')
  e.remove('c:pickaxes/lead', 'ytech:lead_pickaxe')
  e.remove('c:pickaxes/tin', 'ytech:tin_pickaxe')
  e.remove(
    'minecraft:pickaxes',
    'ytech:lead_pickaxe',
    'ytech:tin_pickaxe',
    'ytech:antler_pickaxe'
  )
  e.add('c:flours/wheat', 'ytech:flour', 'pneumaticcraft:wheat_flour')
  e.add('c:doughs/wheat', '#c:foods/dough')
  e.add('c:bones', '#c:wither_bones')
  e.add(
    'c:ingots/draconium_awakened',
    'emendatusenigmatica:awakened_draconium_ingot'
  )
  e.add(
    'c:nuggets/draconium_awakened',
    'emendatusenigmatica:awakened_draconium_nugget'
  )
  e.add(
    'c:storage_blocks/draconium_awakened',
    'emendatusenigmatica:awakened_draconium_block'
  )
  e.add(
    'c:dusts/draconium_awakened',
    'emendatusenigmatica:awakened_draconium_dust'
  )
  e.add(
    'c:parrot_eggs',
    'decursio_companion:aqua_parrot_egg',
    'decursio_companion:blue_parrot_egg',
    'decursio_companion:gray_parrot_egg',
    'decursio_companion:lime_parrot_egg',
    'decursio_companion:red_parrot_egg'
  )
  e.add('mazusfurnaces:furnace_upgrades', 'firstworks:bellows')
  e.add(
    'overgeared:sword_blades',
    'overgeared:stone_sword_blade',
    'overgeared:copper_sword_blade',
    'overgeared:golden_sword_blade'
  )
  e.add(
    'overgeared:pickaxe_heads',
    'overgeared:stone_pickaxe_head',
    'overgeared:copper_pickaxe_head',
    'overgeared:golden_pickaxe_head'
  )
  e.add(
    'overgeared:axe_heads',
    'overgeared:stone_axe_head',
    'overgeared:copper_axe_head',
    'overgeared:golden_axe_head'
  )
  e.add(
    'overgeared:shovel_heads',
    'overgeared:stone_shovel_head',
    'overgeared:copper_shovel_head',
    'overgeared:golden_shovel_head'
  )
  e.add(
    'overgeared:hoe_heads',
    'overgeared:stone_hoe_head',
    'overgeared:copper_hoe_head',
    'overgeared:golden_hoe_head'
  )
  e.add(
    'overgeared:hammer_heads',
    'overgeared:stone_hammer_head',
    'overgeared:copper_hammer_head',
    'overgeared:steel_hammer_head'
  )
  e.add(
    'decursio_companion:first_pickaxe',
    'overgeared:copper_pickaxe',
    'embers:silver_pickaxe',
    'embers:lead_pickaxe'
  )
  e.add(
    'decursio_companion:starting_nuggets',
    'emendatusenigmatica:copper_nugget',
    'emendatusenigmatica:lead_nugget',
    'emendatusenigmatica:silver_nugget'
  )
  e.add(
    'decursio_companion:starting_raw_ore',
    'minecraft:raw_copper',
    'emendatusenigmatica:raw_lead',
    'emendatusenigmatica:raw_silver'
  )
  e.add('c:tiny_dusts/nickel', 'oritech:small_nickel_dust')
  e.add('c:tiny_dusts/iron', 'oritech:small_iron_dust')
  e.add('c:tiny_dusts/platinum', 'oritech:small_platinum_dust')
  e.add('c:tiny_dusts/copper', 'oritech:small_copper_dust')
  e.add('c:tiny_dusts/gold', 'oritech:small_gold_dust')
  e.add('c:tiny_dusts/uranium', 'oritech:small_uranium_dust')
  e.add('c:tiny_dusts/plutonium', 'oritech:small_plutonium_dust')
  e.removeAll('overgeared:hot_items')
  e.add(
    'decursio_companion:welcome_to_copper_age',
    'overgeared:copper_sword_blade',
    'embers:lead_sword_blade',
    'embers:silver_sword_blade',
    'overgeared:copper_hammer_head',
    'overgeared:copper_pickaxe_head',
    'overgeared:copper_axe_head',
    'overgeared:copper_shovel_head',
    'overgeared:copper_hoe_head',
    'embers:lead_pickaxe_head',
    'embers:lead_axe_head',
    'embers:lead_shovel_head',
    'embers:lead_hoe_head',
    'embers:silver_pickaxe_head',
    'embers:silver_axe_head',
    'embers:silver_shovel_head',
    'embers:silver_hoe_head',
    'minecraft:copper_ingot',
    'emendatusenigmatica:lead_ingot',
    'emendatusenigmatica:silver_ingot'
  )
  e.add(
    'fishermens_trap:jei_display_results/minecraft/air',
    'firstworks:raw_hide'
  )
  e.remove(
    'fishermens_trap:jei_display_results/minecraft/air',
    'minecraft:leather'
  )
  e.remove('overgeared:tool_casts', 'overgeared:nether_tool_cast')
  e.remove('overgeared:usable_tool_casts', 'overgeared:nether_tool_cast')
  e.add('c:foods/cooked_egg', 'naturalist:cooked_egg')
  e.add(
    'decursio_companion:ember_bore_outputs',
    'embers:ember_grit',
    'embers:ember_crystal',
    'embers:ember_shard'
  )
  e.add(
    'decursio_companion:diamond_equivalent',
    'minecraft:diamond',
    'irons_jewelry:sapphire',
    'irons_jewelry:ruby',
    'irons_jewelry:peridot'
  )
  e.remove('embers:aspectus/iron', 'embers:iron_aspectus')
  e.add(
    'witchery:starting_seeds',
    'witchery:mandrake_seeds',
    'witchery:snowbell_seeds',
    'witchery:belladonna_seeds',
    'witchery:water_artichoke_seeds',
    'witchery:wolfsbane_seeds',
    'witchery:garlic'
  )
  e.remove('c:gems/onyx', 'emendatusenigmatica:onyx_cluster_shard')
  e.remove('c:gems/garnet', 'emendatusenigmatica:garnet_cluster_shard')
  e.add('c:gems/red_garnet', 'irons_jewelry:garnet')
  e.remove(
    'c:gems/yellow_garnet',
    'emendatusenigmatica:yellow_garnet_cluster_shard'
  )
  e.add(
    'c:ores/bauxite',
    'immersiveengineering:ore_aluminum',
    'immersiveengineering:deepslate_ore_aluminum'
  )
  e.add(
    'c:storage_blocks/raw_bauxite',
    'immersiveengineering:raw_block_aluminum'
  )
  e.add('c:raw_materials/bauxite', 'immersiveengineering:raw_aluminum')
  e.removeAll('c:raw_materials/aluminum')
  e.removeAll('c:storage_blocks/raw_aluminum')
  e.removeAll('c:ores/aluminum')
  e.add(
    'techreborn:small_dusts',
    '#c:tiny_dusts/uranium',
    '#c:tiny_dusts/plutonium',
    '#c:tiny_dusts/platinum',
    '#c:tiny_dusts/nickel',
    '#c:tiny_dusts/iron',
    '#c:tiny_dusts/gold',
    '#c:tiny_dusts/copper'
  )
  e.add('c:marble', '#c:marbles')
  e.remove(
    'c:marble',
    'goety:marble',
    'goety:slate_connected_marble',
    'goety:slate_cornered_marble',
    'goety:slate_glazed_marble',
    'goety:slate_marble',
    'goety:slate_patterned_marble',
    'goety:weathered_slate_marble',
    'goety:worn_slate_marble'
  )
  e.add(
    'decursio_companion:flux_sources',
    'techreborn:calcite_dust',
    'techreborn:marble_dust',
    'emendatusenigmatica:quartz_dust',
    'ae2:certus_quartz_dust',
    'techreborn:limestone_dust'
  )
  e.add('techreborn:limestone_dust_material', '#goety:marble_blocks')
  e.add(
    'c:tools/shield',
    'artifacts:umbrella',
    'cataclysm:azure_sea_shield',
    'cataclysm:black_steel_targe',
    'cataclysm:bulwark_of_the_flame',
    'eternal_starlight:flowglaze_shield',
    'eternal_starlight:glacite_shield',
    'immersiveengineering:shield',
    'legendary_monsters:buckler_of_annihilation',
    'legendary_monsters:dinosaur_bone_shield',
    'legendary_monsters:frostbitten_shield',
    'legendary_monsters:shulker_shield',
    'legendary_monsters:spiky_shield'
  )
  e.add('c:dusts/coke', 'immersiveengineering:dust_coke')
  e.add('c:dusts/coal_coke', 'emendatusenigmatica:coke_dust')
  e.add('c:gems/coal', 'minecraft:coal')
  e.add('c:nuggets/nickel', 'techreborn:nickel_nugget')
  e.removeAll('natures_spirit:cheese_maker')
  e.add(
    'decursio_companion:iridium_equivalent',
    '#c:ingots/iridium',
    '#c:ingots/platinum'
  )
  e.add(
    'brewinandchewin:foods/cheese_wedge',
    'ad_astra:cheese'
  )
  e.add(
    'c:storage_blocks/cheese_wedge',
    'culturaldelights:cheese_block',
    'ad_astra:cheese_block'
  )
  e.add(
    'c:foods/milk',
    'farmersdelight:milk_bottle'
  )
  e.add('c:storage_blocks/black_steel', 'cataclysm:black_steel_block')
  e.add('c:nuggets/black_steel', 'cataclysm:black_steel_nugget')
  e.add('c:ingots/black_steel', 'cataclysm:black_steel_ingot')
  e.remove('oritech:plating', 'oritech:carbon_plating_block')
  e.removeAll('transmutation:catalysts/tier_1')
  e.add('transmutation:catalysts/tier_1', 'transmutation:netherrack_dust')
  e.remove('transmutation:catalysts/tier_4', 'transmutation:philosophers_stone')
  e.remove('transmutation:catalysts/eternal', 'transmutation:philosophers_stone')
  e.add('transmutation:catalysts/tier_4', 'goety:philosophers_stone')
  e.add('transmutation:catalysts/eternal', 'goety:philosophers_stone')
})
