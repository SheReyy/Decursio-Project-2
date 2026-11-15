// kubejsstudio recipes; re-apply merges by recipe id
ServerEvents.generateData('after_mods', event => {
    event.json('decursio_companion:recipe/weave_cloth_from_canvas', { type: 'firstworks:loom_weaving', ingredient: { item: 'farmersdelight:canvas' }, result: { id: 'firstworks:cloth' }, input_count: 4, strokes: 4 })
    event.json('decursio_companion:recipe/caminite_brick', { type: 'minecraft:smelting', category: 'misc', ingredient: { item: 'embers:unfired_caminite_brick' }, result: { id: 'embers:caminite_brick' }, experience: 0.1, cookingtime: 200 })
    event.json('decursio_companion:recipe/brick', { type: 'minecraft:smelting', category: 'misc', ingredient: { item: 'firstworks:unfired_clay_brick' }, result: { id: 'minecraft:brick' }, experience: 0.3, cookingtime: 200 })
    event.json('decursio_companion:recipe/amphora_smelting', {"type":"minecraft:smelting","ingredient":{"item":"ytech:unfired_amphora"},"result":{"id":"ytech:amphora"},"experience":0.1,"cookingtime":200})
    event.json('decursio_companion:recipe/crucible_smelting', {"type":"minecraft:smelting","ingredient":{"item":"firstworks:unfired_crucible"},"result":{"id":"firstworks:crucible"},"experience":0.1,"cookingtime":200})
})
ServerEvents.recipes(event => {
    event.remove({ id: 'firstworks:refractory_clay' })
    event.remove({ id: 'firstworks:flint_sword' })
    event.remove({ id: 'firstworks:flint_shovel' })
    event.remove({ id: 'firstworks:flint_pickaxe' })
    event.remove({ id: 'firstworks:flint_hoe' })
    event.remove({ id: 'firstworks:flint_axe' })
    event.remove({ id: 'firstworks:bone_sword' })
    event.remove({ id: 'firstworks:bone_shovel' })
    event.remove({ id: 'firstworks:bone_pickaxe' })
    event.remove({ id: 'firstworks:bone_knife' })
    event.remove({ id: 'firstworks:bone_hoe' })
    event.remove({ id: 'firstworks:bone_axe' })
    event.remove({ id: 'totemic:leather_from_hide' })
    event.remove({ id: 'philosopherstone:leather_to_rabbit' })
    event.remove({ id: 'firstworks:copper_ingot_from_nugget' })
    event.remove({ id: 'firstworks:copper_ingot_from_raw_ore' })
    event.remove({ id: 'firstworks:bronze_ingot_from_raw_ore' })
    event.remove({ id: 'firstworks:crucible_furnace' })
    event.remove({ id: 'emendatusenigmatica:dust/from_ore/ruby' })
    event.remove({ id: 'thaumaturge:plate_thaumium' })
    event.remove({ id: 'ytech:golden_plate' })
    event.remove({ id: 'ytech:tin_plate' })
    event.remove({ id: 'ytech:copper_plate' })
    event.remove({ id: 'ytech:lead_plate' })
    event.remove({ id: 'ytech:bronze_plate' })
    event.remove({ id: 'ytech:iron_plate' })
    event.remove({ id: 'thaumaturge:plate_iron' })
    event.remove({ id: 'thaumaturge:plate_brass' })
    event.remove({ id: 'immersiveengineering:crafting/coke_from_slab' })
    event.remove({ id: 'immersiveengineering:crafting/coke_to_slab' })
    event.remove({ id: 'firstworks:hafting_compound' })
    event.remove({ id: 'firstworks:resin_tap' })
    event.remove({ id: 'firstworks:fire_clay_bucket' })
    event.remove({ id: 'firstworks:fire_starter' })
    event.remove({ id: 'firstworks:crude_cordage' })
    event.remove({ id: 'firstworks:wheel_tuyere' })
    event.remove({ id: 'firstworks:stone_hammer' })
    event.remove({ id: 'firstworks:smelt_tuyere' })
    event.remove({ id: 'firstworks:smelt_refractory_brick' })
    event.remove({ id: 'firstworks:smelt_crucible' })
    event.remove({ id: 'firstworks:smelt_casting_mold' })
    event.remove({ id: 'firstworks:smelt_anneal_copper' })
    event.remove({ id: 'firstworks:rope' })
    event.remove({ id: 'firstworks:red_dye_from_ochre' })
    event.remove({ id: 'firstworks:quern_ochre' })
    event.remove({ id: 'firstworks:quern_grog' })
    event.remove({ id: 'firstworks:plaster_from_block' })
    event.remove({ id: 'firstworks:plaster_block' })
    event.remove({ id: 'firstworks:plaster' })
    event.remove({ id: 'firstworks:kiln' })
    event.remove({ id: 'firstworks:grind_ochre' })
    event.remove({ id: 'firstworks:grind_grog' })
    event.remove({ id: 'firstworks:grind_charcoal' })
    event.remove({ id: 'firstworks:furnace_cast_copper' })
    event.remove({ id: 'firstworks:field_guide' })
    event.remove({ id: 'firstworks:dough_from_clay_water' })
    event.remove({ id: 'firstworks:copper_knife' })
    event.remove({ id: 'firstworks:copper_fasteners' })
    event.remove({ id: 'firstworks:flint_knife' })
    event.remove({ id: 'firstworks:anvil_work_copper' })
    event.remove({ id: 'firstworks:smelt_lime' })
    event.remove({ id: 'firstworks:mortar_and_pestle' })
    event.remove({ id: 'firstworks:mortar_and_pestle_cobblestone' })
    event.remove({ id: 'firstworks:spin_twine' })
    event.remove({ id: 'firstworks:ret_plant_fibre' })
    event.remove({ id: 'firstworks:heavy_leather' })
    event.remove({ id: 'embers:lead_pickaxe' })
    event.remove({ id: 'embers:lead_pickaxe_blasting' })
    event.remove({ id: 'embers:lead_pickaxe_smelting' })
    event.remove({ id: 'embers:silver_pickaxe' })
    event.remove({ id: 'embers:silver_pickaxe_blasting' })
    event.remove({ id: 'embers:silver_pickaxe_smelting' })
    event.remove({ id: 'firstworks:leather_from_tannin_soaked_hide' })
    event.remove({ id: 'mowziesmobs:thatch_block' })
    event.remove({ id: 'ytech:thatch_stairs' })
    event.remove({ id: 'ytech:thatch_slab' })
    event.remove({ id: 'ytech:thatch' })
    event.remove({ id: 'firstworks:mold_unfired_refractory_brick' })
    event.remove({ id: 'firstworks:wheel_casting_mold' })
    event.remove({ id: 'firstworks:wheel_crucible' })
    event.remove({ id: 'firstworks:tan_scraped_hide' })
    event.remove({ id: 'firstworks:brew_tannin_solution' })
    event.remove({ id: 'firstworks:quern' })
    event.remove({ id: 'ytech:primitive_smelter' })
    event.remove({ id: 'ytech:stonecutter' })
    event.remove({ id: 'ytech:spruce_tanning_rack' })
    event.remove({ id: 'ytech:spruce_drying_rack' })
    event.remove({ id: 'ytech:smoker' })
    event.remove({ id: 'ytech:smithing_table' })
    event.remove({ id: 'ytech:primitive_alloy_smelter' })
    event.remove({ id: 'ytech:oak_tanning_rack' })
    event.remove({ id: 'ytech:oak_drying_rack' })
    event.remove({ id: 'ytech:millstone' })
    event.remove({ id: 'ytech:mangrove_tanning_rack' })
    event.remove({ id: 'ytech:mangrove_drying_rack' })
    event.remove({ id: 'ytech:loom' })
    event.remove({ id: 'ytech:jungle_tanning_rack' })
    event.remove({ id: 'ytech:jungle_drying_rack' })
    event.remove({ id: 'ytech:grindstone' })
    event.remove({ id: 'ytech:furnace' })
    event.remove({ id: 'ytech:fletching_table' })
    event.remove({ id: 'ytech:dark_oak_tanning_rack' })
    event.remove({ id: 'ytech:dark_oak_drying_rack' })
    event.remove({ id: 'ytech:crafting_table' })
    event.remove({ id: 'ytech:chest' })
    event.remove({ id: 'ytech:cherry_tanning_rack' })
    event.remove({ id: 'ytech:cherry_drying_rack' })
    event.remove({ id: 'ytech:cartography_table' })
    event.remove({ id: 'ytech:bronze_anvil' })
    event.remove({ id: 'ytech:birch_tanning_rack' })
    event.remove({ id: 'ytech:birch_drying_rack' })
    event.remove({ id: 'ytech:barrel' })
    event.remove({ id: 'ytech:acacia_tanning_rack' })
    event.remove({ id: 'ytech:acacia_drying_rack' })
    event.remove({ id: 'firstworks:bellows' })
    event.remove({ id: 'ytech:unfired_amphora' })
    event.remove({ id: 'ytech:stone_hammer' })
    event.remove({ id: 'emendatusenigmatica:rod/from_ingot/copper' })
    event.remove({ id: 'emendatusenigmatica:gear/from_ingot/copper' })
    event.remove({ id: 'firstworks:basket' })
    event.remove({ id: 'embers:copper_ingot_to_nugget' })
    event.remove({ id: 'embers:copper_nugget_to_ingot' })
    event.remove({ id: 'immersiveengineering:crafting/copper_ingot_to_nugget_copper' })
    event.remove({ id: 'immersiveengineering:crafting/nugget_copper_to_copper_ingot' })
    event.remove({ id: 'modern_industrialization:materials/copper/craft/ingot_from_nugget' })
    event.remove({ id: 'pneumaticcraft:copper_ingot_from_nugget' })
    event.remove({ id: 'twilightforest:copper_ingot_to_nuggets' })
    event.remove({ id: 'twilightforest:copper_nuggets_to_ingot' })
    event.remove({ id: 'ytech:golden_shears' })
    event.remove({ id: 'ytech:lead_shears' })
    event.remove({ id: 'ytech:tin_shears' })
    event.remove({ id: 'ytech:bronze_shears' })
    event.remove({ id: 'ytech:copper_shears' })
    event.remove({ id: 'minecraft:shears' })
    event.remove({ id: 'ytech:grass_bed' })
    event.remove({ id: 'decursio_companion:charcoal_block' })
    event.remove({ id: 'ytech:basket' })
    event.remove({ id: 'ytech:beeswax' })
    event.remove({ id: 'ytech:brick_mold' })
    event.remove({ id: 'ytech:bone_needle' })
    event.remove({ id: 'ytech:clay_bucket_from_smelting' })
    event.remove({ id: 'ytech:unfired_clay_bucket' })
    event.remove({ id: 'ytech:cooked_venison_using_campfire' })
    event.remove({ id: 'ytech:divining_rod' })
    event.remove({ id: 'ytech:flour' })
    event.remove({ id: 'ytech:flour_from_milling' })
    event.remove({ id: 'ytech:grass_twine' })
    event.remove({ id: 'ytech:iron_bloom' })
    event.remove({ id: 'ytech:leather_strips' })
    event.remove({ id: 'ytech:sharp_flint' })
    event.remove({ id: 'ytech:unfired_brick' })
    event.remove({ id: 'ytech:unlit_torch' })
    event.remove({ id: 'ytech:unfired_decoration_pot' })
    event.remove({ id: 'ytech:unfired_flower_pot' })
    event.remove({ id: 'ytech:fire_pit' })
    event.remove({ id: 'ytech:potters_wheel' })
    event.remove({ id: 'ytech:reinforced_bricks' })
    event.remove({ id: 'ytech:reinforced_brick_chimney' })
    event.remove({ id: 'ytech:strainer' })
    event.remove({ id: 'ytech:tool_rack' })
    event.remove({ id: 'ytech:well_pulley' })
    event.remove({ id: 'ytech:wooden_box' })
    event.remove({ id: 'ytech:chlorite_bracelet' })
    event.remove({ id: 'ytech:lion_man' })
    event.remove({ id: 'ytech:shell_beads' })
    event.remove({ id: 'ytech:venus_of_hohle_fels' })
    event.remove({ id: 'ytech:wild_horse' })
    event.remove({ id: 'ytech:axe_head_clay_mold_from_smelting' })
    event.remove({ id: 'ytech:axe_head_sand_mold' })
    event.remove({ id: 'ytech:bronze_axe_head_part_from_mold' })
    event.remove({ id: 'ytech:bronze_hammer_head_part_from_mold' })
    event.remove({ id: 'ytech:bronze_pickaxe_head_part_from_mold' })
    event.remove({ id: 'ytech:bronze_sword_blade_part_from_mold' })
    event.remove({ id: 'ytech:copper_axe_head_part_from_mold' })
    event.remove({ id: 'ytech:copper_hammer_head_part_from_mold' })
    event.remove({ id: 'ytech:copper_pickaxe_head_part_from_mold' })
    event.remove({ id: 'ytech:copper_sword_blade_part_from_mold' })
    event.remove({ id: 'ytech:gold_axe_head_part_from_mold' })
    event.remove({ id: 'ytech:gold_hammer_head_part_from_mold' })
    event.remove({ id: 'ytech:gold_pickaxe_head_part_from_mold' })
    event.remove({ id: 'ytech:gold_sword_blade_part_from_mold' })
    event.remove({ id: 'ytech:hammer_head_clay_mold_from_smelting' })
    event.remove({ id: 'ytech:hammer_head_sand_mold' })
    event.remove({ id: 'ytech:ingot_clay_mold_from_smelting' })
    event.remove({ id: 'ytech:ingot_sand_mold' })
    event.remove({ id: 'ytech:lead_axe_head_part_from_mold' })
    event.remove({ id: 'ytech:lead_hammer_head_part_from_mold' })
    event.remove({ id: 'ytech:lead_pickaxe_head_part_from_mold' })
    event.remove({ id: 'ytech:lead_sword_blade_part_from_mold' })
    event.remove({ id: 'ytech:pickaxe_head_clay_mold_from_smelting' })
    event.remove({ id: 'ytech:pickaxe_head_sand_mold' })
    event.remove({ id: 'ytech:sword_blade_clay_mold_from_smelting' })
    event.remove({ id: 'ytech:sword_blade_sand_mold' })
    event.remove({ id: 'ytech:tin_axe_head_part_from_mold' })
    event.remove({ id: 'ytech:tin_hammer_head_part_from_mold' })
    event.remove({ id: 'ytech:tin_pickaxe_head_part_from_mold' })
    event.remove({ id: 'ytech:tin_sword_blade_part_from_mold' })
    event.remove({ id: 'ytech:unfired_axe_head_mold' })
    event.remove({ id: 'ytech:unfired_hammer_head_mold' })
    event.remove({ id: 'ytech:unfired_ingot_mold' })
    event.remove({ id: 'ytech:unfired_pickaxe_head_mold' })
    event.remove({ id: 'ytech:unfired_sword_blade_mold' })
    event.remove({ id: 'ytech:copper_arrow' })
    event.remove({ id: 'ytech:iron_arrow' })
    event.remove({ id: 'ytech:bronze_arrow' })
    event.remove({ id: 'ytech:copper_axe' })
    event.remove({ id: 'ytech:lead_axe' })
    event.remove({ id: 'ytech:tin_axe' })
    event.remove({ id: 'ytech:bronze_axe' })
    event.remove({ id: 'ytech:flint_axe' })
    event.remove({ id: 'ytech:copper_bolt' })
    event.remove({ id: 'ytech:golden_bolt' })
    event.remove({ id: 'ytech:iron_bolt' })
    event.remove({ id: 'ytech:lead_bolt' })
    event.remove({ id: 'ytech:tin_bolt' })
    event.remove({ id: 'ytech:bronze_bolt' })
    event.remove({ id: 'ytech:wooden_bolt_using_saw' })
    event.remove({ id: 'ytech:copper_boots' })
    event.remove({ id: 'ytech:bronze_boots' })
    event.remove({ id: 'ytech:copper_chestplate' })
    event.remove({ id: 'ytech:bronze_chestplate' })
    event.remove({ id: 'ytech:crushed_copper' })
    event.remove({ id: 'ytech:crushed_gold' })
    event.remove({ id: 'ytech:crushed_iron' })
    event.remove({ id: 'ytech:crushed_cassiterite' })
    event.remove({ id: 'ytech:crushed_galena' })
    event.remove({ id: 'ytech:copper_file' })
    event.remove({ id: 'ytech:golden_file' })
    event.remove({ id: 'ytech:iron_file' })
    event.remove({ id: 'ytech:lead_file' })
    event.remove({ id: 'ytech:tin_file' })
    event.remove({ id: 'ytech:bronze_file' })
    event.remove({ id: 'ytech:copper_hammer' })
    event.remove({ id: 'ytech:golden_hammer' })
    event.remove({ id: 'ytech:iron_hammer' })
    event.remove({ id: 'ytech:lead_hammer' })
    event.remove({ id: 'ytech:tin_hammer' })
    event.remove({ id: 'ytech:bronze_hammer' })
    event.remove({ id: 'ytech:copper_helmet' })
    event.remove({ id: 'ytech:bronze_helmet' })
    event.remove({ id: 'ytech:copper_hoe' })
    event.remove({ id: 'ytech:lead_hoe' })
    event.remove({ id: 'ytech:tin_hoe' })
    event.remove({ id: 'ytech:bronze_hoe' })
    event.remove({ id: 'ytech:copper_knife' })
    event.remove({ id: 'ytech:golden_knife' })
    event.remove({ id: 'ytech:iron_knife' })
    event.remove({ id: 'ytech:lead_knife' })
    event.remove({ id: 'ytech:tin_knife' })
    event.remove({ id: 'ytech:bronze_knife' })
    event.remove({ id: 'ytech:flint_knife' })
    event.remove({ id: 'ytech:copper_leggings' })
    event.remove({ id: 'ytech:bronze_leggings' })
    event.remove({ id: 'ytech:twine_mesh' })
    event.remove({ id: 'ytech:copper_mortar_and_pestle' })
    event.remove({ id: 'ytech:golden_mortar_and_pestle' })
    event.remove({ id: 'ytech:iron_mortar_and_pestle' })
    event.remove({ id: 'ytech:lead_mortar_and_pestle' })
    event.remove({ id: 'ytech:tin_mortar_and_pestle' })
    event.remove({ id: 'ytech:bronze_mortar_and_pestle' })
    event.remove({ id: 'ytech:stone_mortar_and_pestle' })
    event.remove({ id: 'ytech:copper_pickaxe' })
    event.remove({ id: 'ytech:lead_pickaxe' })
    event.remove({ id: 'ytech:tin_pickaxe' })
    event.remove({ id: 'ytech:bronze_pickaxe' })
    event.remove({ id: 'ytech:antler_pickaxe' })
    event.remove({ id: 'ytech:bronze_plate_from_hammering' })
    event.remove({ id: 'ytech:copper_plate_from_hammering' })
    event.remove({ id: 'ytech:golden_plate_from_hammering' })
    event.remove({ id: 'ytech:iron_ingot' })
    event.remove({ id: 'ytech:iron_plate_from_hammering' })
    event.remove({ id: 'ytech:lead_plate_from_hammering' })
    event.remove({ id: 'ytech:tin_plate_from_hammering' })
    event.remove({ id: 'ytech:wooden_plate_using_saw' })
    event.remove({ id: 'ytech:wooden_plate_using_axe' })
    event.remove({ id: 'ytech:raw_cassiterite' })
    event.remove({ id: 'ytech:raw_cassiterite_block' })
    event.remove({ id: 'ytech:raw_galena' })
    event.remove({ id: 'ytech:raw_galena_block' })
    event.remove({ id: 'ytech:copper_rod' })
    event.remove({ id: 'ytech:golden_rod' })
    event.remove({ id: 'ytech:iron_rod' })
    event.remove({ id: 'ytech:lead_rod' })
    event.remove({ id: 'ytech:tin_rod' })
    event.remove({ id: 'ytech:bronze_rod' })
    event.remove({ id: 'ytech:copper_saw' })
    event.remove({ id: 'ytech:golden_saw' })
    event.remove({ id: 'ytech:iron_saw' })
    event.remove({ id: 'ytech:lead_saw' })
    event.remove({ id: 'ytech:tin_saw' })
    event.remove({ id: 'ytech:bronze_saw' })
    event.remove({ id: 'ytech:iron_saw_blade' })
    event.remove({ id: 'ytech:copper_shovel' })
    event.remove({ id: 'ytech:lead_shovel' })
    event.remove({ id: 'ytech:tin_shovel' })
    event.remove({ id: 'ytech:bronze_shovel' })
    event.remove({ id: 'ytech:iron_spear' })
    event.remove({ id: 'ytech:copper_spear' })
    event.remove({ id: 'ytech:bronze_spear' })
    event.remove({ id: 'ytech:flint_spear' })
    event.remove({ id: 'ytech:copper_sword' })
    event.remove({ id: 'ytech:lead_sword' })
    event.remove({ id: 'ytech:tin_sword' })
    event.remove({ id: 'ytech:bronze_sword' })
    event.remove({ id: 'ytech:axe_head_pattern' })
    event.remove({ id: 'ytech:hammer_head_pattern' })
    event.remove({ id: 'ytech:ingot_pattern' })
    event.remove({ id: 'ytech:pickaxe_head_pattern' })
    event.remove({ id: 'ytech:sword_blade_pattern' })
    event.remove({ id: 'primitive_crafting:primitive_crafting/oak_slab' })
    event.remove({ id: 'primitive_crafting:primitive_crafting/oak_stairs' })
    event.remove({ id: 'minecraft:packed_mud' })
    event.remove({ id: 'ytech:terracotta_bricks' })
    event.remove({ id: 'farmersdelight:rope' })
    event.remove({ id: 'immersiveengineering:crafting/string' })
    event.remove({ id: 'eternal_starlight:black_bed' })
    event.remove({ id: 'eternal_starlight:blue_bed' })
    event.remove({ id: 'eternal_starlight:brown_bed' })
    event.remove({ id: 'eternal_starlight:cyan_bed' })
    event.remove({ id: 'eternal_starlight:gray_bed' })
    event.remove({ id: 'eternal_starlight:green_bed' })
    event.remove({ id: 'eternal_starlight:light_blue_bed' })
    event.remove({ id: 'eternal_starlight:light_gray_bed' })
    event.remove({ id: 'eternal_starlight:lime_bed' })
    event.remove({ id: 'eternal_starlight:magenta_bed' })
    event.remove({ id: 'eternal_starlight:orange_bed' })
    event.remove({ id: 'eternal_starlight:pink_bed' })
    event.remove({ id: 'eternal_starlight:purple_bed' })
    event.remove({ id: 'eternal_starlight:red_bed' })
    event.remove({ id: 'eternal_starlight:white_bed' })
    event.remove({ id: 'eternal_starlight:yellow_bed' })
    event.remove({ id: 'firstworks:weave_cloth_from_string' })
    event.remove({ id: 'firstworks:wash_raw_fleece' })
    event.remove({ id: 'firstworks:wool_block' })
    event.remove({ id: 'firstworks:textile_bed' })
    event.remove({ id: 'firstworks:hand_spindle' })
    event.remove({ id: 'minecraft:golden_pickaxe' })
    event.remove({ id: 'minecraft:iron_pickaxe' })
    event.remove({ id: 'forcecraft:transmutation/diamond_from_pickaxe' })
    event.remove({ id: 'ytech:oak_planks' })
    event.remove({ id: 'ytech:spruce_planks' })
    event.remove({ id: 'ytech:birch_planks' })
    event.remove({ id: 'ytech:jungle_planks' })
    event.remove({ id: 'ytech:acacia_planks' })
    event.remove({ id: 'ytech:dark_oak_planks' })
    event.remove({ id: 'ytech:mangrove_planks' })
    event.remove({ id: 'ytech:cherry_planks' })
    event.remove({ id: 'ytech:bamboo_planks' })
    event.remove({ id: 'ytech:crimson_planks' })
    event.remove({ id: 'ytech:warped_planks' })
    event.remove({ id: 'ytech:crafting_workspace' })
    event.remove({ id: 'horsepowered:crafting/flint_and_tinder' })
    event.remove({ id: 'embers:caminite_brick' })
    event.remove({ id: 'minecraft:crafting_table' })
    event.remove({ id: 'twilightforest:wood/acacia_drying_rack' })
    event.remove({ id: 'twilightforest:wood/bamboo_drying_rack' })
    event.remove({ id: 'twilightforest:wood/birch_drying_rack' })
    event.remove({ id: 'twilightforest:wood/canopy_drying_rack' })
    event.remove({ id: 'twilightforest:wood/cherry_drying_rack' })
    event.remove({ id: 'twilightforest:wood/crimson_drying_rack' })
    event.remove({ id: 'twilightforest:wood/dark_drying_rack' })
    event.remove({ id: 'twilightforest:wood/dark_oak_drying_rack' })
    event.remove({ id: 'twilightforest:wood/jungle_drying_rack' })
    event.remove({ id: 'twilightforest:wood/mangrove_drying_rack' })
    event.remove({ id: 'twilightforest:wood/mining_drying_rack' })
    event.remove({ id: 'twilightforest:wood/oak_drying_rack' })
    event.remove({ id: 'twilightforest:wood/sorting_drying_rack' })
    event.remove({ id: 'twilightforest:wood/spruce_drying_rack' })
    event.remove({ id: 'twilightforest:wood/time_drying_rack' })
    event.remove({ id: 'twilightforest:wood/transformation_drying_rack' })
    event.remove({ id: 'twilightforest:wood/twilight_oak_drying_rack' })
    event.remove({ id: 'twilightforest:wood/vangrove_drying_rack' })
    event.remove({ id: 'twilightforest:wood/warped_drying_rack' })
    event.remove({ id: 'minecraft:golden_horse_armor' })
    event.remove({ id: 'minecraft:iron_horse_armor' })
    event.remove({ id: 'minecraft:saddle' })
    event.remove({ id: 'horsepowered:crafting/chopping_block' })
    event.remove({ id: 'horsepowered:crafting/press' })
    event.remove({ id: 'cataclysm:purpur_wall' })
    event.remove({ id: 'minecraft:black_bed' })
    event.remove({ id: 'minecraft:blue_bed' })
    event.remove({ id: 'minecraft:brown_bed' })
    event.remove({ id: 'minecraft:cyan_bed' })
    event.remove({ id: 'minecraft:gray_bed' })
    event.remove({ id: 'minecraft:green_bed' })
    event.remove({ id: 'minecraft:light_blue_bed' })
    event.remove({ id: 'minecraft:light_gray_bed' })
    event.remove({ id: 'minecraft:lime_bed' })
    event.remove({ id: 'minecraft:magenta_bed' })
    event.remove({ id: 'minecraft:orange_bed' })
    event.remove({ id: 'minecraft:pink_bed' })
    event.remove({ id: 'minecraft:purple_bed' })
    event.remove({ id: 'minecraft:red_bed' })
    event.remove({ id: 'minecraft:white_bed' })
    event.remove({ id: 'minecraft:yellow_bed' })
    event.remove({ id: 'firstworks:quern_wheat_flour' })
    event.remove({ id: 'firstworks:loom' })
    event.remove({ id: 'totemic:totem_whittling_knife' })
    event.remove({ id: 'totemic:iron_bells' })
    event.remove({ id: 'minecraft:bread' })
    event.remove({ id: 'firstworks:bread_from_smelting_dough' })
    event.remove({ id: 'firstworks:bread_from_smoking_dough' })
    event.remove({ id: 'minecraft:brick' })
    event.remove({ id: 'firstworks:pottery_wheel' })
    event.remove({ id: 'undergarden:blast_depthrock_gold_ore' })
    event.remove({ id: 'immersiveengineering:smelting/ingot_aluminum_from_blasting3' })
    event.remove({ id: 'immersiveengineering:smelting/ingot_aluminum3' })
    event.remove({ id: 'immersiveengineering:arcfurnace/ore_aluminum' })
    event.remove({ id: 'immersiveengineering:arcfurnace/raw_block_aluminum' })
    event.remove({ id: 'immersiveengineering:arcfurnace/raw_ore_aluminum' })
    event.remove({ id: 'undergarden:blast_depthrock_iron_ore' })
    event.remove({ id: 'undergarden:smelt_depthrock_iron_ore' })
    event.remove({ id: 'ad_astra:blasting/copper_ingot_from_blasting_glacio_copper_ore' })
    event.remove({ id: 'ad_astra:smelting/copper_ingot_from_smelting_glacio_copper_ore' })
    event.remove({ id: 'oritech:crafting/alloy/steel' })
    event.remove({ id: 'ad_astra:steel_ingot' })
    event.remove({ id: 'embers:dawnstone_nugget_to_ingot' })
    event.remove({ id: 'ad_astra:ostrum_ingot' })
    event.remove({ id: 'oritech:platinum_ingot' })
    event.remove({ id: 'retrodraconic:materials/awakened_chaos_ingot_from_nuggets' })
    event.remove({ id: 'oritech:nickel_ingot' })
    event.remove({ id: 'oritech:crafting/alloy/electrum' })
    event.remove({ id: 'ad_astra:calorite_ingot' })
    event.remove({ id: 'mekanism:processing/osmium/ingot/from_ore_blasting' })
    event.remove({ id: 'mekanism:processing/osmium/ingot/from_ore_smelting' })
    event.remove({ id: 'embers:lead_nugget_to_ingot' })
    event.remove({ id: 'embers:lead_ingot_from_blasting_raw_lead' })
    event.remove({ id: 'embers:lead_ingot_from_blasting_deepslate_lead_ore' })
    event.remove({ id: 'mekanism:processing/lead/ingot/from_ore_blasting' })
    event.remove({ id: 'embers:lead_ingot_from_smelting_deepslate_lead_ore' })
    event.remove({ id: 'mekanism:processing/lead/ingot/from_ore_smelting' })
    event.remove({ id: 'embers:lead_ingot_from_smelting_raw_lead' })
    event.remove({ id: 'ad_astra:desh_ingot' })
    event.remove({ id: 'embers:silver_nugget_to_ingot' })
    event.remove({ id: 'embers:silver_ingot_from_blasting_deepslate_silver_ore' })
    event.remove({ id: 'embers:silver_ingot_from_blasting_raw_silver' })
    event.remove({ id: 'embers:silver_ingot_from_smelting_raw_silver' })
    event.remove({ id: 'embers:silver_ingot_from_smelting_deepslate_silver_ore' })
    event.remove({ id: 'mekanism:processing/uranium/ingot/from_ore_blasting' })
    event.remove({ id: 'mekanism:processing/uranium/ingot/from_ore_smelting' })
    event.remove({ id: 'undergarden:smelt_depthrock_gold_ore' })
    event.remove({ id: 'immersiveengineering:smelting/ingot_aluminum' })
    event.remove({ id: 'immersiveengineering:smelting/ingot_aluminum_from_blasting' })
    event.remove({ id: 'mekanism:processing/tin/ingot/from_ore_blasting' })
    event.remove({ id: 'mekanism:processing/tin/ingot/from_ore_smelting' })
    event.remove({ id: 'oritech:crafting/alloy/adamant' })
    event.remove({ id: 'draconicevolution:decompress/awakened_draconium_nugget' })
    event.remove({ id: 'draconicevolution:decompress/awakened_draconium_ingot' })
    event.remove({ id: 'draconicevolution:compress/awakened_draconium_ingot' })
    event.remove({ id: 'firstworks:grind_bone' })
    event.remove({ id: 'farmersdelight:wheat_dough_from_water' })
    event.remove({ id: 'horsepowered:crafting/dough' })
    event.remove({ id: 'firstworks:dough_from_water_bottle' })
    event.remove({ id: 'firstworks:unfired_clay_bucket' })
    event.remove({ id: 'firstworks:fire_clay_bucket_from_smelting' })
    event.shaped('embers:raw_caminite_block', ['##', '##'], { '#': 'embers:caminite_blend' }).id('decursio_companion:raw_caminite_block')
    event.remove({ id: 'embers:raw_caminite_block' })
    event.shaped('embers:raw_caminite_plate', ['###', '###', '###'], { '#': 'embers:caminite_blend' }).id('decursio_companion:raw_caminite_plate')
    event.remove({ id: 'embers:raw_caminite_plate' })
    event.remove({ id: 'horsepowered:crafting/hand_grindstone' })
    event.remove({ id: 'horsepowered:crafting/generator' })
    event.remove({ id: 'horsepowered:crafting/granite_anvil' })
    event.remove({ id: 'horsepowered:crafting/wooden_hopper' })
    event.remove({ id: 'horsepowered:drying/clay_to_terracotta' })
    event.shaped('ytech:copper_sword', ['#', '#', 'A'], { '#': '#c:ingots/copper', 'A': '#c:rods/wooden' }).id('decursio_companion:copper_sword_easy')
    event.shaped('ytech:bronze_sword', ['#', '#', 'A'], { '#': '#c:ingots/bronze', 'A': '#c:rods/wooden' }).id('decursio_companion:bronze_sword_easy')
    event.shaped('ytech:copper_axe', ['##', '#A', ' A'], { '#': '#c:ingots/copper', 'A': '#c:rods/wooden' }).id('decursio_companion:copper_axe_easy')
    event.shaped('ytech:bronze_axe', ['##', '#A', ' A'], { '#': '#c:ingots/bronze', 'A': '#c:rods/wooden' }).id('decursio_companion:bronze_axe_easy')
    event.shaped('ytech:copper_hammer', [' # ', ' A#', 'A  '], { '#': '#c:ingots/copper', 'A': '#c:rods/wooden' }).id('decursio_companion:copper_hammer_easy')
    event.shaped('ytech:bronze_hammer', [' # ', ' A#', 'A  '], { '#': '#c:ingots/bronze', 'A': '#c:rods/wooden' }).id('decursio_companion:bronze_hammer_easy')
    event.shaped('ytech:copper_knife', ['#', 'A'], { '#': '#c:ingots/copper', 'A': '#c:rods/wooden' }).id('decursio_companion:copper_knife')
    event.shaped('ytech:bronze_knife', ['#', 'A'], { '#': '#c:ingots/bronze', 'A': '#c:rods/wooden' }).id('decursio_companion:bronze_knife_easy')
    event.shaped('ytech:copper_hoe', ['##', ' A', ' A'], { '#': '#c:ingots/copper', 'A': '#c:rods/wooden' }).id('decursio_companion:copper_hoe_easy')
    event.shaped('ytech:bronze_hoe', ['##', ' A', ' A'], { '#': '#c:ingots/bronze', 'A': '#c:rods/wooden' }).id('decursio_companion:bronze_hoe_easy')
    event.shaped('ytech:tree_stump', ['###', '###', 'AAA'], { '#': '#minecraft:logs', 'A': '#c:cobblestones' }).id('decursio_companion:tree_stump')
    event.shaped('ytech:copper_mesh', ['###', '###', '###'], { '#': '#c:rods/copper' }).id('decursio_companion:copper_mesh')
    event.shaped('ytech:bronze_mesh', ['###', '###', '###'], { '#': '#c:rods/bronze' }).id('decursio_companion:bronze_mesh')
    event.shaped('minecraft:map', ['###', '###', '###'], { '#': 'minecraft:paper' }).id('decursio_companion:map')
    event.remove({ id: 'minecraft:map' })
    event
                                    .shaped('firstworks:pottery_wheel', ['###', 'ABA', 'C C'], {
                                        '#': '#c:stones',
                                        A: '#minecraft:wooden_slabs',
                                        B: 'emendatusenigmatica:wood_gear',
                                        C: '#minecraft:logs'
                                    })
                                    .id('decursio_companion:pottery_wheel')
                                event
                                    .shaped('firstworks:quern', ['###', 'ABA', 'CCC'], {
                                        '#': '#c:stones',
                                        A: '#c:cobblestones',
                                        B: '#c:gears/copper',
                                        C: '#minecraft:wooden_slabs'
                                    })
                                    .id('decursio_companion:quern_test')
                                event
                                    .shaped('totemic:totem_whittling_knife', ['  #', ' AB', 'A  '], {
                                        '#': '#c:ingots/bronze',
                                        A: '#c:rods/wooden',
                                        B: 'minecraft:flint'
                                    })
                                    .id('decursio_companion:totem_whittling_knife')
                                event
                                    .shaped('totemic:iron_bells', [' # ', '###', ' # '], {
                                        '#': '#c:nuggets/bronze'
                                    })
                                    .id('decursio_companion:iron_bells')
                                event
                                    .shapeless(Item.of('ytech:unfired_brick', 2), [
                                        'minecraft:clay_ball',
                                        'minecraft:clay_ball'
                                    ])
                                    .id('decursio_companion:unfired_clay_brick')
                                event
                                    .shapeless(Item.of('embers:unfired_caminite_brick', 2), [
                                        'embers:caminite_blend',
                                        'embers:caminite_blend'
                                    ])
                                    .id('decursio_companion:unfired_caminite_brick')
                                event
                                    .shaped('firstworks:loom', ['###', 'ABA', 'B B'], {
                                        '#': '#minecraft:wooden_slabs',
                                        A: 'emendatusenigmatica:wood_gear',
                                        B: '#minecraft:planks'
                                    })
                                    .id('decursio_companion:loom')
                                event
                                    .shaped('firstworks:bellows', ['###', 'AAA', '#B#'], {
                                        '#': '#minecraft:planks',
                                        A: '#c:leathers',
                                        B: '#c:rods/copper'
                                    })
                                    .id('decursio_companion:bellows')
                                event
                                    .shaped(
                                        Item.of('farmersdelight:straw_bale_stairs', 4),
                                        ['  #', ' ##', '###'],
                                        { '#': 'farmersdelight:straw_bale' }
                                    )
                                    .id('farmersdelight:straw_stairs')
                                event
                                    .shaped(Item.of('farmersdelight:straw_bale_slab', 6), ['###'], {
                                        '#': 'farmersdelight:straw_bale'
                                    })
                                    .id('farmersdelight:straw_slabs')
                                event
                                    .shaped('ytech:basket', [' # ', '# #', '###'], { '#': '#c:straws' })
                                    .id('decursio_companion:basket')
                                event
                                    .shaped('minecraft:copper_ingot', ['###', '###', '###'], {
                                        '#': '#c:nuggets/copper'
                                    })
                                    .group('emendatusenigmatica')
                                    .id('emendatusenigmatica:ingot/from_nugget/copper')
                                event
                                    .shaped('minecraft:shears', [' # ', '# A', ' AA'], {
                                        '#': '#c:plates/iron',
                                        A: '#c:ingots/iron'
                                    })
                                    .id('decursio_companion:iron_shears')
                                event
                                    .shaped('ytech:divining_rod', ['# #', '###', ' # '], {
                                        '#': '#c:rods/wooden'
                                    })
                                    .id('decursio_companion:divining_rod')
                                event
                                    .shaped('ytech:strainer', ['# #', '#A#', '###'], {
                                        '#': '#minecraft:logs',
                                        A: 'ytech:wooden_box'
                                    })
                                    .id('decursio_companion:strainer')
                                event
                                    .shaped('ytech:tool_rack', ['###', '###', '###'], {
                                        '#': '#minecraft:wooden_slabs'
                                    })
                                    .id('decursio_companion:tool_rack')
                                event
                                    .shaped('ytech:wooden_box', ['# #', '###'], {
                                        '#': '#minecraft:wooden_slabs'
                                    })
                                    .id('decursio_companion:wooden_box')
                                event
                                    .shaped('ytech:twine_mesh', ['###', '###', '###'], {
                                        '#': 'farmersdelight:safety_net'
                                    })
                                    .id('decursio_companion:twine_mesh')
                                event
                                    .shaped('ytech:flint_spear', ['  #', ' A ', 'A  '], {
                                        '#': 'minecraft:flint',
                                        A: '#c:rods/wooden'
                                    })
                                    .id('decursio_companion:flint_spear')
                                event
                                    .shapeless('minecraft:packed_mud', [
                                        'minecraft:mud',
                                        'farmersdelight:straw'
                                    ])
                                    .id('decursio_companion:packed_mud')
                                event
                                    .shaped(Item.of('minecraft:bricks', 10), ['#A#', 'A#A', '#A#'], {
                                        '#': 'minecraft:brick',
                                        A: 'firstworks:mortar'
                                    })
                                    .id('decursio_companion:bricks')
                                event
                                    .shaped(Item.of('embers:caminite_bricks', 10), ['#A#', 'A#A', '#A#'], {
                                        '#': 'embers:caminite_brick',
                                        A: 'firstworks:mortar'
                                    })
                                    .id('decursio_companion:caminite_bricks')
                                event
                                    .shaped(Item.of('minecraft:stone_bricks', 10), ['#A#', 'A#A', '#A#'], {
                                        '#': 'minecraft:stone',
                                        A: 'firstworks:mortar'
                                    })
                                    .id('decursio_companion:stone_bricks')
                                event
                                    .shaped(Item.of('minecraft:deepslate_bricks', 10), ['#A#', 'A#A', '#A#'], {
                                        '#': 'minecraft:polished_deepslate',
                                        A: 'firstworks:mortar'
                                    })
                                    .id('decursio_companion:deepslate_bricks')
                                event
                                    .shapeless(Item.of('minecraft:prismarine_bricks', 10), [
                                        'minecraft:prismarine_shard',
                                        'firstworks:mortar',
                                        'minecraft:prismarine_shard',
                                        'firstworks:mortar',
                                        'minecraft:prismarine_shard',
                                        'firstworks:mortar',
                                        'minecraft:prismarine_shard',
                                        'firstworks:mortar',
                                        'minecraft:prismarine_shard'
                                    ])
                                    .id('decursio_companion:prismarine_bricks')
                                event
                                    .shaped(Item.of('minecraft:mud_bricks', 10), ['#A#', 'A#A', '#A#'], {
                                        '#': 'minecraft:packed_mud',
                                        A: 'firstworks:mortar'
                                    })
                                    .id('decursio_companion:mud_bricks')
                                event
                                    .shaped(Item.of('minecraft:nether_bricks', 10), ['#A#', 'A#A', '#A#'], {
                                        '#': 'minecraft:nether_brick',
                                        A: 'firstworks:mortar'
                                    })
                                    .id('decursio_companion:nether_bricks')
                                event
                                    .shaped(Item.of('minecraft:red_nether_bricks', 10), ['#A#', 'ABA', '#A#'], {
                                        '#': 'minecraft:nether_brick',
                                        A: 'firstworks:mortar',
                                        B: 'minecraft:nether_wart'
                                    })
                                    .id('decursio_companion:red_nether_bricks')
                                event
                                    .shaped(
                                        Item.of('minecraft:polished_blackstone_bricks', 10),
                                        ['#A#', 'A#A', '#A#'],
                                        { '#': 'minecraft:polished_blackstone', A: 'firstworks:mortar' }
                                    )
                                    .id('decursio_companion:polished_blackstone_bricks')
                                event
                                    .shaped(Item.of('minecraft:end_stone_bricks', 10), ['#A#', 'A#A', '#A#'], {
                                        '#': 'minecraft:end_stone',
                                        A: 'firstworks:mortar'
                                    })
                                    .id('decursio_companion:end_stone_bricks')
                                event
                                    .shaped(Item.of('minecraft:quartz_bricks', 10), ['#A#', 'A#A', '#A#'], {
                                        '#': 'minecraft:quartz_block',
                                        A: 'firstworks:mortar'
                                    })
                                    .id('decursio_companion:quartz_bricks')
                                event
                                    .shaped(Item.of('ae2:quartz_bricks', 10), ['#A#', 'A#A', '#A#'], {
                                        '#': 'ae2:cut_quartz_block',
                                        A: 'firstworks:mortar'
                                    })
                                    .id('decursio_companion:decorative/certus_quartz_bricks')
                                event
                                    .shaped(Item.of('ae2:sky_stone_brick', 10), ['#A#', 'A#A', '#A#'], {
                                        '#': 'ae2:smooth_sky_stone_block',
                                        A: 'firstworks:mortar'
                                    })
                                    .id('decursio_companion:decorative/sky_stone_brick')
                                event
                                    .shaped(
                                        Item.of('born_in_chaos_v1:black_argillite_brick', 10),
                                        ['#A#', 'A#A', '#A#'],
                                        { '#': 'born_in_chaos_v1:fired_black_argillite', A: 'firstworks:mortar' }
                                    )
                                    .id('decursio_companion:black_argillite_brick_k')
                                event
                                    .shaped(Item.of('embers:archaic_bricks', 10), ['#A#', 'A#A', '#A#'], {
                                        '#': 'embers:archaic_brick',
                                        A: 'firstworks:mortar'
                                    })
                                    .id('decursio_companion:archaic_bricks')
                                event
                                    .shaped(Item.of('embers:ashen_brick', 10), ['#A#', 'A#A', '#A#'], {
                                        '#': 'embers:ashen_stone',
                                        A: 'firstworks:mortar'
                                    })
                                    .id('decursio_companion:ashen_brick_2')
                                event
                                    .shaped(
                                        Item.of('eternal_starlight:grimstone_bricks', 10),
                                        ['#A#', 'A#A', '#A#'],
                                        { '#': 'eternal_starlight:polished_grimstone', A: 'firstworks:mortar' }
                                    )
                                    .id('decursio_companion:grimstone_bricks')
                                event
                                    .shaped(
                                        Item.of('eternal_starlight:voidstone_bricks', 10),
                                        ['#A#', 'A#A', '#A#'],
                                        { '#': 'eternal_starlight:polished_voidstone', A: 'firstworks:mortar' }
                                    )
                                    .id('decursio_companion:voidstone_bricks')
                                event
                                    .shaped(
                                        Item.of('eternal_starlight:eternal_ice_bricks', 10),
                                        ['#A#', 'A#A', '#A#'],
                                        { '#': 'eternal_starlight:eternal_ice', A: 'firstworks:mortar' }
                                    )
                                    .id('decursio_companion:eternal_ice_bricks')
                                event
                                    .shaped(
                                        Item.of('eternal_starlight:haze_ice_bricks', 10),
                                        ['#A#', 'A#A', '#A#'],
                                        { '#': 'eternal_starlight:haze_ice', A: 'firstworks:mortar' }
                                    )
                                    .id('decursio_companion:haze_ice_bricks')
                                event
                                    .shaped(
                                        Item.of('eternal_starlight:nebulaite_bricks', 10),
                                        ['#A#', 'A#A', '#A#'],
                                        { '#': 'eternal_starlight:nebulaite', A: 'firstworks:mortar' }
                                    )
                                    .id('decursio_companion:nebulaite_bricks')
                                event
                                    .shaped(
                                        Item.of('eternal_starlight:radianite_bricks', 10),
                                        ['#A#', 'A#A', '#A#'],
                                        { '#': 'eternal_starlight:polished_radianite', A: 'firstworks:mortar' }
                                    )
                                    .id('decursio_companion:radianite_bricks')
                                event
                                    .shaped(
                                        Item.of('eternal_starlight:flare_bricks', 10),
                                        ['#A#', 'A#A', '#A#'],
                                        { '#': 'eternal_starlight:flare_brick', A: 'firstworks:mortar' }
                                    )
                                    .id('decursio_companion:flare_bricks')
                                event
                                    .shaped(
                                        Item.of('eternal_starlight:polished_abysslate_bricks', 10),
                                        ['#A#', 'A#A', '#A#'],
                                        { '#': 'eternal_starlight:polished_abysslate', A: 'firstworks:mortar' }
                                    )
                                    .id('decursio_companion:polished_abysslate_bricks')
                                event
                                    .shaped(
                                        Item.of('eternal_starlight:polished_thermabysslate_bricks', 10),
                                        ['#A#', 'A#A', '#A#'],
                                        {
                                            '#': 'eternal_starlight:polished_thermabysslate',
                                            A: 'firstworks:mortar'
                                        }
                                    )
                                    .id('decursio_companion:polished_thermabysslate_bricks')
                                event
                                    .shaped(
                                        Item.of('eternal_starlight:polished_cryobysslate_bricks', 10),
                                        ['#A#', 'A#A', '#A#'],
                                        { '#': 'eternal_starlight:polished_cryobysslate', A: 'firstworks:mortar' }
                                    )
                                    .id('decursio_companion:polished_cryobysslate_bricks')
                                event
                                    .shaped(
                                        Item.of('eternal_starlight:nightfall_mud_bricks', 10),
                                        ['#A#', 'A#A', '#A#'],
                                        { '#': 'eternal_starlight:packed_nightfall_mud', A: 'firstworks:mortar' }
                                    )
                                    .id('decursio_companion:nightfall_mud_bricks')
                                event
                                    .shaped(
                                        Item.of('eternal_starlight:springstone_bricks', 10),
                                        ['#A#', 'A#A', '#A#'],
                                        { '#': 'eternal_starlight:polished_springstone', A: 'firstworks:mortar' }
                                    )
                                    .id('decursio_companion:springstone_bricks')
                                event
                                    .shaped(
                                        Item.of('eternal_starlight:thermal_springstone_bricks', 10),
                                        ['#A#', 'A#A', '#A#'],
                                        { '#': 'eternal_starlight:thermal_springstone', A: 'firstworks:mortar' }
                                    )
                                    .id('decursio_companion:thermal_springstone_bricks')
                                event
                                    .shaped(
                                        Item.of('eternal_starlight:flowglaze_bricks', 10),
                                        ['#A#', 'ABA', 'CAC'],
                                        {
                                            '#': 'eternal_starlight:flowglaze',
                                            A: 'firstworks:mortar',
                                            B: [
                                                'eternal_starlight:flowglaze',
                                                'eternal_starlight:grimstone_bricks'
                                            ],
                                            C: 'eternal_starlight:grimstone_bricks'
                                        }
                                    )
                                    .id('decursio_companion:shapeled/flowglaze_bricks')
                                event
                                    .shaped(
                                        Item.of('eternal_starlight:amaramber_bricks', 10),
                                        ['#A#', 'A#A', '#A#'],
                                        { '#': 'eternal_starlight:amaramber_ingot', A: 'firstworks:mortar' }
                                    )
                                    .id('decursio_companion:amaramber_bricks')
                                event
                                    .shaped(
                                        Item.of('eternal_starlight:toxite_bricks', 10),
                                        ['#A#', 'A#A', '#A#'],
                                        { '#': 'eternal_starlight:polished_toxite', A: 'firstworks:mortar' }
                                    )
                                    .id('decursio_companion:toxite_bricks')
                                event
                                    .shaped(
                                        Item.of('eternal_starlight:polished_doomeden_bricks', 10),
                                        ['#A#', 'A#A', '#A#'],
                                        { '#': 'eternal_starlight:doomeden_bricks', A: 'firstworks:mortar' }
                                    )
                                    .id('decursio_companion:polished_doomeden_bricks')
                                event
                                    .shaped(Item.of('goety:end_basalt_bricks', 10), ['#A#', 'A#A', '#A#'], {
                                        '#': 'goety:end_basalt',
                                        A: 'firstworks:mortar'
                                    })
                                    .id('decursio_companion:end/end_basalt_bricks')
                                event
                                    .shaped(Item.of('goety:end_rock_bricks', 10), ['#A#', 'A#A', '#A#'], {
                                        '#': 'goety:end_rock',
                                        A: 'firstworks:mortar'
                                    })
                                    .id('decursio_companion:end/end_rock_bricks')
                                event
                                    .shaped(Item.of('goety:shade_stone_bricks', 10), ['#A#', 'A#A', '#A#'], {
                                        '#': 'goety:shade_stone_polished',
                                        A: 'firstworks:mortar'
                                    })
                                    .id('decursio_companion:shade/shade_stone_bricks')
                                event
                                    .shaped(Item.of('goety:crag_bricks', 10), ['#A#', 'A#A', '#A#'], {
                                        '#': 'goety:cragrocks',
                                        A: 'firstworks:mortar'
                                    })
                                    .id('decursio_companion:crag/crag_bricks')
                                event
                                    .shaped(Item.of('goety:highrock_bricks', 10), ['#A#', 'A#A', '#A#'], {
                                        '#': 'goety:polished_highrock',
                                        A: 'firstworks:mortar'
                                    })
                                    .id('decursio_companion:highrock/highrock_bricks')
                                event
                                    .shaped(Item.of('goety:siltstone_bricks', 10), ['#A#', 'A#A', '#A#'], {
                                        '#': 'goety:smooth_siltstone',
                                        A: 'firstworks:mortar'
                                    })
                                    .id('decursio_companion:silt/siltstone_bricks')
                                event
                                    .shaped(Item.of('goety:ominous_stone_bricks', 10), ['#A#', 'A#A', '#A#'], {
                                        '#': 'goety:polished_ominous_stone',
                                        A: 'firstworks:mortar'
                                    })
                                    .id('decursio_companion:ominous/ominous_stone_bricks')
                                event
                                    .shaped(Item.of('goety:snow_bricks', 10), ['#A#', 'ABA', 'CAC'], {
                                        '#': '#c:stone',
                                        A: 'firstworks:mortar',
                                        B: ['#c:stone', 'minecraft:snow_block'],
                                        C: 'minecraft:snow_block'
                                    })
                                    .id('decursio_companion:snow_bricks/snow_bricks')
                                event
                                    .shaped(
                                        Item.of('immersiveengineering:slag_brick', 10),
                                        ['#A#', 'A#A', '#A#'],
                                        { '#': '#c:slag', A: 'firstworks:mortar' }
                                    )
                                    .id('decursio_companion:crafting/slag_brick')
                                event
                                    .shaped(
                                        Item.of('immersiveengineering:hempcrete_brick', 10),
                                        ['#A#', 'A#A', '#A#'],
                                        { '#': 'immersiveengineering:hempcrete', A: 'firstworks:mortar' }
                                    )
                                    .id('decursio_companion:crafting/hempcrete_brick')
                                event
                                    .shaped(
                                        Item.of('immersiveengineering:concrete_brick', 10),
                                        ['#A#', 'A#A', '#A#'],
                                        { '#': 'immersiveengineering:concrete_tile', A: 'firstworks:mortar' }
                                    )
                                    .id('decursio_companion:crafting/concrete_brick')
                                event
                                    .shaped(
                                        Item.of('integrateddynamics:crystalized_menril_brick', 10),
                                        ['#A#', 'A#A', '#A#'],
                                        {
                                            '#': 'integrateddynamics:crystalized_menril_block',
                                            A: 'firstworks:mortar'
                                        }
                                    )
                                    .id('decursio_companion:crafting/crystalized_menril_brick')
                                event
                                    .shaped(
                                        Item.of('integrateddynamics:crystalized_chorus_brick', 10),
                                        ['#A#', 'A#A', '#A#'],
                                        {
                                            '#': 'integrateddynamics:crystalized_chorus_block',
                                            A: 'firstworks:mortar'
                                        }
                                    )
                                    .id('decursio_companion:crafting/crystalized_chorus_brick')
                                event
                                    .shaped(Item.of('cataclysm:obsidian_bricks', 10), ['#A#', 'A#A', '#A#'], {
                                        '#': 'minecraft:obsidian',
                                        A: 'firstworks:mortar'
                                    })
                                    .id('decursio_companion:obsidian_bricks')
                                event
                                    .shaped(
                                        Item.of('cataclysm:azure_seastone_bricks', 10),
                                        ['#A#', 'A#A', '#A#'],
                                        { '#': 'cataclysm:polished_azure_seastone', A: 'firstworks:mortar' }
                                    )
                                    .id('decursio_companion:azure_seastone_bricks')
                                event
                                    .shaped(
                                        Item.of('modern_industrialization:fire_clay_bricks', 10),
                                        ['#A#', 'A#A', '#A#'],
                                        {
                                            '#': 'modern_industrialization:fire_clay_brick',
                                            A: 'firstworks:mortar'
                                        }
                                    )
                                    .id('decursio_companion:materials/fire_clay_bricks')
                                event
                                    .shaped(
                                        Item.of('naturalist:shellstone_bricks', 10),
                                        ['#A#', 'A#A', '#A#'],
                                        { '#': 'naturalist:shellstone', A: 'firstworks:mortar' }
                                    )
                                    .id('decursio_companion:shellstone_bricks')
                                event
                                    .shaped(
                                        Item.of('natures_spirit:travertine_bricks', 10),
                                        ['#A#', 'A#A', '#A#'],
                                        { '#': 'natures_spirit:polished_travertine', A: 'firstworks:mortar' }
                                    )
                                    .id('decursio_companion:travertine_bricks')
                                event
                                    .shaped(Item.of('natures_spirit:chert_bricks', 10), ['#A#', 'A#A', '#A#'], {
                                        '#': 'natures_spirit:polished_chert',
                                        A: 'firstworks:mortar'
                                    })
                                    .id('decursio_companion:chert_bricks')
                                event
                                    .shaped(
                                        Item.of('natures_spirit:kaolin_bricks', 10),
                                        ['#A#', 'A#A', '#A#'],
                                        { '#': 'natures_spirit:kaolin', A: 'firstworks:mortar' }
                                    )
                                    .id('decursio_companion:kaolin_bricks')
                                event
                                    .shaped(
                                        Item.of('natures_spirit:white_kaolin_bricks', 10),
                                        ['#A#', 'A#A', '#A#'],
                                        { '#': 'natures_spirit:white_kaolin', A: 'firstworks:mortar' }
                                    )
                                    .id('decursio_companion:white_kaolin_bricks')
                                event
                                    .shaped(
                                        Item.of('natures_spirit:light_gray_kaolin_bricks', 10),
                                        ['#A#', 'A#A', '#A#'],
                                        { '#': 'natures_spirit:light_gray_kaolin', A: 'firstworks:mortar' }
                                    )
                                    .id('decursio_companion:light_gray_kaolin_bricks')
                                event
                                    .shaped(
                                        Item.of('natures_spirit:gray_kaolin_bricks', 10),
                                        ['#A#', 'A#A', '#A#'],
                                        { '#': 'natures_spirit:gray_kaolin', A: 'firstworks:mortar' }
                                    )
                                    .id('decursio_companion:gray_kaolin_bricks')
                                event
                                    .shaped(
                                        Item.of('natures_spirit:black_kaolin_bricks', 10),
                                        ['#A#', 'A#A', '#A#'],
                                        { '#': 'natures_spirit:black_kaolin', A: 'firstworks:mortar' }
                                    )
                                    .id('decursio_companion:black_kaolin_bricks')
                                event
                                    .shaped(
                                        Item.of('natures_spirit:brown_kaolin_bricks', 10),
                                        ['#A#', 'A#A', '#A#'],
                                        { '#': 'natures_spirit:brown_kaolin', A: 'firstworks:mortar' }
                                    )
                                    .id('decursio_companion:brown_kaolin_bricks')
                                event
                                    .shaped(
                                        Item.of('natures_spirit:red_kaolin_bricks', 10),
                                        ['#A#', 'A#A', '#A#'],
                                        { '#': 'natures_spirit:red_kaolin', A: 'firstworks:mortar' }
                                    )
                                    .id('decursio_companion:red_kaolin_bricks')
                                event
                                    .shaped(
                                        Item.of('natures_spirit:orange_kaolin_bricks', 10),
                                        ['#A#', 'A#A', '#A#'],
                                        { '#': 'natures_spirit:orange_kaolin', A: 'firstworks:mortar' }
                                    )
                                    .id('decursio_companion:orange_kaolin_bricks')
                                event
                                    .shaped(
                                        Item.of('natures_spirit:yellow_kaolin_bricks', 10),
                                        ['#A#', 'A#A', '#A#'],
                                        { '#': 'natures_spirit:yellow_kaolin', A: 'firstworks:mortar' }
                                    )
                                    .id('decursio_companion:yellow_kaolin_bricks')
                                event
                                    .shaped(
                                        Item.of('natures_spirit:lime_kaolin_bricks', 10),
                                        ['#A#', 'A#A', '#A#'],
                                        { '#': 'natures_spirit:lime_kaolin', A: 'firstworks:mortar' }
                                    )
                                    .id('decursio_companion:lime_kaolin_bricks')
                                event
                                    .shaped(
                                        Item.of('natures_spirit:green_kaolin_bricks', 10),
                                        ['#A#', 'A#A', '#A#'],
                                        { '#': 'natures_spirit:green_kaolin', A: 'firstworks:mortar' }
                                    )
                                    .id('decursio_companion:green_kaolin_bricks')
                                event
                                    .shaped(
                                        Item.of('natures_spirit:cyan_kaolin_bricks', 10),
                                        ['#A#', 'A#A', '#A#'],
                                        { '#': 'natures_spirit:cyan_kaolin', A: 'firstworks:mortar' }
                                    )
                                    .id('decursio_companion:cyan_kaolin_bricks')
                                event
                                    .shaped(
                                        Item.of('natures_spirit:light_blue_kaolin_bricks', 10),
                                        ['#A#', 'A#A', '#A#'],
                                        { '#': 'natures_spirit:light_blue_kaolin', A: 'firstworks:mortar' }
                                    )
                                    .id('decursio_companion:light_blue_kaolin_bricks')
                                event
                                    .shaped(
                                        Item.of('natures_spirit:blue_kaolin_bricks', 10),
                                        ['#A#', 'A#A', '#A#'],
                                        { '#': 'natures_spirit:blue_kaolin', A: 'firstworks:mortar' }
                                    )
                                    .id('decursio_companion:blue_kaolin_bricks')
                                event
                                    .shaped(
                                        Item.of('natures_spirit:purple_kaolin_bricks', 10),
                                        ['#A#', 'A#A', '#A#'],
                                        { '#': 'natures_spirit:purple_kaolin', A: 'firstworks:mortar' }
                                    )
                                    .id('decursio_companion:purple_kaolin_bricks')
                                event
                                    .shaped(
                                        Item.of('natures_spirit:magenta_kaolin_bricks', 10),
                                        ['#A#', 'A#A', '#A#'],
                                        { '#': 'natures_spirit:magenta_kaolin', A: 'firstworks:mortar' }
                                    )
                                    .id('decursio_companion:magenta_kaolin_bricks')
                                event
                                    .shaped(
                                        Item.of('natures_spirit:pink_kaolin_bricks', 10),
                                        ['#A#', 'A#A', '#A#'],
                                        { '#': 'natures_spirit:pink_kaolin', A: 'firstworks:mortar' }
                                    )
                                    .id('decursio_companion:pink_kaolin_bricks')
                                event
                                    .shaped(
                                        Item.of('thaumaturge:stone_arcane_brick', 10),
                                        ['#A#', 'A#A', '#A#'],
                                        { '#': 'thaumaturge:stone_arcane', A: 'firstworks:mortar' }
                                    )
                                    .id('decursio_companion:stone_arcane_brick')
                                event
                                    .shaped(Item.of('thaumaturge:amber_brick', 10), ['#A#', 'A#A', '#A#'], {
                                        '#': '#c:storage_blocks/amber',
                                        A: 'firstworks:mortar'
                                    })
                                    .id('decursio_companion:amber_brick')
                                event
                                    .shaped(
                                        Item.of('undergarden:depthrock_bricks', 10),
                                        ['#A#', 'A#A', '#A#'],
                                        { '#': 'undergarden:polished_depthrock', A: 'firstworks:mortar' }
                                    )
                                    .id('decursio_companion:depthrock_bricks')
                                event
                                    .shaped(
                                        Item.of('undergarden:shiverstone_bricks', 10),
                                        ['#A#', 'A#A', '#A#'],
                                        { '#': 'undergarden:shiverstone', A: 'firstworks:mortar' }
                                    )
                                    .id('decursio_companion:shiverstone_bricks')
                                event
                                    .shaped(
                                        Item.of('undergarden:dreadrock_bricks', 10),
                                        ['#A#', 'A#A', '#A#'],
                                        { '#': 'undergarden:dreadrock', A: 'firstworks:mortar' }
                                    )
                                    .id('decursio_companion:dreadrock_bricks')
                                event
                                    .shaped(
                                        Item.of('legendary_monsters:ancient_dripstone_bricks', 10),
                                        ['#A#', 'A#A', '#A#'],
                                        {
                                            '#': 'legendary_monsters:ancient_dripstone_block',
                                            A: 'firstworks:mortar'
                                        }
                                    )
                                    .id('decursio_companion:ancient_dripstone_bricks')
                                event
                                    .shaped(
                                        Item.of('legendary_monsters:enderstone_bricks', 10),
                                        ['#A#', 'A#A', '#A#'],
                                        { '#': 'legendary_monsters:enderstone', A: 'firstworks:mortar' }
                                    )
                                    .id('decursio_companion:enderstone_bricks')
                                event
                                    .shaped(Item.of('astralsorcery:marble_bricks', 10), ['#A#', 'A#A', '#A#'], {
                                        '#': 'astralsorcery:marble_raw',
                                        A: 'firstworks:mortar'
                                    })
                                    .id('decursio_companion:marble/marble_bricks')
                                event
                                    .shaped(
                                        Item.of('astralsorcery:sooty_marble_bricks', 10),
                                        ['#A#', 'A#A', '#A#'],
                                        { '#': 'astralsorcery:sooty_marble_raw', A: 'firstworks:mortar' }
                                    )
                                    .id('decursio_companion:sooty_marble/sooty_marble_bricks')
                                event
                                    .shaped(Item.of('ytech:terracotta_bricks', 4), ['##', '##'], {
                                        '#': 'minecraft:terracotta'
                                    })
                                    .id('decursio_companion:terracotta_bricks')
                                event
                                    .shaped(Item.of('ytech:terracotta_bricks', 10), ['#A#', 'A#A', '#A#'], {
                                        '#': 'minecraft:terracotta',
                                        A: 'firstworks:mortar'
                                    })
                                    .id('decursio_companion:terracotta_bricks_2')
                                event
                                    .shaped(Item.of('ad_astra:moon_stone_bricks', 10), ['#A#', 'A#A', '#A#'], {
                                        '#': 'ad_astra:moon_stone',
                                        A: 'firstworks:mortar'
                                    })
                                    .id('decursio_companion:moon_stone_bricks')
                                event
                                    .shaped(Item.of('ad_astra:mars_stone_bricks', 10), ['#A#', 'A#A', '#A#'], {
                                        '#': 'ad_astra:mars_stone',
                                        A: 'firstworks:mortar'
                                    })
                                    .id('decursio_companion:mars_stone_bricks')
                                event
                                    .shaped(
                                        Item.of('ad_astra:venus_sandstone_bricks', 10),
                                        ['#A#', 'A#A', '#A#'],
                                        { '#': 'ad_astra:venus_sandstone', A: 'firstworks:mortar' }
                                    )
                                    .id('decursio_companion:venus_sandstone_bricks')
                                event
                                    .shaped(Item.of('ad_astra:venus_stone_bricks', 10), ['#A#', 'A#A', '#A#'], {
                                        '#': 'ad_astra:venus_stone',
                                        A: 'firstworks:mortar'
                                    })
                                    .id('decursio_companion:venus_stone_bricks')
                                event
                                    .shaped(
                                        Item.of('ad_astra:mercury_stone_bricks', 10),
                                        ['#A#', 'A#A', '#A#'],
                                        { '#': 'ad_astra:mercury_stone', A: 'firstworks:mortar' }
                                    )
                                    .id('decursio_companion:mercury_stone_bricks')
                                event
                                    .shaped(
                                        Item.of('ad_astra:glacio_stone_bricks', 10),
                                        ['#A#', 'A#A', '#A#'],
                                        { '#': 'ad_astra:glacio_stone', A: 'firstworks:mortar' }
                                    )
                                    .id('decursio_companion:glacio_stone_bricks')
                                event
                                    .shaped(Item.of('ad_astra:permafrost_bricks', 10), ['#A#', 'A#A', '#A#'], {
                                        '#': 'ad_astra:permafrost',
                                        A: 'firstworks:mortar'
                                    })
                                    .id('decursio_companion:permafrost_bricks')
                                event
                                    .shaped('minecraft:string', ['###'], {
                                        '#': 'immersiveengineering:hemp_fiber'
                                    })
                                    .id('decursio_companion:string_from_hemp')
                                event
                                    .shaped('ytech:grass_bed', ['###', 'AAA'], {
                                        '#': 'firstworks:cloth',
                                        A: '#c:storage_blocks/straw'
                                    })
                                    .id('decursio_companion:grass_bed')
                                event
                                    .shaped('farmersdelight:rope', ['#', '#', '#'], {
                                        '#': 'farmersdelight:straw'
                                    })
                                    .id('decursio_companion:rope_crafting')
                                event
                                    .shaped('minecraft:white_bed', ['###', 'AAA'], {
                                        '#': '#c:wools/white',
                                        A: '#immersiveengineering:treated_wood'
                                    })
                                    .id('decursio_companion:white_bed')
                                event
                                    .shaped('minecraft:black_bed', ['###', 'AAA'], {
                                        '#': '#c:wools/black',
                                        A: '#immersiveengineering:treated_wood'
                                    })
                                    .id('decursio_companion:black_bed')
                                event
                                    .shaped('minecraft:blue_bed', ['###', 'AAA'], {
                                        '#': '#c:wools/blue',
                                        A: '#immersiveengineering:treated_wood'
                                    })
                                    .id('decursio_companion:blue_bed')
                                event
                                    .shaped('ytech:copper_pickaxe', ['###', ' A ', ' A '], {
                                        '#': '#c:ingots/copper',
                                        A: '#c:rods/wooden'
                                    })
                                    .id('decursio_companion:copper_pickaxe_easy')
                                event
                                    .shaped('ytech:bronze_pickaxe', ['###', ' A ', ' A '], {
                                        '#': '#c:ingots/bronze',
                                        A: '#c:rods/wooden'
                                    })
                                    .id('decursio_companion:bronze_pickaxe_easy')
                                event
                                    .shaped('minecraft:golden_pickaxe', ['###', ' A ', ' A '], {
                                        '#': '#c:ingots/gold',
                                        A: '#c:rods/wooden'
                                    })
                                    .id('decursio_companion:golden_pickaxe')
                                event
                                    .shaped('minecraft:cobblestone', ['##', '##'], { '#': 'ytech:pebble' })
                                    .id('decursio_companion:cobblestone_from_pebbles')
                                event
                                    .shaped('ytech:crafting_workspace', ['#A', 'A#'], {
                                        '#': '#c:rods/wooden',
                                        A: '#c:straws'
                                    })
                                    .id('decursio_companion:crafting_workspace')
                                event
                                    .shaped('horsepowered:flint_and_tinder', ['#A', 'A '], {
                                        '#': 'farmersdelight:straw',
                                        A: 'minecraft:flint'
                                    })
                                    .id('decursio_companion:flint_and_tinder')
})
