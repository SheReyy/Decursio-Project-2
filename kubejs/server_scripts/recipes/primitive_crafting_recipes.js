// ============================================================================
// Primitive Crafting Table — Stone Age & Pre-Crafting-Table Recipes
// Total: 729 recipes
// ============================================================================

ServerEvents.recipes(e => {
  const PRIMITIVE_RECIPES = [
    // --- Stone Age Progression (72) ---
    {
      id: 'firstworks_bone_axe',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AA', 'AB', ' B'],
        key: { A: { item: 'minecraft:bone' }, B: { item: 'minecraft:stick' } },
        tool: { tag: 'c:knives' },
        result: { id: 'firstworks:bone_axe', count: 1 }
      }
    },
    {
      id: 'firstworks_bone_hoe',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AA', ' B', ' B'],
        key: { A: { item: 'minecraft:bone' }, B: { item: 'minecraft:stick' } },
        tool: { tag: 'c:knives' },
        result: { id: 'firstworks:bone_hoe', count: 1 }
      }
    },
    {
      id: 'firstworks_bone_shovel',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['A', 'B', 'B'],
        key: { A: { item: 'minecraft:bone' }, B: { item: 'minecraft:stick' } },
        tool: { tag: 'c:knives' },
        result: { id: 'firstworks:bone_shovel', count: 1 }
      }
    },
    {
      id: 'firstworks_bone_sword',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['A', 'A', 'B'],
        key: { A: { item: 'minecraft:bone' }, B: { item: 'minecraft:stick' } },
        tool: { tag: 'c:knives' },
        result: { id: 'firstworks:bone_sword', count: 1 }
      }
    },
    {
      id: 'firstworks_hand_spindle',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: [' A ', ' B ', ' A '],
        key: { A: { tag: 'c:rods/wooden' }, B: { tag: 'minecraft:slabs' } },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'firstworks:hand_spindle', count: 1 }
      }
    },
    {
      id: 'firstworks_copper_spindle',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: [' A ', ' B ', ' A '],
        key: { A: { tag: 'c:rods/wooden' }, B: { tag: 'c:plates/copper' } },
        tool: { tag: 'c:hammers' },
        result: { id: 'firstworks:copper_spindle', count: 1 }
      }
    },
    {
      id: 'firstworks_bellows',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA', 'BBB', 'AAA'],
        key: { A: { tag: 'minecraft:planks' }, B: { tag: 'c:leathers' } },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'firstworks:bellows', count: 1 }
      }
    },
    {
      id: 'firstworks_quern',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA', 'BCB', 'DDD'],
        key: {
          A: { tag: 'c:stones' },
          B: { tag: 'c:cobblestones' },
          C: { tag: 'c:gears/wood' },
          D: { tag: 'minecraft:wooden_slabs' }
        },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'firstworks:quern', count: 1 }
      }
    },
    {
      id: 'firstworks_pottery_wheel',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA', 'BCB', 'D D'],
        key: {
          A: { tag: 'c:cobblestones' },
          B: { tag: 'minecraft:wooden_slabs' },
          C: { item: 'emendatusenigmatica:wood_gear' },
          D: { tag: 'minecraft:logs' }
        },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'firstworks:pottery_wheel', count: 1 }
      }
    },
    {
      id: 'firstworks_loom',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA', 'BCB', 'C C'],
        key: {
          A: { tag: 'minecraft:wooden_slabs' },
          B: { item: 'emendatusenigmatica:wood_gear' },
          C: { tag: 'minecraft:planks' }
        },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'firstworks:loom', count: 1 }
      }
    },
    {
      id: 'horsepowered_press',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA', 'BCB', 'DDD'],
        key: {
          A: { tag: 'c:fences/wooden' },
          B: { tag: 'c:gears/copper' },
          C: { tag: 'minecraft:logs' },
          D: { tag: 'minecraft:planks' }
        },
        tool: { tag: 'c:hammers' },
        result: { id: 'horsepowered:press', count: 1 }
      }
    },
    {
      id: 'horsepowered_wooden_hopper',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['A A', 'ABA', ' A '],
        key: {
          A: { tag: 'minecraft:planks' },
          B: { tag: 'ytech:wooden_boxes' }
        },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'horsepowered:wooden_hopper', count: 1 }
      }
    },
    {
      id: 'horsepowered_grindstone',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['ABA', 'ACA', 'DDD'],
        key: {
          A: { tag: 'c:stones' },
          B: { tag: 'c:fences/wooden' },
          C: { tag: 'c:gears/copper' },
          D: { tag: 'c:cobblestones' }
        },
        tool: { tag: 'c:hammers' },
        result: { id: 'horsepowered:grindstone', count: 1 }
      }
    },
    {
      id: 'horsepowered_chopper',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['ABA', 'ACA', 'DDD'],
        key: {
          A: { tag: 'c:fences/wooden' },
          B: { tag: 'c:gears/wood' },
          C: [
            { tag: 'c:plates/copper' },
            { tag: 'c:plates/lead' },
            { tag: 'c:plates/silver' }
          ],
          D: { tag: 'minecraft:logs' }
        },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'horsepowered:chopper', count: 1 }
      }
    },
    {
      id: 'horsepowered_animal_trap',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['ABA', 'B B', 'ABA'],
        key: { A: { tag: 'minecraft:planks' }, B: { tag: 'c:fences/wooden' } },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'horsepowered:animal_trap', count: 1 }
      }
    },
    {
      id: 'ytech_wooden_box',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['A A', 'BBB'],
        key: {
          A: { tag: 'minecraft:wooden_slabs' },
          B: { tag: 'minecraft:planks' }
        },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'ytech:wooden_box', count: 1 }
      }
    },
    {
      id: 'ytech_stone_aqueduct',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['A A', 'A A', 'ABA'],
        key: {
          A: { item: 'minecraft:stone_bricks' },
          B: { item: 'minecraft:stone_brick_slab' }
        },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'ytech:stone_aqueduct', count: 3 }
      }
    },
    {
      id: 'ytech_mudbrick_aqueduct',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['A A', 'A A', 'ABA'],
        key: {
          A: { item: 'minecraft:mud_bricks' },
          B: { item: 'minecraft:mud_brick_slab' }
        },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'ytech:mudbrick_aqueduct', count: 3 }
      }
    },
    {
      id: 'ytech_terracotta_aqueduct',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['A A', 'A A', 'ABA'],
        key: {
          A: { item: 'ytech:terracotta_bricks' },
          B: { item: 'ytech:terracotta_brick_slab' }
        },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'ytech:terracotta_aqueduct', count: 3 }
      }
    },
    {
      id: 'ytech_unfired_flower_pot',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['A A', ' A '],
        key: { A: { item: 'firstworks:unfired_clay_brick' } },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'ytech:unfired_flower_pot', count: 1 }
      }
    },
    {
      id: 'ytech_well_pulley',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['ABA', 'ACA', 'DED'],
        key: {
          A: { tag: 'minecraft:logs' },
          B: { tag: 'c:gears/wood' },
          C: { tag: 'c:ropes' },
          D: { tag: 'ytech:terracotta_bricks' },
          E: { item: 'ytech:aqueduct_valve' }
        },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'ytech:well_pulley', count: 1 }
      }
    },
    {
      id: 'ytech_aqueduct_hydrator',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['ABA', 'CDC', 'ABA'],
        key: {
          A: { tag: 'ytech:terracotta_bricks' },
          B: { tag: 'c:gears/wood' },
          C: { item: 'farmersdelight:safety_net' },
          D: { item: 'ytech:aqueduct_valve' }
        },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'ytech:aqueduct_hydrator', count: 1 }
      }
    },
    {
      id: 'ytech_aqueduct_valve',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA', 'B B', 'AAA'],
        key: {
          A: { tag: 'ytech:terracotta_bricks' },
          B: { tag: 'c:gears/wood' }
        },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'ytech:aqueduct_valve', count: 1 }
      }
    },
    {
      id: 'ytech_aqueduct_fertilizer',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['ABA', 'CDC', 'ABA'],
        key: {
          A: { tag: 'c:ingots/copper' },
          B: { tag: 'ytech:terracotta_bricks' },
          C: { tag: 'c:plates/copper' },
          D: { item: 'ytech:aqueduct_hydrator' }
        },
        tool: { tag: 'c:hammers' },
        result: { id: 'ytech:aqueduct_fertilizer', count: 1 }
      }
    },
    {
      id: 'ytech_copper_mesh',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['ABA', 'BAB', 'ABA'],
        key: { A: { tag: 'c:ingots/copper' }, B: { tag: 'c:nuggets/copper' } },
        tool: { tag: 'c:hammers' },
        result: { id: 'ytech:copper_mesh', count: 1 }
      }
    },
    {
      id: 'ytech_bronze_mesh',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA', 'AAA', 'AAA'],
        key: { A: { tag: 'c:rods/bronze' } },
        tool: { tag: 'c:hammers' },
        result: { id: 'ytech:bronze_mesh', count: 1 }
      }
    },
    {
      id: 'ytech_copper_shears',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: [' A ', 'B A', 'BB '],
        key: { A: { tag: 'c:plates/copper' }, B: { tag: 'c:ingots/copper' } },
        tool: { tag: 'c:hammers' },
        result: { id: 'ytech:copper_shears', count: 1 }
      }
    },
    {
      id: 'ytech_bronze_shears',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: [' A ', 'B A', 'BB '],
        key: {
          A: { tag: 'c:plates/bronze' },
          B: { item: 'emendatusenigmatica:bronze_ingot' }
        },
        tool: { tag: 'c:hammers' },
        result: { id: 'ytech:bronze_shears', count: 1 }
      }
    },
    {
      id: 'ytech_basket',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: [' A ', 'A A', 'AAA'],
        key: { A: { tag: 'c:straws' } },
        tool: { tag: 'c:knives' },
        result: { id: 'ytech:basket', count: 1 }
      }
    },
    {
      id: 'ytech_divining_rod',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['A A', 'AAA', ' A '],
        key: { A: { tag: 'c:rods/wooden' } },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'ytech:divining_rod', count: 1 }
      }
    },
    {
      id: 'ytech_strainer',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['A A', 'ABA', 'AAA'],
        key: { A: { tag: 'minecraft:logs' }, B: { item: 'ytech:wooden_box' } },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'ytech:strainer', count: 1 }
      }
    },
    {
      id: 'ytech_tool_rack',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA', 'AAA', 'AAA'],
        key: { A: { tag: 'minecraft:wooden_slabs' } },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'ytech:tool_rack', count: 1 }
      }
    },
    {
      id: 'ytech_twine_mesh',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA', 'AAA', 'AAA'],
        key: { A: { item: 'farmersdelight:safety_net' } },
        tool: { tag: 'c:knives' },
        result: { id: 'ytech:twine_mesh', count: 1 }
      }
    },
    {
      id: 'ytech_flint_spear',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['  A', ' B ', 'B  '],
        key: { A: { item: 'minecraft:flint' }, B: { tag: 'c:rods/wooden' } },
        tool: { tag: 'c:knives' },
        result: { id: 'ytech:flint_spear', count: 1 }
      }
    },
    {
      id: 'ytech_terracotta_bricks',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['ABA', 'BAB', 'ABA'],
        key: {
          A: { item: 'minecraft:terracotta' },
          B: { item: 'firstworks:mortar' }
        },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'ytech:terracotta_bricks', count: 10 }
      }
    },
    {
      id: 'ytech_grass_bed',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA', 'BBB'],
        key: {
          A: { item: 'firstworks:cloth' },
          B: { tag: 'c:storage_blocks/straw' }
        },
        tool: { tag: 'c:knives' },
        result: { id: 'ytech:grass_bed', count: 1 }
      }
    },
    {
      id: 'mazusfurnaces_bloomery',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA', 'ABA', 'CCC'],
        key: {
          A: { item: 'minecraft:mud_bricks' },
          B: { item: 'firstworks:crucible' },
          C: { item: 'embers:caminite_bricks' }
        },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'mazusfurnaces:bloomery', count: 1 }
      }
    },
    {
      id: 'mazusfurnaces_clay_kiln',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: [' A ', 'ABA', 'AAA'],
        key: {
          A: { item: 'minecraft:bricks' },
          B: { item: 'minecraft:campfire' }
        },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'mazusfurnaces:clay_kiln', count: 1 }
      }
    },
    {
      id: 'mazusfurnaces_earth_lining',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['ABA', 'AAA'],
        key: { A: { tag: 'minecraft:dirt' }, B: { tag: 'c:straws' } },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'mazusfurnaces:earth_lining', count: 1 }
      }
    },
    {
      id: 'emendatusenigmatica_wood_gear',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: [' A ', 'A A', ' A '],
        key: { A: { tag: 'c:rods/wooden' } },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'emendatusenigmatica:wood_gear', count: 1 }
      }
    },
    {
      id: 'farmersdelight_safety_net',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['ABA', 'BAB', 'ABA'],
        key: {
          A: { tag: 'firstworks:primitive_bindings' },
          B: { tag: 'c:strings' }
        },
        tool: { tag: 'c:knives' },
        result: { id: 'farmersdelight:safety_net', count: 3 }
      }
    },
    {
      id: 'totemic_totem_torch',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['A', 'B', 'C'],
        key: {
          A: { tag: 'c:straws' },
          B: { tag: 'c:ropes' },
          C: { tag: 'c:rods/wooden' }
        },
        tool: { tag: 'c:knives' },
        result: { id: 'totemic:totem_torch', count: 4 }
      }
    },
    {
      id: 'launchers_and_arrows_long_bow',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['ABC', 'B C', 'ABC'],
        key: {
          A: { item: 'farmersdelight:rope' },
          B: { tag: 'minecraft:planks' },
          C: { item: 'minecraft:string' }
        },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'launchers_and_arrows:long_bow', count: 1 }
      }
    },
    {
      id: 'decursio_companion_wooden_astrolabe',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['ABA', 'CDC', 'ABA'],
        key: {
          A: { tag: 'c:rods/wooden' },
          B: { item: 'minecraft:flint' },
          C: { tag: 'c:glass' },
          D: { tag: 'c:gears/wood' }
        },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'decursio_companion:wooden_astrolabe', count: 1 }
      }
    },
    {
      id: 'decursio_companion_plumb_line',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA', 'B A', ' AA'],
        key: { A: { tag: 'c:strings' }, B: { tag: 'c:nuggets/lead' } },
        tool: { tag: 'c:knives' },
        result: { id: 'decursio_companion:plumb_line', count: 1 }
      }
    },
    {
      id: 'minecraft_campfire',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: [' A ', 'ABA', 'CCC'],
        key: {
          A: { item: 'minecraft:stick' },
          B: { tag: 'c:charcoal' },
          C: { tag: 'minecraft:logs' }
        },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'minecraft:campfire', count: 1 }
      }
    },
    {
      id: 'minecraft_crafting_table',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA', 'BCB', 'BDB'],
        key: {
          A: { item: 'minecraft:leather' },
          B: { tag: 'minecraft:planks' },
          C: { tag: 'c:gears/copper' },
          D: { item: 'primitive_crafting:primitive_table' }
        },
        tool: { tag: 'c:hammers' },
        result: { id: 'minecraft:crafting_table', count: 1 }
      }
    },
    {
      id: 'minecraft_string',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA'],
        key: { A: { item: 'immersiveengineering:hemp_fiber' } },
        tool: { tag: 'c:knives' },
        result: { id: 'minecraft:string', count: 1 }
      }
    },
    {
      id: 'firstworks_acacia_barrel',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['ABA', 'BCB', 'ABA'],
        key: {
          A: { item: 'minecraft:acacia_slab' },
          B: { item: 'minecraft:acacia_planks' },
          C: { tag: 'firstworks:primitive_bindings' }
        },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'firstworks:acacia_barrel', count: 1 }
      }
    },
    {
      id: 'firstworks_bamboo_barrel',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['ABA', 'BCB', 'ABA'],
        key: {
          A: { item: 'minecraft:bamboo_slab' },
          B: { item: 'minecraft:bamboo_planks' },
          C: { tag: 'firstworks:primitive_bindings' }
        },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'firstworks:bamboo_barrel', count: 1 }
      }
    },
    {
      id: 'firstworks_birch_barrel',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['ABA', 'BCB', 'ABA'],
        key: {
          A: { item: 'minecraft:birch_slab' },
          B: { item: 'minecraft:birch_planks' },
          C: { tag: 'firstworks:primitive_bindings' }
        },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'firstworks:birch_barrel', count: 1 }
      }
    },
    {
      id: 'firstworks_cherry_barrel',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['ABA', 'BCB', 'ABA'],
        key: {
          A: { item: 'minecraft:cherry_slab' },
          B: { item: 'minecraft:cherry_planks' },
          C: { tag: 'firstworks:primitive_bindings' }
        },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'firstworks:cherry_barrel', count: 1 }
      }
    },
    {
      id: 'firstworks_dark_oak_barrel',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['ABA', 'BCB', 'ABA'],
        key: {
          A: { item: 'minecraft:dark_oak_slab' },
          B: { item: 'minecraft:dark_oak_planks' },
          C: { tag: 'firstworks:primitive_bindings' }
        },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'firstworks:dark_oak_barrel', count: 1 }
      }
    },
    {
      id: 'firstworks_jungle_barrel',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['ABA', 'BCB', 'ABA'],
        key: {
          A: { item: 'minecraft:jungle_slab' },
          B: { item: 'minecraft:jungle_planks' },
          C: { tag: 'firstworks:primitive_bindings' }
        },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'firstworks:jungle_barrel', count: 1 }
      }
    },
    {
      id: 'firstworks_mangrove_barrel',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['ABA', 'BCB', 'ABA'],
        key: {
          A: { item: 'minecraft:mangrove_slab' },
          B: { item: 'minecraft:mangrove_planks' },
          C: { tag: 'firstworks:primitive_bindings' }
        },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'firstworks:mangrove_barrel', count: 1 }
      }
    },
    {
      id: 'firstworks_spruce_barrel',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['ABA', 'BCB', 'ABA'],
        key: {
          A: { item: 'minecraft:spruce_slab' },
          B: { item: 'minecraft:spruce_planks' },
          C: { tag: 'firstworks:primitive_bindings' }
        },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'firstworks:spruce_barrel', count: 1 }
      }
    },
    {
      id: 'horsepowered_drying_rack',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA', 'B B', 'AAA'],
        key: { A: { item: 'minecraft:stick' }, B: { tag: 'minecraft:planks' } },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'horsepowered:drying_rack', count: 1 }
      }
    },
    {
      id: 'overgeared_copper_smithing_hammer',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: [' A ', ' BA', 'B  '],
        key: {
          A: { item: 'minecraft:copper_ingot' },
          B: { item: 'minecraft:stick' }
        },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'overgeared:copper_smithing_hammer', count: 1 }
      }
    },
    {
      id: 'overgeared_wooden_tongs',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: [' A ', 'AAA', ' A '],
        key: { A: { item: 'minecraft:stick' } },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'overgeared:wooden_tongs', count: 1 }
      }
    },
    {
      id: 'quiver_leather_quiver',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: [' A', 'BA', ' A'],
        key: {
          A: { item: 'minecraft:leather' },
          B: { item: 'minecraft:string' }
        },
        tool: { tag: 'c:knives' },
        result: { id: 'quiver:leather_quiver', count: 1 }
      }
    },

    // --- Building Blocks (Primitive & Stone) (246) ---
    {
      id: 'embers_caminite_bricks',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['ABA', 'BAB', 'ABA'],
        key: {
          A: { item: 'embers:caminite_brick' },
          B: { item: 'firstworks:mortar' }
        },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'embers:caminite_bricks', count: 10 }
      }
    },
    {
      id: 'farmersdelight_straw_bale_stairs',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['  A', ' AA', 'AAA'],
        key: { A: { item: 'farmersdelight:straw_bale' } },
        tool: { tag: 'c:knives' },
        result: { id: 'farmersdelight:straw_bale_stairs', count: 4 }
      }
    },
    {
      id: 'farmersdelight_straw_bale_slab',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA'],
        key: { A: { item: 'farmersdelight:straw_bale' } },
        tool: { tag: 'c:knives' },
        result: { id: 'farmersdelight:straw_bale_slab', count: 6 }
      }
    },
    {
      id: 'minecraft_bricks',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['ABA', 'BAB', 'ABA'],
        key: {
          A: { item: 'minecraft:brick' },
          B: { item: 'firstworks:mortar' }
        },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'minecraft:bricks', count: 10 }
      }
    },
    {
      id: 'minecraft_stone_bricks',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['ABA', 'BAB', 'ABA'],
        key: {
          A: { item: 'minecraft:stone' },
          B: { item: 'firstworks:mortar' }
        },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'minecraft:stone_bricks', count: 10 }
      }
    },
    {
      id: 'minecraft_deepslate_bricks',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['ABA', 'BAB', 'ABA'],
        key: {
          A: { item: 'minecraft:polished_deepslate' },
          B: { item: 'firstworks:mortar' }
        },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'minecraft:deepslate_bricks', count: 10 }
      }
    },
    {
      id: 'minecraft_mud_bricks',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['ABA', 'BAB', 'ABA'],
        key: {
          A: { item: 'minecraft:packed_mud' },
          B: { item: 'firstworks:mortar' }
        },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'minecraft:mud_bricks', count: 10 }
      }
    },
    {
      id: 'minecraft_tuff_bricks',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: [' A ', 'ABA', ' A '],
        key: {
          A: { item: 'minecraft:polished_tuff' },
          B: { item: 'firstworks:mortar' }
        },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'minecraft:tuff_bricks', count: 4 }
      }
    },
    {
      id: 'farmersdelight_canvas_sign',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['ABA', 'ABA', ' C '],
        key: {
          A: { tag: 'minecraft:planks' },
          B: { item: 'farmersdelight:canvas' },
          C: { item: 'minecraft:stick' }
        },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'farmersdelight:canvas_sign', count: 3 }
      }
    },
    {
      id: 'farmersdelight_rice_bale',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA', 'AAA', 'AAA'],
        key: { A: { item: 'farmersdelight:rice_panicle' } },
        tool: { tag: 'c:knives' },
        result: { id: 'farmersdelight:rice_bale', count: 1 }
      }
    },
    {
      id: 'farmersdelight_rope_fence',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['ABA', 'ABA'],
        key: {
          A: { item: 'farmersdelight:rope' },
          B: { item: 'minecraft:stick' }
        },
        tool: { tag: 'c:knives' },
        result: { id: 'farmersdelight:rope_fence', count: 3 }
      }
    },
    {
      id: 'farmersdelight_rope_fence_gate',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['ABA', 'ABA'],
        key: {
          A: { item: 'minecraft:stick' },
          B: { item: 'farmersdelight:rope' }
        },
        tool: { tag: 'c:knives' },
        result: { id: 'farmersdelight:rope_fence_gate', count: 1 }
      }
    },
    {
      id: 'farmersdelight_straw_bale',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA', 'AAA', 'AAA'],
        key: { A: { item: 'farmersdelight:straw' } },
        tool: { tag: 'c:knives' },
        result: { id: 'farmersdelight:straw_bale', count: 1 }
      }
    },
    {
      id: 'natures_spirit_pink_sandstone_stairs',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['A  ', 'AA ', 'AAA'],
        key: {
          A: [
            { item: 'natures_spirit:pink_sandstone' },
            { item: 'natures_spirit:chiseled_pink_sandstone' },
            { item: 'natures_spirit:cut_pink_sandstone' }
          ]
        },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'natures_spirit:pink_sandstone_stairs', count: 4 }
      }
    },
    {
      id: 'natures_spirit_polished_travertine_wall',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA', 'AAA'],
        key: { A: { item: 'natures_spirit:polished_travertine' } },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'natures_spirit:polished_travertine_wall', count: 6 }
      }
    },
    {
      id: 'natures_spirit_mossy_travertine_brick_slab',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA'],
        key: { A: { item: 'natures_spirit:mossy_travertine_bricks' } },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'natures_spirit:mossy_travertine_brick_slab', count: 6 }
      }
    },
    {
      id: 'natures_spirit_cobbled_travertine_slab',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA'],
        key: { A: { item: 'natures_spirit:cobbled_travertine' } },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'natures_spirit:cobbled_travertine_slab', count: 6 }
      }
    },
    {
      id: 'natures_spirit_pink_sandstone_wall',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA', 'AAA'],
        key: { A: { item: 'natures_spirit:pink_sandstone' } },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'natures_spirit:pink_sandstone_wall', count: 6 }
      }
    },
    {
      id: 'natures_spirit_chert_brick_wall',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA', 'AAA'],
        key: { A: { item: 'natures_spirit:chert_bricks' } },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'natures_spirit:chert_brick_wall', count: 6 }
      }
    },
    {
      id: 'natures_spirit_chert_tile_slab',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA'],
        key: { A: { item: 'natures_spirit:chert_tiles' } },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'natures_spirit:chert_tile_slab', count: 6 }
      }
    },
    {
      id: 'natures_spirit_polished_travertine_slab',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA'],
        key: { A: { item: 'natures_spirit:polished_travertine' } },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'natures_spirit:polished_travertine_slab', count: 6 }
      }
    },
    {
      id: 'natures_spirit_mossy_travertine_brick_wall',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA', 'AAA'],
        key: { A: { item: 'natures_spirit:mossy_travertine_bricks' } },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'natures_spirit:mossy_travertine_brick_wall', count: 6 }
      }
    },
    {
      id: 'natures_spirit_chert_slab',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA'],
        key: { A: { item: 'natures_spirit:chert' } },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'natures_spirit:chert_slab', count: 6 }
      }
    },
    {
      id: 'natures_spirit_cobbled_travertine_wall',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA', 'AAA'],
        key: { A: { item: 'natures_spirit:cobbled_travertine' } },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'natures_spirit:cobbled_travertine_wall', count: 6 }
      }
    },
    {
      id: 'natures_spirit_cut_pink_sandstone_slab',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA'],
        key: { A: { item: 'natures_spirit:cut_pink_sandstone' } },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'natures_spirit:cut_pink_sandstone_slab', count: 6 }
      }
    },
    {
      id: 'natures_spirit_chert_brick_slab',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA'],
        key: { A: { item: 'natures_spirit:chert_bricks' } },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'natures_spirit:chert_brick_slab', count: 6 }
      }
    },
    {
      id: 'natures_spirit_pink_sandstone_slab',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA'],
        key: {
          A: [
            { item: 'natures_spirit:pink_sandstone' },
            { item: 'natures_spirit:chiseled_pink_sandstone' }
          ]
        },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'natures_spirit:pink_sandstone_slab', count: 6 }
      }
    },
    {
      id: 'natures_spirit_chert_tile_wall',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA', 'AAA'],
        key: { A: { item: 'natures_spirit:chert_tiles' } },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'natures_spirit:chert_tile_wall', count: 6 }
      }
    },
    {
      id: 'natures_spirit_chert_stairs',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['A  ', 'AA ', 'AAA'],
        key: { A: { item: 'natures_spirit:chert' } },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'natures_spirit:chert_stairs', count: 4 }
      }
    },
    {
      id: 'natures_spirit_polished_chert_slab',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA'],
        key: { A: { item: 'natures_spirit:polished_chert' } },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'natures_spirit:polished_chert_slab', count: 6 }
      }
    },
    {
      id: 'natures_spirit_cobbled_travertine_stairs',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['A  ', 'AA ', 'AAA'],
        key: { A: { item: 'natures_spirit:cobbled_travertine' } },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'natures_spirit:cobbled_travertine_stairs', count: 4 }
      }
    },
    {
      id: 'natures_spirit_polished_chert_stairs',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['A  ', 'AA ', 'AAA'],
        key: { A: { item: 'natures_spirit:polished_chert' } },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'natures_spirit:polished_chert_stairs', count: 4 }
      }
    },
    {
      id: 'natures_spirit_polished_chert_wall',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA', 'AAA'],
        key: { A: { item: 'natures_spirit:polished_chert' } },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'natures_spirit:polished_chert_wall', count: 6 }
      }
    },
    {
      id: 'natures_spirit_magenta_kaolin_brick_stairs',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['A  ', 'AA ', 'AAA'],
        key: { A: { item: 'natures_spirit:magenta_kaolin_bricks' } },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'natures_spirit:magenta_kaolin_brick_stairs', count: 4 }
      }
    },
    {
      id: 'natures_spirit_blue_kaolin_brick_slab',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA'],
        key: { A: { item: 'natures_spirit:blue_kaolin_bricks' } },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'natures_spirit:blue_kaolin_brick_slab', count: 6 }
      }
    },
    {
      id: 'natures_spirit_light_blue_kaolin_brick_stairs',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['A  ', 'AA ', 'AAA'],
        key: { A: { item: 'natures_spirit:light_blue_kaolin_bricks' } },
        tool: { item: 'overgeared:knappable_rock' },
        result: {
          id: 'natures_spirit:light_blue_kaolin_brick_stairs',
          count: 4
        }
      }
    },
    {
      id: 'natures_spirit_gray_kaolin_brick_stairs',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['A  ', 'AA ', 'AAA'],
        key: { A: { item: 'natures_spirit:gray_kaolin_bricks' } },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'natures_spirit:gray_kaolin_brick_stairs', count: 4 }
      }
    },
    {
      id: 'natures_spirit_kaolin_brick_stairs',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['A  ', 'AA ', 'AAA'],
        key: { A: { item: 'natures_spirit:kaolin_bricks' } },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'natures_spirit:kaolin_brick_stairs', count: 4 }
      }
    },
    {
      id: 'natures_spirit_brown_kaolin_brick_stairs',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['A  ', 'AA ', 'AAA'],
        key: { A: { item: 'natures_spirit:brown_kaolin_bricks' } },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'natures_spirit:brown_kaolin_brick_stairs', count: 4 }
      }
    },
    {
      id: 'natures_spirit_pink_kaolin_brick_slab',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA'],
        key: { A: { item: 'natures_spirit:pink_kaolin_bricks' } },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'natures_spirit:pink_kaolin_brick_slab', count: 6 }
      }
    },
    {
      id: 'natures_spirit_lime_kaolin_brick_slab',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA'],
        key: { A: { item: 'natures_spirit:lime_kaolin_bricks' } },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'natures_spirit:lime_kaolin_brick_slab', count: 6 }
      }
    },
    {
      id: 'natures_spirit_cyan_kaolin_brick_slab',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA'],
        key: { A: { item: 'natures_spirit:cyan_kaolin_bricks' } },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'natures_spirit:cyan_kaolin_brick_slab', count: 6 }
      }
    },
    {
      id: 'natures_spirit_kaolin_brick_slab',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA'],
        key: { A: { item: 'natures_spirit:kaolin_bricks' } },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'natures_spirit:kaolin_brick_slab', count: 6 }
      }
    },
    {
      id: 'natures_spirit_white_kaolin_brick_slab',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA'],
        key: { A: { item: 'natures_spirit:white_kaolin_bricks' } },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'natures_spirit:white_kaolin_brick_slab', count: 6 }
      }
    },
    {
      id: 'natures_spirit_light_blue_kaolin_brick_slab',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA'],
        key: { A: { item: 'natures_spirit:light_blue_kaolin_bricks' } },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'natures_spirit:light_blue_kaolin_brick_slab', count: 6 }
      }
    },
    {
      id: 'natures_spirit_white_kaolin_brick_stairs',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['A  ', 'AA ', 'AAA'],
        key: { A: { item: 'natures_spirit:white_kaolin_bricks' } },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'natures_spirit:white_kaolin_brick_stairs', count: 4 }
      }
    },
    {
      id: 'natures_spirit_black_kaolin_brick_stairs',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['A  ', 'AA ', 'AAA'],
        key: { A: { item: 'natures_spirit:black_kaolin_bricks' } },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'natures_spirit:black_kaolin_brick_stairs', count: 4 }
      }
    },
    {
      id: 'natures_spirit_light_gray_kaolin_brick_slab',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA'],
        key: { A: { item: 'natures_spirit:light_gray_kaolin_bricks' } },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'natures_spirit:light_gray_kaolin_brick_slab', count: 6 }
      }
    },
    {
      id: 'natures_spirit_brown_kaolin_brick_slab',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA'],
        key: { A: { item: 'natures_spirit:brown_kaolin_bricks' } },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'natures_spirit:brown_kaolin_brick_slab', count: 6 }
      }
    },
    {
      id: 'natures_spirit_orange_kaolin_brick_stairs',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['A  ', 'AA ', 'AAA'],
        key: { A: { item: 'natures_spirit:orange_kaolin_bricks' } },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'natures_spirit:orange_kaolin_brick_stairs', count: 4 }
      }
    },
    {
      id: 'natures_spirit_orange_kaolin_brick_slab',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA'],
        key: { A: { item: 'natures_spirit:orange_kaolin_bricks' } },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'natures_spirit:orange_kaolin_brick_slab', count: 6 }
      }
    },
    {
      id: 'natures_spirit_magenta_kaolin_brick_slab',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA'],
        key: { A: { item: 'natures_spirit:magenta_kaolin_bricks' } },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'natures_spirit:magenta_kaolin_brick_slab', count: 6 }
      }
    },
    {
      id: 'natures_spirit_red_kaolin_brick_slab',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA'],
        key: { A: { item: 'natures_spirit:red_kaolin_bricks' } },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'natures_spirit:red_kaolin_brick_slab', count: 6 }
      }
    },
    {
      id: 'natures_spirit_cyan_kaolin_brick_stairs',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['A  ', 'AA ', 'AAA'],
        key: { A: { item: 'natures_spirit:cyan_kaolin_bricks' } },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'natures_spirit:cyan_kaolin_brick_stairs', count: 4 }
      }
    },
    {
      id: 'natures_spirit_blue_kaolin_brick_stairs',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['A  ', 'AA ', 'AAA'],
        key: { A: { item: 'natures_spirit:blue_kaolin_bricks' } },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'natures_spirit:blue_kaolin_brick_stairs', count: 4 }
      }
    },
    {
      id: 'natures_spirit_yellow_kaolin_brick_stairs',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['A  ', 'AA ', 'AAA'],
        key: { A: { item: 'natures_spirit:yellow_kaolin_bricks' } },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'natures_spirit:yellow_kaolin_brick_stairs', count: 4 }
      }
    },
    {
      id: 'natures_spirit_purple_kaolin_brick_stairs',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['A  ', 'AA ', 'AAA'],
        key: { A: { item: 'natures_spirit:purple_kaolin_bricks' } },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'natures_spirit:purple_kaolin_brick_stairs', count: 4 }
      }
    },
    {
      id: 'natures_spirit_green_kaolin_brick_slab',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA'],
        key: { A: { item: 'natures_spirit:green_kaolin_bricks' } },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'natures_spirit:green_kaolin_brick_slab', count: 6 }
      }
    },
    {
      id: 'natures_spirit_green_kaolin_brick_stairs',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['A  ', 'AA ', 'AAA'],
        key: { A: { item: 'natures_spirit:green_kaolin_bricks' } },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'natures_spirit:green_kaolin_brick_stairs', count: 4 }
      }
    },
    {
      id: 'natures_spirit_yellow_kaolin_brick_slab',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA'],
        key: { A: { item: 'natures_spirit:yellow_kaolin_bricks' } },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'natures_spirit:yellow_kaolin_brick_slab', count: 6 }
      }
    },
    {
      id: 'natures_spirit_pink_kaolin_brick_stairs',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['A  ', 'AA ', 'AAA'],
        key: { A: { item: 'natures_spirit:pink_kaolin_bricks' } },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'natures_spirit:pink_kaolin_brick_stairs', count: 4 }
      }
    },
    {
      id: 'natures_spirit_purple_kaolin_brick_slab',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA'],
        key: { A: { item: 'natures_spirit:purple_kaolin_bricks' } },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'natures_spirit:purple_kaolin_brick_slab', count: 6 }
      }
    },
    {
      id: 'natures_spirit_red_kaolin_brick_stairs',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['A  ', 'AA ', 'AAA'],
        key: { A: { item: 'natures_spirit:red_kaolin_bricks' } },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'natures_spirit:red_kaolin_brick_stairs', count: 4 }
      }
    },
    {
      id: 'natures_spirit_lime_kaolin_brick_stairs',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['A  ', 'AA ', 'AAA'],
        key: { A: { item: 'natures_spirit:lime_kaolin_bricks' } },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'natures_spirit:lime_kaolin_brick_stairs', count: 4 }
      }
    },
    {
      id: 'natures_spirit_light_gray_kaolin_brick_stairs',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['A  ', 'AA ', 'AAA'],
        key: { A: { item: 'natures_spirit:light_gray_kaolin_bricks' } },
        tool: { item: 'overgeared:knappable_rock' },
        result: {
          id: 'natures_spirit:light_gray_kaolin_brick_stairs',
          count: 4
        }
      }
    },
    {
      id: 'natures_spirit_gray_kaolin_brick_slab',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA'],
        key: { A: { item: 'natures_spirit:gray_kaolin_bricks' } },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'natures_spirit:gray_kaolin_brick_slab', count: 6 }
      }
    },
    {
      id: 'natures_spirit_black_kaolin_brick_slab',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA'],
        key: { A: { item: 'natures_spirit:black_kaolin_bricks' } },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'natures_spirit:black_kaolin_brick_slab', count: 6 }
      }
    },
    {
      id: 'natures_spirit_smooth_pink_sandstone_stairs',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['A  ', 'AA ', 'AAA'],
        key: { A: { item: 'natures_spirit:smooth_pink_sandstone' } },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'natures_spirit:smooth_pink_sandstone_stairs', count: 4 }
      }
    },
    {
      id: 'natures_spirit_travertine_brick_stairs',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['A  ', 'AA ', 'AAA'],
        key: { A: { item: 'natures_spirit:travertine_bricks' } },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'natures_spirit:travertine_brick_stairs', count: 4 }
      }
    },
    {
      id: 'natures_spirit_travertine_tile_stairs',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['A  ', 'AA ', 'AAA'],
        key: { A: { item: 'natures_spirit:travertine_tiles' } },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'natures_spirit:travertine_tile_stairs', count: 4 }
      }
    },
    {
      id: 'natures_spirit_polished_travertine_stairs',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['A  ', 'AA ', 'AAA'],
        key: { A: { item: 'natures_spirit:polished_travertine' } },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'natures_spirit:polished_travertine_stairs', count: 4 }
      }
    },
    {
      id: 'natures_spirit_travertine_stairs',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['A  ', 'AA ', 'AAA'],
        key: { A: { item: 'natures_spirit:travertine' } },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'natures_spirit:travertine_stairs', count: 4 }
      }
    },
    {
      id: 'natures_spirit_travertine_brick_wall',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA', 'AAA'],
        key: { A: { item: 'natures_spirit:travertine_bricks' } },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'natures_spirit:travertine_brick_wall', count: 6 }
      }
    },
    {
      id: 'natures_spirit_chert_tile_stairs',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['A  ', 'AA ', 'AAA'],
        key: { A: { item: 'natures_spirit:chert_tiles' } },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'natures_spirit:chert_tile_stairs', count: 4 }
      }
    },
    {
      id: 'natures_spirit_cyan_chalk_stairs',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['A  ', 'AA ', 'AAA'],
        key: { A: { item: 'natures_spirit:cyan_chalk' } },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'natures_spirit:cyan_chalk_stairs', count: 4 }
      }
    },
    {
      id: 'natures_spirit_white_chalk_stairs',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['A  ', 'AA ', 'AAA'],
        key: { A: { item: 'natures_spirit:white_chalk' } },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'natures_spirit:white_chalk_stairs', count: 4 }
      }
    },
    {
      id: 'natures_spirit_brown_chalk_slab',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA'],
        key: { A: { item: 'natures_spirit:brown_chalk' } },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'natures_spirit:brown_chalk_slab', count: 6 }
      }
    },
    {
      id: 'natures_spirit_blue_chalk_slab',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA'],
        key: { A: { item: 'natures_spirit:blue_chalk' } },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'natures_spirit:blue_chalk_slab', count: 6 }
      }
    },
    {
      id: 'natures_spirit_red_chalk_slab',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA'],
        key: { A: { item: 'natures_spirit:red_chalk' } },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'natures_spirit:red_chalk_slab', count: 6 }
      }
    },
    {
      id: 'natures_spirit_white_chalk_slab',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA'],
        key: { A: { item: 'natures_spirit:white_chalk' } },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'natures_spirit:white_chalk_slab', count: 6 }
      }
    },
    {
      id: 'natures_spirit_pink_chalk_slab',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA'],
        key: { A: { item: 'natures_spirit:pink_chalk' } },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'natures_spirit:pink_chalk_slab', count: 6 }
      }
    },
    {
      id: 'natures_spirit_gray_chalk_slab',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA'],
        key: { A: { item: 'natures_spirit:gray_chalk' } },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'natures_spirit:gray_chalk_slab', count: 6 }
      }
    },
    {
      id: 'natures_spirit_green_chalk_slab',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA'],
        key: { A: { item: 'natures_spirit:green_chalk' } },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'natures_spirit:green_chalk_slab', count: 6 }
      }
    },
    {
      id: 'natures_spirit_green_chalk_stairs',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['A  ', 'AA ', 'AAA'],
        key: { A: { item: 'natures_spirit:green_chalk' } },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'natures_spirit:green_chalk_stairs', count: 4 }
      }
    },
    {
      id: 'natures_spirit_lime_chalk_stairs',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['A  ', 'AA ', 'AAA'],
        key: { A: { item: 'natures_spirit:lime_chalk' } },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'natures_spirit:lime_chalk_stairs', count: 4 }
      }
    },
    {
      id: 'natures_spirit_pink_chalk_stairs',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['A  ', 'AA ', 'AAA'],
        key: { A: { item: 'natures_spirit:pink_chalk' } },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'natures_spirit:pink_chalk_stairs', count: 4 }
      }
    },
    {
      id: 'natures_spirit_magenta_chalk_slab',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA'],
        key: { A: { item: 'natures_spirit:magenta_chalk' } },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'natures_spirit:magenta_chalk_slab', count: 6 }
      }
    },
    {
      id: 'natures_spirit_light_gray_chalk_slab',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA'],
        key: { A: { item: 'natures_spirit:light_gray_chalk' } },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'natures_spirit:light_gray_chalk_slab', count: 6 }
      }
    },
    {
      id: 'natures_spirit_light_blue_chalk_slab',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA'],
        key: { A: { item: 'natures_spirit:light_blue_chalk' } },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'natures_spirit:light_blue_chalk_slab', count: 6 }
      }
    },
    {
      id: 'natures_spirit_yellow_chalk_slab',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA'],
        key: { A: { item: 'natures_spirit:yellow_chalk' } },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'natures_spirit:yellow_chalk_slab', count: 6 }
      }
    },
    {
      id: 'natures_spirit_orange_chalk_slab',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA'],
        key: { A: { item: 'natures_spirit:orange_chalk' } },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'natures_spirit:orange_chalk_slab', count: 6 }
      }
    },
    {
      id: 'natures_spirit_orange_chalk_stairs',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['A  ', 'AA ', 'AAA'],
        key: { A: { item: 'natures_spirit:orange_chalk' } },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'natures_spirit:orange_chalk_stairs', count: 4 }
      }
    },
    {
      id: 'natures_spirit_brown_chalk_stairs',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['A  ', 'AA ', 'AAA'],
        key: { A: { item: 'natures_spirit:brown_chalk' } },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'natures_spirit:brown_chalk_stairs', count: 4 }
      }
    },
    {
      id: 'natures_spirit_purple_chalk_slab',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA'],
        key: { A: { item: 'natures_spirit:purple_chalk' } },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'natures_spirit:purple_chalk_slab', count: 6 }
      }
    },
    {
      id: 'natures_spirit_purple_chalk_stairs',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['A  ', 'AA ', 'AAA'],
        key: { A: { item: 'natures_spirit:purple_chalk' } },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'natures_spirit:purple_chalk_stairs', count: 4 }
      }
    },
    {
      id: 'natures_spirit_light_gray_chalk_stairs',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['A  ', 'AA ', 'AAA'],
        key: { A: { item: 'natures_spirit:light_gray_chalk' } },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'natures_spirit:light_gray_chalk_stairs', count: 4 }
      }
    },
    {
      id: 'natures_spirit_light_blue_chalk_stairs',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['A  ', 'AA ', 'AAA'],
        key: { A: { item: 'natures_spirit:light_blue_chalk' } },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'natures_spirit:light_blue_chalk_stairs', count: 4 }
      }
    },
    {
      id: 'natures_spirit_black_chalk_slab',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA'],
        key: { A: { item: 'natures_spirit:black_chalk' } },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'natures_spirit:black_chalk_slab', count: 6 }
      }
    },
    {
      id: 'natures_spirit_magenta_chalk_stairs',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['A  ', 'AA ', 'AAA'],
        key: { A: { item: 'natures_spirit:magenta_chalk' } },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'natures_spirit:magenta_chalk_stairs', count: 4 }
      }
    },
    {
      id: 'natures_spirit_gray_chalk_stairs',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['A  ', 'AA ', 'AAA'],
        key: { A: { item: 'natures_spirit:gray_chalk' } },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'natures_spirit:gray_chalk_stairs', count: 4 }
      }
    },
    {
      id: 'natures_spirit_red_chalk_stairs',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['A  ', 'AA ', 'AAA'],
        key: { A: { item: 'natures_spirit:red_chalk' } },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'natures_spirit:red_chalk_stairs', count: 4 }
      }
    },
    {
      id: 'natures_spirit_black_chalk_stairs',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['A  ', 'AA ', 'AAA'],
        key: { A: { item: 'natures_spirit:black_chalk' } },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'natures_spirit:black_chalk_stairs', count: 4 }
      }
    },
    {
      id: 'natures_spirit_lime_chalk_slab',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA'],
        key: { A: { item: 'natures_spirit:lime_chalk' } },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'natures_spirit:lime_chalk_slab', count: 6 }
      }
    },
    {
      id: 'natures_spirit_yellow_chalk_stairs',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['A  ', 'AA ', 'AAA'],
        key: { A: { item: 'natures_spirit:yellow_chalk' } },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'natures_spirit:yellow_chalk_stairs', count: 4 }
      }
    },
    {
      id: 'natures_spirit_cyan_chalk_slab',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA'],
        key: { A: { item: 'natures_spirit:cyan_chalk' } },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'natures_spirit:cyan_chalk_slab', count: 6 }
      }
    },
    {
      id: 'natures_spirit_blue_chalk_stairs',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['A  ', 'AA ', 'AAA'],
        key: { A: { item: 'natures_spirit:blue_chalk' } },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'natures_spirit:blue_chalk_stairs', count: 4 }
      }
    },
    {
      id: 'natures_spirit_purple_kaolin_slab',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA'],
        key: { A: { item: 'natures_spirit:purple_kaolin' } },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'natures_spirit:purple_kaolin_slab', count: 6 }
      }
    },
    {
      id: 'natures_spirit_light_blue_kaolin_stairs',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['A  ', 'AA ', 'AAA'],
        key: { A: { item: 'natures_spirit:light_blue_kaolin' } },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'natures_spirit:light_blue_kaolin_stairs', count: 4 }
      }
    },
    {
      id: 'natures_spirit_light_blue_kaolin_slab',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA'],
        key: { A: { item: 'natures_spirit:light_blue_kaolin' } },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'natures_spirit:light_blue_kaolin_slab', count: 6 }
      }
    },
    {
      id: 'natures_spirit_green_kaolin_slab',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA'],
        key: { A: { item: 'natures_spirit:green_kaolin' } },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'natures_spirit:green_kaolin_slab', count: 6 }
      }
    },
    {
      id: 'natures_spirit_gray_kaolin_slab',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA'],
        key: { A: { item: 'natures_spirit:gray_kaolin' } },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'natures_spirit:gray_kaolin_slab', count: 6 }
      }
    },
    {
      id: 'natures_spirit_yellow_kaolin_slab',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA'],
        key: { A: { item: 'natures_spirit:yellow_kaolin' } },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'natures_spirit:yellow_kaolin_slab', count: 6 }
      }
    },
    {
      id: 'natures_spirit_purple_kaolin_stairs',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['A  ', 'AA ', 'AAA'],
        key: { A: { item: 'natures_spirit:purple_kaolin' } },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'natures_spirit:purple_kaolin_stairs', count: 4 }
      }
    },
    {
      id: 'natures_spirit_kaolin_slab',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA'],
        key: { A: { item: 'natures_spirit:kaolin' } },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'natures_spirit:kaolin_slab', count: 6 }
      }
    },
    {
      id: 'natures_spirit_blue_kaolin_stairs',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['A  ', 'AA ', 'AAA'],
        key: { A: { item: 'natures_spirit:blue_kaolin' } },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'natures_spirit:blue_kaolin_stairs', count: 4 }
      }
    },
    {
      id: 'natures_spirit_red_kaolin_slab',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA'],
        key: { A: { item: 'natures_spirit:red_kaolin' } },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'natures_spirit:red_kaolin_slab', count: 6 }
      }
    },
    {
      id: 'natures_spirit_black_kaolin_stairs',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['A  ', 'AA ', 'AAA'],
        key: { A: { item: 'natures_spirit:black_kaolin' } },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'natures_spirit:black_kaolin_stairs', count: 4 }
      }
    },
    {
      id: 'natures_spirit_brown_kaolin_slab',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA'],
        key: { A: { item: 'natures_spirit:brown_kaolin' } },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'natures_spirit:brown_kaolin_slab', count: 6 }
      }
    },
    {
      id: 'natures_spirit_lime_kaolin_stairs',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['A  ', 'AA ', 'AAA'],
        key: { A: { item: 'natures_spirit:lime_kaolin' } },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'natures_spirit:lime_kaolin_stairs', count: 4 }
      }
    },
    {
      id: 'natures_spirit_yellow_kaolin_stairs',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['A  ', 'AA ', 'AAA'],
        key: { A: { item: 'natures_spirit:yellow_kaolin' } },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'natures_spirit:yellow_kaolin_stairs', count: 4 }
      }
    },
    {
      id: 'natures_spirit_white_kaolin_slab',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA'],
        key: { A: { item: 'natures_spirit:white_kaolin' } },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'natures_spirit:white_kaolin_slab', count: 6 }
      }
    },
    {
      id: 'natures_spirit_white_kaolin_stairs',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['A  ', 'AA ', 'AAA'],
        key: { A: { item: 'natures_spirit:white_kaolin' } },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'natures_spirit:white_kaolin_stairs', count: 4 }
      }
    },
    {
      id: 'natures_spirit_brown_kaolin_stairs',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['A  ', 'AA ', 'AAA'],
        key: { A: { item: 'natures_spirit:brown_kaolin' } },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'natures_spirit:brown_kaolin_stairs', count: 4 }
      }
    },
    {
      id: 'natures_spirit_magenta_kaolin_slab',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA'],
        key: { A: { item: 'natures_spirit:magenta_kaolin' } },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'natures_spirit:magenta_kaolin_slab', count: 6 }
      }
    },
    {
      id: 'natures_spirit_pink_kaolin_stairs',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['A  ', 'AA ', 'AAA'],
        key: { A: { item: 'natures_spirit:pink_kaolin' } },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'natures_spirit:pink_kaolin_stairs', count: 4 }
      }
    },
    {
      id: 'natures_spirit_lime_kaolin_slab',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA'],
        key: { A: { item: 'natures_spirit:lime_kaolin' } },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'natures_spirit:lime_kaolin_slab', count: 6 }
      }
    },
    {
      id: 'natures_spirit_cyan_kaolin_slab',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA'],
        key: { A: { item: 'natures_spirit:cyan_kaolin' } },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'natures_spirit:cyan_kaolin_slab', count: 6 }
      }
    },
    {
      id: 'natures_spirit_light_gray_kaolin_stairs',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['A  ', 'AA ', 'AAA'],
        key: { A: { item: 'natures_spirit:light_gray_kaolin' } },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'natures_spirit:light_gray_kaolin_stairs', count: 4 }
      }
    },
    {
      id: 'natures_spirit_kaolin_stairs',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['A  ', 'AA ', 'AAA'],
        key: { A: { item: 'natures_spirit:kaolin' } },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'natures_spirit:kaolin_stairs', count: 4 }
      }
    },
    {
      id: 'natures_spirit_light_gray_kaolin_slab',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA'],
        key: { A: { item: 'natures_spirit:light_gray_kaolin' } },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'natures_spirit:light_gray_kaolin_slab', count: 6 }
      }
    },
    {
      id: 'natures_spirit_orange_kaolin_slab',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA'],
        key: { A: { item: 'natures_spirit:orange_kaolin' } },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'natures_spirit:orange_kaolin_slab', count: 6 }
      }
    },
    {
      id: 'natures_spirit_orange_kaolin_stairs',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['A  ', 'AA ', 'AAA'],
        key: { A: { item: 'natures_spirit:orange_kaolin' } },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'natures_spirit:orange_kaolin_stairs', count: 4 }
      }
    },
    {
      id: 'natures_spirit_magenta_kaolin_stairs',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['A  ', 'AA ', 'AAA'],
        key: { A: { item: 'natures_spirit:magenta_kaolin' } },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'natures_spirit:magenta_kaolin_stairs', count: 4 }
      }
    },
    {
      id: 'natures_spirit_pink_kaolin_slab',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA'],
        key: { A: { item: 'natures_spirit:pink_kaolin' } },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'natures_spirit:pink_kaolin_slab', count: 6 }
      }
    },
    {
      id: 'natures_spirit_green_kaolin_stairs',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['A  ', 'AA ', 'AAA'],
        key: { A: { item: 'natures_spirit:green_kaolin' } },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'natures_spirit:green_kaolin_stairs', count: 4 }
      }
    },
    {
      id: 'natures_spirit_cyan_kaolin_stairs',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['A  ', 'AA ', 'AAA'],
        key: { A: { item: 'natures_spirit:cyan_kaolin' } },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'natures_spirit:cyan_kaolin_stairs', count: 4 }
      }
    },
    {
      id: 'natures_spirit_black_kaolin_slab',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA'],
        key: { A: { item: 'natures_spirit:black_kaolin' } },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'natures_spirit:black_kaolin_slab', count: 6 }
      }
    },
    {
      id: 'natures_spirit_gray_kaolin_stairs',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['A  ', 'AA ', 'AAA'],
        key: { A: { item: 'natures_spirit:gray_kaolin' } },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'natures_spirit:gray_kaolin_stairs', count: 4 }
      }
    },
    {
      id: 'natures_spirit_red_kaolin_stairs',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['A  ', 'AA ', 'AAA'],
        key: { A: { item: 'natures_spirit:red_kaolin' } },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'natures_spirit:red_kaolin_stairs', count: 4 }
      }
    },
    {
      id: 'natures_spirit_blue_kaolin_slab',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA'],
        key: { A: { item: 'natures_spirit:blue_kaolin' } },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'natures_spirit:blue_kaolin_slab', count: 6 }
      }
    },
    {
      id: 'natures_spirit_mossy_cobbled_travertine_stairs',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['A  ', 'AA ', 'AAA'],
        key: { A: { item: 'natures_spirit:mossy_cobbled_travertine' } },
        tool: { item: 'overgeared:knappable_rock' },
        result: {
          id: 'natures_spirit:mossy_cobbled_travertine_stairs',
          count: 4
        }
      }
    },
    {
      id: 'natures_spirit_mossy_cobbled_travertine_wall',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA', 'AAA'],
        key: { A: { item: 'natures_spirit:mossy_cobbled_travertine' } },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'natures_spirit:mossy_cobbled_travertine_wall', count: 6 }
      }
    },
    {
      id: 'natures_spirit_travertine_brick_slab',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA'],
        key: { A: { item: 'natures_spirit:travertine_bricks' } },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'natures_spirit:travertine_brick_slab', count: 6 }
      }
    },
    {
      id: 'natures_spirit_mossy_cobbled_travertine_slab',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA'],
        key: { A: { item: 'natures_spirit:mossy_cobbled_travertine' } },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'natures_spirit:mossy_cobbled_travertine_slab', count: 6 }
      }
    },
    {
      id: 'natures_spirit_chert_brick_stairs',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['A  ', 'AA ', 'AAA'],
        key: { A: { item: 'natures_spirit:chert_bricks' } },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'natures_spirit:chert_brick_stairs', count: 4 }
      }
    },
    {
      id: 'natures_spirit_mossy_travertine_brick_stairs',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['A  ', 'AA ', 'AAA'],
        key: { A: { item: 'natures_spirit:mossy_travertine_bricks' } },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'natures_spirit:mossy_travertine_brick_stairs', count: 4 }
      }
    },
    {
      id: 'natures_spirit_travertine_tile_wall',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA', 'AAA'],
        key: { A: { item: 'natures_spirit:travertine_tiles' } },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'natures_spirit:travertine_tile_wall', count: 6 }
      }
    },
    {
      id: 'natures_spirit_travertine_slab',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA'],
        key: { A: { item: 'natures_spirit:travertine' } },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'natures_spirit:travertine_slab', count: 6 }
      }
    },
    {
      id: 'natures_spirit_travertine_tile_slab',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA'],
        key: { A: { item: 'natures_spirit:travertine_tiles' } },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'natures_spirit:travertine_tile_slab', count: 6 }
      }
    },
    {
      id: 'natures_spirit_smooth_pink_sandstone_slab',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA'],
        key: { A: { item: 'natures_spirit:smooth_pink_sandstone' } },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'natures_spirit:smooth_pink_sandstone_slab', count: 6 }
      }
    },
    {
      id: 'minecraft_andesite_slab',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA'],
        key: { A: { item: 'minecraft:andesite' } },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'minecraft:andesite_slab', count: 6 }
      }
    },
    {
      id: 'minecraft_andesite_stairs',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['A  ', 'AA ', 'AAA'],
        key: { A: { item: 'minecraft:andesite' } },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'minecraft:andesite_stairs', count: 4 }
      }
    },
    {
      id: 'minecraft_andesite_wall',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA', 'AAA'],
        key: { A: { item: 'minecraft:andesite' } },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'minecraft:andesite_wall', count: 6 }
      }
    },
    {
      id: 'minecraft_brick_slab',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA'],
        key: { A: { item: 'minecraft:bricks' } },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'minecraft:brick_slab', count: 6 }
      }
    },
    {
      id: 'minecraft_brick_stairs',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['A  ', 'AA ', 'AAA'],
        key: { A: { item: 'minecraft:bricks' } },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'minecraft:brick_stairs', count: 4 }
      }
    },
    {
      id: 'minecraft_brick_wall',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA', 'AAA'],
        key: { A: { item: 'minecraft:bricks' } },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'minecraft:brick_wall', count: 6 }
      }
    },
    {
      id: 'minecraft_cobbled_deepslate_slab',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA'],
        key: { A: { item: 'minecraft:cobbled_deepslate' } },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'minecraft:cobbled_deepslate_slab', count: 6 }
      }
    },
    {
      id: 'minecraft_cobbled_deepslate_stairs',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['A  ', 'AA ', 'AAA'],
        key: { A: { item: 'minecraft:cobbled_deepslate' } },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'minecraft:cobbled_deepslate_stairs', count: 4 }
      }
    },
    {
      id: 'minecraft_cobbled_deepslate_wall',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA', 'AAA'],
        key: { A: { item: 'minecraft:cobbled_deepslate' } },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'minecraft:cobbled_deepslate_wall', count: 6 }
      }
    },
    {
      id: 'minecraft_cobblestone_slab',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA'],
        key: { A: { item: 'minecraft:cobblestone' } },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'minecraft:cobblestone_slab', count: 6 }
      }
    },
    {
      id: 'minecraft_cobblestone_stairs',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['A  ', 'AA ', 'AAA'],
        key: { A: { item: 'minecraft:cobblestone' } },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'minecraft:cobblestone_stairs', count: 4 }
      }
    },
    {
      id: 'minecraft_cobblestone_wall',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA', 'AAA'],
        key: { A: { item: 'minecraft:cobblestone' } },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'minecraft:cobblestone_wall', count: 6 }
      }
    },
    {
      id: 'minecraft_copper_door',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AA', 'AA', 'AA'],
        key: { A: { item: 'minecraft:copper_ingot' } },
        tool: { tag: 'c:hammers' },
        result: { id: 'minecraft:copper_door', count: 3 }
      }
    },
    {
      id: 'minecraft_copper_grate',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: [' A ', 'A A', ' A '],
        key: { A: { item: 'minecraft:copper_block' } },
        tool: { tag: 'c:hammers' },
        result: { id: 'minecraft:copper_grate', count: 4 }
      }
    },
    {
      id: 'minecraft_copper_trapdoor',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA', 'AAA'],
        key: { A: { item: 'minecraft:copper_ingot' } },
        tool: { tag: 'c:hammers' },
        result: { id: 'minecraft:copper_trapdoor', count: 2 }
      }
    },
    {
      id: 'minecraft_cut_copper_slab',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA'],
        key: { A: { item: 'minecraft:cut_copper' } },
        tool: { tag: 'c:hammers' },
        result: { id: 'minecraft:cut_copper_slab', count: 6 }
      }
    },
    {
      id: 'minecraft_cut_copper_stairs',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['A  ', 'AA ', 'AAA'],
        key: { A: { item: 'minecraft:cut_copper' } },
        tool: { tag: 'c:hammers' },
        result: { id: 'minecraft:cut_copper_stairs', count: 4 }
      }
    },
    {
      id: 'minecraft_cut_red_sandstone_slab',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA'],
        key: { A: { item: 'minecraft:cut_red_sandstone' } },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'minecraft:cut_red_sandstone_slab', count: 6 }
      }
    },
    {
      id: 'minecraft_cut_sandstone_slab',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA'],
        key: { A: { item: 'minecraft:cut_sandstone' } },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'minecraft:cut_sandstone_slab', count: 6 }
      }
    },
    {
      id: 'minecraft_deepslate_brick_slab',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA'],
        key: { A: { item: 'minecraft:deepslate_bricks' } },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'minecraft:deepslate_brick_slab', count: 6 }
      }
    },
    {
      id: 'minecraft_deepslate_brick_stairs',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['A  ', 'AA ', 'AAA'],
        key: { A: { item: 'minecraft:deepslate_bricks' } },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'minecraft:deepslate_brick_stairs', count: 4 }
      }
    },
    {
      id: 'minecraft_deepslate_brick_wall',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA', 'AAA'],
        key: { A: { item: 'minecraft:deepslate_bricks' } },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'minecraft:deepslate_brick_wall', count: 6 }
      }
    },
    {
      id: 'minecraft_deepslate_tile_slab',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA'],
        key: { A: { item: 'minecraft:deepslate_tiles' } },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'minecraft:deepslate_tile_slab', count: 6 }
      }
    },
    {
      id: 'minecraft_deepslate_tile_stairs',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['A  ', 'AA ', 'AAA'],
        key: { A: { item: 'minecraft:deepslate_tiles' } },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'minecraft:deepslate_tile_stairs', count: 4 }
      }
    },
    {
      id: 'minecraft_deepslate_tile_wall',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA', 'AAA'],
        key: { A: { item: 'minecraft:deepslate_tiles' } },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'minecraft:deepslate_tile_wall', count: 6 }
      }
    },
    {
      id: 'minecraft_diorite_slab',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA'],
        key: { A: { item: 'minecraft:diorite' } },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'minecraft:diorite_slab', count: 6 }
      }
    },
    {
      id: 'minecraft_diorite_stairs',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['A  ', 'AA ', 'AAA'],
        key: { A: { item: 'minecraft:diorite' } },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'minecraft:diorite_stairs', count: 4 }
      }
    },
    {
      id: 'minecraft_diorite_wall',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA', 'AAA'],
        key: { A: { item: 'minecraft:diorite' } },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'minecraft:diorite_wall', count: 6 }
      }
    },
    {
      id: 'minecraft_exposed_copper_grate',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: [' A ', 'A A', ' A '],
        key: { A: { item: 'minecraft:exposed_copper' } },
        tool: { tag: 'c:hammers' },
        result: { id: 'minecraft:exposed_copper_grate', count: 4 }
      }
    },
    {
      id: 'minecraft_exposed_cut_copper_slab',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA'],
        key: { A: { item: 'minecraft:exposed_cut_copper' } },
        tool: { tag: 'c:hammers' },
        result: { id: 'minecraft:exposed_cut_copper_slab', count: 6 }
      }
    },
    {
      id: 'minecraft_exposed_cut_copper_stairs',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['A  ', 'AA ', 'AAA'],
        key: { A: { item: 'minecraft:exposed_cut_copper' } },
        tool: { tag: 'c:hammers' },
        result: { id: 'minecraft:exposed_cut_copper_stairs', count: 4 }
      }
    },
    {
      id: 'minecraft_granite_slab',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA'],
        key: { A: { item: 'minecraft:granite' } },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'minecraft:granite_slab', count: 6 }
      }
    },
    {
      id: 'minecraft_granite_stairs',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['A  ', 'AA ', 'AAA'],
        key: { A: { item: 'minecraft:granite' } },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'minecraft:granite_stairs', count: 4 }
      }
    },
    {
      id: 'minecraft_granite_wall',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA', 'AAA'],
        key: { A: { item: 'minecraft:granite' } },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'minecraft:granite_wall', count: 6 }
      }
    },
    {
      id: 'minecraft_mossy_cobblestone_slab',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA'],
        key: { A: { item: 'minecraft:mossy_cobblestone' } },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'minecraft:mossy_cobblestone_slab', count: 6 }
      }
    },
    {
      id: 'minecraft_mossy_cobblestone_stairs',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['A  ', 'AA ', 'AAA'],
        key: { A: { item: 'minecraft:mossy_cobblestone' } },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'minecraft:mossy_cobblestone_stairs', count: 4 }
      }
    },
    {
      id: 'minecraft_mossy_cobblestone_wall',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA', 'AAA'],
        key: { A: { item: 'minecraft:mossy_cobblestone' } },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'minecraft:mossy_cobblestone_wall', count: 6 }
      }
    },
    {
      id: 'minecraft_mossy_stone_brick_slab',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA'],
        key: { A: { item: 'minecraft:mossy_stone_bricks' } },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'minecraft:mossy_stone_brick_slab', count: 6 }
      }
    },
    {
      id: 'minecraft_mossy_stone_brick_stairs',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['A  ', 'AA ', 'AAA'],
        key: { A: { item: 'minecraft:mossy_stone_bricks' } },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'minecraft:mossy_stone_brick_stairs', count: 4 }
      }
    },
    {
      id: 'minecraft_mossy_stone_brick_wall',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA', 'AAA'],
        key: { A: { item: 'minecraft:mossy_stone_bricks' } },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'minecraft:mossy_stone_brick_wall', count: 6 }
      }
    },
    {
      id: 'minecraft_mud_brick_slab',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA'],
        key: { A: { item: 'minecraft:mud_bricks' } },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'minecraft:mud_brick_slab', count: 6 }
      }
    },
    {
      id: 'minecraft_mud_brick_stairs',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['A  ', 'AA ', 'AAA'],
        key: { A: { item: 'minecraft:mud_bricks' } },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'minecraft:mud_brick_stairs', count: 4 }
      }
    },
    {
      id: 'minecraft_mud_brick_wall',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA', 'AAA'],
        key: { A: { item: 'minecraft:mud_bricks' } },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'minecraft:mud_brick_wall', count: 6 }
      }
    },
    {
      id: 'minecraft_oxidized_copper_grate',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: [' A ', 'A A', ' A '],
        key: { A: { item: 'minecraft:oxidized_copper' } },
        tool: { tag: 'c:hammers' },
        result: { id: 'minecraft:oxidized_copper_grate', count: 4 }
      }
    },
    {
      id: 'minecraft_oxidized_cut_copper_slab',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA'],
        key: { A: { item: 'minecraft:oxidized_cut_copper' } },
        tool: { tag: 'c:hammers' },
        result: { id: 'minecraft:oxidized_cut_copper_slab', count: 6 }
      }
    },
    {
      id: 'minecraft_oxidized_cut_copper_stairs',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['A  ', 'AA ', 'AAA'],
        key: { A: { item: 'minecraft:oxidized_cut_copper' } },
        tool: { tag: 'c:hammers' },
        result: { id: 'minecraft:oxidized_cut_copper_stairs', count: 4 }
      }
    },
    {
      id: 'minecraft_polished_andesite_slab',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA'],
        key: { A: { item: 'minecraft:polished_andesite' } },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'minecraft:polished_andesite_slab', count: 6 }
      }
    },
    {
      id: 'minecraft_polished_andesite_stairs',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['A  ', 'AA ', 'AAA'],
        key: { A: { item: 'minecraft:polished_andesite' } },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'minecraft:polished_andesite_stairs', count: 4 }
      }
    },
    {
      id: 'minecraft_polished_deepslate_slab',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA'],
        key: { A: { item: 'minecraft:polished_deepslate' } },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'minecraft:polished_deepslate_slab', count: 6 }
      }
    },
    {
      id: 'minecraft_polished_deepslate_stairs',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['A  ', 'AA ', 'AAA'],
        key: { A: { item: 'minecraft:polished_deepslate' } },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'minecraft:polished_deepslate_stairs', count: 4 }
      }
    },
    {
      id: 'minecraft_polished_deepslate_wall',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA', 'AAA'],
        key: { A: { item: 'minecraft:polished_deepslate' } },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'minecraft:polished_deepslate_wall', count: 6 }
      }
    },
    {
      id: 'minecraft_polished_diorite_slab',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA'],
        key: { A: { item: 'minecraft:polished_diorite' } },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'minecraft:polished_diorite_slab', count: 6 }
      }
    },
    {
      id: 'minecraft_polished_diorite_stairs',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['A  ', 'AA ', 'AAA'],
        key: { A: { item: 'minecraft:polished_diorite' } },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'minecraft:polished_diorite_stairs', count: 4 }
      }
    },
    {
      id: 'minecraft_polished_granite_slab',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA'],
        key: { A: { item: 'minecraft:polished_granite' } },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'minecraft:polished_granite_slab', count: 6 }
      }
    },
    {
      id: 'minecraft_polished_granite_stairs',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['A  ', 'AA ', 'AAA'],
        key: { A: { item: 'minecraft:polished_granite' } },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'minecraft:polished_granite_stairs', count: 4 }
      }
    },
    {
      id: 'minecraft_polished_tuff_slab',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA'],
        key: { A: { item: 'minecraft:polished_tuff' } },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'minecraft:polished_tuff_slab', count: 6 }
      }
    },
    {
      id: 'minecraft_polished_tuff_stairs',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['A  ', 'AA ', 'AAA'],
        key: { A: { item: 'minecraft:polished_tuff' } },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'minecraft:polished_tuff_stairs', count: 4 }
      }
    },
    {
      id: 'minecraft_polished_tuff_wall',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA', 'AAA'],
        key: { A: { item: 'minecraft:polished_tuff' } },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'minecraft:polished_tuff_wall', count: 6 }
      }
    },
    {
      id: 'minecraft_red_sandstone_slab',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA'],
        key: {
          A: [
            { item: 'minecraft:red_sandstone' },
            { item: 'minecraft:chiseled_red_sandstone' }
          ]
        },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'minecraft:red_sandstone_slab', count: 6 }
      }
    },
    {
      id: 'minecraft_red_sandstone_stairs',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['A  ', 'AA ', 'AAA'],
        key: {
          A: [
            { item: 'minecraft:red_sandstone' },
            { item: 'minecraft:chiseled_red_sandstone' },
            { item: 'minecraft:cut_red_sandstone' }
          ]
        },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'minecraft:red_sandstone_stairs', count: 4 }
      }
    },
    {
      id: 'minecraft_red_sandstone_wall',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA', 'AAA'],
        key: { A: { item: 'minecraft:red_sandstone' } },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'minecraft:red_sandstone_wall', count: 6 }
      }
    },
    {
      id: 'minecraft_sandstone_slab',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA'],
        key: {
          A: [
            { item: 'minecraft:sandstone' },
            { item: 'minecraft:chiseled_sandstone' }
          ]
        },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'minecraft:sandstone_slab', count: 6 }
      }
    },
    {
      id: 'minecraft_sandstone_stairs',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['A  ', 'AA ', 'AAA'],
        key: {
          A: [
            { item: 'minecraft:sandstone' },
            { item: 'minecraft:chiseled_sandstone' },
            { item: 'minecraft:cut_sandstone' }
          ]
        },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'minecraft:sandstone_stairs', count: 4 }
      }
    },
    {
      id: 'minecraft_sandstone_wall',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA', 'AAA'],
        key: { A: { item: 'minecraft:sandstone' } },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'minecraft:sandstone_wall', count: 6 }
      }
    },
    {
      id: 'minecraft_smooth_red_sandstone_slab',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA'],
        key: { A: { item: 'minecraft:smooth_red_sandstone' } },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'minecraft:smooth_red_sandstone_slab', count: 6 }
      }
    },
    {
      id: 'minecraft_smooth_red_sandstone_stairs',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['A  ', 'AA ', 'AAA'],
        key: { A: { item: 'minecraft:smooth_red_sandstone' } },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'minecraft:smooth_red_sandstone_stairs', count: 4 }
      }
    },
    {
      id: 'minecraft_smooth_sandstone_slab',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA'],
        key: { A: { item: 'minecraft:smooth_sandstone' } },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'minecraft:smooth_sandstone_slab', count: 6 }
      }
    },
    {
      id: 'minecraft_smooth_sandstone_stairs',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['A  ', 'AA ', 'AAA'],
        key: { A: { item: 'minecraft:smooth_sandstone' } },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'minecraft:smooth_sandstone_stairs', count: 4 }
      }
    },
    {
      id: 'minecraft_smooth_stone_slab',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA'],
        key: { A: { item: 'minecraft:smooth_stone' } },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'minecraft:smooth_stone_slab', count: 6 }
      }
    },
    {
      id: 'minecraft_stone_brick_slab',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA'],
        key: { A: { item: 'minecraft:stone_bricks' } },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'minecraft:stone_brick_slab', count: 6 }
      }
    },
    {
      id: 'minecraft_stone_brick_stairs',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['A  ', 'AA ', 'AAA'],
        key: { A: { item: 'minecraft:stone_bricks' } },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'minecraft:stone_brick_stairs', count: 4 }
      }
    },
    {
      id: 'minecraft_stone_brick_wall',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA', 'AAA'],
        key: { A: { item: 'minecraft:stone_bricks' } },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'minecraft:stone_brick_wall', count: 6 }
      }
    },
    {
      id: 'minecraft_stone_slab',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA'],
        key: { A: { item: 'minecraft:stone' } },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'minecraft:stone_slab', count: 6 }
      }
    },
    {
      id: 'minecraft_stone_stairs',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['A  ', 'AA ', 'AAA'],
        key: { A: { item: 'minecraft:stone' } },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'minecraft:stone_stairs', count: 4 }
      }
    },
    {
      id: 'minecraft_tuff_brick_slab',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA'],
        key: { A: { item: 'minecraft:tuff_bricks' } },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'minecraft:tuff_brick_slab', count: 6 }
      }
    },
    {
      id: 'minecraft_tuff_brick_stairs',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['A  ', 'AA ', 'AAA'],
        key: { A: { item: 'minecraft:tuff_bricks' } },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'minecraft:tuff_brick_stairs', count: 4 }
      }
    },
    {
      id: 'minecraft_tuff_brick_wall',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA', 'AAA'],
        key: { A: { item: 'minecraft:tuff_bricks' } },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'minecraft:tuff_brick_wall', count: 6 }
      }
    },
    {
      id: 'minecraft_tuff_slab',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA'],
        key: { A: { item: 'minecraft:tuff' } },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'minecraft:tuff_slab', count: 6 }
      }
    },
    {
      id: 'minecraft_tuff_stairs',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['A  ', 'AA ', 'AAA'],
        key: { A: { item: 'minecraft:tuff' } },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'minecraft:tuff_stairs', count: 4 }
      }
    },
    {
      id: 'minecraft_tuff_wall',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA', 'AAA'],
        key: { A: { item: 'minecraft:tuff' } },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'minecraft:tuff_wall', count: 6 }
      }
    },
    {
      id: 'minecraft_waxed_copper_grate',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: [' A ', 'A A', ' A '],
        key: { A: { item: 'minecraft:waxed_copper_block' } },
        tool: { tag: 'c:hammers' },
        result: { id: 'minecraft:waxed_copper_grate', count: 4 }
      }
    },
    {
      id: 'minecraft_waxed_cut_copper_slab',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA'],
        key: { A: { item: 'minecraft:waxed_cut_copper' } },
        tool: { tag: 'c:hammers' },
        result: { id: 'minecraft:waxed_cut_copper_slab', count: 6 }
      }
    },
    {
      id: 'minecraft_waxed_cut_copper_stairs',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['A  ', 'AA ', 'AAA'],
        key: { A: { item: 'minecraft:waxed_cut_copper' } },
        tool: { tag: 'c:hammers' },
        result: { id: 'minecraft:waxed_cut_copper_stairs', count: 4 }
      }
    },
    {
      id: 'minecraft_waxed_exposed_copper_grate',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: [' A ', 'A A', ' A '],
        key: { A: { item: 'minecraft:waxed_exposed_copper' } },
        tool: { tag: 'c:hammers' },
        result: { id: 'minecraft:waxed_exposed_copper_grate', count: 4 }
      }
    },
    {
      id: 'minecraft_waxed_exposed_cut_copper_slab',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA'],
        key: { A: { item: 'minecraft:waxed_exposed_cut_copper' } },
        tool: { tag: 'c:hammers' },
        result: { id: 'minecraft:waxed_exposed_cut_copper_slab', count: 6 }
      }
    },
    {
      id: 'minecraft_waxed_exposed_cut_copper_stairs',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['A  ', 'AA ', 'AAA'],
        key: { A: { item: 'minecraft:waxed_exposed_cut_copper' } },
        tool: { tag: 'c:hammers' },
        result: { id: 'minecraft:waxed_exposed_cut_copper_stairs', count: 4 }
      }
    },
    {
      id: 'minecraft_waxed_oxidized_copper_grate',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: [' A ', 'A A', ' A '],
        key: { A: { item: 'minecraft:waxed_oxidized_copper' } },
        tool: { tag: 'c:hammers' },
        result: { id: 'minecraft:waxed_oxidized_copper_grate', count: 4 }
      }
    },
    {
      id: 'minecraft_waxed_oxidized_cut_copper_slab',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA'],
        key: { A: { item: 'minecraft:waxed_oxidized_cut_copper' } },
        tool: { tag: 'c:hammers' },
        result: { id: 'minecraft:waxed_oxidized_cut_copper_slab', count: 6 }
      }
    },
    {
      id: 'minecraft_waxed_oxidized_cut_copper_stairs',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['A  ', 'AA ', 'AAA'],
        key: { A: { item: 'minecraft:waxed_oxidized_cut_copper' } },
        tool: { tag: 'c:hammers' },
        result: { id: 'minecraft:waxed_oxidized_cut_copper_stairs', count: 4 }
      }
    },
    {
      id: 'minecraft_waxed_weathered_copper_grate',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: [' A ', 'A A', ' A '],
        key: { A: { item: 'minecraft:waxed_weathered_copper' } },
        tool: { tag: 'c:hammers' },
        result: { id: 'minecraft:waxed_weathered_copper_grate', count: 4 }
      }
    },
    {
      id: 'minecraft_waxed_weathered_cut_copper_slab',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA'],
        key: { A: { item: 'minecraft:waxed_weathered_cut_copper' } },
        tool: { tag: 'c:hammers' },
        result: { id: 'minecraft:waxed_weathered_cut_copper_slab', count: 6 }
      }
    },
    {
      id: 'minecraft_waxed_weathered_cut_copper_stairs',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['A  ', 'AA ', 'AAA'],
        key: { A: { item: 'minecraft:waxed_weathered_cut_copper' } },
        tool: { tag: 'c:hammers' },
        result: { id: 'minecraft:waxed_weathered_cut_copper_stairs', count: 4 }
      }
    },
    {
      id: 'minecraft_weathered_copper_grate',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: [' A ', 'A A', ' A '],
        key: { A: { item: 'minecraft:weathered_copper' } },
        tool: { tag: 'c:hammers' },
        result: { id: 'minecraft:weathered_copper_grate', count: 4 }
      }
    },
    {
      id: 'minecraft_weathered_cut_copper_slab',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA'],
        key: { A: { item: 'minecraft:weathered_cut_copper' } },
        tool: { tag: 'c:hammers' },
        result: { id: 'minecraft:weathered_cut_copper_slab', count: 6 }
      }
    },
    {
      id: 'minecraft_weathered_cut_copper_stairs',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['A  ', 'AA ', 'AAA'],
        key: { A: { item: 'minecraft:weathered_cut_copper' } },
        tool: { tag: 'c:hammers' },
        result: { id: 'minecraft:weathered_cut_copper_stairs', count: 4 }
      }
    },

    // --- Side Content (Carts) (28) ---
    {
      id: 'astikorcartsredux_wheel',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['ABA', 'BCB', 'ABA'],
        key: {
          A: { tag: 'minecraft:planks' },
          B: { item: 'minecraft:stick' },
          C: { tag: 'c:gears/wood' }
        },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'astikorcartsredux:wheel', count: 1 }
      }
    },
    {
      id: 'astikorcartsredux_acacia_animal_cart',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA', 'AAA', 'BAB'],
        key: {
          A: { item: 'minecraft:acacia_planks' },
          B: { item: 'astikorcartsredux:wheel' }
        },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'astikorcartsredux:acacia_animal_cart', count: 1 }
      }
    },
    {
      id: 'astikorcartsredux_acacia_plow',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA', 'BAB', 'CBC'],
        key: {
          A: { item: 'minecraft:stick' },
          B: { item: 'minecraft:acacia_planks' },
          C: { item: 'astikorcartsredux:wheel' }
        },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'astikorcartsredux:acacia_plow', count: 1 }
      }
    },
    {
      id: 'astikorcartsredux_bamboo_animal_cart',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA', 'AAA', 'BAB'],
        key: {
          A: { item: 'minecraft:bamboo_planks' },
          B: { item: 'astikorcartsredux:wheel' }
        },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'astikorcartsredux:bamboo_animal_cart', count: 1 }
      }
    },
    {
      id: 'astikorcartsredux_bamboo_plow',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA', 'BAB', 'CBC'],
        key: {
          A: { item: 'minecraft:stick' },
          B: { item: 'minecraft:bamboo_planks' },
          C: { item: 'astikorcartsredux:wheel' }
        },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'astikorcartsredux:bamboo_plow', count: 1 }
      }
    },
    {
      id: 'astikorcartsredux_birch_animal_cart',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA', 'AAA', 'BAB'],
        key: {
          A: { item: 'minecraft:birch_planks' },
          B: { item: 'astikorcartsredux:wheel' }
        },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'astikorcartsredux:birch_animal_cart', count: 1 }
      }
    },
    {
      id: 'astikorcartsredux_birch_plow',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA', 'BAB', 'CBC'],
        key: {
          A: { item: 'minecraft:stick' },
          B: { item: 'minecraft:birch_planks' },
          C: { item: 'astikorcartsredux:wheel' }
        },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'astikorcartsredux:birch_plow', count: 1 }
      }
    },
    {
      id: 'astikorcartsredux_cherry_animal_cart',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA', 'AAA', 'BAB'],
        key: {
          A: { item: 'minecraft:cherry_planks' },
          B: { item: 'astikorcartsredux:wheel' }
        },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'astikorcartsredux:cherry_animal_cart', count: 1 }
      }
    },
    {
      id: 'astikorcartsredux_cherry_plow',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA', 'BAB', 'CBC'],
        key: {
          A: { item: 'minecraft:stick' },
          B: { item: 'minecraft:cherry_planks' },
          C: { item: 'astikorcartsredux:wheel' }
        },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'astikorcartsredux:cherry_plow', count: 1 }
      }
    },
    {
      id: 'astikorcartsredux_dark_oak_animal_cart',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA', 'AAA', 'BAB'],
        key: {
          A: { item: 'minecraft:dark_oak_planks' },
          B: { item: 'astikorcartsredux:wheel' }
        },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'astikorcartsredux:dark_oak_animal_cart', count: 1 }
      }
    },
    {
      id: 'astikorcartsredux_dark_oak_plow',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA', 'BAB', 'CBC'],
        key: {
          A: { item: 'minecraft:stick' },
          B: { item: 'minecraft:dark_oak_planks' },
          C: { item: 'astikorcartsredux:wheel' }
        },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'astikorcartsredux:dark_oak_plow', count: 1 }
      }
    },
    {
      id: 'astikorcartsredux_jungle_animal_cart',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA', 'AAA', 'BAB'],
        key: {
          A: { item: 'minecraft:jungle_planks' },
          B: { item: 'astikorcartsredux:wheel' }
        },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'astikorcartsredux:jungle_animal_cart', count: 1 }
      }
    },
    {
      id: 'astikorcartsredux_jungle_plow',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA', 'BAB', 'CBC'],
        key: {
          A: { item: 'minecraft:stick' },
          B: { item: 'minecraft:jungle_planks' },
          C: { item: 'astikorcartsredux:wheel' }
        },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'astikorcartsredux:jungle_plow', count: 1 }
      }
    },
    {
      id: 'astikorcartsredux_mangrove_animal_cart',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA', 'AAA', 'BAB'],
        key: {
          A: { item: 'minecraft:mangrove_planks' },
          B: { item: 'astikorcartsredux:wheel' }
        },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'astikorcartsredux:mangrove_animal_cart', count: 1 }
      }
    },
    {
      id: 'astikorcartsredux_mangrove_plow',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA', 'BAB', 'CBC'],
        key: {
          A: { item: 'minecraft:stick' },
          B: { item: 'minecraft:mangrove_planks' },
          C: { item: 'astikorcartsredux:wheel' }
        },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'astikorcartsredux:mangrove_plow', count: 1 }
      }
    },
    {
      id: 'astikorcartsredux_oak_animal_cart',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA', 'AAA', 'BAB'],
        key: {
          A: { item: 'minecraft:oak_planks' },
          B: { item: 'astikorcartsredux:wheel' }
        },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'astikorcartsredux:oak_animal_cart', count: 1 }
      }
    },
    {
      id: 'astikorcartsredux_oak_plow',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA', 'BAB', 'CBC'],
        key: {
          A: { item: 'minecraft:stick' },
          B: { item: 'minecraft:oak_planks' },
          C: { item: 'astikorcartsredux:wheel' }
        },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'astikorcartsredux:oak_plow', count: 1 }
      }
    },
    {
      id: 'astikorcartsredux_spruce_animal_cart',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA', 'AAA', 'BAB'],
        key: {
          A: { item: 'minecraft:spruce_planks' },
          B: { item: 'astikorcartsredux:wheel' }
        },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'astikorcartsredux:spruce_animal_cart', count: 1 }
      }
    },
    {
      id: 'astikorcartsredux_spruce_plow',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA', 'BAB', 'CBC'],
        key: {
          A: { item: 'minecraft:stick' },
          B: { item: 'minecraft:spruce_planks' },
          C: { item: 'astikorcartsredux:wheel' }
        },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'astikorcartsredux:spruce_plow', count: 1 }
      }
    },

    // --- Side Content (No Mo Wanderer) (2) ---
    {
      id: 'nomowanderer_no_mo_wanderer_totem',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: [' A ', ' B ', ' C '],
        key: {
          A: { item: 'minecraft:string' },
          B: { item: 'minecraft:emerald' },
          C: { tag: 'c:dyes/red' }
        },
        tool: { tag: 'c:knives' },
        result: { id: 'nomowanderer:no_mo_wanderer_totem', count: 1 }
      }
    },
    {
      id: 'nomowanderer_no_soliciting_sign',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA', 'AAA', 'BCD'],
        key: {
          A: { tag: 'minecraft:planks' },
          B: { tag: 'c:dyes/green' },
          C: { tag: 'c:rods/wooden' },
          D: { tag: 'c:dyes/red' }
        },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'nomowanderer:no_soliciting_sign', count: 3 }
      }
    },

    // --- Building Blocks (Wood & Survival) (260) ---
    {
      id: 'culturaldelights_beanstalk_door',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AA', 'AA', 'AA'],
        key: { A: { item: 'culturaldelights:beanstalk_planks' } },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'culturaldelights:beanstalk_door', count: 3 }
      }
    },
    {
      id: 'culturaldelights_beanstalk_fence',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['ABA', 'ABA'],
        key: {
          A: { item: 'culturaldelights:beanstalk_planks' },
          B: { item: 'minecraft:stick' }
        },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'culturaldelights:beanstalk_fence', count: 3 }
      }
    },
    {
      id: 'culturaldelights_beanstalk_fence_gate',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['ABA', 'ABA'],
        key: {
          A: { item: 'minecraft:stick' },
          B: { item: 'culturaldelights:beanstalk_planks' }
        },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'culturaldelights:beanstalk_fence_gate', count: 1 }
      }
    },
    {
      id: 'culturaldelights_beanstalk_raft',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['A A', 'AAA'],
        key: { A: { item: 'culturaldelights:beanstalk_planks' } },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'culturaldelights:beanstalk_raft', count: 1 }
      }
    },
    {
      id: 'culturaldelights_beanstalk_sign',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA', 'AAA', ' B '],
        key: {
          A: { item: 'culturaldelights:beanstalk_planks' },
          B: { item: 'minecraft:stick' }
        },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'culturaldelights:beanstalk_sign', count: 3 }
      }
    },
    {
      id: 'culturaldelights_beanstalk_slab',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA'],
        key: { A: { item: 'culturaldelights:beanstalk_planks' } },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'culturaldelights:beanstalk_slab', count: 6 }
      }
    },
    {
      id: 'culturaldelights_beanstalk_stairs',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['A  ', 'AA ', 'AAA'],
        key: { A: { item: 'culturaldelights:beanstalk_planks' } },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'culturaldelights:beanstalk_stairs', count: 4 }
      }
    },
    {
      id: 'culturaldelights_beanstalk_trapdoor',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA', 'AAA'],
        key: { A: { item: 'culturaldelights:beanstalk_planks' } },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'culturaldelights:beanstalk_trapdoor', count: 2 }
      }
    },
    {
      id: 'natures_spirit_maple_fence_gate',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['ABA', 'ABA'],
        key: {
          A: { item: 'minecraft:stick' },
          B: { item: 'natures_spirit:maple_planks' }
        },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'natures_spirit:maple_fence_gate', count: 1 }
      }
    },
    {
      id: 'natures_spirit_maple_trapdoor',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA', 'AAA'],
        key: { A: { item: 'natures_spirit:maple_planks' } },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'natures_spirit:maple_trapdoor', count: 2 }
      }
    },
    {
      id: 'natures_spirit_fir_stairs',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['A  ', 'AA ', 'AAA'],
        key: { A: { item: 'natures_spirit:fir_planks' } },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'natures_spirit:fir_stairs', count: 4 }
      }
    },
    {
      id: 'natures_spirit_larch_stairs',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['A  ', 'AA ', 'AAA'],
        key: { A: { item: 'natures_spirit:larch_planks' } },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'natures_spirit:larch_stairs', count: 4 }
      }
    },
    {
      id: 'natures_spirit_aspen_fence',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['ABA', 'ABA'],
        key: {
          A: { item: 'natures_spirit:aspen_planks' },
          B: { item: 'minecraft:stick' }
        },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'natures_spirit:aspen_fence', count: 3 }
      }
    },
    {
      id: 'natures_spirit_coconut_slab',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA'],
        key: { A: { item: 'natures_spirit:coconut_planks' } },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'natures_spirit:coconut_slab', count: 6 }
      }
    },
    {
      id: 'natures_spirit_mahogany_sign',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA', 'AAA', ' B '],
        key: {
          A: { item: 'natures_spirit:mahogany_planks' },
          B: { item: 'minecraft:stick' }
        },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'natures_spirit:mahogany_sign', count: 3 }
      }
    },
    {
      id: 'natures_spirit_redwood_slab',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA'],
        key: { A: { item: 'natures_spirit:redwood_planks' } },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'natures_spirit:redwood_slab', count: 6 }
      }
    },
    {
      id: 'natures_spirit_cypress_fence',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['ABA', 'ABA'],
        key: {
          A: { item: 'natures_spirit:cypress_planks' },
          B: { item: 'minecraft:stick' }
        },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'natures_spirit:cypress_fence', count: 3 }
      }
    },
    {
      id: 'natures_spirit_willow_fence',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['ABA', 'ABA'],
        key: {
          A: { item: 'natures_spirit:willow_planks' },
          B: { item: 'minecraft:stick' }
        },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'natures_spirit:willow_fence', count: 3 }
      }
    },
    {
      id: 'natures_spirit_joshua_boat',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['A A', 'AAA'],
        key: { A: { item: 'natures_spirit:joshua_planks' } },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'natures_spirit:joshua_boat', count: 1 }
      }
    },
    {
      id: 'natures_spirit_blooming_paper_panel',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA'],
        key: { A: { item: 'natures_spirit:blooming_paper_block' } },
        tool: { tag: 'c:knives' },
        result: { id: 'natures_spirit:blooming_paper_panel', count: 8 }
      }
    },
    {
      id: 'natures_spirit_redwood_trapdoor',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA', 'AAA'],
        key: { A: { item: 'natures_spirit:redwood_planks' } },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'natures_spirit:redwood_trapdoor', count: 2 }
      }
    },
    {
      id: 'natures_spirit_joshua_door',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AA', 'AA', 'AA'],
        key: { A: { item: 'natures_spirit:joshua_planks' } },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'natures_spirit:joshua_door', count: 3 }
      }
    },
    {
      id: 'natures_spirit_framed_paper_panel',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA'],
        key: { A: { item: 'natures_spirit:framed_paper_block' } },
        tool: { tag: 'c:knives' },
        result: { id: 'natures_spirit:framed_paper_panel', count: 8 }
      }
    },
    {
      id: 'natures_spirit_paper_door',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AA', 'AA', 'AA'],
        key: { A: { item: 'natures_spirit:paper_block' } },
        tool: { tag: 'c:knives' },
        result: { id: 'natures_spirit:paper_door', count: 3 }
      }
    },
    {
      id: 'natures_spirit_cypress_sign',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA', 'AAA', ' B '],
        key: {
          A: { item: 'natures_spirit:cypress_planks' },
          B: { item: 'minecraft:stick' }
        },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'natures_spirit:cypress_sign', count: 3 }
      }
    },
    {
      id: 'natures_spirit_wisteria_fence',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['ABA', 'ABA'],
        key: {
          A: { item: 'natures_spirit:wisteria_planks' },
          B: { item: 'minecraft:stick' }
        },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'natures_spirit:wisteria_fence', count: 3 }
      }
    },
    {
      id: 'natures_spirit_saxaul_fence',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['ABA', 'ABA'],
        key: {
          A: { item: 'natures_spirit:saxaul_planks' },
          B: { item: 'minecraft:stick' }
        },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'natures_spirit:saxaul_fence', count: 3 }
      }
    },
    {
      id: 'natures_spirit_cedar_sign',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA', 'AAA', ' B '],
        key: {
          A: { item: 'natures_spirit:cedar_planks' },
          B: { item: 'minecraft:stick' }
        },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'natures_spirit:cedar_sign', count: 3 }
      }
    },
    {
      id: 'natures_spirit_willow_trapdoor',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA', 'AAA'],
        key: { A: { item: 'natures_spirit:willow_planks' } },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'natures_spirit:willow_trapdoor', count: 2 }
      }
    },
    {
      id: 'natures_spirit_wisteria_door',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AA', 'AA', 'AA'],
        key: { A: { item: 'natures_spirit:wisteria_planks' } },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'natures_spirit:wisteria_door', count: 3 }
      }
    },
    {
      id: 'natures_spirit_sugi_slab',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA'],
        key: { A: { item: 'natures_spirit:sugi_planks' } },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'natures_spirit:sugi_slab', count: 6 }
      }
    },
    {
      id: 'natures_spirit_palo_verde_stairs',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['A  ', 'AA ', 'AAA'],
        key: { A: { item: 'natures_spirit:palo_verde_planks' } },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'natures_spirit:palo_verde_stairs', count: 4 }
      }
    },
    {
      id: 'natures_spirit_maple_slab',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA'],
        key: { A: { item: 'natures_spirit:maple_planks' } },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'natures_spirit:maple_slab', count: 6 }
      }
    },
    {
      id: 'natures_spirit_saxaul_slab',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA'],
        key: { A: { item: 'natures_spirit:saxaul_planks' } },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'natures_spirit:saxaul_slab', count: 6 }
      }
    },
    {
      id: 'natures_spirit_ghaf_fence',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['ABA', 'ABA'],
        key: {
          A: { item: 'natures_spirit:ghaf_planks' },
          B: { item: 'minecraft:stick' }
        },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'natures_spirit:ghaf_fence', count: 3 }
      }
    },
    {
      id: 'natures_spirit_cedar_fence_gate',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['ABA', 'ABA'],
        key: {
          A: { item: 'minecraft:stick' },
          B: { item: 'natures_spirit:cedar_planks' }
        },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'natures_spirit:cedar_fence_gate', count: 1 }
      }
    },
    {
      id: 'natures_spirit_ghaf_sign',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA', 'AAA', ' B '],
        key: {
          A: { item: 'natures_spirit:ghaf_planks' },
          B: { item: 'minecraft:stick' }
        },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'natures_spirit:ghaf_sign', count: 3 }
      }
    },
    {
      id: 'natures_spirit_ghaf_trapdoor',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA', 'AAA'],
        key: { A: { item: 'natures_spirit:ghaf_planks' } },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'natures_spirit:ghaf_trapdoor', count: 2 }
      }
    },
    {
      id: 'natures_spirit_olive_fence_gate',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['ABA', 'ABA'],
        key: {
          A: { item: 'minecraft:stick' },
          B: { item: 'natures_spirit:olive_planks' }
        },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'natures_spirit:olive_fence_gate', count: 1 }
      }
    },
    {
      id: 'natures_spirit_fir_boat',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['A A', 'AAA'],
        key: { A: { item: 'natures_spirit:fir_planks' } },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'natures_spirit:fir_boat', count: 1 }
      }
    },
    {
      id: 'natures_spirit_fir_door',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AA', 'AA', 'AA'],
        key: { A: { item: 'natures_spirit:fir_planks' } },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'natures_spirit:fir_door', count: 3 }
      }
    },
    {
      id: 'natures_spirit_willow_fence_gate',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['ABA', 'ABA'],
        key: {
          A: { item: 'minecraft:stick' },
          B: { item: 'natures_spirit:willow_planks' }
        },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'natures_spirit:willow_fence_gate', count: 1 }
      }
    },
    {
      id: 'natures_spirit_sugi_fence',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['ABA', 'ABA'],
        key: {
          A: { item: 'natures_spirit:sugi_planks' },
          B: { item: 'minecraft:stick' }
        },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'natures_spirit:sugi_fence', count: 3 }
      }
    },
    {
      id: 'natures_spirit_saxaul_trapdoor',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA', 'AAA'],
        key: { A: { item: 'natures_spirit:saxaul_planks' } },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'natures_spirit:saxaul_trapdoor', count: 2 }
      }
    },
    {
      id: 'natures_spirit_larch_fence',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['ABA', 'ABA'],
        key: {
          A: { item: 'natures_spirit:larch_planks' },
          B: { item: 'minecraft:stick' }
        },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'natures_spirit:larch_fence', count: 3 }
      }
    },
    {
      id: 'natures_spirit_aspen_fence_gate',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['ABA', 'ABA'],
        key: {
          A: { item: 'minecraft:stick' },
          B: { item: 'natures_spirit:aspen_planks' }
        },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'natures_spirit:aspen_fence_gate', count: 1 }
      }
    },
    {
      id: 'natures_spirit_wisteria_boat',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['A A', 'AAA'],
        key: { A: { item: 'natures_spirit:wisteria_planks' } },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'natures_spirit:wisteria_boat', count: 1 }
      }
    },
    {
      id: 'natures_spirit_cedar_boat',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['A A', 'AAA'],
        key: { A: { item: 'natures_spirit:cedar_planks' } },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'natures_spirit:cedar_boat', count: 1 }
      }
    },
    {
      id: 'natures_spirit_willow_slab',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA'],
        key: { A: { item: 'natures_spirit:willow_planks' } },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'natures_spirit:willow_slab', count: 6 }
      }
    },
    {
      id: 'natures_spirit_palo_verde_slab',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA'],
        key: { A: { item: 'natures_spirit:palo_verde_planks' } },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'natures_spirit:palo_verde_slab', count: 6 }
      }
    },
    {
      id: 'natures_spirit_evergreen_thatch_stairs',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['A  ', 'AA ', 'AAA'],
        key: { A: { item: 'natures_spirit:evergreen_thatch' } },
        tool: { tag: 'c:knives' },
        result: { id: 'natures_spirit:evergreen_thatch_stairs', count: 4 }
      }
    },
    {
      id: 'natures_spirit_coconut_thatch_slab',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA'],
        key: { A: { item: 'natures_spirit:coconut_thatch' } },
        tool: { tag: 'c:knives' },
        result: { id: 'natures_spirit:coconut_thatch_slab', count: 6 }
      }
    },
    {
      id: 'natures_spirit_sugi_stairs',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['A  ', 'AA ', 'AAA'],
        key: { A: { item: 'natures_spirit:sugi_planks' } },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'natures_spirit:sugi_stairs', count: 4 }
      }
    },
    {
      id: 'natures_spirit_cypress_trapdoor',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA', 'AAA'],
        key: { A: { item: 'natures_spirit:cypress_planks' } },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'natures_spirit:cypress_trapdoor', count: 2 }
      }
    },
    {
      id: 'natures_spirit_mahogany_door',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AA', 'AA', 'AA'],
        key: { A: { item: 'natures_spirit:mahogany_planks' } },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'natures_spirit:mahogany_door', count: 3 }
      }
    },
    {
      id: 'natures_spirit_cypress_boat',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['A A', 'AAA'],
        key: { A: { item: 'natures_spirit:cypress_planks' } },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'natures_spirit:cypress_boat', count: 1 }
      }
    },
    {
      id: 'natures_spirit_larch_slab',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA'],
        key: { A: { item: 'natures_spirit:larch_planks' } },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'natures_spirit:larch_slab', count: 6 }
      }
    },
    {
      id: 'natures_spirit_joshua_sign',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA', 'AAA', ' B '],
        key: {
          A: { item: 'natures_spirit:joshua_planks' },
          B: { item: 'minecraft:stick' }
        },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'natures_spirit:joshua_sign', count: 3 }
      }
    },
    {
      id: 'natures_spirit_wisteria_mosaic_stairs',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['A  ', 'AA ', 'AAA'],
        key: { A: { item: 'natures_spirit:wisteria_mosaic' } },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'natures_spirit:wisteria_mosaic_stairs', count: 4 }
      }
    },
    {
      id: 'natures_spirit_cypress_door',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AA', 'AA', 'AA'],
        key: { A: { item: 'natures_spirit:cypress_planks' } },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'natures_spirit:cypress_door', count: 3 }
      }
    },
    {
      id: 'natures_spirit_wisteria_stairs',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['A  ', 'AA ', 'AAA'],
        key: { A: { item: 'natures_spirit:wisteria_planks' } },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'natures_spirit:wisteria_stairs', count: 4 }
      }
    },
    {
      id: 'natures_spirit_paper_sign',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA', 'AAA', ' B '],
        key: {
          A: { item: 'natures_spirit:paper_block' },
          B: { item: 'minecraft:stick' }
        },
        tool: { tag: 'c:knives' },
        result: { id: 'natures_spirit:paper_sign', count: 3 }
      }
    },
    {
      id: 'natures_spirit_olive_slab',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA'],
        key: { A: { item: 'natures_spirit:olive_planks' } },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'natures_spirit:olive_slab', count: 6 }
      }
    },
    {
      id: 'natures_spirit_aspen_slab',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA'],
        key: { A: { item: 'natures_spirit:aspen_planks' } },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'natures_spirit:aspen_slab', count: 6 }
      }
    },
    {
      id: 'natures_spirit_mahogany_boat',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['A A', 'AAA'],
        key: { A: { item: 'natures_spirit:mahogany_planks' } },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'natures_spirit:mahogany_boat', count: 1 }
      }
    },
    {
      id: 'natures_spirit_cedar_trapdoor',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA', 'AAA'],
        key: { A: { item: 'natures_spirit:cedar_planks' } },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'natures_spirit:cedar_trapdoor', count: 2 }
      }
    },
    {
      id: 'natures_spirit_olive_stairs',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['A  ', 'AA ', 'AAA'],
        key: { A: { item: 'natures_spirit:olive_planks' } },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'natures_spirit:olive_stairs', count: 4 }
      }
    },
    {
      id: 'natures_spirit_cedar_door',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AA', 'AA', 'AA'],
        key: { A: { item: 'natures_spirit:cedar_planks' } },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'natures_spirit:cedar_door', count: 3 }
      }
    },
    {
      id: 'natures_spirit_wisteria_sign',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA', 'AAA', ' B '],
        key: {
          A: { item: 'natures_spirit:wisteria_planks' },
          B: { item: 'minecraft:stick' }
        },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'natures_spirit:wisteria_sign', count: 3 }
      }
    },
    {
      id: 'natures_spirit_palo_verde_fence_gate',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['ABA', 'ABA'],
        key: {
          A: { item: 'minecraft:stick' },
          B: { item: 'natures_spirit:palo_verde_planks' }
        },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'natures_spirit:palo_verde_fence_gate', count: 1 }
      }
    },
    {
      id: 'natures_spirit_ghaf_door',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AA', 'AA', 'AA'],
        key: { A: { item: 'natures_spirit:ghaf_planks' } },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'natures_spirit:ghaf_door', count: 3 }
      }
    },
    {
      id: 'natures_spirit_joshua_fence_gate',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['ABA', 'ABA'],
        key: {
          A: { item: 'minecraft:stick' },
          B: { item: 'natures_spirit:joshua_planks' }
        },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'natures_spirit:joshua_fence_gate', count: 1 }
      }
    },
    {
      id: 'natures_spirit_fir_sign',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA', 'AAA', ' B '],
        key: {
          A: { item: 'natures_spirit:fir_planks' },
          B: { item: 'minecraft:stick' }
        },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'natures_spirit:fir_sign', count: 3 }
      }
    },
    {
      id: 'natures_spirit_palo_verde_trapdoor',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA', 'AAA'],
        key: { A: { item: 'natures_spirit:palo_verde_planks' } },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'natures_spirit:palo_verde_trapdoor', count: 2 }
      }
    },
    {
      id: 'natures_spirit_ghaf_boat',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['A A', 'AAA'],
        key: { A: { item: 'natures_spirit:ghaf_planks' } },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'natures_spirit:ghaf_boat', count: 1 }
      }
    },
    {
      id: 'natures_spirit_wisteria_fence_gate',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['ABA', 'ABA'],
        key: {
          A: { item: 'minecraft:stick' },
          B: { item: 'natures_spirit:wisteria_planks' }
        },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'natures_spirit:wisteria_fence_gate', count: 1 }
      }
    },
    {
      id: 'natures_spirit_willow_stairs',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['A  ', 'AA ', 'AAA'],
        key: { A: { item: 'natures_spirit:willow_planks' } },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'natures_spirit:willow_stairs', count: 4 }
      }
    },
    {
      id: 'natures_spirit_ghaf_stairs',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['A  ', 'AA ', 'AAA'],
        key: { A: { item: 'natures_spirit:ghaf_planks' } },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'natures_spirit:ghaf_stairs', count: 4 }
      }
    },
    {
      id: 'natures_spirit_coconut_trapdoor',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA', 'AAA'],
        key: { A: { item: 'natures_spirit:coconut_planks' } },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'natures_spirit:coconut_trapdoor', count: 2 }
      }
    },
    {
      id: 'natures_spirit_coconut_thatch_stairs',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['A  ', 'AA ', 'AAA'],
        key: { A: { item: 'natures_spirit:coconut_thatch' } },
        tool: { tag: 'c:knives' },
        result: { id: 'natures_spirit:coconut_thatch_stairs', count: 4 }
      }
    },
    {
      id: 'natures_spirit_sugi_fence_gate',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['ABA', 'ABA'],
        key: {
          A: { item: 'minecraft:stick' },
          B: { item: 'natures_spirit:sugi_planks' }
        },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'natures_spirit:sugi_fence_gate', count: 1 }
      }
    },
    {
      id: 'natures_spirit_joshua_mosaic_slab',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA'],
        key: { A: { item: 'natures_spirit:joshua_mosaic' } },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'natures_spirit:joshua_mosaic_slab', count: 6 }
      }
    },
    {
      id: 'natures_spirit_fir_fence_gate',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['ABA', 'ABA'],
        key: {
          A: { item: 'minecraft:stick' },
          B: { item: 'natures_spirit:fir_planks' }
        },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'natures_spirit:fir_fence_gate', count: 1 }
      }
    },
    {
      id: 'natures_spirit_mahogany_mosaic_stairs',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['A  ', 'AA ', 'AAA'],
        key: { A: { item: 'natures_spirit:mahogany_mosaic' } },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'natures_spirit:mahogany_mosaic_stairs', count: 4 }
      }
    },
    {
      id: 'natures_spirit_palo_verde_sign',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA', 'AAA', ' B '],
        key: {
          A: { item: 'natures_spirit:palo_verde_planks' },
          B: { item: 'minecraft:stick' }
        },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'natures_spirit:palo_verde_sign', count: 3 }
      }
    },
    {
      id: 'natures_spirit_willow_sign',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA', 'AAA', ' B '],
        key: {
          A: { item: 'natures_spirit:willow_planks' },
          B: { item: 'minecraft:stick' }
        },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'natures_spirit:willow_sign', count: 3 }
      }
    },
    {
      id: 'natures_spirit_coconut_door',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AA', 'AA', 'AA'],
        key: { A: { item: 'natures_spirit:coconut_planks' } },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'natures_spirit:coconut_door', count: 3 }
      }
    },
    {
      id: 'natures_spirit_redwood_door',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AA', 'AA', 'AA'],
        key: { A: { item: 'natures_spirit:redwood_planks' } },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'natures_spirit:redwood_door', count: 3 }
      }
    },
    {
      id: 'natures_spirit_larch_sign',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA', 'AAA', ' B '],
        key: {
          A: { item: 'natures_spirit:larch_planks' },
          B: { item: 'minecraft:stick' }
        },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'natures_spirit:larch_sign', count: 3 }
      }
    },
    {
      id: 'natures_spirit_ghaf_fence_gate',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['ABA', 'ABA'],
        key: {
          A: { item: 'minecraft:stick' },
          B: { item: 'natures_spirit:ghaf_planks' }
        },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'natures_spirit:ghaf_fence_gate', count: 1 }
      }
    },
    {
      id: 'natures_spirit_joshua_slab',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA'],
        key: { A: { item: 'natures_spirit:joshua_planks' } },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'natures_spirit:joshua_slab', count: 6 }
      }
    },
    {
      id: 'natures_spirit_olive_sign',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA', 'AAA', ' B '],
        key: {
          A: { item: 'natures_spirit:olive_planks' },
          B: { item: 'minecraft:stick' }
        },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'natures_spirit:olive_sign', count: 3 }
      }
    },
    {
      id: 'natures_spirit_cypress_stairs',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['A  ', 'AA ', 'AAA'],
        key: { A: { item: 'natures_spirit:cypress_planks' } },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'natures_spirit:cypress_stairs', count: 4 }
      }
    },
    {
      id: 'natures_spirit_coconut_fence',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['ABA', 'ABA'],
        key: {
          A: { item: 'natures_spirit:coconut_planks' },
          B: { item: 'minecraft:stick' }
        },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'natures_spirit:coconut_fence', count: 3 }
      }
    },
    {
      id: 'natures_spirit_redwood_boat',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['A A', 'AAA'],
        key: { A: { item: 'natures_spirit:redwood_planks' } },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'natures_spirit:redwood_boat', count: 1 }
      }
    },
    {
      id: 'natures_spirit_aspen_sign',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA', 'AAA', ' B '],
        key: {
          A: { item: 'natures_spirit:aspen_planks' },
          B: { item: 'minecraft:stick' }
        },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'natures_spirit:aspen_sign', count: 3 }
      }
    },
    {
      id: 'natures_spirit_blooming_paper_trapdoor',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA', 'AAA'],
        key: { A: { item: 'natures_spirit:blooming_paper_block' } },
        tool: { tag: 'c:knives' },
        result: { id: 'natures_spirit:blooming_paper_trapdoor', count: 2 }
      }
    },
    {
      id: 'natures_spirit_coconut_boat',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['A A', 'AAA'],
        key: { A: { item: 'natures_spirit:coconut_planks' } },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'natures_spirit:coconut_boat', count: 1 }
      }
    },
    {
      id: 'natures_spirit_framed_paper_trapdoor',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA', 'AAA'],
        key: { A: { item: 'natures_spirit:framed_paper_block' } },
        tool: { tag: 'c:knives' },
        result: { id: 'natures_spirit:framed_paper_trapdoor', count: 2 }
      }
    },
    {
      id: 'natures_spirit_mahogany_stairs',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['A  ', 'AA ', 'AAA'],
        key: { A: { item: 'natures_spirit:mahogany_planks' } },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'natures_spirit:mahogany_stairs', count: 4 }
      }
    },
    {
      id: 'natures_spirit_coconut_mosaic_stairs',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['A  ', 'AA ', 'AAA'],
        key: { A: { item: 'natures_spirit:coconut_mosaic' } },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'natures_spirit:coconut_mosaic_stairs', count: 4 }
      }
    },
    {
      id: 'natures_spirit_olive_fence',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['ABA', 'ABA'],
        key: {
          A: { item: 'natures_spirit:olive_planks' },
          B: { item: 'minecraft:stick' }
        },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'natures_spirit:olive_fence', count: 3 }
      }
    },
    {
      id: 'natures_spirit_paper_trapdoor',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA', 'AAA'],
        key: { A: { item: 'natures_spirit:paper_block' } },
        tool: { tag: 'c:knives' },
        result: { id: 'natures_spirit:paper_trapdoor', count: 2 }
      }
    },
    {
      id: 'natures_spirit_olive_trapdoor',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA', 'AAA'],
        key: { A: { item: 'natures_spirit:olive_planks' } },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'natures_spirit:olive_trapdoor', count: 2 }
      }
    },
    {
      id: 'natures_spirit_wisteria_slab',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA'],
        key: { A: { item: 'natures_spirit:wisteria_planks' } },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'natures_spirit:wisteria_slab', count: 6 }
      }
    },
    {
      id: 'natures_spirit_mahogany_fence_gate',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['ABA', 'ABA'],
        key: {
          A: { item: 'minecraft:stick' },
          B: { item: 'natures_spirit:mahogany_planks' }
        },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'natures_spirit:mahogany_fence_gate', count: 1 }
      }
    },
    {
      id: 'natures_spirit_redwood_fence_gate',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['ABA', 'ABA'],
        key: {
          A: { item: 'minecraft:stick' },
          B: { item: 'natures_spirit:redwood_planks' }
        },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'natures_spirit:redwood_fence_gate', count: 1 }
      }
    },
    {
      id: 'natures_spirit_sugi_door',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AA', 'AA', 'AA'],
        key: { A: { item: 'natures_spirit:sugi_planks' } },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'natures_spirit:sugi_door', count: 3 }
      }
    },
    {
      id: 'natures_spirit_redwood_fence',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['ABA', 'ABA'],
        key: {
          A: { item: 'natures_spirit:redwood_planks' },
          B: { item: 'minecraft:stick' }
        },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'natures_spirit:redwood_fence', count: 3 }
      }
    },
    {
      id: 'natures_spirit_maple_fence',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['ABA', 'ABA'],
        key: {
          A: { item: 'natures_spirit:maple_planks' },
          B: { item: 'minecraft:stick' }
        },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'natures_spirit:maple_fence', count: 3 }
      }
    },
    {
      id: 'natures_spirit_saxaul_door',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AA', 'AA', 'AA'],
        key: { A: { item: 'natures_spirit:saxaul_planks' } },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'natures_spirit:saxaul_door', count: 3 }
      }
    },
    {
      id: 'natures_spirit_maple_door',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AA', 'AA', 'AA'],
        key: { A: { item: 'natures_spirit:maple_planks' } },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'natures_spirit:maple_door', count: 3 }
      }
    },
    {
      id: 'natures_spirit_fir_trapdoor',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA', 'AAA'],
        key: { A: { item: 'natures_spirit:fir_planks' } },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'natures_spirit:fir_trapdoor', count: 2 }
      }
    },
    {
      id: 'natures_spirit_saxaul_stairs',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['A  ', 'AA ', 'AAA'],
        key: { A: { item: 'natures_spirit:saxaul_planks' } },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'natures_spirit:saxaul_stairs', count: 4 }
      }
    },
    {
      id: 'natures_spirit_wisteria_mosaic_slab',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA'],
        key: { A: { item: 'natures_spirit:wisteria_mosaic' } },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'natures_spirit:wisteria_mosaic_slab', count: 6 }
      }
    },
    {
      id: 'natures_spirit_fir_slab',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA'],
        key: { A: { item: 'natures_spirit:fir_planks' } },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'natures_spirit:fir_slab', count: 6 }
      }
    },
    {
      id: 'natures_spirit_joshua_fence',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['ABA', 'ABA'],
        key: {
          A: { item: 'natures_spirit:joshua_planks' },
          B: { item: 'minecraft:stick' }
        },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'natures_spirit:joshua_fence', count: 3 }
      }
    },
    {
      id: 'natures_spirit_larch_trapdoor',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA', 'AAA'],
        key: { A: { item: 'natures_spirit:larch_planks' } },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'natures_spirit:larch_trapdoor', count: 2 }
      }
    },
    {
      id: 'natures_spirit_cedar_stairs',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['A  ', 'AA ', 'AAA'],
        key: { A: { item: 'natures_spirit:cedar_planks' } },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'natures_spirit:cedar_stairs', count: 4 }
      }
    },
    {
      id: 'natures_spirit_joshua_trapdoor',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA', 'AAA'],
        key: { A: { item: 'natures_spirit:joshua_planks' } },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'natures_spirit:joshua_trapdoor', count: 2 }
      }
    },
    {
      id: 'natures_spirit_sugi_trapdoor',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA', 'AAA'],
        key: { A: { item: 'natures_spirit:sugi_planks' } },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'natures_spirit:sugi_trapdoor', count: 2 }
      }
    },
    {
      id: 'natures_spirit_mahogany_trapdoor',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA', 'AAA'],
        key: { A: { item: 'natures_spirit:mahogany_planks' } },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'natures_spirit:mahogany_trapdoor', count: 2 }
      }
    },
    {
      id: 'natures_spirit_saxaul_boat',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['A A', 'AAA'],
        key: { A: { item: 'natures_spirit:saxaul_planks' } },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'natures_spirit:saxaul_boat', count: 1 }
      }
    },
    {
      id: 'natures_spirit_aspen_stairs',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['A  ', 'AA ', 'AAA'],
        key: { A: { item: 'natures_spirit:aspen_planks' } },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'natures_spirit:aspen_stairs', count: 4 }
      }
    },
    {
      id: 'natures_spirit_maple_boat',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['A A', 'AAA'],
        key: { A: { item: 'natures_spirit:maple_planks' } },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'natures_spirit:maple_boat', count: 1 }
      }
    },
    {
      id: 'natures_spirit_larch_fence_gate',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['ABA', 'ABA'],
        key: {
          A: { item: 'minecraft:stick' },
          B: { item: 'natures_spirit:larch_planks' }
        },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'natures_spirit:larch_fence_gate', count: 1 }
      }
    },
    {
      id: 'natures_spirit_maple_stairs',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['A  ', 'AA ', 'AAA'],
        key: { A: { item: 'natures_spirit:maple_planks' } },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'natures_spirit:maple_stairs', count: 4 }
      }
    },
    {
      id: 'natures_spirit_coconut_mosaic_slab',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA'],
        key: { A: { item: 'natures_spirit:coconut_mosaic' } },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'natures_spirit:coconut_mosaic_slab', count: 6 }
      }
    },
    {
      id: 'natures_spirit_sugi_boat',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['A A', 'AAA'],
        key: { A: { item: 'natures_spirit:sugi_planks' } },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'natures_spirit:sugi_boat', count: 1 }
      }
    },
    {
      id: 'natures_spirit_palo_verde_fence',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['ABA', 'ABA'],
        key: {
          A: { item: 'natures_spirit:palo_verde_planks' },
          B: { item: 'minecraft:stick' }
        },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'natures_spirit:palo_verde_fence', count: 3 }
      }
    },
    {
      id: 'natures_spirit_mahogany_fence',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['ABA', 'ABA'],
        key: {
          A: { item: 'natures_spirit:mahogany_planks' },
          B: { item: 'minecraft:stick' }
        },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'natures_spirit:mahogany_fence', count: 3 }
      }
    },
    {
      id: 'natures_spirit_palo_verde_door',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AA', 'AA', 'AA'],
        key: { A: { item: 'natures_spirit:palo_verde_planks' } },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'natures_spirit:palo_verde_door', count: 3 }
      }
    },
    {
      id: 'natures_spirit_willow_door',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AA', 'AA', 'AA'],
        key: { A: { item: 'natures_spirit:willow_planks' } },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'natures_spirit:willow_door', count: 3 }
      }
    },
    {
      id: 'natures_spirit_sugi_mosaic_stairs',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['A  ', 'AA ', 'AAA'],
        key: { A: { item: 'natures_spirit:sugi_mosaic' } },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'natures_spirit:sugi_mosaic_stairs', count: 4 }
      }
    },
    {
      id: 'natures_spirit_mahogany_slab',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA'],
        key: { A: { item: 'natures_spirit:mahogany_planks' } },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'natures_spirit:mahogany_slab', count: 6 }
      }
    },
    {
      id: 'natures_spirit_aspen_boat',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['A A', 'AAA'],
        key: { A: { item: 'natures_spirit:aspen_planks' } },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'natures_spirit:aspen_boat', count: 1 }
      }
    },
    {
      id: 'natures_spirit_coconut_sign',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA', 'AAA', ' B '],
        key: {
          A: { item: 'natures_spirit:coconut_planks' },
          B: { item: 'minecraft:stick' }
        },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'natures_spirit:coconut_sign', count: 3 }
      }
    },
    {
      id: 'natures_spirit_redwood_sign',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA', 'AAA', ' B '],
        key: {
          A: { item: 'natures_spirit:redwood_planks' },
          B: { item: 'minecraft:stick' }
        },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'natures_spirit:redwood_sign', count: 3 }
      }
    },
    {
      id: 'natures_spirit_cypress_fence_gate',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['ABA', 'ABA'],
        key: {
          A: { item: 'minecraft:stick' },
          B: { item: 'natures_spirit:cypress_planks' }
        },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'natures_spirit:cypress_fence_gate', count: 1 }
      }
    },
    {
      id: 'natures_spirit_olive_boat',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['A A', 'AAA'],
        key: { A: { item: 'natures_spirit:olive_planks' } },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'natures_spirit:olive_boat', count: 1 }
      }
    },
    {
      id: 'natures_spirit_mahogany_mosaic_slab',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA'],
        key: { A: { item: 'natures_spirit:mahogany_mosaic' } },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'natures_spirit:mahogany_mosaic_slab', count: 6 }
      }
    },
    {
      id: 'natures_spirit_larch_door',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AA', 'AA', 'AA'],
        key: { A: { item: 'natures_spirit:larch_planks' } },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'natures_spirit:larch_door', count: 3 }
      }
    },
    {
      id: 'natures_spirit_sugi_mosaic_slab',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA'],
        key: { A: { item: 'natures_spirit:sugi_mosaic' } },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'natures_spirit:sugi_mosaic_slab', count: 6 }
      }
    },
    {
      id: 'natures_spirit_larch_boat',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['A A', 'AAA'],
        key: { A: { item: 'natures_spirit:larch_planks' } },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'natures_spirit:larch_boat', count: 1 }
      }
    },
    {
      id: 'natures_spirit_xeric_thatch_stairs',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['A  ', 'AA ', 'AAA'],
        key: { A: { item: 'natures_spirit:xeric_thatch' } },
        tool: { tag: 'c:knives' },
        result: { id: 'natures_spirit:xeric_thatch_stairs', count: 4 }
      }
    },
    {
      id: 'natures_spirit_cypress_slab',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA'],
        key: { A: { item: 'natures_spirit:cypress_planks' } },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'natures_spirit:cypress_slab', count: 6 }
      }
    },
    {
      id: 'natures_spirit_joshua_mosaic_stairs',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['A  ', 'AA ', 'AAA'],
        key: { A: { item: 'natures_spirit:joshua_mosaic' } },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'natures_spirit:joshua_mosaic_stairs', count: 4 }
      }
    },
    {
      id: 'natures_spirit_olive_door',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AA', 'AA', 'AA'],
        key: { A: { item: 'natures_spirit:olive_planks' } },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'natures_spirit:olive_door', count: 3 }
      }
    },
    {
      id: 'natures_spirit_redwood_stairs',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['A  ', 'AA ', 'AAA'],
        key: { A: { item: 'natures_spirit:redwood_planks' } },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'natures_spirit:redwood_stairs', count: 4 }
      }
    },
    {
      id: 'natures_spirit_framed_paper_door',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AA', 'AA', 'AA'],
        key: { A: { item: 'natures_spirit:framed_paper_block' } },
        tool: { tag: 'c:knives' },
        result: { id: 'natures_spirit:framed_paper_door', count: 3 }
      }
    },
    {
      id: 'natures_spirit_coconut_stairs',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['A  ', 'AA ', 'AAA'],
        key: { A: { item: 'natures_spirit:coconut_planks' } },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'natures_spirit:coconut_stairs', count: 4 }
      }
    },
    {
      id: 'natures_spirit_cedar_fence',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['ABA', 'ABA'],
        key: {
          A: { item: 'natures_spirit:cedar_planks' },
          B: { item: 'minecraft:stick' }
        },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'natures_spirit:cedar_fence', count: 3 }
      }
    },
    {
      id: 'natures_spirit_aspen_door',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AA', 'AA', 'AA'],
        key: { A: { item: 'natures_spirit:aspen_planks' } },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'natures_spirit:aspen_door', count: 3 }
      }
    },
    {
      id: 'natures_spirit_palo_verde_boat',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['A A', 'AAA'],
        key: { A: { item: 'natures_spirit:palo_verde_planks' } },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'natures_spirit:palo_verde_boat', count: 1 }
      }
    },
    {
      id: 'natures_spirit_willow_boat',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['A A', 'AAA'],
        key: { A: { item: 'natures_spirit:willow_planks' } },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'natures_spirit:willow_boat', count: 1 }
      }
    },
    {
      id: 'natures_spirit_saxaul_fence_gate',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['ABA', 'ABA'],
        key: {
          A: { item: 'minecraft:stick' },
          B: { item: 'natures_spirit:saxaul_planks' }
        },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'natures_spirit:saxaul_fence_gate', count: 1 }
      }
    },
    {
      id: 'natures_spirit_cedar_slab',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA'],
        key: { A: { item: 'natures_spirit:cedar_planks' } },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'natures_spirit:cedar_slab', count: 6 }
      }
    },
    {
      id: 'natures_spirit_xeric_thatch_slab',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA'],
        key: { A: { item: 'natures_spirit:xeric_thatch' } },
        tool: { tag: 'c:knives' },
        result: { id: 'natures_spirit:xeric_thatch_slab', count: 6 }
      }
    },
    {
      id: 'natures_spirit_fir_fence',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['ABA', 'ABA'],
        key: {
          A: { item: 'natures_spirit:fir_planks' },
          B: { item: 'minecraft:stick' }
        },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'natures_spirit:fir_fence', count: 3 }
      }
    },
    {
      id: 'natures_spirit_sugi_sign',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA', 'AAA', ' B '],
        key: {
          A: { item: 'natures_spirit:sugi_planks' },
          B: { item: 'minecraft:stick' }
        },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'natures_spirit:sugi_sign', count: 3 }
      }
    },
    {
      id: 'natures_spirit_coconut_fence_gate',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['ABA', 'ABA'],
        key: {
          A: { item: 'minecraft:stick' },
          B: { item: 'natures_spirit:coconut_planks' }
        },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'natures_spirit:coconut_fence_gate', count: 1 }
      }
    },
    {
      id: 'natures_spirit_aspen_trapdoor',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA', 'AAA'],
        key: { A: { item: 'natures_spirit:aspen_planks' } },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'natures_spirit:aspen_trapdoor', count: 2 }
      }
    },
    {
      id: 'natures_spirit_saxaul_sign',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA', 'AAA', ' B '],
        key: {
          A: { item: 'natures_spirit:saxaul_planks' },
          B: { item: 'minecraft:stick' }
        },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'natures_spirit:saxaul_sign', count: 3 }
      }
    },
    {
      id: 'natures_spirit_maple_sign',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA', 'AAA', ' B '],
        key: {
          A: { item: 'natures_spirit:maple_planks' },
          B: { item: 'minecraft:stick' }
        },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'natures_spirit:maple_sign', count: 3 }
      }
    },
    {
      id: 'natures_spirit_ghaf_slab',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA'],
        key: { A: { item: 'natures_spirit:ghaf_planks' } },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'natures_spirit:ghaf_slab', count: 6 }
      }
    },
    {
      id: 'natures_spirit_blooming_paper_door',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AA', 'AA', 'AA'],
        key: { A: { item: 'natures_spirit:blooming_paper_block' } },
        tool: { tag: 'c:knives' },
        result: { id: 'natures_spirit:blooming_paper_door', count: 3 }
      }
    },
    {
      id: 'natures_spirit_joshua_stairs',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['A  ', 'AA ', 'AAA'],
        key: { A: { item: 'natures_spirit:joshua_planks' } },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'natures_spirit:joshua_stairs', count: 4 }
      }
    },
    {
      id: 'natures_spirit_wisteria_trapdoor',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA', 'AAA'],
        key: { A: { item: 'natures_spirit:wisteria_planks' } },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'natures_spirit:wisteria_trapdoor', count: 2 }
      }
    },
    {
      id: 'natures_spirit_evergreen_thatch_slab',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA'],
        key: { A: { item: 'natures_spirit:evergreen_thatch' } },
        tool: { tag: 'c:knives' },
        result: { id: 'natures_spirit:evergreen_thatch_slab', count: 6 }
      }
    },
    {
      id: 'minecraft_acacia_door',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AA', 'AA', 'AA'],
        key: { A: { item: 'minecraft:acacia_planks' } },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'minecraft:acacia_door', count: 3 }
      }
    },
    {
      id: 'minecraft_acacia_fence',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['ABA', 'ABA'],
        key: {
          A: { item: 'minecraft:acacia_planks' },
          B: { item: 'minecraft:stick' }
        },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'minecraft:acacia_fence', count: 3 }
      }
    },
    {
      id: 'minecraft_acacia_fence_gate',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['ABA', 'ABA'],
        key: {
          A: { item: 'minecraft:stick' },
          B: { item: 'minecraft:acacia_planks' }
        },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'minecraft:acacia_fence_gate', count: 1 }
      }
    },
    {
      id: 'minecraft_acacia_sign',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA', 'AAA', ' B '],
        key: {
          A: { item: 'minecraft:acacia_planks' },
          B: { item: 'minecraft:stick' }
        },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'minecraft:acacia_sign', count: 3 }
      }
    },
    {
      id: 'minecraft_acacia_slab',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA'],
        key: { A: { item: 'minecraft:acacia_planks' } },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'minecraft:acacia_slab', count: 6 }
      }
    },
    {
      id: 'minecraft_acacia_stairs',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['A  ', 'AA ', 'AAA'],
        key: { A: { item: 'minecraft:acacia_planks' } },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'minecraft:acacia_stairs', count: 4 }
      }
    },
    {
      id: 'minecraft_acacia_trapdoor',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA', 'AAA'],
        key: { A: { item: 'minecraft:acacia_planks' } },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'minecraft:acacia_trapdoor', count: 2 }
      }
    },
    {
      id: 'minecraft_bamboo_door',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AA', 'AA', 'AA'],
        key: { A: { item: 'minecraft:bamboo_planks' } },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'minecraft:bamboo_door', count: 3 }
      }
    },
    {
      id: 'minecraft_bamboo_fence',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['ABA', 'ABA'],
        key: {
          A: { item: 'minecraft:bamboo_planks' },
          B: { item: 'minecraft:stick' }
        },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'minecraft:bamboo_fence', count: 3 }
      }
    },
    {
      id: 'minecraft_bamboo_fence_gate',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['ABA', 'ABA'],
        key: {
          A: { item: 'minecraft:stick' },
          B: { item: 'minecraft:bamboo_planks' }
        },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'minecraft:bamboo_fence_gate', count: 1 }
      }
    },
    {
      id: 'minecraft_bamboo_sign',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA', 'AAA', ' B '],
        key: {
          A: { item: 'minecraft:bamboo_planks' },
          B: { item: 'minecraft:stick' }
        },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'minecraft:bamboo_sign', count: 3 }
      }
    },
    {
      id: 'minecraft_bamboo_slab',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA'],
        key: { A: { item: 'minecraft:bamboo_planks' } },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'minecraft:bamboo_slab', count: 6 }
      }
    },
    {
      id: 'minecraft_bamboo_stairs',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['A  ', 'AA ', 'AAA'],
        key: { A: { item: 'minecraft:bamboo_planks' } },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'minecraft:bamboo_stairs', count: 4 }
      }
    },
    {
      id: 'minecraft_bamboo_trapdoor',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA', 'AAA'],
        key: { A: { item: 'minecraft:bamboo_planks' } },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'minecraft:bamboo_trapdoor', count: 2 }
      }
    },
    {
      id: 'minecraft_birch_door',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AA', 'AA', 'AA'],
        key: { A: { item: 'minecraft:birch_planks' } },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'minecraft:birch_door', count: 3 }
      }
    },
    {
      id: 'minecraft_birch_fence',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['ABA', 'ABA'],
        key: {
          A: { item: 'minecraft:birch_planks' },
          B: { item: 'minecraft:stick' }
        },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'minecraft:birch_fence', count: 3 }
      }
    },
    {
      id: 'minecraft_birch_fence_gate',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['ABA', 'ABA'],
        key: {
          A: { item: 'minecraft:stick' },
          B: { item: 'minecraft:birch_planks' }
        },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'minecraft:birch_fence_gate', count: 1 }
      }
    },
    {
      id: 'minecraft_birch_sign',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA', 'AAA', ' B '],
        key: {
          A: { item: 'minecraft:birch_planks' },
          B: { item: 'minecraft:stick' }
        },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'minecraft:birch_sign', count: 3 }
      }
    },
    {
      id: 'minecraft_birch_slab',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA'],
        key: { A: { item: 'minecraft:birch_planks' } },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'minecraft:birch_slab', count: 6 }
      }
    },
    {
      id: 'minecraft_birch_stairs',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['A  ', 'AA ', 'AAA'],
        key: { A: { item: 'minecraft:birch_planks' } },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'minecraft:birch_stairs', count: 4 }
      }
    },
    {
      id: 'minecraft_birch_trapdoor',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA', 'AAA'],
        key: { A: { item: 'minecraft:birch_planks' } },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'minecraft:birch_trapdoor', count: 2 }
      }
    },
    {
      id: 'minecraft_cherry_door',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AA', 'AA', 'AA'],
        key: { A: { item: 'minecraft:cherry_planks' } },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'minecraft:cherry_door', count: 3 }
      }
    },
    {
      id: 'minecraft_cherry_fence',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['ABA', 'ABA'],
        key: {
          A: { item: 'minecraft:cherry_planks' },
          B: { item: 'minecraft:stick' }
        },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'minecraft:cherry_fence', count: 3 }
      }
    },
    {
      id: 'minecraft_cherry_fence_gate',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['ABA', 'ABA'],
        key: {
          A: { item: 'minecraft:stick' },
          B: { item: 'minecraft:cherry_planks' }
        },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'minecraft:cherry_fence_gate', count: 1 }
      }
    },
    {
      id: 'minecraft_cherry_sign',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA', 'AAA', ' B '],
        key: {
          A: { item: 'minecraft:cherry_planks' },
          B: { item: 'minecraft:stick' }
        },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'minecraft:cherry_sign', count: 3 }
      }
    },
    {
      id: 'minecraft_cherry_slab',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA'],
        key: { A: { item: 'minecraft:cherry_planks' } },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'minecraft:cherry_slab', count: 6 }
      }
    },
    {
      id: 'minecraft_cherry_stairs',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['A  ', 'AA ', 'AAA'],
        key: { A: { item: 'minecraft:cherry_planks' } },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'minecraft:cherry_stairs', count: 4 }
      }
    },
    {
      id: 'minecraft_cherry_trapdoor',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA', 'AAA'],
        key: { A: { item: 'minecraft:cherry_planks' } },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'minecraft:cherry_trapdoor', count: 2 }
      }
    },
    {
      id: 'minecraft_dark_oak_door',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AA', 'AA', 'AA'],
        key: { A: { item: 'minecraft:dark_oak_planks' } },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'minecraft:dark_oak_door', count: 3 }
      }
    },
    {
      id: 'minecraft_dark_oak_fence',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['ABA', 'ABA'],
        key: {
          A: { item: 'minecraft:dark_oak_planks' },
          B: { item: 'minecraft:stick' }
        },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'minecraft:dark_oak_fence', count: 3 }
      }
    },
    {
      id: 'minecraft_dark_oak_fence_gate',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['ABA', 'ABA'],
        key: {
          A: { item: 'minecraft:stick' },
          B: { item: 'minecraft:dark_oak_planks' }
        },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'minecraft:dark_oak_fence_gate', count: 1 }
      }
    },
    {
      id: 'minecraft_dark_oak_sign',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA', 'AAA', ' B '],
        key: {
          A: { item: 'minecraft:dark_oak_planks' },
          B: { item: 'minecraft:stick' }
        },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'minecraft:dark_oak_sign', count: 3 }
      }
    },
    {
      id: 'minecraft_dark_oak_slab',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA'],
        key: { A: { item: 'minecraft:dark_oak_planks' } },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'minecraft:dark_oak_slab', count: 6 }
      }
    },
    {
      id: 'minecraft_dark_oak_stairs',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['A  ', 'AA ', 'AAA'],
        key: { A: { item: 'minecraft:dark_oak_planks' } },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'minecraft:dark_oak_stairs', count: 4 }
      }
    },
    {
      id: 'minecraft_dark_oak_trapdoor',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA', 'AAA'],
        key: { A: { item: 'minecraft:dark_oak_planks' } },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'minecraft:dark_oak_trapdoor', count: 2 }
      }
    },
    {
      id: 'minecraft_jungle_door',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AA', 'AA', 'AA'],
        key: { A: { item: 'minecraft:jungle_planks' } },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'minecraft:jungle_door', count: 3 }
      }
    },
    {
      id: 'minecraft_jungle_fence',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['ABA', 'ABA'],
        key: {
          A: { item: 'minecraft:jungle_planks' },
          B: { item: 'minecraft:stick' }
        },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'minecraft:jungle_fence', count: 3 }
      }
    },
    {
      id: 'minecraft_jungle_fence_gate',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['ABA', 'ABA'],
        key: {
          A: { item: 'minecraft:stick' },
          B: { item: 'minecraft:jungle_planks' }
        },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'minecraft:jungle_fence_gate', count: 1 }
      }
    },
    {
      id: 'minecraft_jungle_sign',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA', 'AAA', ' B '],
        key: {
          A: { item: 'minecraft:jungle_planks' },
          B: { item: 'minecraft:stick' }
        },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'minecraft:jungle_sign', count: 3 }
      }
    },
    {
      id: 'minecraft_jungle_slab',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA'],
        key: { A: { item: 'minecraft:jungle_planks' } },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'minecraft:jungle_slab', count: 6 }
      }
    },
    {
      id: 'minecraft_jungle_stairs',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['A  ', 'AA ', 'AAA'],
        key: { A: { item: 'minecraft:jungle_planks' } },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'minecraft:jungle_stairs', count: 4 }
      }
    },
    {
      id: 'minecraft_jungle_trapdoor',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA', 'AAA'],
        key: { A: { item: 'minecraft:jungle_planks' } },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'minecraft:jungle_trapdoor', count: 2 }
      }
    },
    {
      id: 'minecraft_mangrove_door',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AA', 'AA', 'AA'],
        key: { A: { item: 'minecraft:mangrove_planks' } },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'minecraft:mangrove_door', count: 3 }
      }
    },
    {
      id: 'minecraft_mangrove_fence',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['ABA', 'ABA'],
        key: {
          A: { item: 'minecraft:mangrove_planks' },
          B: { item: 'minecraft:stick' }
        },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'minecraft:mangrove_fence', count: 3 }
      }
    },
    {
      id: 'minecraft_mangrove_fence_gate',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['ABA', 'ABA'],
        key: {
          A: { item: 'minecraft:stick' },
          B: { item: 'minecraft:mangrove_planks' }
        },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'minecraft:mangrove_fence_gate', count: 1 }
      }
    },
    {
      id: 'minecraft_mangrove_sign',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA', 'AAA', ' B '],
        key: {
          A: { item: 'minecraft:mangrove_planks' },
          B: { item: 'minecraft:stick' }
        },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'minecraft:mangrove_sign', count: 3 }
      }
    },
    {
      id: 'minecraft_mangrove_slab',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA'],
        key: { A: { item: 'minecraft:mangrove_planks' } },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'minecraft:mangrove_slab', count: 6 }
      }
    },
    {
      id: 'minecraft_mangrove_stairs',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['A  ', 'AA ', 'AAA'],
        key: { A: { item: 'minecraft:mangrove_planks' } },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'minecraft:mangrove_stairs', count: 4 }
      }
    },
    {
      id: 'minecraft_mangrove_trapdoor',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA', 'AAA'],
        key: { A: { item: 'minecraft:mangrove_planks' } },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'minecraft:mangrove_trapdoor', count: 2 }
      }
    },
    {
      id: 'minecraft_oak_door',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AA', 'AA', 'AA'],
        key: { A: { item: 'minecraft:oak_planks' } },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'minecraft:oak_door', count: 3 }
      }
    },
    {
      id: 'minecraft_oak_fence',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['ABA', 'ABA'],
        key: {
          A: { item: 'minecraft:oak_planks' },
          B: { item: 'minecraft:stick' }
        },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'minecraft:oak_fence', count: 3 }
      }
    },
    {
      id: 'minecraft_oak_fence_gate',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['ABA', 'ABA'],
        key: {
          A: { item: 'minecraft:stick' },
          B: { item: 'minecraft:oak_planks' }
        },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'minecraft:oak_fence_gate', count: 1 }
      }
    },
    {
      id: 'minecraft_oak_sign',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA', 'AAA', ' B '],
        key: {
          A: { item: 'minecraft:oak_planks' },
          B: { item: 'minecraft:stick' }
        },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'minecraft:oak_sign', count: 3 }
      }
    },
    {
      id: 'minecraft_oak_slab',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA'],
        key: { A: { item: 'minecraft:oak_planks' } },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'minecraft:oak_slab', count: 6 }
      }
    },
    {
      id: 'minecraft_oak_stairs',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['A  ', 'AA ', 'AAA'],
        key: { A: { item: 'minecraft:oak_planks' } },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'minecraft:oak_stairs', count: 4 }
      }
    },
    {
      id: 'minecraft_oak_trapdoor',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA', 'AAA'],
        key: { A: { item: 'minecraft:oak_planks' } },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'minecraft:oak_trapdoor', count: 2 }
      }
    },
    {
      id: 'minecraft_spruce_door',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AA', 'AA', 'AA'],
        key: { A: { item: 'minecraft:spruce_planks' } },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'minecraft:spruce_door', count: 3 }
      }
    },
    {
      id: 'minecraft_spruce_fence',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['ABA', 'ABA'],
        key: {
          A: { item: 'minecraft:spruce_planks' },
          B: { item: 'minecraft:stick' }
        },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'minecraft:spruce_fence', count: 3 }
      }
    },
    {
      id: 'minecraft_spruce_fence_gate',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['ABA', 'ABA'],
        key: {
          A: { item: 'minecraft:stick' },
          B: { item: 'minecraft:spruce_planks' }
        },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'minecraft:spruce_fence_gate', count: 1 }
      }
    },
    {
      id: 'minecraft_spruce_sign',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA', 'AAA', ' B '],
        key: {
          A: { item: 'minecraft:spruce_planks' },
          B: { item: 'minecraft:stick' }
        },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'minecraft:spruce_sign', count: 3 }
      }
    },
    {
      id: 'minecraft_spruce_slab',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA'],
        key: { A: { item: 'minecraft:spruce_planks' } },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'minecraft:spruce_slab', count: 6 }
      }
    },
    {
      id: 'minecraft_spruce_stairs',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['A  ', 'AA ', 'AAA'],
        key: { A: { item: 'minecraft:spruce_planks' } },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'minecraft:spruce_stairs', count: 4 }
      }
    },
    {
      id: 'minecraft_spruce_trapdoor',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA', 'AAA'],
        key: { A: { item: 'minecraft:spruce_planks' } },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'minecraft:spruce_trapdoor', count: 2 }
      }
    },

    // --- Vanilla Survival Essentials (41) ---
    {
      id: 'minecraft_acacia_boat',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['A A', 'AAA'],
        key: { A: { item: 'minecraft:acacia_planks' } },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'minecraft:acacia_boat', count: 1 }
      }
    },
    {
      id: 'minecraft_arrow',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['A', 'B', 'C'],
        key: {
          A: { item: 'minecraft:flint' },
          B: { item: 'minecraft:stick' },
          C: { item: 'minecraft:feather' }
        },
        tool: { tag: 'c:knives' },
        result: { id: 'minecraft:arrow', count: 4 }
      }
    },
    {
      id: 'minecraft_bamboo_raft',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['A A', 'AAA'],
        key: { A: { item: 'minecraft:bamboo_planks' } },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'minecraft:bamboo_raft', count: 1 }
      }
    },
    {
      id: 'minecraft_birch_boat',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['A A', 'AAA'],
        key: { A: { item: 'minecraft:birch_planks' } },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'minecraft:birch_boat', count: 1 }
      }
    },
    {
      id: 'minecraft_bone_block',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA', 'AAA', 'AAA'],
        key: { A: { item: 'minecraft:bone_meal' } },
        tool: { tag: 'c:knives' },
        result: { id: 'minecraft:bone_block', count: 1 }
      }
    },
    {
      id: 'minecraft_bow',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: [' AB', 'A B', ' AB'],
        key: {
          A: { item: 'minecraft:stick' },
          B: { item: 'minecraft:string' }
        },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'minecraft:bow', count: 1 }
      }
    },
    {
      id: 'minecraft_bowl',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['A A', ' A '],
        key: { A: { tag: 'minecraft:planks' } },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'minecraft:bowl', count: 4 }
      }
    },
    {
      id: 'minecraft_cherry_boat',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['A A', 'AAA'],
        key: { A: { item: 'minecraft:cherry_planks' } },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'minecraft:cherry_boat', count: 1 }
      }
    },
    {
      id: 'minecraft_dark_oak_boat',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['A A', 'AAA'],
        key: { A: { item: 'minecraft:dark_oak_planks' } },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'minecraft:dark_oak_boat', count: 1 }
      }
    },
    {
      id: 'minecraft_hay_block',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA', 'AAA', 'AAA'],
        key: { A: { item: 'minecraft:wheat' } },
        tool: { tag: 'c:knives' },
        result: { id: 'minecraft:hay_block', count: 1 }
      }
    },
    {
      id: 'minecraft_fishing_rod',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['  A', ' AB', 'A B'],
        key: {
          A: { item: 'minecraft:stick' },
          B: { item: 'minecraft:string' }
        },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'minecraft:fishing_rod', count: 1 }
      }
    },
    {
      id: 'minecraft_glass_bottle',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['A A', ' A '],
        key: { A: { item: 'minecraft:glass' } },
        tool: { tag: 'c:knives' },
        result: { id: 'minecraft:glass_bottle', count: 3 }
      }
    },
    {
      id: 'minecraft_glass_pane',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA', 'AAA'],
        key: { A: { item: 'minecraft:glass' } },
        tool: { tag: 'c:knives' },
        result: { id: 'minecraft:glass_pane', count: 16 }
      }
    },
    {
      id: 'minecraft_grindstone',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['ABA', 'C C'],
        key: {
          A: { item: 'minecraft:stick' },
          B: { item: 'minecraft:stone_slab' },
          C: { tag: 'minecraft:planks' }
        },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'minecraft:grindstone', count: 1 }
      }
    },
    {
      id: 'minecraft_item_frame',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA', 'ABA', 'AAA'],
        key: {
          A: { item: 'minecraft:stick' },
          B: { item: 'minecraft:leather' }
        },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'minecraft:item_frame', count: 1 }
      }
    },
    {
      id: 'minecraft_jungle_boat',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['A A', 'AAA'],
        key: { A: { item: 'minecraft:jungle_planks' } },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'minecraft:jungle_boat', count: 1 }
      }
    },
    {
      id: 'minecraft_ladder',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['A A', 'AAA', 'A A'],
        key: { A: { item: 'minecraft:stick' } },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'minecraft:ladder', count: 3 }
      }
    },
    {
      id: 'minecraft_lead',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AA ', 'AB ', '  A'],
        key: {
          A: { item: 'minecraft:string' },
          B: { item: 'minecraft:slime_ball' }
        },
        tool: { tag: 'c:knives' },
        result: { id: 'minecraft:lead', count: 2 }
      }
    },
    {
      id: 'minecraft_leather_boots',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['A A', 'A A'],
        key: { A: { item: 'minecraft:leather' } },
        tool: { tag: 'c:knives' },
        result: { id: 'minecraft:leather_boots', count: 1 }
      }
    },
    {
      id: 'minecraft_leather_chestplate',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['A A', 'AAA', 'AAA'],
        key: { A: { item: 'minecraft:leather' } },
        tool: { tag: 'c:knives' },
        result: { id: 'minecraft:leather_chestplate', count: 1 }
      }
    },
    {
      id: 'minecraft_leather_helmet',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA', 'A A'],
        key: { A: { item: 'minecraft:leather' } },
        tool: { tag: 'c:knives' },
        result: { id: 'minecraft:leather_helmet', count: 1 }
      }
    },
    {
      id: 'minecraft_leather_horse_armor',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['A A', 'AAA', 'A A'],
        key: { A: { item: 'minecraft:leather' } },
        tool: { tag: 'c:knives' },
        result: { id: 'minecraft:leather_horse_armor', count: 1 }
      }
    },
    {
      id: 'minecraft_leather_leggings',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA', 'A A', 'A A'],
        key: { A: { item: 'minecraft:leather' } },
        tool: { tag: 'c:knives' },
        result: { id: 'minecraft:leather_leggings', count: 1 }
      }
    },
    {
      id: 'minecraft_mangrove_boat',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['A A', 'AAA'],
        key: { A: { item: 'minecraft:mangrove_planks' } },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'minecraft:mangrove_boat', count: 1 }
      }
    },
    {
      id: 'minecraft_oak_boat',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['A A', 'AAA'],
        key: { A: { item: 'minecraft:oak_planks' } },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'minecraft:oak_boat', count: 1 }
      }
    },
    {
      id: 'minecraft_painting',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA', 'ABA', 'AAA'],
        key: { A: { item: 'minecraft:stick' }, B: { tag: 'minecraft:wool' } },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'minecraft:painting', count: 1 }
      }
    },
    {
      id: 'minecraft_paper',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA'],
        key: { A: { item: 'minecraft:sugar_cane' } },
        tool: { tag: 'c:knives' },
        result: { id: 'minecraft:paper', count: 3 }
      }
    },
    {
      id: 'minecraft_scaffolding',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['ABA', 'A A', 'A A'],
        key: {
          A: { item: 'minecraft:bamboo' },
          B: { item: 'minecraft:string' }
        },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'minecraft:scaffolding', count: 6 }
      }
    },
    {
      id: 'minecraft_slime_block',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA', 'AAA', 'AAA'],
        key: { A: { item: 'minecraft:slime_ball' } },
        tool: { tag: 'c:knives' },
        result: { id: 'minecraft:slime_block', count: 1 }
      }
    },
    {
      id: 'minecraft_spruce_boat',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['A A', 'AAA'],
        key: { A: { item: 'minecraft:spruce_planks' } },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'minecraft:spruce_boat', count: 1 }
      }
    },
    {
      id: 'minecraft_black_stained_glass',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA', 'ABA', 'AAA'],
        key: {
          A: { item: 'minecraft:glass' },
          B: { item: 'minecraft:black_dye' }
        },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'minecraft:black_stained_glass', count: 8 }
      }
    },
    {
      id: 'minecraft_black_stained_glass_pane',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA', 'AAA'],
        key: { A: { item: 'minecraft:black_stained_glass' } },
        tool: { tag: 'c:knives' },
        result: { id: 'minecraft:black_stained_glass_pane', count: 16 }
      }
    },
    {
      id: 'minecraft_black_stained_glass_pane_2',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA', 'ABA', 'AAA'],
        key: {
          A: { item: 'minecraft:glass_pane' },
          B: { item: 'minecraft:black_dye' }
        },
        tool: { tag: 'c:knives' },
        result: { id: 'minecraft:black_stained_glass_pane', count: 8 }
      }
    },
    {
      id: 'minecraft_black_terracotta',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA', 'ABA', 'AAA'],
        key: {
          A: { item: 'minecraft:terracotta' },
          B: { item: 'minecraft:black_dye' }
        },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'minecraft:black_terracotta', count: 8 }
      }
    },
    {
      id: 'minecraft_blue_stained_glass',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA', 'ABA', 'AAA'],
        key: {
          A: { item: 'minecraft:glass' },
          B: { item: 'minecraft:blue_dye' }
        },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'minecraft:blue_stained_glass', count: 8 }
      }
    },
    {
      id: 'minecraft_blue_stained_glass_pane',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA', 'AAA'],
        key: { A: { item: 'minecraft:blue_stained_glass' } },
        tool: { tag: 'c:knives' },
        result: { id: 'minecraft:blue_stained_glass_pane', count: 16 }
      }
    },
    {
      id: 'minecraft_blue_stained_glass_pane_2',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA', 'ABA', 'AAA'],
        key: {
          A: { item: 'minecraft:glass_pane' },
          B: { item: 'minecraft:blue_dye' }
        },
        tool: { tag: 'c:knives' },
        result: { id: 'minecraft:blue_stained_glass_pane', count: 8 }
      }
    },
    {
      id: 'minecraft_blue_terracotta',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA', 'ABA', 'AAA'],
        key: {
          A: { item: 'minecraft:terracotta' },
          B: { item: 'minecraft:blue_dye' }
        },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'minecraft:blue_terracotta', count: 8 }
      }
    },
    {
      id: 'minecraft_brown_stained_glass',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA', 'ABA', 'AAA'],
        key: {
          A: { item: 'minecraft:glass' },
          B: { item: 'minecraft:brown_dye' }
        },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'minecraft:brown_stained_glass', count: 8 }
      }
    },
    {
      id: 'minecraft_brown_stained_glass_pane',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA', 'AAA'],
        key: { A: { item: 'minecraft:brown_stained_glass' } },
        tool: { tag: 'c:knives' },
        result: { id: 'minecraft:brown_stained_glass_pane', count: 16 }
      }
    },
    {
      id: 'minecraft_brown_stained_glass_pane_2',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA', 'ABA', 'AAA'],
        key: {
          A: { item: 'minecraft:glass_pane' },
          B: { item: 'minecraft:brown_dye' }
        },
        tool: { tag: 'c:knives' },
        result: { id: 'minecraft:brown_stained_glass_pane', count: 8 }
      }
    },
    {
      id: 'minecraft_brown_terracotta',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA', 'ABA', 'AAA'],
        key: {
          A: { item: 'minecraft:terracotta' },
          B: { item: 'minecraft:brown_dye' }
        },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'minecraft:brown_terracotta', count: 8 }
      }
    },
    {
      id: 'minecraft_cyan_stained_glass',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA', 'ABA', 'AAA'],
        key: {
          A: { item: 'minecraft:glass' },
          B: { item: 'minecraft:cyan_dye' }
        },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'minecraft:cyan_stained_glass', count: 8 }
      }
    },
    {
      id: 'minecraft_cyan_stained_glass_pane',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA', 'AAA'],
        key: { A: { item: 'minecraft:cyan_stained_glass' } },
        tool: { tag: 'c:knives' },
        result: { id: 'minecraft:cyan_stained_glass_pane', count: 16 }
      }
    },
    {
      id: 'minecraft_cyan_stained_glass_pane_2',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA', 'ABA', 'AAA'],
        key: {
          A: { item: 'minecraft:glass_pane' },
          B: { item: 'minecraft:cyan_dye' }
        },
        tool: { tag: 'c:knives' },
        result: { id: 'minecraft:cyan_stained_glass_pane', count: 8 }
      }
    },
    {
      id: 'minecraft_cyan_terracotta',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA', 'ABA', 'AAA'],
        key: {
          A: { item: 'minecraft:terracotta' },
          B: { item: 'minecraft:cyan_dye' }
        },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'minecraft:cyan_terracotta', count: 8 }
      }
    },
    {
      id: 'minecraft_gray_stained_glass',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA', 'ABA', 'AAA'],
        key: {
          A: { item: 'minecraft:glass' },
          B: { item: 'minecraft:gray_dye' }
        },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'minecraft:gray_stained_glass', count: 8 }
      }
    },
    {
      id: 'minecraft_gray_stained_glass_pane',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA', 'AAA'],
        key: { A: { item: 'minecraft:gray_stained_glass' } },
        tool: { tag: 'c:knives' },
        result: { id: 'minecraft:gray_stained_glass_pane', count: 16 }
      }
    },
    {
      id: 'minecraft_gray_stained_glass_pane_2',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA', 'ABA', 'AAA'],
        key: {
          A: { item: 'minecraft:glass_pane' },
          B: { item: 'minecraft:gray_dye' }
        },
        tool: { tag: 'c:knives' },
        result: { id: 'minecraft:gray_stained_glass_pane', count: 8 }
      }
    },
    {
      id: 'minecraft_gray_terracotta',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA', 'ABA', 'AAA'],
        key: {
          A: { item: 'minecraft:terracotta' },
          B: { item: 'minecraft:gray_dye' }
        },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'minecraft:gray_terracotta', count: 8 }
      }
    },
    {
      id: 'minecraft_green_stained_glass',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA', 'ABA', 'AAA'],
        key: {
          A: { item: 'minecraft:glass' },
          B: { item: 'minecraft:green_dye' }
        },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'minecraft:green_stained_glass', count: 8 }
      }
    },
    {
      id: 'minecraft_green_stained_glass_pane',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA', 'AAA'],
        key: { A: { item: 'minecraft:green_stained_glass' } },
        tool: { tag: 'c:knives' },
        result: { id: 'minecraft:green_stained_glass_pane', count: 16 }
      }
    },
    {
      id: 'minecraft_green_stained_glass_pane_2',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA', 'ABA', 'AAA'],
        key: {
          A: { item: 'minecraft:glass_pane' },
          B: { item: 'minecraft:green_dye' }
        },
        tool: { tag: 'c:knives' },
        result: { id: 'minecraft:green_stained_glass_pane', count: 8 }
      }
    },
    {
      id: 'minecraft_green_terracotta',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA', 'ABA', 'AAA'],
        key: {
          A: { item: 'minecraft:terracotta' },
          B: { item: 'minecraft:green_dye' }
        },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'minecraft:green_terracotta', count: 8 }
      }
    },
    {
      id: 'minecraft_light_blue_stained_glass',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA', 'ABA', 'AAA'],
        key: {
          A: { item: 'minecraft:glass' },
          B: { item: 'minecraft:light_blue_dye' }
        },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'minecraft:light_blue_stained_glass', count: 8 }
      }
    },
    {
      id: 'minecraft_light_blue_stained_glass_pane',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA', 'AAA'],
        key: { A: { item: 'minecraft:light_blue_stained_glass' } },
        tool: { tag: 'c:knives' },
        result: { id: 'minecraft:light_blue_stained_glass_pane', count: 16 }
      }
    },
    {
      id: 'minecraft_light_blue_stained_glass_pane_2',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA', 'ABA', 'AAA'],
        key: {
          A: { item: 'minecraft:glass_pane' },
          B: { item: 'minecraft:light_blue_dye' }
        },
        tool: { tag: 'c:knives' },
        result: { id: 'minecraft:light_blue_stained_glass_pane', count: 8 }
      }
    },
    {
      id: 'minecraft_light_blue_terracotta',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA', 'ABA', 'AAA'],
        key: {
          A: { item: 'minecraft:terracotta' },
          B: { item: 'minecraft:light_blue_dye' }
        },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'minecraft:light_blue_terracotta', count: 8 }
      }
    },
    {
      id: 'minecraft_light_gray_stained_glass',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA', 'ABA', 'AAA'],
        key: {
          A: { item: 'minecraft:glass' },
          B: { item: 'minecraft:light_gray_dye' }
        },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'minecraft:light_gray_stained_glass', count: 8 }
      }
    },
    {
      id: 'minecraft_light_gray_stained_glass_pane',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA', 'AAA'],
        key: { A: { item: 'minecraft:light_gray_stained_glass' } },
        tool: { tag: 'c:knives' },
        result: { id: 'minecraft:light_gray_stained_glass_pane', count: 16 }
      }
    },
    {
      id: 'minecraft_light_gray_stained_glass_pane_2',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA', 'ABA', 'AAA'],
        key: {
          A: { item: 'minecraft:glass_pane' },
          B: { item: 'minecraft:light_gray_dye' }
        },
        tool: { tag: 'c:knives' },
        result: { id: 'minecraft:light_gray_stained_glass_pane', count: 8 }
      }
    },
    {
      id: 'minecraft_light_gray_terracotta',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA', 'ABA', 'AAA'],
        key: {
          A: { item: 'minecraft:terracotta' },
          B: { item: 'minecraft:light_gray_dye' }
        },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'minecraft:light_gray_terracotta', count: 8 }
      }
    },
    {
      id: 'minecraft_lime_stained_glass',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA', 'ABA', 'AAA'],
        key: {
          A: { item: 'minecraft:glass' },
          B: { item: 'minecraft:lime_dye' }
        },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'minecraft:lime_stained_glass', count: 8 }
      }
    },
    {
      id: 'minecraft_lime_stained_glass_pane',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA', 'AAA'],
        key: { A: { item: 'minecraft:lime_stained_glass' } },
        tool: { tag: 'c:knives' },
        result: { id: 'minecraft:lime_stained_glass_pane', count: 16 }
      }
    },
    {
      id: 'minecraft_lime_stained_glass_pane_2',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA', 'ABA', 'AAA'],
        key: {
          A: { item: 'minecraft:glass_pane' },
          B: { item: 'minecraft:lime_dye' }
        },
        tool: { tag: 'c:knives' },
        result: { id: 'minecraft:lime_stained_glass_pane', count: 8 }
      }
    },
    {
      id: 'minecraft_lime_terracotta',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA', 'ABA', 'AAA'],
        key: {
          A: { item: 'minecraft:terracotta' },
          B: { item: 'minecraft:lime_dye' }
        },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'minecraft:lime_terracotta', count: 8 }
      }
    },
    {
      id: 'minecraft_magenta_stained_glass',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA', 'ABA', 'AAA'],
        key: {
          A: { item: 'minecraft:glass' },
          B: { item: 'minecraft:magenta_dye' }
        },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'minecraft:magenta_stained_glass', count: 8 }
      }
    },
    {
      id: 'minecraft_magenta_stained_glass_pane',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA', 'AAA'],
        key: { A: { item: 'minecraft:magenta_stained_glass' } },
        tool: { tag: 'c:knives' },
        result: { id: 'minecraft:magenta_stained_glass_pane', count: 16 }
      }
    },
    {
      id: 'minecraft_magenta_stained_glass_pane_2',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA', 'ABA', 'AAA'],
        key: {
          A: { item: 'minecraft:glass_pane' },
          B: { item: 'minecraft:magenta_dye' }
        },
        tool: { tag: 'c:knives' },
        result: { id: 'minecraft:magenta_stained_glass_pane', count: 8 }
      }
    },
    {
      id: 'minecraft_magenta_terracotta',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA', 'ABA', 'AAA'],
        key: {
          A: { item: 'minecraft:terracotta' },
          B: { item: 'minecraft:magenta_dye' }
        },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'minecraft:magenta_terracotta', count: 8 }
      }
    },
    {
      id: 'minecraft_orange_stained_glass',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA', 'ABA', 'AAA'],
        key: {
          A: { item: 'minecraft:glass' },
          B: { item: 'minecraft:orange_dye' }
        },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'minecraft:orange_stained_glass', count: 8 }
      }
    },
    {
      id: 'minecraft_orange_stained_glass_pane',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA', 'AAA'],
        key: { A: { item: 'minecraft:orange_stained_glass' } },
        tool: { tag: 'c:knives' },
        result: { id: 'minecraft:orange_stained_glass_pane', count: 16 }
      }
    },
    {
      id: 'minecraft_orange_stained_glass_pane_2',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA', 'ABA', 'AAA'],
        key: {
          A: { item: 'minecraft:glass_pane' },
          B: { item: 'minecraft:orange_dye' }
        },
        tool: { tag: 'c:knives' },
        result: { id: 'minecraft:orange_stained_glass_pane', count: 8 }
      }
    },
    {
      id: 'minecraft_orange_terracotta',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA', 'ABA', 'AAA'],
        key: {
          A: { item: 'minecraft:terracotta' },
          B: { item: 'minecraft:orange_dye' }
        },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'minecraft:orange_terracotta', count: 8 }
      }
    },
    {
      id: 'minecraft_pink_stained_glass',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA', 'ABA', 'AAA'],
        key: {
          A: { item: 'minecraft:glass' },
          B: { item: 'minecraft:pink_dye' }
        },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'minecraft:pink_stained_glass', count: 8 }
      }
    },
    {
      id: 'minecraft_pink_stained_glass_pane',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA', 'AAA'],
        key: { A: { item: 'minecraft:pink_stained_glass' } },
        tool: { tag: 'c:knives' },
        result: { id: 'minecraft:pink_stained_glass_pane', count: 16 }
      }
    },
    {
      id: 'minecraft_pink_stained_glass_pane_2',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA', 'ABA', 'AAA'],
        key: {
          A: { item: 'minecraft:glass_pane' },
          B: { item: 'minecraft:pink_dye' }
        },
        tool: { tag: 'c:knives' },
        result: { id: 'minecraft:pink_stained_glass_pane', count: 8 }
      }
    },
    {
      id: 'minecraft_pink_terracotta',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA', 'ABA', 'AAA'],
        key: {
          A: { item: 'minecraft:terracotta' },
          B: { item: 'minecraft:pink_dye' }
        },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'minecraft:pink_terracotta', count: 8 }
      }
    },
    {
      id: 'minecraft_purple_stained_glass',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA', 'ABA', 'AAA'],
        key: {
          A: { item: 'minecraft:glass' },
          B: { item: 'minecraft:purple_dye' }
        },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'minecraft:purple_stained_glass', count: 8 }
      }
    },
    {
      id: 'minecraft_purple_stained_glass_pane',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA', 'AAA'],
        key: { A: { item: 'minecraft:purple_stained_glass' } },
        tool: { tag: 'c:knives' },
        result: { id: 'minecraft:purple_stained_glass_pane', count: 16 }
      }
    },
    {
      id: 'minecraft_purple_stained_glass_pane_2',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA', 'ABA', 'AAA'],
        key: {
          A: { item: 'minecraft:glass_pane' },
          B: { item: 'minecraft:purple_dye' }
        },
        tool: { tag: 'c:knives' },
        result: { id: 'minecraft:purple_stained_glass_pane', count: 8 }
      }
    },
    {
      id: 'minecraft_purple_terracotta',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA', 'ABA', 'AAA'],
        key: {
          A: { item: 'minecraft:terracotta' },
          B: { item: 'minecraft:purple_dye' }
        },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'minecraft:purple_terracotta', count: 8 }
      }
    },
    {
      id: 'minecraft_red_stained_glass',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA', 'ABA', 'AAA'],
        key: {
          A: { item: 'minecraft:glass' },
          B: { item: 'minecraft:red_dye' }
        },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'minecraft:red_stained_glass', count: 8 }
      }
    },
    {
      id: 'minecraft_red_stained_glass_pane',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA', 'AAA'],
        key: { A: { item: 'minecraft:red_stained_glass' } },
        tool: { tag: 'c:knives' },
        result: { id: 'minecraft:red_stained_glass_pane', count: 16 }
      }
    },
    {
      id: 'minecraft_red_stained_glass_pane_2',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA', 'ABA', 'AAA'],
        key: {
          A: { item: 'minecraft:glass_pane' },
          B: { item: 'minecraft:red_dye' }
        },
        tool: { tag: 'c:knives' },
        result: { id: 'minecraft:red_stained_glass_pane', count: 8 }
      }
    },
    {
      id: 'minecraft_red_terracotta',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA', 'ABA', 'AAA'],
        key: {
          A: { item: 'minecraft:terracotta' },
          B: { item: 'minecraft:red_dye' }
        },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'minecraft:red_terracotta', count: 8 }
      }
    },
    {
      id: 'minecraft_white_stained_glass',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA', 'ABA', 'AAA'],
        key: {
          A: { item: 'minecraft:glass' },
          B: { item: 'minecraft:white_dye' }
        },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'minecraft:white_stained_glass', count: 8 }
      }
    },
    {
      id: 'minecraft_white_stained_glass_pane',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA', 'AAA'],
        key: { A: { item: 'minecraft:white_stained_glass' } },
        tool: { tag: 'c:knives' },
        result: { id: 'minecraft:white_stained_glass_pane', count: 16 }
      }
    },
    {
      id: 'minecraft_white_stained_glass_pane_2',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA', 'ABA', 'AAA'],
        key: {
          A: { item: 'minecraft:glass_pane' },
          B: { item: 'minecraft:white_dye' }
        },
        tool: { tag: 'c:knives' },
        result: { id: 'minecraft:white_stained_glass_pane', count: 8 }
      }
    },
    {
      id: 'minecraft_white_terracotta',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA', 'ABA', 'AAA'],
        key: {
          A: { item: 'minecraft:terracotta' },
          B: { item: 'minecraft:white_dye' }
        },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'minecraft:white_terracotta', count: 8 }
      }
    },
    {
      id: 'minecraft_yellow_stained_glass',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA', 'ABA', 'AAA'],
        key: {
          A: { item: 'minecraft:glass' },
          B: { item: 'minecraft:yellow_dye' }
        },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'minecraft:yellow_stained_glass', count: 8 }
      }
    },
    {
      id: 'minecraft_yellow_stained_glass_pane',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA', 'AAA'],
        key: { A: { item: 'minecraft:yellow_stained_glass' } },
        tool: { tag: 'c:knives' },
        result: { id: 'minecraft:yellow_stained_glass_pane', count: 16 }
      }
    },
    {
      id: 'minecraft_yellow_stained_glass_pane_2',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA', 'ABA', 'AAA'],
        key: {
          A: { item: 'minecraft:glass_pane' },
          B: { item: 'minecraft:yellow_dye' }
        },
        tool: { tag: 'c:knives' },
        result: { id: 'minecraft:yellow_stained_glass_pane', count: 8 }
      }
    },
    {
      id: 'minecraft_yellow_terracotta',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA', 'ABA', 'AAA'],
        key: {
          A: { item: 'minecraft:terracotta' },
          B: { item: 'minecraft:yellow_dye' }
        },
        tool: { item: 'overgeared:knappable_rock' },
        result: { id: 'minecraft:yellow_terracotta', count: 8 }
      }
    },
    {
      id: 'framedblocks_null',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['A A', 'AAA', 'A A'],
        key: { A: { item: 'framedblocks:framed_cube' } },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'framedblocks:framed_bars', count: 16 }
      }
    },
    {
      id: 'framedblocks_null',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: [' A ', 'ABA', ' A '],
        key: {
          A: { item: 'framedblocks:framed_cube' },
          B: { item: 'minecraft:paper' }
        },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'framedblocks:framed_blueprint', count: 1 }
      }
    },
    {
      id: 'framedblocks_null',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: [' A ', 'ABA', ' A '],
        key: {
          A: { tag: 'c:slime_balls' },
          B: { item: 'framedblocks:framed_cube' }
        },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'framedblocks:framed_bouncy_cube', count: 1 }
      }
    },
    {
      id: 'framedblocks_null',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA', 'A A', 'AAA'],
        key: { A: { item: 'framedblocks:framed_slab_corner' } },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'framedblocks:framed_checkered_cube', count: 1 }
      }
    },
    {
      id: 'framedblocks_null',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['A', 'A', 'A'],
        key: { A: { item: 'framedblocks:framed_checkered_cube' } },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'framedblocks:framed_checkered_panel', count: 6 }
      }
    },
    {
      id: 'framedblocks_null',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA'],
        key: { A: { item: 'framedblocks:framed_checkered_cube' } },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'framedblocks:framed_checkered_slab', count: 6 }
      }
    },
    {
      id: 'framedblocks_null',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA', 'AAA', 'AAA'],
        key: { A: { item: 'framedblocks:framed_cube' } },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'framedblocks:framed_collapsible_block', count: 4 }
      }
    },
    {
      id: 'framedblocks_null',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAB'],
        key: {
          A: { item: 'framedblocks:framed_slope_panel' },
          B: { item: 'framedblocks:framed_hammer' }
        },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'framedblocks:framed_compound_slope_panel', count: 1 }
      }
    },
    {
      id: 'framedblocks_null',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAB'],
        key: {
          A: { item: 'framedblocks:framed_slope_slab' },
          B: { item: 'framedblocks:framed_hammer' }
        },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'framedblocks:framed_compound_slope_slab', count: 1 }
      }
    },
    {
      id: 'framedblocks_null',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AB ', '  B'],
        key: {
          A: { item: 'framedblocks:framed_hammer' },
          B: { item: 'framedblocks:framed_slope' }
        },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'framedblocks:framed_corner_slope', count: 1 }
      }
    },
    {
      id: 'framedblocks_null',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['ABA', 'B B', 'ABA'],
        key: { A: { tag: 'minecraft:planks' }, B: { item: 'minecraft:stick' } },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'framedblocks:framed_cube', count: 4 }
      }
    },
    {
      id: 'framedblocks_null',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AA', 'AA', 'AA'],
        key: { A: { item: 'framedblocks:framed_cube' } },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'framedblocks:framed_door', count: 3 }
      }
    },
    {
      id: 'framedblocks_null',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['ABC'],
        key: {
          A: { item: 'framedblocks:framed_hammer' },
          B: { item: 'framedblocks:framed_large_corner_slope_panel' },
          C: { item: 'framedblocks:framed_corner_pillar' }
        },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'framedblocks:framed_ext_corner_slope_panel', count: 1 }
      }
    },
    {
      id: 'framedblocks_null',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['ABC'],
        key: {
          A: { item: 'framedblocks:framed_hammer' },
          B: { item: 'framedblocks:framed_small_inner_corner_slope_panel' },
          C: { item: 'framedblocks:framed_vertical_stairs' }
        },
        tool: { tag: 'minecraft:axes' },
        result: {
          id: 'framedblocks:framed_ext_inner_corner_slope_panel',
          count: 1
        }
      }
    },
    {
      id: 'framedblocks_null',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['ABA', 'ABA'],
        key: {
          A: { item: 'framedblocks:framed_cube' },
          B: { item: 'minecraft:stick' }
        },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'framedblocks:framed_fence', count: 3 }
      }
    },
    {
      id: 'framedblocks_null',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['ABA', 'ABA'],
        key: {
          A: { item: 'minecraft:stick' },
          B: { item: 'framedblocks:framed_cube' }
        },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'framedblocks:framed_fence_gate', count: 1 }
      }
    },
    {
      id: 'framedblocks_null',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['A B', ' B '],
        key: {
          A: { item: 'framedblocks:framed_hammer' },
          B: { item: 'framedblocks:framed_slope_panel' }
        },
        tool: { tag: 'minecraft:axes' },
        result: {
          id: 'framedblocks:framed_flat_inner_slope_panel_corner',
          count: 1
        }
      }
    },
    {
      id: 'framedblocks_null',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['A B', ' B '],
        key: {
          A: { item: 'framedblocks:framed_hammer' },
          B: { item: 'framedblocks:framed_slope_slab' }
        },
        tool: { tag: 'minecraft:axes' },
        result: {
          id: 'framedblocks:framed_flat_inner_slope_slab_corner',
          count: 1
        }
      }
    },
    {
      id: 'framedblocks_null',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AB ', '  B'],
        key: {
          A: { item: 'framedblocks:framed_hammer' },
          B: { item: 'framedblocks:framed_slope_panel' }
        },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'framedblocks:framed_flat_slope_panel_corner', count: 1 }
      }
    },
    {
      id: 'framedblocks_null',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AB ', '  B'],
        key: {
          A: { item: 'framedblocks:framed_hammer' },
          B: { item: 'framedblocks:framed_slope_slab' }
        },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'framedblocks:framed_flat_slope_slab_corner', count: 1 }
      }
    },
    {
      id: 'framedblocks_null',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['ABC'],
        key: {
          A: { item: 'framedblocks:framed_panel' },
          B: { item: 'framedblocks:framed_flat_inner_slope_panel_corner' },
          C: { item: 'framedblocks:framed_hammer' }
        },
        tool: { tag: 'minecraft:axes' },
        result: {
          id: 'framedblocks:framed_flat_stacked_inner_slope_panel_corner',
          count: 1
        }
      }
    },
    {
      id: 'framedblocks_null',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['A', 'B', 'C'],
        key: {
          A: { item: 'framedblocks:framed_hammer' },
          B: { item: 'framedblocks:framed_flat_inner_slope_slab_corner' },
          C: { item: 'framedblocks:framed_slab' }
        },
        tool: { tag: 'minecraft:axes' },
        result: {
          id: 'framedblocks:framed_flat_stacked_inner_slope_slab_corner',
          count: 1
        }
      }
    },
    {
      id: 'framedblocks_null',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['ABC'],
        key: {
          A: { item: 'framedblocks:framed_panel' },
          B: { item: 'framedblocks:framed_flat_slope_panel_corner' },
          C: { item: 'framedblocks:framed_hammer' }
        },
        tool: { tag: 'minecraft:axes' },
        result: {
          id: 'framedblocks:framed_flat_stacked_slope_panel_corner',
          count: 1
        }
      }
    },
    {
      id: 'framedblocks_null',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['A', 'B', 'C'],
        key: {
          A: { item: 'framedblocks:framed_hammer' },
          B: { item: 'framedblocks:framed_flat_slope_slab_corner' },
          C: { item: 'framedblocks:framed_slab' }
        },
        tool: { tag: 'minecraft:axes' },
        result: {
          id: 'framedblocks:framed_flat_stacked_slope_slab_corner',
          count: 1
        }
      }
    },
    {
      id: 'framedblocks_null',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAB'],
        key: {
          A: { item: 'framedblocks:framed_slab' },
          B: { item: 'framedblocks:framed_hammer' }
        },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'framedblocks:framed_floor_board', count: 4 }
      }
    },
    {
      id: 'framedblocks_null',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: [' A ', ' BA', 'B  '],
        key: {
          A: { item: 'framedblocks:framed_cube' },
          B: { item: 'minecraft:stick' }
        },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'framedblocks:framed_hammer', count: 1 }
      }
    },
    {
      id: 'framedblocks_null',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['A A', 'BBB', 'BBB'],
        key: {
          A: { item: 'minecraft:chain' },
          B: { item: 'framedblocks:framed_cube' }
        },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'framedblocks:framed_hanging_sign', count: 6 }
      }
    },
    {
      id: 'framedblocks_null',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['A B', ' B '],
        key: {
          A: { item: 'framedblocks:framed_hammer' },
          B: { item: 'framedblocks:framed_slope' }
        },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'framedblocks:framed_inner_corner_slope', count: 1 }
      }
    },
    {
      id: 'framedblocks_null',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: [' A ', 'A A'],
        key: { A: { item: 'framedblocks:framed_slope' } },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'framedblocks:framed_inner_prism_corner', count: 1 }
      }
    },
    {
      id: 'framedblocks_null',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['A A', 'ABA', 'A A'],
        key: {
          A: { item: 'framedblocks:framed_cube' },
          B: { item: 'minecraft:stick' }
        },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'framedblocks:framed_ladder', count: 3 }
      }
    },
    {
      id: 'framedblocks_null',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['A  ', ' BB', ' B '],
        key: {
          A: { item: 'framedblocks:framed_hammer' },
          B: { item: 'framedblocks:framed_slope_panel' }
        },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'framedblocks:framed_large_corner_slope_panel', count: 2 }
      }
    },
    {
      id: 'framedblocks_null',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: [' A ', 'AA ', '  B'],
        key: {
          A: { item: 'framedblocks:framed_slope_panel' },
          B: { item: 'framedblocks:framed_hammer' }
        },
        tool: { tag: 'minecraft:axes' },
        result: {
          id: 'framedblocks:framed_large_inner_corner_slope_panel',
          count: 1
        }
      }
    },
    {
      id: 'framedblocks_null',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: [' A ', 'AAA', ' A '],
        key: { A: { item: 'framedblocks:framed_cube' } },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'framedblocks:framed_lattice_block', count: 3 }
      }
    },
    {
      id: 'framedblocks_null',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['A', 'A', 'A'],
        key: { A: { item: 'framedblocks:framed_cube' } },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'framedblocks:framed_panel', count: 6 }
      }
    },
    {
      id: 'framedblocks_null',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAB'],
        key: {
          A: { item: 'framedblocks:framed_slope' },
          B: { item: 'framedblocks:framed_hammer' }
        },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'framedblocks:framed_prism', count: 2 }
      }
    },
    {
      id: 'framedblocks_null',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['A A', ' A '],
        key: { A: { item: 'framedblocks:framed_slope' } },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'framedblocks:framed_prism_corner', count: 1 }
      }
    },
    {
      id: 'framedblocks_null',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA', 'AAA', ' B '],
        key: {
          A: { item: 'framedblocks:framed_cube' },
          B: { item: 'minecraft:stick' }
        },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'framedblocks:framed_sign', count: 3 }
      }
    },
    {
      id: 'framedblocks_null',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA'],
        key: { A: { item: 'framedblocks:framed_cube' } },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'framedblocks:framed_slab', count: 6 }
      }
    },
    {
      id: 'framedblocks_null',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA'],
        key: { A: { item: 'framedblocks:framed_slab' } },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'framedblocks:framed_slab_edge', count: 6 }
      }
    },
    {
      id: 'framedblocks_null',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA', ' B '],
        key: {
          A: { item: 'framedblocks:framed_slope' },
          B: { item: 'framedblocks:framed_hammer' }
        },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'framedblocks:framed_slope_edge', count: 6 }
      }
    },
    {
      id: 'framedblocks_null',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['A', 'A', 'A'],
        key: { A: { item: 'framedblocks:framed_slope' } },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'framedblocks:framed_slope_panel', count: 6 }
      }
    },
    {
      id: 'framedblocks_null',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA'],
        key: { A: { item: 'framedblocks:framed_slope' } },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'framedblocks:framed_slope_slab', count: 6 }
      }
    },
    {
      id: 'framedblocks_null',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['A', 'B', 'C'],
        key: {
          A: { item: 'framedblocks:framed_hammer' },
          B: { item: 'framedblocks:framed_pyramid_slab' },
          C: { item: 'framedblocks:framed_slab' }
        },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'framedblocks:framed_stacked_pyramid_slab', count: 1 }
      }
    },
    {
      id: 'framedblocks_null',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['A', 'B', 'C'],
        key: {
          A: { item: 'framedblocks:framed_hammer' },
          B: { item: 'framedblocks:framed_slope_edge' },
          C: { item: 'framedblocks:framed_stairs' }
        },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'framedblocks:framed_stacked_slope_edge', count: 1 }
      }
    },
    {
      id: 'framedblocks_null',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['ABC'],
        key: {
          A: { item: 'framedblocks:framed_panel' },
          B: { item: 'framedblocks:framed_slope_panel' },
          C: { item: 'framedblocks:framed_hammer' }
        },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'framedblocks:framed_stacked_slope_panel', count: 1 }
      }
    },
    {
      id: 'framedblocks_null',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['A', 'B', 'C'],
        key: {
          A: { item: 'framedblocks:framed_hammer' },
          B: { item: 'framedblocks:framed_slope_slab' },
          C: { item: 'framedblocks:framed_slab' }
        },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'framedblocks:framed_stacked_slope_slab', count: 1 }
      }
    },
    {
      id: 'framedblocks_null',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['A  ', 'AA ', 'AAA'],
        key: { A: { item: 'framedblocks:framed_cube' } },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'framedblocks:framed_stairs', count: 4 }
      }
    },
    {
      id: 'framedblocks_null',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AB ', 'BBB', ' B '],
        key: {
          A: { item: 'framedblocks:framed_hammer' },
          B: { item: 'framedblocks:framed_cube' }
        },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'framedblocks:framed_thick_lattice', count: 2 }
      }
    },
    {
      id: 'framedblocks_null',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA', 'AAA'],
        key: { A: { item: 'framedblocks:framed_slab' } },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'framedblocks:framed_trapdoor', count: 1 }
      }
    },
    {
      id: 'framedblocks_null',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: [' A ', 'A A', ' A '],
        key: { A: { item: 'framedblocks:framed_cube' } },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'framedblocks:framed_tube', count: 4 }
      }
    },
    {
      id: 'framedblocks_null',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['ABC'],
        key: {
          A: { item: 'framedblocks:framed_panel' },
          B: { item: 'framedblocks:framed_slab_edge' },
          C: { item: 'framedblocks:framed_wrench' }
        },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'framedblocks:framed_vertical_sliced_stairs', count: 1 }
      }
    },
    {
      id: 'framedblocks_null',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA', 'AA ', 'A  '],
        key: { A: { item: 'framedblocks:framed_cube' } },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'framedblocks:framed_vertical_stairs', count: 4 }
      }
    },
    {
      id: 'framedblocks_null',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAA', 'AAA'],
        key: { A: { item: 'framedblocks:framed_cube' } },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'framedblocks:framed_wall', count: 6 }
      }
    },
    {
      id: 'framedblocks_null',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['AAB'],
        key: {
          A: { item: 'framedblocks:framed_panel' },
          B: { item: 'framedblocks:framed_hammer' }
        },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'framedblocks:framed_wall_board', count: 4 }
      }
    },
    {
      id: 'framedblocks_null',
      json: {
        type: 'primitive_crafting:primitive_crafting',
        pattern: ['A A', ' B ', ' B '],
        key: {
          A: { item: 'framedblocks:framed_cube' },
          B: { item: 'minecraft:stick' }
        },
        tool: { tag: 'minecraft:axes' },
        result: { id: 'framedblocks:framed_wrench', count: 1 }
      }
    }
  ]

  PRIMITIVE_RECIPES.forEach(r => {
    e.custom(r.json).id(`decursio_companion:primitive_crafting/${r.id}`)
  })
})
