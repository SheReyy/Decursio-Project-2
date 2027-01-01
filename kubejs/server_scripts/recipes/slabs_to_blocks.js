ServerEvents.recipes(e => {
  let slabs = {
    'ad_astra:aeronos_slab': 'ad_astra:aeronos_planks',
    'ad_astra:calorite_plating_slab': 'ad_astra:calorite_plating',
    'ad_astra:chiseled_glacio_stone_slab':
      'ad_astra:chiseled_glacio_stone_bricks',
    'ad_astra:chiseled_mars_stone_slab': 'ad_astra:chiseled_mars_stone_bricks',
    'ad_astra:chiseled_mercury_stone_slab':
      'ad_astra:chiseled_mercury_stone_bricks',
    'ad_astra:chiseled_moon_stone_slab': 'ad_astra:chiseled_moon_stone_bricks',
    'ad_astra:chiseled_permafrost_brick_slab':
      'ad_astra:chiseled_permafrost_bricks',
    'ad_astra:chiseled_venus_stone_slab':
      'ad_astra:chiseled_venus_stone_bricks',
    'ad_astra:desh_plating_slab': 'ad_astra:desh_plating',
    'ad_astra:glacian_slab': 'ad_astra:glacian_planks',
    'ad_astra:glacio_cobblestone_slab': 'ad_astra:glacio_cobblestone',
    'ad_astra:glacio_stone_brick_slab': 'ad_astra:glacio_stone_bricks',
    'ad_astra:glacio_stone_slab': 'ad_astra:glacio_stone',
    'ad_astra:iron_plating_slab': 'ad_astra:iron_plating',
    'ad_astra:mars_cobblestone_slab': 'ad_astra:mars_cobblestone',
    'ad_astra:mars_stone_brick_slab': 'ad_astra:mars_stone_bricks',
    'ad_astra:mars_stone_slab': 'ad_astra:mars_stone',
    'ad_astra:mercury_cobblestone_slab': 'ad_astra:mercury_cobblestone',
    'ad_astra:mercury_stone_brick_slab': 'ad_astra:mercury_stone_bricks',
    'ad_astra:mercury_stone_slab': 'ad_astra:mercury_stone',
    'ad_astra:moon_cobblestone_slab': 'ad_astra:moon_cobblestone',
    'ad_astra:moon_stone_brick_slab': 'ad_astra:moon_stone_bricks',
    'ad_astra:moon_stone_slab': 'ad_astra:moon_stone',
    'ad_astra:ostrum_plating_slab': 'ad_astra:ostrum_plating',
    'ad_astra:permafrost_brick_slab': 'ad_astra:permafrost_bricks',
    'ad_astra:polished_glacio_stone_slab': 'ad_astra:polished_glacio_stone',
    'ad_astra:polished_mars_stone_slab': 'ad_astra:polished_mars_stone',
    'ad_astra:polished_mercury_stone_slab': 'ad_astra:polished_mercury_stone',
    'ad_astra:polished_moon_stone_slab': 'ad_astra:polished_moon_stone',
    'ad_astra:polished_permafrost_slab': 'ad_astra:polished_permafrost',
    'ad_astra:polished_venus_stone_slab': 'ad_astra:polished_venus_stone',
    'ad_astra:steel_plating_slab': 'ad_astra:steel_plating',
    'ad_astra:strophar_slab': 'ad_astra:strophar_planks',
    'ad_astra:venus_cobblestone_slab': 'ad_astra:venus_cobblestone',
    'ad_astra:venus_sandstone_brick_slab': 'ad_astra:venus_sandstone_bricks',
    'ad_astra:venus_stone_brick_slab': 'ad_astra:venus_stone_bricks',
    'ad_astra:venus_stone_slab': 'ad_astra:venus_stone',
    'ae2:chiseled_quartz_slab': 'ae2:chiseled_quartz_block',
    'ae2:cut_quartz_slab': 'ae2:cut_quartz_block',
    'ae2:fluix_slab': 'ae2:fluix_block',
    'ae2:quartz_brick_slab': 'ae2:quartz_bricks',
    'ae2:quartz_pillar_slab': 'ae2:quartz_pillar',
    'ae2:quartz_slab': 'ae2:quartz_block',
    'ae2:sky_stone_brick_slab': 'ae2:sky_stone_brick',
    'ae2:sky_stone_slab': 'ae2:sky_stone_block',
    'ae2:sky_stone_small_brick_slab': 'ae2:sky_stone_small_brick',
    'ae2:smooth_quartz_slab': 'ae2:smooth_quartz_block',
    'ae2:smooth_sky_stone_slab': 'ae2:smooth_sky_stone_block',
    'astralsorcery:infused_wood_slab': 'astralsorcery:infused_wood_planks',
    'astralsorcery:marble_slab': 'astralsorcery:marble_bricks',
    'astralsorcery:sooty_marble_slab': 'astralsorcery:sooty_marble_bricks',
    'born_in_chaos_v1:black_argillite_brick_slab':
      'born_in_chaos_v1:black_argillite_brick',
    'born_in_chaos_v1:black_argillite_brick_slab_n':
      'born_in_chaos_v1:black_argillite_brick',
    'born_in_chaos_v1:black_argillite_column_slab':
      'born_in_chaos_v1:black_argillite_column',
    'born_in_chaos_v1:black_argillite_column_slab_n':
      'born_in_chaos_v1:black_argillite_column',
    'born_in_chaos_v1:black_argillite_slab': 'born_in_chaos_v1:black_argillite',
    'born_in_chaos_v1:black_argillite_slab_n':
      'born_in_chaos_v1:black_argillite',
    'born_in_chaos_v1:scorched_planks_slab': 'born_in_chaos_v1:scorched_planks',
    'cataclysm:azure_seastone_brick_slab': 'cataclysm:azure_seastone_bricks',
    'cataclysm:azure_seastone_slab': 'cataclysm:azure_seastone',
    'cataclysm:chorus_slab': 'cataclysm:chorus_planks',
    'cataclysm:frosted_stone_brick_slab': 'cataclysm:frosted_stone_bricks',
    'cataclysm:obsidian_brick_slab': 'cataclysm:obsidian_bricks',
    'cataclysm:polished_azure_seastone_slab':
      'cataclysm:polished_azure_seastone',
    'cataclysm:polished_end_stone_slab': 'cataclysm:polished_end_stone',
    'cataclysm:polished_obsidian_slab': 'cataclysm:polished_obsidian',
    'cataclysm:purpur_tile_slab': 'cataclysm:purpur_tiles',
    'cataclysm:stone_tile_slab': 'cataclysm:stone_tiles',
    'embers:archaic_bricks_slab': 'embers:archaic_bricks',
    'embers:archaic_large_bricks_slab': 'embers:archaic_large_bricks',
    'embers:archaic_tile_slab': 'embers:archaic_tile',
    'embers:ashen_brick_slab': 'embers:ashen_brick',
    'embers:ashen_stone_slab': 'embers:ashen_stone',
    'embers:ashen_tile_slab': 'embers:ashen_tile',
    'embers:caminite_bricks_slab': 'embers:caminite_bricks',
    'embers:caminite_large_bricks_slab': 'embers:caminite_large_bricks',
    'embers:caminite_large_tile_slab': 'embers:caminite_large_tile',
    'embers:caminite_tiles_slab': 'embers:caminite_tiles',
    'embers:metal_platform_slab': 'embers:metal_platform',
    'embers:sealed_planks_slab': 'embers:sealed_planks',
    'embers:sealed_wood_tile_slab': 'embers:sealed_wood_tile',
    'eternal_starlight:amaramber_brick_slab':
      'eternal_starlight:amaramber_bricks',
    'eternal_starlight:banyin_slab': 'eternal_starlight:banyin_planks',
    'eternal_starlight:cobbled_grimstone_slab':
      'eternal_starlight:cobbled_grimstone',
    'eternal_starlight:cobbled_radianite_slab':
      'eternal_starlight:cobbled_radianite',
    'eternal_starlight:cobbled_voidstone_slab':
      'eternal_starlight:cobbled_voidstone',
    'eternal_starlight:cradlewood_slab': 'eternal_starlight:cradlewood_planks',
    'eternal_starlight:cut_flare_brick_slab':
      'eternal_starlight:cut_flare_bricks',
    'eternal_starlight:cut_flare_tile_slab':
      'eternal_starlight:cut_flare_tiles',
    'eternal_starlight:cut_twilight_sandstone_slab':
      'eternal_starlight:cut_twilight_sandstone',
    'eternal_starlight:doomeden_brick_slab':
      'eternal_starlight:doomeden_bricks',
    'eternal_starlight:doomeden_tile_slab': 'eternal_starlight:doomeden_tiles',
    'eternal_starlight:dusted_brick_slab': 'eternal_starlight:dusted_bricks',
    'eternal_starlight:eternal_ice_brick_slab':
      'eternal_starlight:eternal_ice_bricks',
    'eternal_starlight:flare_brick_slab': 'eternal_starlight:flare_bricks',
    'eternal_starlight:flare_tile_slab': 'eternal_starlight:flare_tiles',
    'eternal_starlight:flowglaze_brick_slab':
      'eternal_starlight:flowglaze_bricks',
    'eternal_starlight:golem_steel_slab': 'eternal_starlight:golem_steel_block',
    'eternal_starlight:golem_steel_tile_slab':
      'eternal_starlight:golem_steel_tiles',
    'eternal_starlight:grimstone_brick_slab':
      'eternal_starlight:grimstone_bricks',
    'eternal_starlight:grimstone_slab': 'eternal_starlight:grimstone',
    'eternal_starlight:grimstone_tile_slab':
      'eternal_starlight:grimstone_tiles',
    'eternal_starlight:haze_ice_brick_slab':
      'eternal_starlight:haze_ice_bricks',
    'eternal_starlight:jinglestem_slab': 'eternal_starlight:jinglestem_planks',
    'eternal_starlight:lunar_mosaic_slab': 'eternal_starlight:lunar_mosaic',
    'eternal_starlight:lunar_slab': 'eternal_starlight:lunar_planks',
    'eternal_starlight:molten_stellagmite_slab':
      'eternal_starlight:molten_stellagmite',
    'eternal_starlight:nebulaite_brick_slab':
      'eternal_starlight:nebulaite_bricks',
    'eternal_starlight:nightfall_mud_brick_slab':
      'eternal_starlight:nightfall_mud_bricks',
    'eternal_starlight:northland_slab': 'eternal_starlight:northland_planks',
    'eternal_starlight:oxidized_golem_steel_slab':
      'eternal_starlight:oxidized_golem_steel_block',
    'eternal_starlight:oxidized_golem_steel_tile_slab':
      'eternal_starlight:oxidized_golem_steel_tiles',
    'eternal_starlight:polished_abysslate_brick_slab':
      'eternal_starlight:polished_abysslate_bricks',
    'eternal_starlight:polished_abysslate_slab':
      'eternal_starlight:polished_abysslate',
    'eternal_starlight:polished_cryobysslate_brick_slab':
      'eternal_starlight:polished_cryobysslate_bricks',
    'eternal_starlight:polished_cryobysslate_slab':
      'eternal_starlight:polished_cryobysslate',
    'eternal_starlight:polished_doomeden_brick_slab':
      'eternal_starlight:polished_doomeden_bricks',
    'eternal_starlight:polished_grimstone_slab':
      'eternal_starlight:polished_grimstone',
    'eternal_starlight:polished_grimstone_tile_slab':
      'eternal_starlight:polished_grimstone_tiles',
    'eternal_starlight:polished_radianite_slab':
      'eternal_starlight:polished_radianite',
    'eternal_starlight:polished_springstone_slab':
      'eternal_starlight:polished_springstone',
    'eternal_starlight:polished_stellagmite_slab':
      'eternal_starlight:polished_stellagmite',
    'eternal_starlight:polished_thermabysslate_brick_slab':
      'eternal_starlight:polished_thermabysslate_bricks',
    'eternal_starlight:polished_thermabysslate_slab':
      'eternal_starlight:polished_thermabysslate',
    'eternal_starlight:polished_toxite_slab':
      'eternal_starlight:polished_toxite',
    'eternal_starlight:polished_voidstone_slab':
      'eternal_starlight:polished_voidstone',
    'eternal_starlight:radianite_brick_slab':
      'eternal_starlight:radianite_bricks',
    'eternal_starlight:radianite_slab': 'eternal_starlight:radianite',
    'eternal_starlight:scarlet_slab': 'eternal_starlight:scarlet_planks',
    'eternal_starlight:springstone_brick_slab':
      'eternal_starlight:springstone_bricks',
    'eternal_starlight:springstone_slab': 'eternal_starlight:springstone',
    'eternal_starlight:stellagmite_slab': 'eternal_starlight:stellagmite',
    'eternal_starlight:thermal_springstone_brick_slab':
      'eternal_starlight:thermal_springstone_bricks',
    'eternal_starlight:thermal_springstone_slab':
      'eternal_starlight:thermal_springstone',
    'eternal_starlight:tooth_of_hunger_tile_slab':
      'eternal_starlight:tooth_of_hunger_tiles',
    'eternal_starlight:torreya_slab': 'eternal_starlight:torreya_planks',
    'eternal_starlight:torreya_tile_slab': 'eternal_starlight:torreya_tiles',
    'eternal_starlight:toxite_brick_slab': 'eternal_starlight:toxite_bricks',
    'eternal_starlight:toxite_slab': 'eternal_starlight:toxite',
    'eternal_starlight:twilight_sandstone_slab':
      'eternal_starlight:twilight_sandstone',
    'eternal_starlight:voidstone_brick_slab':
      'eternal_starlight:voidstone_bricks',
    'eternal_starlight:voidstone_slab': 'eternal_starlight:voidstone',
    'eternal_starlight:voidstone_tile_slab':
      'eternal_starlight:voidstone_tiles',
    'eternal_starlight:waxed_golem_steel_slab':
      'eternal_starlight:golem_steel_block',
    'eternal_starlight:waxed_golem_steel_tile_slab':
      'eternal_starlight:golem_steel_tiles',
    'farmersdelight:straw_bale_slab': 'farmersdelight:straw_bale',
    'framedblocks:framed_checkered_slab': 'framedblocks:framed_checkered_cube',
    'framedblocks:framed_slab': 'framedblocks:framed_cube',
    'framedblocks:framed_slab_edge': 'framedblocks:framed_slab',
    'framedblocks:framed_slope_slab': 'framedblocks:framed_slope',
    'goety:chorus_grass_block_slab': 'goety:chorus_grass_block',
    'goety:chorus_grass_slab': 'goety:chorus_growth',
    'goety:chorus_slab': 'goety:chorus_planks',
    'goety:chorus_wood_slab': 'goety:chorus_wood',
    'goety:cobbled_end_stone_slab': 'goety:cobbled_end_stone',
    'goety:cobbled_ominous_stone_slab': 'goety:cobbled_ominous_stone',
    'goety:cobbled_siltstone_slab': 'goety:cobbled_siltstone',
    'goety:compacted_pine_slab': 'goety:compacted_pine_planks',
    'goety:compacted_windswept_slab': 'goety:compacted_windswept_planks',
    'goety:corrupt_chorus_slab': 'goety:corrupt_chorus_planks',
    'goety:cracked_crag_pavement_slab': 'goety:cracked_crag_pavement',
    'goety:cracked_marble_slab': 'goety:cracked_marble',
    'goety:crag_brick_slab': 'goety:crag_bricks',
    'goety:crag_pavement_slab': 'goety:crag_pavement',
    'goety:crag_tile_slab': 'goety:crag_tiles',
    'goety:cragrocks_slab': 'goety:cragrocks',
    'goety:crypt_bricks_slab': 'goety:crypt_bricks',
    'goety:crypt_stone_polished_slab': 'goety:crypt_stone_polished',
    'goety:crypt_stone_slab': 'goety:crypt_stone',
    'goety:crypt_tiles_slab': 'goety:crypt_tiles',
    'goety:dark_dirt_slab': 'goety:dark_dirt',
    'goety:end_basalt_brick_slab': 'goety:end_basalt_bricks',
    'goety:end_basalt_slab': 'goety:end_basalt',
    'goety:end_dirt_slab': 'goety:end_dirt',
    'goety:end_mud_slab': 'goety:end_mud',
    'goety:end_rock_brick_slab': 'goety:end_rock_bricks',
    'goety:end_rock_slab': 'goety:end_rock',
    'goety:end_stone_slab': 'minecraft:end_stone',
    'goety:end_stone_tile_slab': 'goety:end_stone_tiles',
    'goety:haunted_slab': 'goety:haunted_planks',
    'goety:highrock_brick_slab': 'goety:highrock_bricks',
    'goety:highrock_slab': 'goety:highrock',
    'goety:indented_gold_slab': 'goety:indented_gold',
    'goety:jade_slab': 'goety:jade_tiles',
    'goety:marble_slab': 'goety:marble',
    'goety:mossy_cragrocks_heavy_slab': 'goety:mossy_cragrocks_heavy',
    'goety:mossy_cragrocks_slab': 'goety:mossy_cragrocks',
    'goety:mossy_cragrocks_slight_slab': 'goety:mossy_cragrocks_slight',
    'goety:ominous_stone_brick_slab': 'goety:ominous_stone_bricks',
    'goety:ominous_stone_pavement_slab': 'goety:ominous_stone_pavement',
    'goety:ominous_stone_pillar_slab': 'goety:ominous_stone_pillar',
    'goety:ominous_stone_slab': 'goety:ominous_stone',
    'goety:ominous_stone_tile_slab': 'goety:ominous_stone_tiles',
    'goety:pine_slab': 'goety:pine_planks',
    'goety:polished_dark_ominous_stone_slab':
      'goety:polished_dark_ominous_stone',
    'goety:polished_highrock_slab': 'goety:polished_highrock',
    'goety:polished_ominous_stone_slab': 'goety:polished_ominous_stone',
    'goety:red_moss_slab': 'goety:red_moss_block',
    'goety:rotten_slab': 'goety:rotten_planks',
    'goety:shade_bricks_slab': 'goety:shade_bricks',
    'goety:shade_stone_bricks_slab': 'goety:shade_stone_bricks',
    'goety:shade_stone_polished_slab': 'goety:shade_stone_polished',
    'goety:shade_stone_slab': 'goety:shade_stone',
    'goety:shade_tiles_slab': 'goety:shade_tiles',
    'goety:silt_highrock_slab': 'goety:silt_highrock',
    'goety:silt_jade_slab': 'goety:silt_jade_tiles',
    'goety:siltstone_brick_slab': 'goety:siltstone_bricks',
    'goety:siltstone_pavement_slab': 'goety:siltstone_pavement',
    'goety:siltstone_slab': 'goety:siltstone',
    'goety:siltstone_tile_slab': 'goety:siltstone_tiles',
    'goety:sky_wood_slab': 'goety:sky_wood_planks',
    'goety:slate_marble_slab': 'goety:slate_marble',
    'goety:smooth_end_stone_slab': 'goety:smooth_end_stone',
    'goety:smooth_marble_slab': 'goety:marble',
    'goety:smooth_siltstone_slab': 'goety:smooth_siltstone',
    'goety:snow_brick_slab': 'goety:snow_bricks',
    'goety:snowy_cobbled_siltstone_slab': 'goety:snowy_cobbled_siltstone',
    'goety:snowy_crag_brick_slab': 'goety:snowy_crag_bricks',
    'goety:snowy_highrock_brick_slab': 'goety:snowy_highrock_bricks',
    'goety:snowy_highrock_brick_slight_slab':
      'goety:snowy_highrock_bricks_slight',
    'goety:snowy_jade_slab': 'goety:snowy_jade_tiles',
    'goety:snowy_red_moss_heavy_slab': 'goety:snowy_red_moss_block_heavy',
    'goety:snowy_red_moss_slab': 'goety:snowy_red_moss_block',
    'goety:snowy_red_moss_slight_slab': 'goety:snowy_red_moss_block_slight',
    'goety:snowy_siltstone_brick_slab': 'goety:snowy_siltstone_bricks',
    'goety:snowy_siltstone_brick_slight_slab':
      'goety:snowy_siltstone_bricks_slight',
    'goety:steep_slab': 'goety:steep_planks',
    'goety:steep_wood_slab': 'goety:steep_wood',
    'goety:windswept_slab': 'goety:windswept_planks',
    'immersiveengineering:slab_alloybrick': 'immersiveengineering:alloybrick',
    'immersiveengineering:slab_alu_scaffolding_grate_top':
      'immersiveengineering:alu_scaffolding_grate_top',
    'immersiveengineering:slab_alu_scaffolding_standard':
      'immersiveengineering:alu_scaffolding_standard',
    'immersiveengineering:slab_alu_scaffolding_wooden_top':
      'immersiveengineering:alu_scaffolding_wooden_top',
    'immersiveengineering:slab_blastbrick': 'immersiveengineering:blastbrick',
    'immersiveengineering:slab_blastbrick_reinforced':
      'immersiveengineering:blastbrick_reinforced',
    'immersiveengineering:slab_clinker_brick':
      'immersiveengineering:clinker_brick',
    'immersiveengineering:slab_coke': 'immersiveengineering:coke',
    'immersiveengineering:slab_cokebrick': 'immersiveengineering:cokebrick',
    'immersiveengineering:slab_concrete': 'immersiveengineering:concrete',
    'immersiveengineering:slab_concrete_brick':
      'immersiveengineering:concrete_brick',
    'immersiveengineering:slab_concrete_leaded':
      'immersiveengineering:concrete_leaded',
    'immersiveengineering:slab_concrete_reinforced':
      'immersiveengineering:concrete_reinforced',
    'immersiveengineering:slab_concrete_reinforced_tile':
      'immersiveengineering:concrete_reinforced_tile',
    'immersiveengineering:slab_concrete_tile':
      'immersiveengineering:concrete_tile',
    'immersiveengineering:slab_hempcrete': 'immersiveengineering:hempcrete',
    'immersiveengineering:slab_hempcrete_brick':
      'immersiveengineering:hempcrete_brick',
    'immersiveengineering:slab_insulating_glass':
      'immersiveengineering:insulating_glass',
    'immersiveengineering:slab_sheetmetal_aluminum':
      'immersiveengineering:sheetmetal_aluminum',
    'immersiveengineering:slab_sheetmetal_colored_black':
      'immersiveengineering:sheetmetal_colored_black',
    'immersiveengineering:slab_sheetmetal_colored_blue':
      'immersiveengineering:sheetmetal_colored_blue',
    'immersiveengineering:slab_sheetmetal_colored_brown':
      'immersiveengineering:sheetmetal_colored_brown',
    'immersiveengineering:slab_sheetmetal_colored_cyan':
      'immersiveengineering:sheetmetal_colored_cyan',
    'immersiveengineering:slab_sheetmetal_colored_gray':
      'immersiveengineering:sheetmetal_colored_gray',
    'immersiveengineering:slab_sheetmetal_colored_green':
      'immersiveengineering:sheetmetal_colored_green',
    'immersiveengineering:slab_sheetmetal_colored_light_blue':
      'immersiveengineering:sheetmetal_colored_light_blue',
    'immersiveengineering:slab_sheetmetal_colored_light_gray':
      'immersiveengineering:sheetmetal_colored_light_gray',
    'immersiveengineering:slab_sheetmetal_colored_lime':
      'immersiveengineering:sheetmetal_colored_lime',
    'immersiveengineering:slab_sheetmetal_colored_magenta':
      'immersiveengineering:sheetmetal_colored_magenta',
    'immersiveengineering:slab_sheetmetal_colored_orange':
      'immersiveengineering:sheetmetal_colored_orange',
    'immersiveengineering:slab_sheetmetal_colored_pink':
      'immersiveengineering:sheetmetal_colored_pink',
    'immersiveengineering:slab_sheetmetal_colored_purple':
      'immersiveengineering:sheetmetal_colored_purple',
    'immersiveengineering:slab_sheetmetal_colored_red':
      'immersiveengineering:sheetmetal_colored_red',
    'immersiveengineering:slab_sheetmetal_colored_white':
      'immersiveengineering:sheetmetal_colored_white',
    'immersiveengineering:slab_sheetmetal_colored_yellow':
      'immersiveengineering:sheetmetal_colored_yellow',
    'immersiveengineering:slab_sheetmetal_constantan':
      'immersiveengineering:sheetmetal_constantan',
    'immersiveengineering:slab_sheetmetal_copper':
      'immersiveengineering:sheetmetal_copper',
    'immersiveengineering:slab_sheetmetal_electrum':
      'immersiveengineering:sheetmetal_electrum',
    'immersiveengineering:slab_sheetmetal_gold':
      'immersiveengineering:sheetmetal_gold',
    'immersiveengineering:slab_sheetmetal_iron':
      'immersiveengineering:sheetmetal_iron',
    'immersiveengineering:slab_sheetmetal_lead':
      'immersiveengineering:sheetmetal_lead',
    'immersiveengineering:slab_sheetmetal_nickel':
      'immersiveengineering:sheetmetal_nickel',
    'immersiveengineering:slab_sheetmetal_silver':
      'immersiveengineering:sheetmetal_silver',
    'immersiveengineering:slab_sheetmetal_steel':
      'immersiveengineering:sheetmetal_steel',
    'immersiveengineering:slab_sheetmetal_uranium':
      'immersiveengineering:sheetmetal_uranium',
    'immersiveengineering:slab_slag_brick': 'immersiveengineering:slag_brick',
    'immersiveengineering:slab_steel_scaffolding_grate_top':
      'immersiveengineering:steel_scaffolding_grate_top',
    'immersiveengineering:slab_steel_scaffolding_standard':
      'immersiveengineering:steel_scaffolding_standard',
    'immersiveengineering:slab_steel_scaffolding_wooden_top':
      'immersiveengineering:steel_scaffolding_wooden_top',
    'immersiveengineering:slab_storage_aluminum':
      'immersiveengineering:storage_aluminum',
    'immersiveengineering:slab_storage_constantan':
      'immersiveengineering:storage_constantan',
    'immersiveengineering:slab_storage_electrum':
      'immersiveengineering:storage_electrum',
    'immersiveengineering:slab_storage_lead':
      'immersiveengineering:storage_lead',
    'immersiveengineering:slab_storage_nickel':
      'immersiveengineering:storage_nickel',
    'immersiveengineering:slab_storage_silver':
      'immersiveengineering:storage_silver',
    'immersiveengineering:slab_storage_steel':
      'immersiveengineering:storage_steel',
    'immersiveengineering:slab_storage_uranium':
      'immersiveengineering:storage_uranium',
    'immersiveengineering:slab_treated_wood_horizontal':
      'immersiveengineering:treated_wood_horizontal',
    'immersiveengineering:slab_treated_wood_packaged':
      'immersiveengineering:treated_wood_packaged',
    'immersiveengineering:slab_treated_wood_vertical':
      'immersiveengineering:treated_wood_vertical',
    'immersivepetroleum:asphalt_slab': 'immersivepetroleum:asphalt',
    'integrateddynamics:crystalized_chorus_block_slab':
      'integrateddynamics:crystalized_chorus_block',
    'integrateddynamics:crystalized_chorus_brick_slab':
      'integrateddynamics:crystalized_chorus_brick',
    'integrateddynamics:crystalized_menril_block_slab':
      'integrateddynamics:crystalized_menril_block',
    'integrateddynamics:crystalized_menril_brick_slab':
      'integrateddynamics:crystalized_menril_brick',
    'integrateddynamics:menril_slab': 'integrateddynamics:menril_planks',
    'legendary_monsters:ancient_dripstone_brick_slab':
      'legendary_monsters:ancient_dripstone_bricks',
    'legendary_monsters:ancient_dripstone_tile_slab':
      'legendary_monsters:ancient_dripstone_tiles',
    'legendary_monsters:cobbled_enderstone_slab':
      'legendary_monsters:cobbled_enderstone',
    'legendary_monsters:enderstone_brick_slab':
      'legendary_monsters:enderstone_bricks',
    'legendary_monsters:enderstone_slab': 'legendary_monsters:enderstone',
    'legendary_monsters:smooth_enderstone_slab':
      'legendary_monsters:smooth_enderstone',
    'minecraft:acacia_slab': 'minecraft:acacia_planks',
    'minecraft:andesite_slab': 'minecraft:andesite',
    'minecraft:bamboo_mosaic_slab': 'minecraft:bamboo_mosaic',
    'minecraft:bamboo_slab': 'minecraft:bamboo_planks',
    'minecraft:birch_slab': 'minecraft:birch_planks',
    'minecraft:blackstone_slab': 'minecraft:blackstone',
    'minecraft:brick_slab': 'minecraft:bricks',
    'minecraft:cherry_slab': 'minecraft:cherry_planks',
    'minecraft:cobbled_deepslate_slab': 'minecraft:cobbled_deepslate',
    'minecraft:cobblestone_slab': 'minecraft:cobblestone',
    'minecraft:crimson_slab': 'minecraft:crimson_planks',
    'minecraft:cut_copper_slab': 'minecraft:cut_copper',
    'minecraft:cut_red_sandstone_slab': 'minecraft:cut_red_sandstone',
    'minecraft:cut_sandstone_slab': 'minecraft:cut_sandstone',
    'minecraft:dark_oak_slab': 'minecraft:dark_oak_planks',
    'minecraft:dark_prismarine_slab': 'minecraft:dark_prismarine',
    'minecraft:deepslate_brick_slab': 'minecraft:deepslate_bricks',
    'minecraft:deepslate_tile_slab': 'minecraft:deepslate_tiles',
    'minecraft:diorite_slab': 'minecraft:diorite',
    'minecraft:end_stone_brick_slab': 'minecraft:end_stone_bricks',
    'minecraft:exposed_cut_copper_slab': 'minecraft:exposed_cut_copper',
    'minecraft:granite_slab': 'minecraft:granite',
    'minecraft:jungle_slab': 'minecraft:jungle_planks',
    'minecraft:mangrove_slab': 'minecraft:mangrove_planks',
    'minecraft:mossy_cobblestone_slab': 'minecraft:mossy_cobblestone',
    'minecraft:mossy_stone_brick_slab': 'minecraft:mossy_stone_bricks',
    'minecraft:mud_brick_slab': 'minecraft:mud_bricks',
    'minecraft:nether_brick_slab': 'minecraft:nether_bricks',
    'minecraft:oak_slab': 'minecraft:oak_planks',
    'minecraft:oxidized_cut_copper_slab': 'minecraft:oxidized_cut_copper',
    'minecraft:polished_andesite_slab': 'minecraft:polished_andesite',
    'minecraft:polished_blackstone_brick_slab':
      'minecraft:polished_blackstone_bricks',
    'minecraft:polished_blackstone_slab': 'minecraft:polished_blackstone',
    'minecraft:polished_deepslate_slab': 'minecraft:polished_deepslate',
    'minecraft:polished_diorite_slab': 'minecraft:polished_diorite',
    'minecraft:polished_granite_slab': 'minecraft:polished_granite',
    'minecraft:polished_tuff_slab': 'minecraft:polished_tuff',
    'minecraft:prismarine_brick_slab': 'minecraft:prismarine_bricks',
    'minecraft:prismarine_slab': 'minecraft:prismarine',
    'minecraft:purpur_slab': 'minecraft:purpur_block',
    'minecraft:quartz_slab': 'minecraft:quartz_block',
    'minecraft:red_nether_brick_slab': 'minecraft:red_nether_bricks',
    'minecraft:red_sandstone_slab': 'minecraft:red_sandstone',
    'minecraft:sandstone_slab': 'minecraft:sandstone',
    'minecraft:smooth_quartz_slab': 'minecraft:smooth_quartz',
    'minecraft:smooth_red_sandstone_slab': 'minecraft:smooth_red_sandstone',
    'minecraft:smooth_sandstone_slab': 'minecraft:smooth_sandstone',
    'minecraft:smooth_stone_slab': 'minecraft:smooth_stone',
    'minecraft:spruce_slab': 'minecraft:spruce_planks',
    'minecraft:stone_brick_slab': 'minecraft:stone_bricks',
    'minecraft:stone_slab': 'minecraft:stone',
    'minecraft:tuff_brick_slab': 'minecraft:tuff_bricks',
    'minecraft:tuff_slab': 'minecraft:tuff',
    'minecraft:warped_slab': 'minecraft:warped_planks',
    'minecraft:waxed_cut_copper_slab': 'minecraft:cut_copper',
    'minecraft:waxed_exposed_cut_copper_slab': 'minecraft:exposed_cut_copper',
    'minecraft:waxed_oxidized_cut_copper_slab': 'minecraft:oxidized_cut_copper',
    'minecraft:waxed_weathered_cut_copper_slab':
      'minecraft:weathered_cut_copper',
    'minecraft:weathered_cut_copper_slab': 'minecraft:weathered_cut_copper',
    'mowziesmobs:painted_acacia_slab': 'mowziesmobs:painted_acacia',
    'naturalist:cut_shellstone_slab': 'naturalist:cut_shellstone',
    'naturalist:shellstone_brick_slab': 'naturalist:shellstone_bricks',
    'naturalist:shellstone_slab': 'naturalist:shellstone',
    'naturalist:smooth_shellstone_slab': 'naturalist:smooth_shellstone',
    'natures_spirit:aspen_slab': 'natures_spirit:aspen_planks',
    'natures_spirit:black_chalk_slab': 'natures_spirit:black_chalk',
    'natures_spirit:black_kaolin_brick_slab':
      'natures_spirit:black_kaolin_bricks',
    'natures_spirit:black_kaolin_slab': 'natures_spirit:black_kaolin',
    'natures_spirit:blue_chalk_slab': 'natures_spirit:blue_chalk',
    'natures_spirit:blue_kaolin_brick_slab':
      'natures_spirit:blue_kaolin_bricks',
    'natures_spirit:blue_kaolin_slab': 'natures_spirit:blue_kaolin',
    'natures_spirit:brown_chalk_slab': 'natures_spirit:brown_chalk',
    'natures_spirit:brown_kaolin_brick_slab':
      'natures_spirit:brown_kaolin_bricks',
    'natures_spirit:brown_kaolin_slab': 'natures_spirit:brown_kaolin',
    'natures_spirit:cedar_slab': 'natures_spirit:cedar_planks',
    'natures_spirit:chert_brick_slab': 'natures_spirit:chert_bricks',
    'natures_spirit:chert_slab': 'natures_spirit:chert',
    'natures_spirit:chert_tile_slab': 'natures_spirit:chert_tiles',
    'natures_spirit:cobbled_travertine_slab':
      'natures_spirit:cobbled_travertine',
    'natures_spirit:coconut_mosaic_slab': 'natures_spirit:coconut_mosaic',
    'natures_spirit:coconut_slab': 'natures_spirit:coconut_planks',
    'natures_spirit:coconut_thatch_slab': 'natures_spirit:coconut_thatch',
    'natures_spirit:cut_pink_sandstone_slab':
      'natures_spirit:cut_pink_sandstone',
    'natures_spirit:cyan_chalk_slab': 'natures_spirit:cyan_chalk',
    'natures_spirit:cyan_kaolin_brick_slab':
      'natures_spirit:cyan_kaolin_bricks',
    'natures_spirit:cyan_kaolin_slab': 'natures_spirit:cyan_kaolin',
    'natures_spirit:cypress_slab': 'natures_spirit:cypress_planks',
    'natures_spirit:evergreen_thatch_slab': 'natures_spirit:evergreen_thatch',
    'natures_spirit:fir_slab': 'natures_spirit:fir_planks',
    'natures_spirit:ghaf_slab': 'natures_spirit:ghaf_planks',
    'natures_spirit:gray_chalk_slab': 'natures_spirit:gray_chalk',
    'natures_spirit:gray_kaolin_brick_slab':
      'natures_spirit:gray_kaolin_bricks',
    'natures_spirit:gray_kaolin_slab': 'natures_spirit:gray_kaolin',
    'natures_spirit:green_chalk_slab': 'natures_spirit:green_chalk',
    'natures_spirit:green_kaolin_brick_slab':
      'natures_spirit:green_kaolin_bricks',
    'natures_spirit:green_kaolin_slab': 'natures_spirit:green_kaolin',
    'natures_spirit:joshua_mosaic_slab': 'natures_spirit:joshua_mosaic',
    'natures_spirit:joshua_slab': 'natures_spirit:joshua_planks',
    'natures_spirit:kaolin_brick_slab': 'natures_spirit:kaolin_bricks',
    'natures_spirit:kaolin_slab': 'natures_spirit:kaolin',
    'natures_spirit:larch_slab': 'natures_spirit:larch_planks',
    'natures_spirit:light_blue_chalk_slab': 'natures_spirit:light_blue_chalk',
    'natures_spirit:light_blue_kaolin_brick_slab':
      'natures_spirit:light_blue_kaolin_bricks',
    'natures_spirit:light_blue_kaolin_slab': 'natures_spirit:light_blue_kaolin',
    'natures_spirit:light_gray_chalk_slab': 'natures_spirit:light_gray_chalk',
    'natures_spirit:light_gray_kaolin_brick_slab':
      'natures_spirit:light_gray_kaolin_bricks',
    'natures_spirit:light_gray_kaolin_slab': 'natures_spirit:light_gray_kaolin',
    'natures_spirit:lime_chalk_slab': 'natures_spirit:lime_chalk',
    'natures_spirit:lime_kaolin_brick_slab':
      'natures_spirit:lime_kaolin_bricks',
    'natures_spirit:lime_kaolin_slab': 'natures_spirit:lime_kaolin',
    'natures_spirit:magenta_chalk_slab': 'natures_spirit:magenta_chalk',
    'natures_spirit:magenta_kaolin_brick_slab':
      'natures_spirit:magenta_kaolin_bricks',
    'natures_spirit:magenta_kaolin_slab': 'natures_spirit:magenta_kaolin',
    'natures_spirit:mahogany_mosaic_slab': 'natures_spirit:mahogany_mosaic',
    'natures_spirit:mahogany_slab': 'natures_spirit:mahogany_planks',
    'natures_spirit:maple_slab': 'natures_spirit:maple_planks',
    'natures_spirit:mossy_cobbled_travertine_slab':
      'natures_spirit:mossy_cobbled_travertine',
    'natures_spirit:mossy_travertine_brick_slab':
      'natures_spirit:mossy_travertine_bricks',
    'natures_spirit:olive_slab': 'natures_spirit:olive_planks',
    'natures_spirit:orange_chalk_slab': 'natures_spirit:orange_chalk',
    'natures_spirit:orange_kaolin_brick_slab':
      'natures_spirit:orange_kaolin_bricks',
    'natures_spirit:orange_kaolin_slab': 'natures_spirit:orange_kaolin',
    'natures_spirit:palo_verde_slab': 'natures_spirit:palo_verde_planks',
    'natures_spirit:pink_chalk_slab': 'natures_spirit:pink_chalk',
    'natures_spirit:pink_kaolin_brick_slab':
      'natures_spirit:pink_kaolin_bricks',
    'natures_spirit:pink_kaolin_slab': 'natures_spirit:pink_kaolin',
    'natures_spirit:pink_sandstone_slab': 'natures_spirit:pink_sandstone',
    'natures_spirit:polished_chert_slab': 'natures_spirit:polished_chert',
    'natures_spirit:polished_travertine_slab':
      'natures_spirit:polished_travertine',
    'natures_spirit:purple_chalk_slab': 'natures_spirit:purple_chalk',
    'natures_spirit:purple_kaolin_brick_slab':
      'natures_spirit:purple_kaolin_bricks',
    'natures_spirit:purple_kaolin_slab': 'natures_spirit:purple_kaolin',
    'natures_spirit:red_chalk_slab': 'natures_spirit:red_chalk',
    'natures_spirit:red_kaolin_brick_slab': 'natures_spirit:red_kaolin_bricks',
    'natures_spirit:red_kaolin_slab': 'natures_spirit:red_kaolin',
    'natures_spirit:redwood_slab': 'natures_spirit:redwood_planks',
    'natures_spirit:saxaul_slab': 'natures_spirit:saxaul_planks',
    'natures_spirit:smooth_pink_sandstone_slab':
      'natures_spirit:smooth_pink_sandstone',
    'natures_spirit:sugi_mosaic_slab': 'natures_spirit:sugi_mosaic',
    'natures_spirit:sugi_slab': 'natures_spirit:sugi_planks',
    'natures_spirit:travertine_brick_slab': 'natures_spirit:travertine_bricks',
    'natures_spirit:travertine_slab': 'natures_spirit:travertine',
    'natures_spirit:travertine_tile_slab': 'natures_spirit:travertine_tiles',
    'natures_spirit:white_chalk_slab': 'natures_spirit:white_chalk',
    'natures_spirit:white_kaolin_brick_slab':
      'natures_spirit:white_kaolin_bricks',
    'natures_spirit:white_kaolin_slab': 'natures_spirit:white_kaolin',
    'natures_spirit:willow_slab': 'natures_spirit:willow_planks',
    'natures_spirit:wisteria_mosaic_slab': 'natures_spirit:wisteria_mosaic',
    'natures_spirit:wisteria_slab': 'natures_spirit:wisteria_planks',
    'natures_spirit:xeric_thatch_slab': 'natures_spirit:xeric_thatch',
    'natures_spirit:yellow_chalk_slab': 'natures_spirit:yellow_chalk',
    'natures_spirit:yellow_kaolin_brick_slab':
      'natures_spirit:yellow_kaolin_bricks',
    'natures_spirit:yellow_kaolin_slab': 'natures_spirit:yellow_kaolin',
    'oritech:carbon_plating_slab': 'oritech:carbon_plating_block',
    'oritech:iron_plating_slab': 'oritech:iron_plating_block',
    'oritech:machine_plating_slab': 'oritech:machine_plating_block',
    'oritech:nickel_plating_slab': 'oritech:nickel_plating_block',
    'pneumaticcraft:compressed_brick_slab': 'pneumaticcraft:compressed_bricks',
    'pneumaticcraft:compressed_stone_slab': 'pneumaticcraft:compressed_stone',
    'pneumaticcraft:reinforced_brick_slab': 'pneumaticcraft:reinforced_bricks',
    'pneumaticcraft:reinforced_stone_slab': 'pneumaticcraft:reinforced_stone',
    'thaumaturge:slab_ancient': 'thaumaturge:stone_ancient',
    'thaumaturge:slab_ancient_rock': 'thaumaturge:stone_ancient_rock',
    'thaumaturge:slab_ancient_tile': 'thaumaturge:stone_ancient_tile',
    'thaumaturge:slab_arcane_brick': 'thaumaturge:stone_arcane_brick',
    'thaumaturge:slab_arcane_stone': 'thaumaturge:stone_arcane',
    'thaumaturge:slab_eldritch': 'thaumaturge:stone_eldritch_tile',
    'thaumaturge:slab_eldritch_rock': 'thaumaturge:eldritch_rock',
    'thaumaturge:slab_eldritch_stone': 'thaumaturge:eldritch_stone',
    'thaumaturge:slab_greatwood': 'thaumaturge:plank_greatwood',
    'thaumaturge:slab_silverwood': 'thaumaturge:plank_silverwood',
    'totemic:cedar_slab': 'totemic:cedar_planks',
    'twilightforest:aurora_slab': 'twilightforest:aurora_block',
    'twilightforest:canopy_slab': 'twilightforest:canopy_planks',
    'twilightforest:dark_slab': 'twilightforest:dark_planks',
    'twilightforest:mangrove_slab': 'twilightforest:mangrove_planks',
    'twilightforest:mining_slab': 'twilightforest:mining_planks',
    'twilightforest:sorting_slab': 'twilightforest:sorting_planks',
    'twilightforest:time_slab': 'twilightforest:time_planks',
    'twilightforest:transformation_slab':
      'twilightforest:transformation_planks',
    'twilightforest:twilight_oak_slab': 'twilightforest:twilight_oak_planks',
    'undergarden:ancient_root_slab': 'undergarden:ancient_root_planks',
    'undergarden:cloggrum_tile_slab': 'undergarden:cloggrum_tiles',
    'undergarden:depthrock_brick_slab': 'undergarden:depthrock_bricks',
    'undergarden:depthrock_slab': 'undergarden:depthrock',
    'undergarden:depthrock_tile_slab': 'undergarden:depthrock_tiles',
    'undergarden:dreadrock_brick_slab': 'undergarden:dreadrock_bricks',
    'undergarden:dreadrock_slab': 'undergarden:dreadrock',
    'undergarden:grongle_slab': 'undergarden:grongle_planks',
    'undergarden:polished_depthrock_slab': 'undergarden:polished_depthrock',
    'undergarden:shiverstone_brick_slab': 'undergarden:shiverstone_bricks',
    'undergarden:shiverstone_slab': 'undergarden:shiverstone',
    'undergarden:smogstem_slab': 'undergarden:smogstem_planks',
    'undergarden:tremblecrust_brick_slab': 'undergarden:tremblecrust_bricks',
    'undergarden:tremblecrust_slab': 'undergarden:tremblecrust',
    'undergarden:wigglewood_slab': 'undergarden:wigglewood_planks',
    'witchery:alder_slab': 'witchery:alder_planks',
    'witchery:hawthorn_slab': 'witchery:hawthorn_planks',
    'witchery:rowan_slab': 'witchery:rowan_planks',
    'ytech:terracotta_brick_slab': 'ytech:terracotta_bricks',
    'ytech:thatch_slab': 'ytech:thatch',
    'yungscavebiomes:ancient_sandstone_slab':
      'yungscavebiomes:ancient_sandstone',
    'yungscavebiomes:cut_ancient_sandstone_slab':
      'yungscavebiomes:cut_ancient_sandstone',
    'yungscavebiomes:smooth_ancient_sandstone_slab':
      'yungscavebiomes:smooth_ancient_sandstone'
  }

  Object.keys(slabs).forEach(slab => {
    let block = slabs[slab]

    if (!Item.exists(slab)) return
    if (!Item.exists(block)) return

    let recipeId =
      'decursio_companion:slabs_to_blocks/' + slab.replace(':', '/')
    e.shapeless(block, [slab, slab]).id(recipeId)
  })
})
