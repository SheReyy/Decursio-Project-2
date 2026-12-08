// kubejsstudio recipes; re-apply merges by recipe id
ServerEvents.generateData('after_mods', event => {
    event.json('decursio_companion:recipe/caminite_brick', { type: 'minecraft:smelting', category: 'misc', ingredient: { item: 'embers:unfired_caminite_brick' }, result: { id: 'embers:caminite_brick' }, experience: 0.1, cookingtime: 200 })
    event.json('decursio_companion:recipe/brick', { type: 'minecraft:smelting', category: 'misc', ingredient: { item: 'firstworks:unfired_clay_brick' }, result: { id: 'minecraft:brick' }, experience: 0.3, cookingtime: 200 })
    event.json('decursio_companion:recipe/amphora_smelting', { type: 'minecraft:smelting', ingredient: { item: 'ytech:unfired_amphora' }, result: { id: 'ytech:amphora' }, experience: 0.1, cookingtime: 200 })
    event.json('decursio_companion:recipe/crucible_smelting', { type: 'minecraft:smelting', ingredient: { item: 'firstworks:unfired_crucible' }, result: { id: 'firstworks:crucible' }, experience: 0.1, cookingtime: 200 })
    event.json('oritech:recipe/biosteel_blockblockinv', { type: 'minecraft:crafting_shapeless', category: 'misc', ingredients: [{ item: 'emendatusenigmatica:biosteel_block' }], result: { id: 'emendatusenigmatica:biosteel_ingot', count: 9 } })
    event.json('embers:recipe/tinker_hammer', { type: 'minecraft:crafting_shaped', category: 'equipment', pattern: [' # ', ' A#', 'A  '], key: { '#': { tag: 'c:ingots/lead' }, A: { tag: 'c:rods/wooden' } }, result: { id: 'embers:tinker_hammer', count: 1 } })
    event.json('minecraft:recipe/leather', { type: 'minecraft:crafting_shaped', group: 'naturalist:leather', pattern: ['##', '##'], key: { '#': { item: 'minecraft:rabbit_hide' } }, result: { id: 'firstworks:raw_hide', count: 1 } })
    event.json('mazusfurnaces:recipe/clay_kiln', { type: 'minecraft:crafting_shaped', category: 'misc', pattern: [' # ', '#A#', '###'], key: { '#': { item: 'minecraft:bricks' }, A: { item: 'minecraft:campfire' } }, result: { id: 'mazusfurnaces:clay_kiln', count: 1 } })
    event.json('minecraft:recipe/campfire', { type: 'minecraft:crafting_shaped', category: 'misc', pattern: [' # ', '#A#', 'BBB'], key: { '#': { item: 'minecraft:stick' }, A: { tag: 'c:charcoal' }, B: { tag: 'minecraft:logs' } }, result: { id: 'minecraft:campfire', count: 1 } })
    event.json('undergarden:recipe/torch_ditchbulb_paste', { type: 'minecraft:crafting_shaped', category: 'misc', pattern: ['#', 'A'], key: { '#': { item: 'undergarden:ditchbulb_paste' }, A: { tag: 'c:rods/wooden' } }, result: { id: 'minecraft:torch', count: 2 } })
    event.json('firstworks:recipe/standing_torch', { type: 'minecraft:crafting_shaped', category: 'misc', pattern: ['#', 'A', 'B'], key: { '#': { tag: 'c:straws' }, A: { tag: 'firstworks:primitive_bindings' }, B: { tag: 'c:rods/wooden' } }, result: { id: 'firstworks:standing_torch', count: 4 } })
    event.json('embers:recipe/reservoir', { type: 'minecraft:crafting_shaped', category: 'misc', pattern: ['# #', 'A A', '#B#'], key: { '#': { item: 'embers:caminite_bricks' }, A: { tag: 'c:ingots/bronze' }, B: { item: 'embers:fluid_vessel' } }, result: { id: 'embers:reservoir', count: 1 } })
    event.json('embers:recipe/heat_exchanger', { type: 'minecraft:crafting_shaped', category: 'misc', pattern: ['# #', 'ABA', 'ABA'], key: { '#': { tag: 'c:ingots/copper' }, A: { tag: 'c:ingots/bronze' }, B: { tag: 'c:plates/copper' } }, result: { id: 'embers:heat_exchanger', count: 1 } })
    event.json('embers:recipe/stamp_base', { type: 'minecraft:crafting_shaped', category: 'misc', pattern: ['# #', 'ABA'], key: { '#': { tag: 'c:ingots/bronze' }, A: { item: 'embers:caminite_brick' }, B: { tag: 'c:plates/bronze' } }, result: { id: 'embers:stamp_base', count: 1 } })
    event.json('embers:recipe/stamper', { type: 'minecraft:crafting_shaped', category: 'misc', pattern: ['#A#', '#B#', '# #'], key: { '#': { item: 'embers:caminite_brick' }, A: { tag: 'c:ingots/copper' }, B: { tag: 'c:storage_blocks/bronze' } }, result: { id: 'embers:stamper', count: 1 } })
    event.json('embers:recipe/ember_emitter', { type: 'minecraft:crafting_shaped', category: 'misc', pattern: [' # ', ' # ', 'ABA'], key: { '#': { tag: 'c:ingots/copper' }, A: { tag: 'c:ingots/bronze' }, B: { item: 'embers:caminite_plate' } }, result: { id: 'embers:ember_emitter', count: 4 } })
    event.json('embers:recipe/ember_receiver', { type: 'minecraft:crafting_shaped', category: 'misc', pattern: ['# #', 'ABA'], key: { '#': { tag: 'c:ingots/bronze' }, A: { tag: 'c:ingots/copper' }, B: { item: 'embers:caminite_plate' } }, result: { id: 'embers:ember_receiver', count: 4 } })
    event.json('embers:recipe/hearth_coil', { type: 'minecraft:crafting_shaped', category: 'misc', pattern: ['###', 'ABA', ' C '], key: { '#': { tag: 'c:plates/copper' }, A: { tag: 'c:ingots/bronze' }, B: { tag: 'c:storage_blocks/copper' }, C: { item: 'embers:mechanical_core' } }, result: { id: 'embers:hearth_coil', count: 1 } })
    event.json('embers:recipe/melter', { type: 'minecraft:crafting_shaped', category: 'misc', pattern: ['#A#', '#B#', 'CCC'], key: { '#': { item: 'embers:caminite_bricks' }, A: { item: 'embers:caminite_plate' }, B: [{ tag: 'c:storage_blocks/charcoal' }, { tag: 'c:storage_blocks/coal' }], C: { tag: 'c:ingots/bronze' } }, result: { id: 'embers:melter', count: 1 } })
    event.json('embers:recipe/mixer_centrifuge', { type: 'minecraft:crafting_shaped', category: 'misc', pattern: ['###', '#A#', 'BCB'], key: { '#': { tag: 'c:plates/bronze' }, A: { tag: 'c:ingots/copper' }, B: { tag: 'c:ingots/bronze' }, C: { item: 'embers:mechanical_core' } }, result: { id: 'embers:mixer_centrifuge', count: 1 } })
    event.json('embers:recipe/clockwork_attenuator', { type: 'minecraft:crafting_shaped', category: 'misc', pattern: ['#', 'A', 'B'], key: { '#': { item: 'minecraft:lapis_lazuli' }, A: { item: 'minecraft:paper' }, B: { tag: 'c:plates/silver' } }, result: { id: 'embers:clockwork_attenuator', count: 1 } })
    event.json('embers:recipe/cinder_plinth', { type: 'minecraft:crafting_shaped', category: 'misc', pattern: [' # ', 'ABA', '#C#'], key: { '#': { tag: 'c:plates/lead' }, A: { tag: 'c:ingots/silver' }, B: [{ tag: 'c:storage_blocks/charcoal' }, { tag: 'c:storage_blocks/coal' }], C: { item: 'embers:caminite_bricks' } }, result: { id: 'embers:cinder_plinth', count: 1 } })
    event.json('embers:recipe/dawnstone_anvil', { type: 'minecraft:crafting_shaped', category: 'misc', pattern: ['###', ' A ', 'BBB'], key: { '#': { tag: 'c:storage_blocks/dawnstone' }, A: { item: 'embers:wildfire_core' }, B: { item: 'embers:caminite_bricks' } }, result: { id: 'embers:dawnstone_anvil', count: 1 } })
    event.json('totemic:recipe/flute', { type: 'minecraft:crafting_shaped', category: 'misc', pattern: [' #A', ' A ', 'A  '], key: { '#': { item: 'totemic:cedar_leaves' }, A: { tag: 'c:rods/wooden' } }, result: { id: 'totemic:flute', count: 1 } })
    event.json('modern_industrialization:recipe/vanilla_recipes/chains', { type: 'minecraft:crafting_shaped', pattern: ['#', 'A', '#'], key: { '#': { tag: 'c:nuggets/steel' }, A: { tag: 'c:ingots/steel' } }, result: { id: 'minecraft:chain', count: 12 } })
    event.json('minecraft:recipe/chain', { type: 'minecraft:crafting_shaped', category: 'misc', pattern: ['#', 'A', '#'], key: { '#': { tag: 'c:nuggets/iron' }, A: { tag: 'c:ingots/iron' } }, result: { id: 'minecraft:chain', count: 6 } })
    event.json('framedblocks:recipe/framed_chest', { "type": "minecraft:crafting_shaped", "category": "building", "pattern": ["###", "#A#", "###"], "key": { "#": { "item": "framedblocks:framed_cube" }, "A": { "tag": "c:chests/wooden" } }, "result": { "id": "framedblocks:framed_chest", "count": 1 } })
    event.json('twilightforest:recipe/wood/twilight_oak_trapped_chest', { "type": "minecraft:crafting_shaped", "group": "trapped_chest", "category": "redstone", "pattern": ["#A"], "key": { "#": { "item": "twilightforest:twilight_oak_chest" }, "A": { "item": "minecraft:tripwire_hook" } }, "result": { "id": "twilightforest:twilight_oak_trapped_chest", "count": 1 } })
    event.json('twilightforest:recipe/wood/canopy_trapped_chest', { "type": "minecraft:crafting_shaped", "group": "trapped_chest", "category": "redstone", "pattern": ["#A"], "key": { "#": { "item": "twilightforest:canopy_chest" }, "A": { "item": "minecraft:tripwire_hook" } }, "result": { "id": "twilightforest:canopy_trapped_chest", "count": 1 } })
    event.json('twilightforest:recipe/wood/mangrove_trapped_chest', { "type": "minecraft:crafting_shaped", "group": "trapped_chest", "category": "redstone", "pattern": ["#A"], "key": { "#": { "item": "twilightforest:mangrove_chest" }, "A": { "item": "minecraft:tripwire_hook" } }, "result": { "id": "twilightforest:mangrove_trapped_chest", "count": 1 } })
    event.json('twilightforest:recipe/wood/dark_trapped_chest', { "type": "minecraft:crafting_shaped", "group": "trapped_chest", "category": "redstone", "pattern": ["#A"], "key": { "#": { "item": "twilightforest:dark_chest" }, "A": { "item": "minecraft:tripwire_hook" } }, "result": { "id": "twilightforest:dark_trapped_chest", "count": 1 } })
    event.json('twilightforest:recipe/wood/time_trapped_chest', { "type": "minecraft:crafting_shaped", "group": "trapped_chest", "category": "redstone", "pattern": ["#A"], "key": { "#": { "item": "twilightforest:time_chest" }, "A": { "item": "minecraft:tripwire_hook" } }, "result": { "id": "twilightforest:time_trapped_chest", "count": 1 } })
    event.json('twilightforest:recipe/wood/transformation_trapped_chest', { "type": "minecraft:crafting_shaped", "group": "trapped_chest", "category": "redstone", "pattern": ["#A"], "key": { "#": { "item": "twilightforest:transformation_chest" }, "A": { "item": "minecraft:tripwire_hook" } }, "result": { "id": "twilightforest:transformation_trapped_chest", "count": 1 } })
    event.json('twilightforest:recipe/wood/mining_trapped_chest', { "type": "minecraft:crafting_shaped", "group": "trapped_chest", "category": "redstone", "pattern": ["#A"], "key": { "#": { "item": "twilightforest:mining_chest" }, "A": { "item": "minecraft:tripwire_hook" } }, "result": { "id": "twilightforest:mining_trapped_chest", "count": 1 } })
    event.json('twilightforest:recipe/wood/sorting_trapped_chest', { "type": "minecraft:crafting_shaped", "group": "trapped_chest", "category": "redstone", "pattern": ["#A"], "key": { "#": { "item": "twilightforest:sorting_chest" }, "A": { "item": "minecraft:tripwire_hook" } }, "result": { "id": "twilightforest:sorting_trapped_chest", "count": 1 } })
    event.json('witchery:recipe/iron_witches_oven_fume_extension', { "type": "minecraft:crafting_shaped", "category": "misc", "pattern": ["#A#", "#B#", "CDC"], "key": { "#": { "item": "minecraft:iron_bars" }, "A": { "item": "minecraft:lava_bucket" }, "B": { "item": "minecraft:glowstone" }, "C": { "tag": "c:storage_blocks/iron" }, "D": { "item": "minecraft:iron_trapdoor" } }, "result": { "id": "witchery:iron_witches_oven_fume_extension", "count": 1 } })
    event.json('prettypipes:recipe/crafting_terminal', { "type": "minecraft:crafting_shaped", "pattern": [" # ", "ABA", " A "], "key": { "#": { "item": "justenoughcraftingtables:crafting_station" }, "A": { "tag": "c:dusts/redstone" }, "B": { "item": "prettypipes:item_terminal" } }, "result": { "id": "prettypipes:crafting_terminal", "count": 1 } })
    event.json('witchery:recipe/bear_trap', { "type": "minecraft:crafting_shaped", "category": "misc", "pattern": ["#A#", "BBB"], "key": { "#": { "item": "witchery:wolfsbane" }, "A": { "item": "minecraft:shears" }, "B": { "tag": "c:ingots/iron" } }, "result": { "id": "witchery:bear_trap", "count": 1 } })
    event.json('goety:recipe/empty_soul_jar', { "type": "minecraft:crafting_shaped", "pattern": [" # ", "#A#", "###"], "key": { "#": { "item": "goety:shade_stone" }, "A": { "item": "witchery:jar" } }, "result": { "id": "goety:empty_soul_jar", "count": 1 } })
    event.json('goety:recipe/flame_capture', {"type":"minecraft:crafting_shaped","pattern":[" # ","# #"," # "],"key":{"#":{"item":"goety:cursed_ingot"}},"result":{"id":"goety:flame_capture","count":1}})
})
ServerEvents.recipes(event => {
    event.remove({ id: 'goety:empty_focus_craft' })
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
    event.remove({ id: 'embers:raw_caminite_block' })
    event.remove({ id: 'embers:raw_caminite_plate' })
    event.remove({ id: 'horsepowered:crafting/hand_grindstone' })
    event.remove({ id: 'horsepowered:crafting/generator' })
    event.remove({ id: 'horsepowered:crafting/granite_anvil' })
    event.remove({ id: 'horsepowered:crafting/wooden_hopper' })
    event.remove({ id: 'horsepowered:drying/clay_to_terracotta' })
    event.remove({ id: 'minecraft:map' })
    event.remove({ id: 'farmersdelight:book_from_canvas' })
    event.remove({ id: 'minecraft:book' })
    event.remove({ id: 'immersiveengineering:crafting/stick_steel' })
    event.remove({ id: 'emendatusenigmatica:rod/from_ingot/steel' })
    event.remove({ id: 'ad_astra:steel_rod' })
    event.remove({ id: 'embers:mixing/molten_dawnstone' })
    event.remove({ id: 'mazusfurnaces:kiln/charcoal_from_pit' })
    event.remove({ id: 'mazusfurnaces:kiln/charcoal' })
    event.remove({ id: 'natures_spirit:charcoal_from_coconuts' })
    event.remove({ id: 'naturalist:leather_from_smelting_hide' })
    event.remove({ id: 'ad_astra:smelting/cheese_from_smelting_moon_cheese_ore' })
    event.remove({ id: 'mowziesmobs:charcoal' })
    event.remove({ id: 'mazusfurnaces:kiln/glass' })
    event.remove({ id: 'mazusfurnaces:kiln/brick' })
    event.remove({ id: 'overgeared:steel_hammer_head_from_cast_blasting' })
    event.remove({ id: 'overgeared:steel_hammer_head_from_cast_blasting' })
    event.remove({ id: 'overgeared:steel_hammer_head_from_cast_smelting' })
    event.remove({ id: 'overgeared:steel_hammer_head_from_cast_smelting' })
    event.remove({ id: 'emendatusenigmatica:enigmatic_hammer' })
    event.remove({ id: 'overgeared:casting_furnace' })
    event.remove({ id: 'overgeared:nether_alloy_furnace' })
    event.remove({ id: 'overgeared:alloy_furnace' })
    event.remove({ id: 'overgeared:drafting_table' })
    event.remove({ id: 'overgeared:empty_blueprint' })
    event.remove({ id: 'overgeared:heated_copper_ingot_from_blasting_raw_copper' })
    event.remove({ id: 'overgeared:heated_copper_ingot_from_blasting_copper_ore' })
    event.remove({ id: 'overgeared:heated_iron_ingot_from_blasting_deepslate_iron_ore' })
    event.remove({ id: 'overgeared:heated_iron_ingot_from_blasting_raw_iron' })
    event.remove({ id: 'overgeared:heated_silver_ingot_from_blasting_silver_ingot' })
    event.remove({ id: 'overgeared:heated_silver_ingot_from_smelting_silver_ingot' })
    event.remove({ id: 'mazusfurnaces_overgeared_compat:nether_forge/heated_silver_ingot' })
    event.remove({ id: 'mazusfurnaces_overgeared_compat:bloomery/crude_steel' })
    event.remove({ id: 'mazusfurnaces_overgeared_compat:iron_furnace/crude_steel' })
    event.remove({ id: 'overgeared:crude_steel_from_alloying' })
    event.remove({ id: 'overgeared:crude_steel_from_nether_alloying' })
    event.remove({ id: 'overgeared:heated_netherite_alloy' })
    event.remove({ id: 'overgeared:copper_axe_head_from_cast_smelting' })
    event.remove({ id: 'overgeared:copper_hammer_head_from_cast_smelting' })
    event.remove({ id: 'overgeared:copper_hoe_head_from_cast_smelting' })
    event.remove({ id: 'overgeared:copper_pickaxe_head_from_cast_smelting' })
    event.remove({ id: 'overgeared:copper_shovel_head_from_cast_smelting' })
    event.remove({ id: 'overgeared:copper_sword_blade_from_cast_smelting' })
    event.remove({ id: 'overgeared:golden_axe_head_from_cast_smelting' })
    event.remove({ id: 'overgeared:golden_hoe_head_from_cast_smelting' })
    event.remove({ id: 'overgeared:golden_pickaxe_head_from_cast_smelting' })
    event.remove({ id: 'overgeared:golden_shovel_head_from_cast_smelting' })
    event.remove({ id: 'overgeared:golden_sword_blade_from_cast_smelting' })
    event.remove({ id: 'overgeared:iron_axe_head_from_cast_smelting' })
    event.remove({ id: 'overgeared:iron_hoe_head_from_cast_smelting' })
    event.remove({ id: 'overgeared:iron_pickaxe_head_from_cast_smelting' })
    event.remove({ id: 'overgeared:iron_shovel_head_from_cast_smelting' })
    event.remove({ id: 'overgeared:iron_sword_blade_from_cast_smelting' })
    event.remove({ id: 'overgeared:steel_axe_head_from_cast_smelting' })
    event.remove({ id: 'overgeared:steel_hoe_head_from_cast_smelting' })
    event.remove({ id: 'overgeared:steel_pickaxe_head_from_cast_smelting' })
    event.remove({ id: 'overgeared:steel_shovel_head_from_cast_smelting' })
    event.remove({ id: 'overgeared:steel_sword_blade_from_cast_smelting' })
    event.remove({ id: 'overgeared:iron_axe_head_from_casting_furnace' })
    event.remove({ id: 'overgeared:iron_hoe_head_from_casting_furnace' })
    event.remove({ id: 'overgeared:iron_pickaxe_head_from_casting_furnace' })
    event.remove({ id: 'overgeared:iron_shovel_head_from_casting_furnace' })
    event.remove({ id: 'overgeared:iron_sword_blade_from_casting_furnace' })
    event.remove({ id: 'overgeared:steel_axe_head_from_casting_furnace' })
    event.remove({ id: 'overgeared:steel_hammer_head_from_casting_furnace' })
    event.remove({ id: 'overgeared:steel_hoe_head_from_casting_furnace' })
    event.remove({ id: 'overgeared:steel_pickaxe_head_from_casting_furnace' })
    event.remove({ id: 'overgeared:steel_shovel_head_from_casting_furnace' })
    event.remove({ id: 'overgeared:steel_sword_blade_from_casting_furnace' })
    event.remove({ id: 'overgeared:copper_axe_head_from_cast_blasting' })
    event.remove({ id: 'overgeared:copper_hammer_head_from_cast_blasting' })
    event.remove({ id: 'overgeared:copper_hoe_head_from_cast_blasting' })
    event.remove({ id: 'overgeared:copper_pickaxe_head_from_cast_blasting' })
    event.remove({ id: 'overgeared:copper_shovel_head_from_cast_blasting' })
    event.remove({ id: 'overgeared:copper_sword_blade_from_cast_blasting' })
    event.remove({ id: 'overgeared:golden_axe_head_from_cast_blasting' })
    event.remove({ id: 'overgeared:golden_hoe_head_from_cast_blasting' })
    event.remove({ id: 'overgeared:golden_pickaxe_head_from_cast_blasting' })
    event.remove({ id: 'overgeared:golden_shovel_head_from_cast_blasting' })
    event.remove({ id: 'overgeared:golden_sword_blade_from_cast_blasting' })
    event.remove({ id: 'overgeared:iron_axe_head_from_cast_blasting' })
    event.remove({ id: 'overgeared:iron_hoe_head_from_cast_blasting' })
    event.remove({ id: 'overgeared:iron_pickaxe_head_from_cast_blasting' })
    event.remove({ id: 'overgeared:iron_shovel_head_from_cast_blasting' })
    event.remove({ id: 'overgeared:iron_sword_blade_from_cast_blasting' })
    event.remove({ id: 'overgeared:steel_axe_head_from_cast_blasting' })
    event.remove({ id: 'overgeared:steel_hoe_head_from_cast_blasting' })
    event.remove({ id: 'overgeared:steel_pickaxe_head_from_cast_blasting' })
    event.remove({ id: 'overgeared:steel_shovel_head_from_cast_blasting' })
    event.remove({ id: 'overgeared:steel_sword_blade_from_cast_blasting' })
    event.remove({ id: 'eternal_starlight:blast_furnace_from_cinder_brick' })
    event.remove({ id: 'modern_industrialization:vanilla_recipes/blast_furnace_asbl' })
    event.remove({ id: 'mazusfurnaces:bloomery' })
    event.remove({ id: 'farmersdelight:bamboo_basket' })
    event.remove({ id: 'overgeared:copper_ingot_from_nuggets' })
    event.remove({ id: 'overgeared:heated_iron_ingot_from_blasting_iron_ingot' })
    event.remove({ id: 'overgeared:heated_copper_ingot_from_blasting_copper_ingot' })
    event.remove({ id: 'overgeared:heated_copper_ingot_from_smelting_copper_ingot' })
    event.remove({ id: 'overgeared:heated_crude_steel_from_blasting_crude_steel' })
    event.remove({ id: 'overgeared:heated_steel_ingot_from_blasting_steel_ingot' })
    event.remove({ id: 'minecraft:golden_sword' })
    event.remove({ id: 'mazusfurnaces:bloomery/iron_ingot' })
    event.remove({ id: 'mazusfurnaces:bloomery/iron_with_coal' })
    event.remove({ id: 'mazusfurnaces:iron_furnace' })
    event.remove({ id: 'born_in_chaos_v1:monster_skin_k' })
    event.remove({ id: 'horsepowered:drying/rotten_flesh_to_leather' })
    event.remove({ id: 'horsepowered:drying/saplings_to_dead_bush' })
    event.remove({ id: 'horsepowered:drying/wet_sponge_to_sponge' })
    event.remove({ id: 'horsepowered:drying/mud_to_dirt' })
    event.remove({ id: 'horsepowered:drying/kelp_to_dried_kelp' })
    event.remove({ id: 'mazusfurnaces:iron_furnace/iron_ingot' })
    event.remove({ id: 'mazusfurnaces:iron_furnace/iron_with_coal' })
    event.remove({ id: 'mazusfurnaces:iron_furnace/iron_with_coal_in_charge' })
    event.remove({ id: 'overgeared:gold_nugget_from_blasting_golden_sword_blade' })
    event.remove({ id: 'overgeared:gold_nugget_from_smelting_golden_sword_blade' })
    event.remove({ id: 'overgeared:gold_nugget_from_blasting_golden_axe_head' })
    event.remove({ id: 'overgeared:gold_nugget_from_blasting_golden_hoe_head' })
    event.remove({ id: 'overgeared:gold_nugget_from_blasting_golden_pickaxe_head' })
    event.remove({ id: 'overgeared:gold_nugget_from_blasting_golden_shovel_head' })
    event.remove({ id: 'overgeared:gold_nugget_from_smelting_golden_axe_head' })
    event.remove({ id: 'overgeared:gold_nugget_from_smelting_golden_hoe_head' })
    event.remove({ id: 'overgeared:gold_nugget_from_smelting_golden_pickaxe_head' })
    event.remove({ id: 'overgeared:gold_nugget_from_smelting_golden_shovel_head' })
    event.remove({ id: 'shieldexp:golden_shield' })
    event.remove({ id: 'eternal_starlight:shield_from_deepsilver_ingot' })
    event.remove({ id: 'farmersdelight:golden_knife' })
    event.remove({ id: 'quark:tweaks/crafting/utility/better_stone_tools/pickaxe' })
    event.remove({ id: 'overgeared:clay_tool_cast' })
    event.remove({ id: 'mazusfurnaces_overgeared_compat:nether_forge/heated_bridge' })
    event.remove({ id: 'mazusfurnaces_overgeared_compat:nether_forge/heated_copper_ingot' })
    event.remove({ id: 'mazusfurnaces_overgeared_compat:nether_forge/heated_crude_steel' })
    event.remove({ id: 'mazusfurnaces_overgeared_compat:nether_forge/heated_iron_ingot' })
    event.remove({ id: 'mazusfurnaces_overgeared_compat:nether_forge/heated_steel_ingot' })
    event.remove({ id: 'mazusfurnaces_overgeared_compat:nether_forge/mold_casting' })
    event.remove({ id: 'mazusfurnaces_overgeared_compat:nether_forge/recycle_copper' })
    event.remove({ id: 'mazusfurnaces_overgeared_compat:nether_forge/recycle_gold' })
    event.remove({ id: 'mazusfurnaces_overgeared_compat:nether_forge/recycle_iron' })
    event.remove({ id: 'overgeared:dynamic_tool_cast' })
    event.remove({ id: 'minecraft:golden_hoe' })
    event.remove({ id: 'decursio_companion:unfired_clay_brick' })
    event.remove({ id: 'minecraft:golden_axe' })
    event.remove({ id: 'minecraft:golden_shovel' })
    event.remove({ id: 'farmersdelight:rice' })
    event.remove({ id: 'horsepowered:crafting/chopper' })
    event.remove({ id: 'horsepowered:crafting/animal_trap' })
    event.remove({ id: 'horsepowered:crafting/grindstone' })
    event.remove({ id: 'mazusfurnaces:nether_forge/netherite_ingot' })
    event.remove({ id: 'mazusfurnaces:nether_forge' })
    event.remove({ id: 'mazusfurnaces:iron_furnace/copper_ingot' })
    event.remove({ id: 'mazusfurnaces_overgeared_compat:iron_furnace/heated_crude_steel' })
    event.remove({ id: 'mazusfurnaces_overgeared_compat:iron_furnace/heated_steel_ingot' })
    event.remove({ id: 'mazusfurnaces:iron_furnace/gold_ingot' })
    event.remove({ id: 'mazusfurnaces:bloomery/gold_ingot' })
    event.remove({ id: 'mazusfurnaces:bloomery/copper_ingot' })
    event.remove({ id: 'mazusfurnaces_overgeared_compat:bloomery/heated_steel_ingot' })
    event.remove({ id: 'mazusfurnaces_overgeared_compat:bloomery/heated_crude_steel' })
    event.remove({ id: 'immersiveengineering:crafting/electrum_mix' })
    event.remove({ id: 'immersiveengineering:crafting/constantan_mix' })
    event.remove({ id: 'modern_industrialization:materials/bronze_dust' })
    event.remove({ id: 'modern_industrialization:materials/uncooked_steel_dust' })
    event.remove({ id: 'mazusfurnaces:kiln/redstone_from_ore' })
    event.remove({ id: 'mazusfurnaces:kiln/coal_from_ore' })
    event.remove({ id: 'mazusfurnaces:kiln/emerald_from_ore' })
    event.remove({ id: 'mazusfurnaces:kiln/quartz_from_ore' })
    event.remove({ id: 'mazusfurnaces:kiln/lapis_from_ore' })
    event.remove({ id: 'mazusfurnaces:kiln/diamond_from_ore' })
    event.remove({ id: 'naturalist:pumpkin_pie' })
    event.remove({ id: 'minecraft:pumpkin_pie' })
    event.remove({ id: 'natures_spirit:pizza' })
    event.remove({ id: 'transmutation:coal_ingot' })
    event.remove({ id: 'transmutation:coal_from_coal_ingot' })
    event.remove({ id: 'transmutation:charcoal_ingot' })
    event.remove({ id: 'transmutation:charcoal_from_charcoal_ingot' })
    event.remove({ id: 'transmutation:grinding/blaze_powder' })
    event.remove({ id: 'transmutation:grinding/netherrack_dust' })
    event.remove({ id: 'transmutation:grinding/quartz_dust' })
    event.remove({ id: 'transmutation:grinding/quartz_dust_from_quartz_block' })
    event.remove({ id: 'transmutation:mortar_and_pestle' })
    event.remove({ id: 'transmutation:philosophers_stone' })
    event.remove({ id: 'craftingstation:crafting_station_slab' })
    event.remove({ id: 'justenoughcraftingtables:crafting_station_from_slabs' })
    event.remove({ id: 'craftingstation:crafting_station' })
    event.remove({ id: 'transmutation:transmutation/coal_ingot_to_copper' })
    event.remove({ id: 'decursio_companion:golden_pickaxe' })
    event.remove({ id: 'yo_hooks:gold_hook_head' })
    event.remove({ id: 'overgeared:blueprint_cloning' })
    event.remove({ id: 'overgeared:blueprint_cloning/expert' })
    event.remove({ id: 'overgeared:blueprint_cloning/master' })
    event.remove({ id: 'overgeared:blueprint_cloning/perfect' })
    event.remove({ id: 'overgeared:blueprint_cloning/poor' })
    event.remove({ id: 'overgeared:blueprint_cloning/well' })
    event.remove({ id: 'overgeared:golden_axe_head' })
    event.remove({ id: 'overgeared:golden_axe_head_2' })
    event.remove({ id: 'overgeared:golden_hoe_head' })
    event.remove({ id: 'overgeared:golden_pickaxe_head' })
    event.remove({ id: 'overgeared:golden_shovel_head' })
    event.remove({ id: 'overgeared:golden_sword_blade' })
    event.remove({ id: 'launchers_and_arrows:long_bow' })
    event.remove({ id: 'launchers_and_arrows:rapid_bow' })
    event.remove({ id: 'launchers_and_arrows:multishot_bow' })
    event.remove({ id: 'mazusfurnaces:nether_forge/recycle_iron' })
    event.remove({ id: 'mazusfurnaces:nether_forge/recycle_gold' })
    event.remove({ id: 'oritech:biosteel_blockblock' })
    event.remove({ id: 'mazusfurnaces:bloomery/recycle_iron' })
    event.remove({ id: 'mazusfurnaces:iron_furnace/recycle_gold' })
    event.remove({ id: 'mazusfurnaces:iron_furnace/recycle_iron' })
    event.remove({ id: 'mazusfurnaces_overgeared_compat:bloomery/recycle_iron' })
    event.remove({ id: 'mazusfurnaces_overgeared_compat:bloomery/recycle_copper' })
    event.remove({ id: 'mazusfurnaces_overgeared_compat:bloomery/recycle_gold' })
    event.remove({ id: 'mazusfurnaces_overgeared_compat:iron_furnace/recycle_copper' })
    event.remove({ id: 'mazusfurnaces_overgeared_compat:iron_furnace/recycle_gold' })
    event.remove({ id: 'mazusfurnaces_overgeared_compat:iron_furnace/recycle_iron' })
    event.remove({ id: 'minecraft:iron_helmet' })
    event.remove({ id: 'minecraft:iron_chestplate' })
    event.remove({ id: 'minecraft:iron_leggings' })
    event.remove({ id: 'minecraft:iron_boots' })
    event.remove({ id: 'minecraft:golden_helmet' })
    event.remove({ id: 'minecraft:golden_chestplate' })
    event.remove({ id: 'minecraft:golden_leggings' })
    event.remove({ id: 'minecraft:golden_boots' })
    event.remove({ id: 'embers:alchemy/aluminum_crystal_seed' })
    event.remove({ id: 'embers:melting/gears/aluminum' })
    event.remove({ id: 'embers:melting/ingots/aluminum' })
    event.remove({ id: 'embers:melting/nuggets/aluminum' })
    event.remove({ id: 'embers:melting/ores/aluminum_iron' })
    event.remove({ id: 'embers:melting/plates/aluminum' })
    event.remove({ id: 'embers:melting/raw_materials/aluminum_iron' })
    event.remove({ id: 'embers:melting/storage_blocks/aluminum' })
    event.remove({ id: 'embers:melting/storage_blocks/raw_aluminum_iron' })
    event.remove({ id: 'embers:metal_coefficient/storage_blocks/aluminum' })
    event.remove({ id: 'embers:stamping/gears/aluminum' })
    event.remove({ id: 'embers:stamping/ingots/aluminum' })
    event.remove({ id: 'embers:stamping/nuggets/aluminum' })
    event.remove({ id: 'embers:stamping/plates/aluminum' })
    event.remove({ id: 'mazusfurnaces:obsidian_lining' })
    event.remove({ id: 'mazusfurnaces:earth_lining' })
    event.remove({ id: 'horsepowered:pressing/allium_to_dye' })
    event.remove({ id: 'horsepowered:pressing/azure_bluet_to_dye' })
    event.remove({ id: 'horsepowered:pressing/beetroot_seeds_to_oil' })
    event.remove({ id: 'horsepowered:pressing/blue_orchid_to_dye' })
    event.remove({ id: 'horsepowered:pressing/cactus_to_dye' })
    event.remove({ id: 'horsepowered:pressing/cornflower_to_dye' })
    event.remove({ id: 'horsepowered:pressing/dandelion_to_dye' })
    event.remove({ id: 'horsepowered:pressing/lilac_to_dye' })
    event.remove({ id: 'horsepowered:pressing/lily_of_the_valley_to_dye' })
    event.remove({ id: 'horsepowered:pressing/melon_seeds_to_oil' })
    event.remove({ id: 'horsepowered:pressing/orange_tulip_to_dye' })
    event.remove({ id: 'horsepowered:pressing/oxeye_daisy_to_dye' })
    event.remove({ id: 'horsepowered:pressing/peony_to_dye' })
    event.remove({ id: 'horsepowered:pressing/pink_tulip_to_dye' })
    event.remove({ id: 'horsepowered:pressing/pitcher_plant_to_dye' })
    event.remove({ id: 'horsepowered:pressing/poppy_to_dye' })
    event.remove({ id: 'horsepowered:pressing/pumpkin_seeds_to_oil' })
    event.remove({ id: 'horsepowered:pressing/red_tulip_to_dye' })
    event.remove({ id: 'horsepowered:pressing/rose_bush_to_dye' })
    event.remove({ id: 'horsepowered:pressing/seeds_to_oil' })
    event.remove({ id: 'horsepowered:pressing/sunflower_to_dye' })
    event.remove({ id: 'horsepowered:pressing/torchflower_seeds_to_oil' })
    event.remove({ id: 'horsepowered:pressing/torchflower_to_dye' })
    event.remove({ id: 'horsepowered:pressing/white_tulip_to_dye' })
    event.remove({ id: 'horsepowered:pressing/wither_rose_to_dye' })
    event.remove({ id: 'oritech:copper_dust' })
    event.remove({ id: 'modern_industrialization:vanilla_recipes/lignite_torch' })
    event.remove({ id: 'born_in_chaos_v1:fire_dust_k_1' })
    event.remove({ id: 'embers:ember_energy_converter' })
    event.remove({ id: 'embers:ember_bore' })
    event.remove({ id: 'embers:ember_activator' })
    event.remove({ id: 'embers:mechanical_core' })
    event.remove({ id: 'farmersdelight:cutting/bamboo_basket' })
    event.remove({ id: 'farmersdelight:wooden_basket' })
    event.remove({ id: 'farmersdelight:cutting/wooden_basket' })
    event.remove({ id: 'totemic:tipi_from_wool' })
    event.remove({ id: 'modern_industrialization:vanilla_recipes/easy_chest' })
    event.shaped('minecraft:chest', ['BAB', 'A#A', 'BAB'], { '#': '#c:nuggets/bronze', 'A': 'totemic:cedar_planks', 'B': '#totemic:cedar_logs' }).id('decursio_companion:harder_chest')
    event.shaped(Item.of('minecraft:chest', 4), ['BAB', 'A#A', 'BAB'], { '#': '#c:nuggets/bronze', 'A': '#minecraft:planks', 'B': 'embers:sealed_planks' }).id('decursio_companion:harder_chest_2')
    event.shaped(Item.of('minecraft:chest', 16), ['###', '# #', '###'], { '#': '#immersiveengineering:treated_wood' }).id('decursio_companion:easier_chest')
    event.shaped('twilightforest:twilight_oak_chest', ['###', '# #', '###'], { '#': 'twilightforest:twilight_oak_planks' }).group('chest').id('twilightforest:wood/twilight_oak_chest2')
    event.shaped('twilightforest:canopy_chest', ['###', '# #', '###'], { '#': 'twilightforest:canopy_planks' }).group('chest').id('twilightforest:wood/canopy_chest2')
    event.shaped('twilightforest:mangrove_chest', ['###', '# #', '###'], { '#': 'twilightforest:mangrove_planks' }).group('chest').id('twilightforest:wood/mangrove_chest2')
    event.shaped('twilightforest:dark_chest', ['###', '# #', '###'], { '#': 'twilightforest:dark_planks' }).group('chest').id('twilightforest:wood/dark_chest2')
    event.shaped('twilightforest:time_chest', ['###', '# #', '###'], { '#': 'twilightforest:time_planks' }).group('chest').id('twilightforest:wood/time_chest2')
    event.shaped('twilightforest:transformation_chest', ['###', '# #', '###'], { '#': 'twilightforest:transformation_planks' }).group('chest').id('twilightforest:wood/transformation_chest2')
    event.shaped('twilightforest:mining_chest', ['###', '# #', '###'], { '#': 'twilightforest:mining_planks' }).group('chest').id('twilightforest:wood/mining_chest2')
    event.shaped('twilightforest:sorting_chest', ['###', '# #', '###'], { '#': 'twilightforest:sorting_planks' }).group('chest').id('twilightforest:wood/sorting_chest2')
    event.remove({ id: 'ad_astra:blasting/cheese_from_blasting_moon_cheese_ore' })
    event.remove({ id: 'undergarden:cloggrum_bucket' })
    event.remove({ id: 'minecraft:flower_pot' })
    event.shaped('ytech:unfired_flower_pot', ['# #', ' # '], { '#': 'firstworks:unfired_clay_brick' }).id('decursio_companion:unfired_flower_pot')
    event.shaped('minecraft:crafting_table', ['##', '##'], { '#': '#minecraft:planks' }).id('decursio_companion:crafting_table_2')
    event.shaped('justenoughcraftingtables:crafting_station', ['###', 'ABA', 'ACA'], { '#': '#c:leathers', 'A': '#minecraft:planks', 'B': '#c:gears/iron', 'C': 'minecraft:observer' }).id('decursio_companion:crafting_station')
    event.shaped('minecraft:crafting_table', ['###', 'ABA', 'ACA'], { '#': 'minecraft:leather', 'A': '#minecraft:planks', 'B': '#c:gears/copper', 'C': 'primitive_crafting:primitive_table' }).id('decursio_companion:crafting_table_1')
    event.remove({ id: 'witchery:ritual/rite_of_sunbinding' })
    event.remove({ id: 'goety:totem_of_roots' })
    event.remove({ id: 'goety:haunted/haunted_sapling_craft' })
    event.remove({ id: 'goety:magic_emerald_craft' })
    event.remove({ id: 'goety:savage_tooth_craft' })
    event.remove({ id: 'goety:haunted/haunted_jug' })
    event.remove({ id: 'goety:chill_fabric' })
    event.remove({ id: 'goety:dark_fabric' })
    event.remove({ id: 'goety:gale_fabric' })
    event.remove({ id: 'goety:magic_fabric' })
    event.remove({ id: 'goety:occult_fabric' })
    event.remove({ id: 'goety:spirit_fabric' })
    event.remove({ id: 'goety:witch_hat' })
    event.remove({ id: 'goety:switch/witch_hat_hedge_reverse' })
    event.remove({ id: 'goety:switch/witch_hat_hedge' })
    event.remove({ id: 'goety:witch_robe' })
    event.remove({ id: 'goety:switch/witch_robe_hedge_reverse' })
    event.remove({ id: 'goety:switch/witch_robe_hedge' })
    event.remove({ id: 'goety:sculk_grower' })
    event.remove({ id: 'goety:summon_apostle2' })
    event.remove({ id: 'overgeared:steel_ingot_from_cooling' })
    event.remove({ id: 'overgeared:crude_steel_from_cooling' })
    event.remove({ id: 'witchery:cauldron_crafting/mutandis_extremis' })
    event.remove({ id: 'goety:forbidden_scroll' })
    event.remove({ id: 'thaumaturge:dust_trigger/bookshelf_to_thaumonomicon' })
    event.remove({ id: 'legendary_monsters:iron_ingot_knights_sword_half' })
    event.remove({ id: 'oritech:iron_dust' })
    event.remove({ id: 'embers:alchemy/dynamic_crystal_seed' })
    event.remove({ id: 'embers:alchemy/nickel_crystal_seed' })
    event.remove({ id: 'embers:alchemy/iron_crystal_seed' })
    event.remove({ id: 'embers:alchemy/isolated_materia' })
    event.remove({ id: 'immersiveengineering:crafting/alloybrick_from_slab' })
    event.remove({ id: 'immersiveengineering:crafting/cokebrick_from_slab' })
    event.remove({ id: 'immersiveengineering:crafting/blastbrick_from_slab' })
    event.remove({ id: 'oritech:compat/immersiveengineering/alloying/electrum' })
    event.remove({ id: 'oritech:compat/immersiveengineering/alloying/adamant' })
    event.remove({ id: 'oritech:compat/immersiveengineering/alloying/coppergem' })
    event.remove({ id: 'oritech:compat/immersiveengineering/alloying/nickelgem' })
    event.remove({ id: 'oritech:compat/immersiveengineering/alloying/duratium' })
    event.remove({ id: 'oritech:compat/immersiveengineering/alloying/platinumgem' })
    event.remove({ id: 'oritech:compat/immersiveengineering/alloying/biosteel' })
    event.remove({ id: 'oritech:compat/immersiveengineering/alloying/goldgem' })
    event.remove({ id: 'oritech:compat/immersiveengineering/alloying/irongem' })
    event.remove({ id: 'oritech:compat/immersiveengineering/alloying/energite' })
    event.remove({ id: 'goety:pale_steel_ingot' })
    event.remove({ id: 'goety:empty_focus_craft2' })
    event.shaped('minecraft:trident', ['## ', '#A ', '  B'], { '#': 'goety:savage_tooth', 'A': 'minecraft:heart_of_the_sea', 'B': 'minecraft:prismarine_shard' }).id('decursio_companion:trident')
    event.remove({ id: 'naturescompass:natures_compass' })
    event.remove({ id: 'goety:focus/prisma_beam_focus' })
    event.remove({ id: 'goety:focus/swarm_focus' })
    event.remove({ id: 'goety:focus/ignite_focus' })
    event.remove({ id: 'goety:focus/rotation_focus' })
    event.remove({ id: 'goety:focus/shocking_focus' })
    event.remove({ id: 'goety:focus/frost_breath_focus' })
    event.remove({ id: 'goety:focus/earth_punch_focus' })
    event.remove({ id: 'goety:focus/scatter_focus' })
    event.remove({ id: 'goety:focus/sensing_focus' })
    event.remove({ id: 'goety:focus/biting_focus' })
    event.remove({ id: 'goety:focus/charge_focus' })
    event.remove({ id: 'goety:focus/quaking_focus' })
    event.remove({ id: 'goety:focus/water_whip_focus' })
    event.remove({ id: 'goety:focus/crafting_focus' })
    event.remove({ id: 'goety:focus/updraft_focus' })
    event.remove({ id: 'goety:focus/pulverize_focus' })
    event.remove({ id: 'goety:focus/cushion_focus' })
    event.remove({ id: 'goety:focus/command_focus' })
    event.remove({ id: 'goety:focus/water_jet_focus' })
    event.remove({ id: 'goety:focus/burrowing_focus' })
    event.remove({ id: 'goety:focus/iron_hide_focus' })
    event.remove({ id: 'goety:focus/smack_stone_focus' })
    event.remove({ id: 'goety:focus/fire_breath_focus' })
    event.remove({ id: 'goety:focus/soul_light_focus' })
    event
                                        .shaped('minecraft:stone_hoe', ['##', ' A', ' A'], {
                                            '#': '#c:cobblestones',
                                            A: '#c:rods/wooden'
                                        })
                                        .id('minecraft:stone_hoe')
                                    event
                                        .shaped('embers:raw_caminite_block', ['##', '##'], {
                                            '#': 'embers:caminite_blend'
                                        })
                                        .id('decursio_companion:raw_caminite_block')
                                    event
                                        .shaped('embers:raw_caminite_plate', ['###', '###', '###'], {
                                            '#': 'embers:caminite_blend'
                                        })
                                        .id('decursio_companion:raw_caminite_plate')
                                    event
                                        .shaped('ytech:tree_stump', ['###', '###', 'AAA'], {
                                            '#': '#minecraft:logs',
                                            A: '#c:cobblestones'
                                        })
                                        .id('decursio_companion:tree_stump')
                                    event
                                        .shaped('ytech:copper_mesh', ['###', '###', '###'], {
                                            '#': '#c:rods/copper'
                                        })
                                        .id('decursio_companion:copper_mesh')
                                    event
                                        .shaped('ytech:bronze_mesh', ['###', '###', '###'], {
                                            '#': '#c:rods/bronze'
                                        })
                                        .id('decursio_companion:bronze_mesh')
                                    event
                                        .shaped('minecraft:map', ['###', '###', '###'], { '#': 'minecraft:paper' })
                                        .id('decursio_companion:map')
                                    event
                                        .shaped('farmersdelight:golden_knife', ['#', 'A'], {
                                            '#': '#c:ingots/bronze',
                                            A: 'minecraft:stick'
                                        })
                                        .id('decursio_companion:bronze_knife')
                                    event
                                        .shaped('minecraft:golden_sword', ['#', '#', 'A'], {
                                            '#': '#c:ingots/bronze',
                                            A: 'minecraft:stick'
                                        })
                                        .id('decursio_companion:bronze_sword')
                                    event
                                        .shaped('shieldexp:golden_shield', ['###', '#A#', '###'], {
                                            '#': '#c:ingots/bronze',
                                            A: 'minecraft:stick'
                                        })
                                        .id('decursio_companion:bronze_shield')
                                    event
                                        .shaped('minecraft:golden_hoe', ['##', ' A', ' A'], {
                                            '#': '#c:ingots/bronze',
                                            A: 'minecraft:stick'
                                        })
                                        .id('decursio_companion:bronze_hoe')
                                    event
                                        .shaped('overgeared:smithing_hammer', [' # ', ' A#', 'A  '], {
                                            '#': '#c:ingots/bronze',
                                            A: '#c:rods/wooden'
                                        })
                                        .id('decursio_companion:bronze_hammer')
                                    event
                                        .shaped('minecraft:golden_axe', ['##', '#A', ' A'], {
                                            '#': '#c:ingots/bronze',
                                            A: 'minecraft:stick'
                                        })
                                        .id('decursio_companion:bronze_axe')
                                    event
                                        .shaped('minecraft:golden_shovel', ['#', 'A', 'A'], {
                                            '#': '#c:ingots/bronze',
                                            A: 'minecraft:stick'
                                        })
                                        .id('decursio_companion:bronze_shovel')
                                    event
                                        .shaped('overgeared:steel_sword', ['#', '#', 'A'], {
                                            '#': '#c:ingots/steel',
                                            A: '#c:rods/wooden'
                                        })
                                        .id('decursio_companion:steel_sword')
                                    event
                                        .shaped('overgeared:steel_pickaxe', ['###', ' A ', ' A '], {
                                            '#': '#c:ingots/steel',
                                            A: '#c:rods/wooden'
                                        })
                                        .id('decursio_companion:steel_pickaxe')
                                    event
                                        .shaped('overgeared:steel_axe', ['##', '#A', ' A'], {
                                            '#': '#c:ingots/steel',
                                            A: '#c:rods/wooden'
                                        })
                                        .id('decursio_companion:steel_axe')
                                    event
                                        .shaped('overgeared:steel_shovel', ['#', 'A', 'A'], {
                                            '#': '#c:ingots/steel',
                                            A: '#c:rods/wooden'
                                        })
                                        .id('decursio_companion:steel_shovel')
                                    event
                                        .shaped('overgeared:steel_hoe', ['##', ' A', ' A'], {
                                            '#': '#c:ingots/steel',
                                            A: '#c:rods/wooden'
                                        })
                                        .id('decursio_companion:steel_hoe')
                                    event
                                        .shaped('overgeared:copper_sword', ['#', '#', 'A'], {
                                            '#': '#c:ingots/copper',
                                            A: '#c:rods/wooden'
                                        })
                                        .id('decursio_companion:copper_sword')
                                    event
                                        .shaped('overgeared:copper_pickaxe', ['###', ' A ', ' A '], {
                                            '#': '#c:ingots/copper',
                                            A: '#c:rods/wooden'
                                        })
                                        .id('decursio_companion:copper_pickaxe')
                                    event
                                        .shaped('overgeared:copper_axe', ['##', '#A', ' A'], {
                                            '#': '#c:ingots/copper',
                                            A: '#c:rods/wooden'
                                        })
                                        .id('decursio_companion:copper_axe')
                                    event
                                        .shaped('overgeared:copper_shovel', ['#', 'A', 'A'], {
                                            '#': '#c:ingots/copper',
                                            A: '#c:rods/wooden'
                                        })
                                        .id('decursio_companion:copper_shovel')
                                    event
                                        .shaped('overgeared:copper_hoe', ['##', ' A', ' A'], {
                                            '#': '#c:ingots/copper',
                                            A: '#c:rods/wooden'
                                        })
                                        .id('decursio_companion:copper_hoe')
                                    event
                                        .shaped('mazusfurnaces:earth_lining', ['#A#', '###'], {
                                            '#': '#minecraft:dirt',
                                            A: '#c:straws'
                                        })
                                        .id('decursio_companion:earth_lining')
                                    event
                                        .shaped('horsepowered:chopper', ['###', '#A#', 'BBB'], {
                                            '#': '#c:fences/wooden',
                                            A: ['#c:plates/copper', '#c:plates/lead', '#c:plates/silver'],
                                            B: '#minecraft:logs'
                                        })
                                        .id('decursio_companion:crafting/chopper')
                                    event
                                        .shaped('horsepowered:animal_trap', ['#A#', 'A A', '#A#'], {
                                            '#': '#minecraft:planks',
                                            A: '#c:fences/wooden'
                                        })
                                        .id('decursio_companion:crafting/animal_trap')
                                    event
                                        .shaped('minecraft:saddle', ['###', '#A#'], {
                                            '#': '#c:leathers',
                                            A: 'minecraft:tripwire_hook'
                                        })
                                        .id('decursio_companion:saddle')
                                    event
                                        .shapeless('natures_spirit:whole_pizza', [
                                            '#c:doughs',
                                            'farmersdelight:tomato_sauce',
                                            'natures_spirit:cheese_bucket'
                                        ])
                                        .id('decursio_companion:pizza')
                                    event
                                        .shaped('yo_hooks:gold_hook_head', ['##', 'A#'], {
                                            '#': '#c:ingots/bronze',
                                            A: '#c:nuggets/bronze'
                                        })
                                        .id('decursio_companion:gold_hook_head')
                                    event
                                        .shaped('minecraft:chain x3', ['#', 'A', '#'], {
                                            '#': '#c:nuggets/copper',
                                            A: '#c:ingots/copper'
                                        })
                                        .id('decursio_companion:chain_from_copper')
                                    event
                                        .shaped('decursio_companion:skeletal_helmet', ['###', '# #'], {
                                            '#': 'born_in_chaos_v1:fused_bone'
                                        })
                                        .id('decursio_companion:skeletal_helmet')
                                    event
                                        .shaped('decursio_companion:skeletal_chestplate', ['# #', 'A#A', 'A#A'], {
                                            '#': 'born_in_chaos_v1:fused_bone',
                                            A: 'totemic:buffalo_hide'
                                        })
                                        .id('decursio_companion:skeletal_chestplate')
                                    event
                                        .shaped('decursio_companion:skeletal_leggings', ['###', 'A A', 'A A'], {
                                            '#': 'born_in_chaos_v1:fused_bone',
                                            A: 'totemic:buffalo_hide'
                                        })
                                        .id('decursio_companion:skeletal_leggings')
                                    event
                                        .shaped('decursio_companion:skeletal_boots', ['# #', 'A A'], {
                                            '#': 'totemic:buffalo_hide',
                                            A: 'born_in_chaos_v1:fused_bone'
                                        })
                                        .id('decursio_companion:skeletal_boots')
                                    event
                                        .shaped('launchers_and_arrows:long_bow', ['#AB', 'C B', '#AB'], {
                                            '#': '#c:ingots/iron',
                                            A: '#minecraft:planks',
                                            B: 'minecraft:string',
                                            C: 'minecraft:stick'
                                        })
                                        .id('decursio_companion:long_bow')
                                    event
                                        .shaped('launchers_and_arrows:rapid_bow', ['#AB', 'A B', 'CAB'], {
                                            '#': '#c:ingots/gold',
                                            A: 'minecraft:stick',
                                            B: 'minecraft:string',
                                            C: '#c:ingots/iron'
                                        })
                                        .id('decursio_companion:rapid_bow')
                                    event
                                        .shaped('launchers_and_arrows:multishot_bow', ['#AB', 'C B', 'DAB'], {
                                            '#': '#c:storage_blocks/copper',
                                            A: '#minecraft:planks',
                                            B: 'minecraft:string',
                                            C: 'minecraft:stick',
                                            D: '#c:ingots/iron'
                                        })
                                        .id('decursio_companion:multishot_bow')
                                    event
                                        .shaped('embers:mechanical_core', ['#A#', ' B ', '# #'], {
                                            '#': '#c:ingots/bronze',
                                            A: 'embers:caminite_bricks',
                                            B: '#c:plates/bronze'
                                        })
                                        .id('decursio_companion:mechanical_core')
                                    event
                                        .shaped('embers:ember_bore', ['#A#', '#B#', 'CCC'], {
                                            '#': 'embers:caminite_bricks',
                                            A: '#c:ingots/copper',
                                            B: 'embers:mechanical_core',
                                            C: '#c:ingots/bronze'
                                        })
                                        .id('decursio_companion:ember_bore')
                                    event
                                        .shaped('embers:ember_activator', ['###', '#B#', 'AAA'], {
                                            '#': '#c:ingots/copper',
                                            A: '#c:plates/bronze',
                                            B: 'embers:ancient_motive_core'
                                        })
                                        .id('decursio_companion:ember_activator')
                                    event
                                        .shaped('ytech:copper_shears', [' # ', 'A #', 'AA '], {
                                            '#': '#c:plates/copper',
                                            A: '#c:ingots/copper'
                                        })
                                        .id('decursio_companion:copper_shears')
                                    event
                                        .shaped('ytech:bronze_shears', [' # ', 'A #', 'AA '], {
                                            '#': '#c:plates/bronze',
                                            A: 'emendatusenigmatica:bronze_ingot'
                                        })
                                        .id('decursio_companion:bronze_shears')
                                    event
                                        .shaped('ytech:copper_knife', ['#', 'A'], {
                                            '#': '#c:ingots/copper',
                                            A: '#c:rods/wooden'
                                        })
                                        .id('decursio_companion:copper_knife')
                                    event
                                        .shaped('overgeared:steel_helmet', ['###', '# #'], {
                                            '#': '#c:ingots/steel'
                                        })
                                        .id('decursio_companion:steel_helmet')
                                    event
                                        .shaped('overgeared:steel_chestplate', ['# #', '###', '###'], {
                                            '#': '#c:ingots/steel'
                                        })
                                        .id('decursio_companion:steel_chestplate')
                                    event
                                        .shaped('overgeared:steel_leggings', ['###', '# #', '# #'], {
                                            '#': '#c:ingots/steel'
                                        })
                                        .id('decursio_companion:steel_leggings')
                                    event
                                        .shaped('overgeared:steel_boots', ['# #', '# #'], {
                                            '#': '#c:ingots/steel'
                                        })
                                        .id('decursio_companion:steel_boots')
                                    event
                                        .shaped('mazusfurnaces:iron_furnace', ['###', 'ABA', 'AAA'], {
                                            '#': '#c:plates/dawnstone',
                                            A: 'embers:caminite_bricks',
                                            B: 'embers:wildfire_core'
                                        })
                                        .id('decursio_companion:dwarven_bloomery')
                                    event
                                        .shapeless('minecraft:mud', ['#minecraft:dirt', 'minecraft:clay'])
                                        .id('decursio_companion:mud')
                                    event
                                        .shaped('firstworks:basket', ['# #', 'A A', 'BAB'], {
                                            '#': '#c:rods/wooden',
                                            A: 'farmersdelight:canvas',
                                            B: 'totemic:cedar_leaves'
                                        })
                                        .id('decursio_companion:woven_basket')
                                    event
                                        .shaped('firstworks:pottery_wheel', ['###', 'ABA', 'C C'], {
                                            '#': '#c:stones',
                                            A: '#minecraft:wooden_slabs',
                                            B: 'emendatusenigmatica:wood_gear',
                                            C: '#minecraft:logs'
                                        })
                                        .id('decursio_companion:pottery_wheel')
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
                                        .shaped('minecraft:shears', [' # ', 'A #', 'AA '], {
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
                                        .shaped('minecraft:golden_pickaxe', ['###', ' A ', ' A '], {
                                            '#': '#c:ingots/gold',
                                            A: '#c:rods/wooden'
                                        })
                                        .id('decursio_companion:golden_pickaxe')
                                    event
                                        .shaped('minecraft:cobblestone', ['##', '##'], {
                                            '#': 'overgeared:knappable_rock'
                                        })
                                        .id('decursio_companion:cobblestone_from_rocks')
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
                                    event
                                        .custom({
                                            type: 'overgeared:crafting_shapeless',
                                            ingredients: [
                                                { tag: 'c:rods/wooden' },
                                                { item: 'overgeared:golden_pickaxe_head' }
                                            ],
                                            result: { id: 'minecraft:golden_pickaxe', count: 1 }
                                        })
                                        .id('decursio_companion:bronze_pickaxe_primitive')
                                    event
                                        .custom({
                                            type: 'overgeared:crafting_shapeless',
                                            ingredients: [
                                                { tag: 'c:rods/wooden' },
                                                { item: 'overgeared:golden_axe_head' }
                                            ],
                                            result: { id: 'minecraft:golden_axe', count: 1 }
                                        })
                                        .id('decursio_companion:bronze_axe_primitive')
                                    event
                                        .custom({
                                            type: 'overgeared:crafting_shapeless',
                                            ingredients: [
                                                { tag: 'c:rods/wooden' },
                                                { item: 'overgeared:golden_shovel_head' }
                                            ],
                                            result: { id: 'minecraft:golden_shovel', count: 1 }
                                        })
                                        .id('decursio_companion:bronze_shovel_primitive')
                                    event
                                        .custom({
                                            type: 'overgeared:crafting_shapeless',
                                            ingredients: [
                                                { tag: 'c:rods/wooden' },
                                                { item: 'overgeared:iron_sword_blade' }
                                            ],
                                            result: { id: 'minecraft:iron_sword', count: 1 }
                                        })
                                        .id('decursio_companion:iron_sword_primitive')
                                    event
                                        .custom({
                                            type: 'overgeared:crafting_shapeless',
                                            ingredients: [
                                                { tag: 'c:rods/wooden' },
                                                { item: 'overgeared:iron_pickaxe_head' }
                                            ],
                                            result: { id: 'minecraft:iron_pickaxe', count: 1 }
                                        })
                                        .id('decursio_companion:iron_pickaxe_primitive')
                                    event
                                        .custom({
                                            type: 'overgeared:crafting_shapeless',
                                            ingredients: [
                                                { tag: 'c:rods/wooden' },
                                                { item: 'overgeared:iron_axe_head' }
                                            ],
                                            result: { id: 'minecraft:iron_axe', count: 1 }
                                        })
                                        .id('decursio_companion:iron_axe_primitive')
                                    event
                                        .custom({
                                            type: 'overgeared:crafting_shapeless',
                                            ingredients: [
                                                { tag: 'c:rods/wooden' },
                                                { item: 'overgeared:iron_shovel_head' }
                                            ],
                                            result: { id: 'minecraft:iron_shovel', count: 1 }
                                        })
                                        .id('decursio_companion:iron_shovel_primitive')
                                    event
                                        .custom({
                                            type: 'overgeared:crafting_shapeless',
                                            ingredients: [
                                                { tag: 'c:rods/wooden' },
                                                { item: 'overgeared:iron_hoe_head' }
                                            ],
                                            result: { id: 'minecraft:iron_hoe', count: 1 }
                                        })
                                        .id('decursio_companion:iron_hoe_primitive')
                                    event
                                        .custom({
                                            type: 'overgeared:crafting_shapeless',
                                            ingredients: [
                                                { tag: 'c:rods/wooden' },
                                                { item: 'overgeared:golden_sword_blade' }
                                            ],
                                            result: { id: 'minecraft:golden_sword', count: 1 }
                                        })
                                        .id('decursio_companion:bronze_sword_primitive')
                                    event
                                        .custom({
                                            type: 'overgeared:crafting_shapeless',
                                            ingredients: [
                                                { tag: 'c:rods/wooden' },
                                                { item: 'embers:lead_sword_blade' }
                                            ],
                                            result: { id: 'embers:lead_sword', count: 1 }
                                        })
                                        .id('decursio_companion:lead_sword_primitive')
                                    event
                                        .custom({
                                            type: 'overgeared:crafting_shapeless',
                                            ingredients: [
                                                { tag: 'c:rods/wooden' },
                                                { item: 'embers:lead_pickaxe_head' }
                                            ],
                                            result: { id: 'embers:lead_pickaxe', count: 1 }
                                        })
                                        .id('decursio_companion:lead_pickaxe_primitive')
                                    event
                                        .custom({
                                            type: 'overgeared:crafting_shapeless',
                                            ingredients: [{ tag: 'c:rods/wooden' }, { item: 'embers:lead_axe_head' }],
                                            result: { id: 'embers:lead_axe', count: 1 }
                                        })
                                        .id('decursio_companion:lead_axe_primitive')
                                    event
                                        .custom({
                                            type: 'overgeared:crafting_shapeless',
                                            ingredients: [
                                                { tag: 'c:rods/wooden' },
                                                { item: 'embers:lead_shovel_head' }
                                            ],
                                            result: { id: 'embers:lead_shovel', count: 1 }
                                        })
                                        .id('decursio_companion:lead_shovel_primitive')
                                    event
                                        .custom({
                                            type: 'overgeared:crafting_shapeless',
                                            ingredients: [{ tag: 'c:rods/wooden' }, { item: 'embers:lead_hoe_head' }],
                                            result: { id: 'embers:lead_hoe', count: 1 }
                                        })
                                        .id('decursio_companion:lead_hoe_primitive')
                                    event
                                        .custom({
                                            type: 'overgeared:crafting_shapeless',
                                            ingredients: [
                                                { tag: 'c:rods/wooden' },
                                                { item: 'embers:silver_sword_blade' }
                                            ],
                                            result: { id: 'embers:silver_sword', count: 1 }
                                        })
                                        .id('decursio_companion:silver_sword_primitive')
                                    event
                                        .custom({
                                            type: 'overgeared:crafting_shapeless',
                                            ingredients: [
                                                { tag: 'c:rods/wooden' },
                                                { item: 'embers:silver_pickaxe_head' }
                                            ],
                                            result: { id: 'embers:silver_pickaxe', count: 1 }
                                        })
                                        .id('decursio_companion:silver_pickaxe_primitive')
                                    event
                                        .custom({
                                            type: 'overgeared:crafting_shapeless',
                                            ingredients: [
                                                { tag: 'c:rods/wooden' },
                                                { item: 'embers:silver_axe_head' }
                                            ],
                                            result: { id: 'embers:silver_axe', count: 1 }
                                        })
                                        .id('decursio_companion:silver_axe_primitive')
                                    event
                                        .custom({
                                            type: 'overgeared:crafting_shapeless',
                                            ingredients: [
                                                { tag: 'c:rods/wooden' },
                                                { item: 'embers:silver_shovel_head' }
                                            ],
                                            result: { id: 'embers:silver_shovel', count: 1 }
                                        })
                                        .id('decursio_companion:silver_shovel_primitive')
                                    event
                                        .custom({
                                            type: 'overgeared:crafting_shapeless',
                                            ingredients: [
                                                { tag: 'c:rods/wooden' },
                                                { item: 'embers:silver_hoe_head' }
                                            ],
                                            result: { id: 'embers:silver_hoe', count: 1 }
                                        })
                                        .id('decursio_companion:silver_hoe_primitive')
})
