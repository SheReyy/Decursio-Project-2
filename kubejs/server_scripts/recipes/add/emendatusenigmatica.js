// ============================================================================
// emendatusenigmatica — Recipes (Ported from KubeJS Studio)
// ============================================================================

ServerEvents.recipes(e => {
  const SHAPED_RECIPES = [
    {
      id: 'shaped/wood_gear',
      output: 'emendatusenigmatica:wood_gear',
      pattern: [' A ', 'A A', ' A '],
      key: { A: '#c:rods/wooden' },
      group: 'emendatusenigmatica'
    },
    {
      id: 'shaped/sulfur_block',
      output: 'emendatusenigmatica:sulfur_block',
      pattern: ['AAA', 'AAA', 'AAA'],
      key: { A: 'emendatusenigmatica:sulfur_dust' }
    },
    {
      id: 'shaped/aquamarine_block',
      output: Item.of('emendatusenigmatica:aquamarine_block', 9),
      pattern: ['AAA', 'AAA', 'AAA'],
      key: { A: 'astralsorcery:aquamarine' }
    },
    {
      id: 'shaped/salt_block',
      output: 'emendatusenigmatica:salt_block',
      pattern: ['AAA', 'AAA', 'AAA'],
      key: { A: 'mekanism:block_salt' }
    }
  ]

  const SHAPELESS_RECIPES = [
    {
      id: 'shapeless/garnet_block',
      output: 'emendatusenigmatica:garnet_block',
      ingredients: [
        '#c:gems/garnet',
        '#c:gems/garnet',
        '#c:gems/garnet',
        '#c:gems/garnet',
        '#c:gems/garnet',
        '#c:gems/garnet',
        '#c:gems/garnet',
        '#c:gems/garnet',
        '#c:gems/garnet'
      ],
      group: 'emendatusenigmatica'
    },
    {
      id: 'shapeless/moonstone_block',
      output: 'emendatusenigmatica:moonstone_block',
      ingredients: [
        '#c:gems/moonstone',
        '#c:gems/moonstone',
        '#c:gems/moonstone',
        '#c:gems/moonstone',
        '#c:gems/moonstone',
        '#c:gems/moonstone',
        '#c:gems/moonstone',
        '#c:gems/moonstone',
        '#c:gems/moonstone'
      ],
      group: 'emendatusenigmatica'
    },
    {
      id: 'shapeless/onyx_block',
      output: 'emendatusenigmatica:onyx_block',
      ingredients: [
        '#c:gems/onyx',
        '#c:gems/onyx',
        '#c:gems/onyx',
        '#c:gems/onyx',
        '#c:gems/onyx',
        '#c:gems/onyx',
        '#c:gems/onyx',
        '#c:gems/onyx',
        '#c:gems/onyx'
      ],
      group: 'emendatusenigmatica'
    },
    {
      id: 'shapeless/topaz_block',
      output: 'emendatusenigmatica:topaz_block',
      ingredients: [
        '#c:gems/topaz',
        '#c:gems/topaz',
        '#c:gems/topaz',
        '#c:gems/topaz',
        '#c:gems/topaz',
        '#c:gems/topaz',
        '#c:gems/topaz',
        '#c:gems/topaz',
        '#c:gems/topaz'
      ],
      group: 'emendatusenigmatica'
    },
    {
      id: 'shapeless/uranium_ingot',
      output: Item.of('emendatusenigmatica:uranium_ingot', 8),
      ingredients: ['immersiveengineering:storage_uranium']
    },
    {
      id: 'shapeless/sulfur_dust',
      output: Item.of('emendatusenigmatica:sulfur_dust', 9),
      ingredients: ['emendatusenigmatica:sulfur_block']
    },
    {
      id: 'shapeless/energite_nugget',
      output: Item.of('emendatusenigmatica:energite_nugget', 9),
      ingredients: ['#c:ingots/energite']
    }
  ]

  const SMELTING_RECIPES = [
    {
      id: 'smelting/bronze_nugget',
      output: 'emendatusenigmatica:bronze_nugget',
      input: 'overgeared:golden_sword_blade',
      xp: 0.1,
      time: 200
    },
    {
      id: 'smelting/bronze_nugget_2',
      output: 'emendatusenigmatica:bronze_nugget',
      input: 'overgeared:golden_axe_head',
      xp: 0.1,
      time: 200
    },
    {
      id: 'smelting/bronze_nugget_3',
      output: 'emendatusenigmatica:bronze_nugget',
      input: 'overgeared:golden_hoe_head',
      xp: 0.1,
      time: 200
    },
    {
      id: 'smelting/bronze_nugget_4',
      output: 'emendatusenigmatica:bronze_nugget',
      input: 'overgeared:golden_pickaxe_head',
      xp: 0.1,
      time: 200
    },
    {
      id: 'smelting/bronze_nugget_5',
      output: 'emendatusenigmatica:bronze_nugget',
      input: 'overgeared:golden_shovel_head',
      xp: 0.1,
      time: 200
    }
  ]

  const BLASTING_RECIPES = [
    {
      id: 'blasting/bronze_nugget',
      output: 'emendatusenigmatica:bronze_nugget',
      input: 'overgeared:golden_sword_blade',
      xp: 0.1,
      time: 100
    },
    {
      id: 'blasting/bronze_nugget_2',
      output: 'emendatusenigmatica:bronze_nugget',
      input: 'overgeared:golden_axe_head',
      xp: 0.1,
      time: 100
    },
    {
      id: 'blasting/bronze_nugget_3',
      output: 'emendatusenigmatica:bronze_nugget',
      input: 'overgeared:golden_hoe_head',
      xp: 0.1,
      time: 100
    },
    {
      id: 'blasting/bronze_nugget_4',
      output: 'emendatusenigmatica:bronze_nugget',
      input: 'overgeared:golden_pickaxe_head',
      xp: 0.1,
      time: 100
    },
    {
      id: 'blasting/bronze_nugget_5',
      output: 'emendatusenigmatica:bronze_nugget',
      input: 'overgeared:golden_shovel_head',
      xp: 0.1,
      time: 100
    }
  ]

  const CUSTOM_RECIPES = [
    {
      id: 'horsepowered_pressing/charcoal_block',
      json: {
        type: 'horsepowered:pressing',
        ingredient: { item: 'minecraft:charcoal' },
        inputCount: 9,
        result: { count: 1, id: 'emendatusenigmatica:charcoal_block' }
      }
    },
    {
      id: 'horsepowered_pressing/lead_block',
      json: {
        type: 'horsepowered:pressing',
        ingredient: { tag: 'c:ingots/lead' },
        inputCount: 9,
        result: { count: 1, id: 'emendatusenigmatica:lead_block' }
      }
    },
    {
      id: 'horsepowered_pressing/silver_block',
      json: {
        type: 'horsepowered:pressing',
        ingredient: { tag: 'c:ingots/silver' },
        inputCount: 9,
        result: { count: 1, id: 'emendatusenigmatica:silver_block' }
      }
    },
    {
      id: 'horsepowered_pressing/copper_plate',
      json: {
        type: 'horsepowered:pressing',
        ingredient: { tag: 'c:ingots/copper' },
        inputCount: 3,
        result: { id: 'emendatusenigmatica:copper_plate', count: 1 }
      }
    },
    {
      id: 'horsepowered_pressing/silver_plate',
      json: {
        type: 'horsepowered:pressing',
        ingredient: { tag: 'c:ingots/silver' },
        inputCount: 3,
        result: { id: 'emendatusenigmatica:silver_plate', count: 1 }
      }
    },
    {
      id: 'horsepowered_pressing/lead_plate',
      json: {
        type: 'horsepowered:pressing',
        ingredient: { tag: 'c:ingots/lead' },
        inputCount: 3,
        result: { id: 'emendatusenigmatica:lead_plate', count: 1 }
      }
    },
    {
      id: 'horsepowered_pressing/gold_plate',
      json: {
        type: 'horsepowered:pressing',
        ingredient: { tag: 'c:ingots/gold' },
        inputCount: 3,
        result: { id: 'emendatusenigmatica:gold_plate', count: 1 }
      }
    },
    {
      id: 'overgeared_cooling/bronze_ingot',
      json: {
        type: 'overgeared:cooling',
        output: { id: 'emendatusenigmatica:bronze_ingot' },
        input: { item: 'overgeared:heated_bronze_ingot' }
      }
    },
    {
      id: 'overgeared_cooling/silver_ingot',
      json: {
        type: 'overgeared:cooling',
        output: { id: 'emendatusenigmatica:silver_ingot' },
        input: { item: 'overgeared:heated_silver_ingot' }
      }
    },
    {
      id: 'horsepowered_grinding/copper_dust',
      json: {
        type: 'horsepowered:grinding',
        ingredient: { tag: 'c:raw_materials/copper' },
        result: { id: 'emendatusenigmatica:copper_dust', count: 1 },
        time: 8,
        tier: 'horse_only'
      }
    },
    {
      id: 'horsepowered_grinding/lead_dust',
      json: {
        type: 'horsepowered:grinding',
        ingredient: { tag: 'c:raw_materials/lead' },
        result: { id: 'emendatusenigmatica:lead_dust', count: 1 },
        time: 8,
        tier: 'horse_only'
      }
    },
    {
      id: 'horsepowered_grinding/silver_dust',
      json: {
        type: 'horsepowered:grinding',
        ingredient: { tag: 'c:raw_materials/silver' },
        result: { id: 'emendatusenigmatica:silver_dust', count: 1 },
        time: 8,
        tier: 'horse_only'
      }
    },
    {
      id: 'horsepowered_grinding/gold_dust',
      json: {
        type: 'horsepowered:grinding',
        ingredient: { tag: 'c:raw_materials/gold' },
        result: { id: 'emendatusenigmatica:gold_dust', count: 1 },
        time: 8,
        tier: 'horse_only'
      }
    },
    {
      id: 'mazusfurnaces_recycling/bronze_ingot',
      json: {
        type: 'mazusfurnaces:recycling',
        furnace: 'bloomery',
        pieces: [
          { ingredient: { item: 'techreborn:bronze_pickaxe' }, units: 27 },
          { ingredient: { item: 'techreborn:bronze_axe' }, units: 27 },
          { ingredient: { item: 'techreborn:bronze_sword' }, units: 18 },
          { ingredient: { item: 'techreborn:bronze_hoe' }, units: 18 },
          { ingredient: { item: 'techreborn:bronze_spade' }, units: 9 },
          { ingredient: { item: 'techreborn:bronze_helmet' }, units: 45 },
          { ingredient: { item: 'techreborn:bronze_chestplate' }, units: 72 },
          { ingredient: { item: 'techreborn:bronze_leggings' }, units: 63 },
          { ingredient: { item: 'techreborn:bronze_boots' }, units: 36 },
          { ingredient: { item: 'overgeared:golden_pickaxe_head' }, units: 27 },
          { ingredient: { item: 'overgeared:golden_axe_head' }, units: 27 },
          { ingredient: { item: 'overgeared:golden_sword_blade' }, units: 18 },
          { ingredient: { item: 'overgeared:golden_hoe_head' }, units: 18 },
          { ingredient: { item: 'overgeared:golden_shovel_head' }, units: 9 },
          { ingredient: { item: 'ytech:bronze_shears' }, units: 18 }
        ],
        ingot: { id: 'emendatusenigmatica:bronze_ingot' },
        nugget: { id: 'emendatusenigmatica:bronze_nugget' },
        experience: 0.1,
        cookingtime: 240,
        min_temperature: 1064
      }
    },
    {
      id: 'mazusfurnaces_recycling/bronze_ingot_2',
      json: {
        type: 'mazusfurnaces:recycling',
        furnace: 'iron_furnace',
        pieces: [
          { ingredient: { item: 'techreborn:bronze_pickaxe' }, units: 27 },
          { ingredient: { item: 'techreborn:bronze_axe' }, units: 27 },
          { ingredient: { item: 'techreborn:bronze_sword' }, units: 18 },
          { ingredient: { item: 'techreborn:bronze_hoe' }, units: 18 },
          { ingredient: { item: 'techreborn:bronze_spade' }, units: 9 },
          { ingredient: { item: 'techreborn:bronze_helmet' }, units: 45 },
          { ingredient: { item: 'techreborn:bronze_chestplate' }, units: 72 },
          { ingredient: { item: 'techreborn:bronze_leggings' }, units: 63 },
          { ingredient: { item: 'techreborn:bronze_boots' }, units: 36 },
          { ingredient: { item: 'overgeared:golden_pickaxe_head' }, units: 27 },
          { ingredient: { item: 'overgeared:golden_axe_head' }, units: 27 },
          { ingredient: { item: 'overgeared:golden_sword_blade' }, units: 18 },
          { ingredient: { item: 'overgeared:golden_hoe_head' }, units: 18 },
          { ingredient: { item: 'overgeared:golden_shovel_head' }, units: 9 },
          { ingredient: { item: 'ytech:bronze_shears' }, units: 18 }
        ],
        ingot: { id: 'emendatusenigmatica:bronze_ingot' },
        nugget: { id: 'emendatusenigmatica:bronze_nugget' },
        experience: 0.1,
        cookingtime: 240,
        min_temperature: 1064
      }
    },
    {
      id: 'overgeared_forging/copper_plate',
      json: {
        type: 'overgeared:forging',
        hammering: 3,
        has_quality: false,
        need_quenching: false,
        key: { A: { tag: 'c:ingots/copper' } },
        pattern: ['AAA'],
        result: { id: 'emendatusenigmatica:copper_plate', count: 1 },
        show_notification: false,
        tier: 'stone'
      }
    },
    {
      id: 'overgeared_forging/silver_plate',
      json: {
        type: 'overgeared:forging',
        hammering: 3,
        has_quality: false,
        need_quenching: false,
        key: { A: { tag: 'c:ingots/silver' } },
        pattern: ['AAA'],
        result: { id: 'emendatusenigmatica:silver_plate', count: 1 },
        show_notification: false,
        tier: 'stone'
      }
    },
    {
      id: 'overgeared_forging/lead_plate',
      json: {
        type: 'overgeared:forging',
        hammering: 3,
        has_quality: false,
        need_quenching: false,
        key: { A: { tag: 'c:ingots/lead' } },
        pattern: ['AAA'],
        result: { id: 'emendatusenigmatica:lead_plate', count: 1 },
        show_notification: false,
        tier: 'stone'
      }
    },
    {
      id: 'overgeared_forging/bronze_plate',
      json: {
        type: 'overgeared:forging',
        hammering: 3,
        has_quality: false,
        need_quenching: false,
        key: { A: { tag: 'c:ingots/bronze' } },
        pattern: ['AAA'],
        result: { id: 'emendatusenigmatica:bronze_plate', count: 1 },
        show_notification: false,
        tier: 'stone'
      }
    },
    {
      id: 'overgeared_forging/dawnstone_plate',
      json: {
        type: 'overgeared:forging',
        hammering: 3,
        has_quality: false,
        need_quenching: false,
        key: { A: { tag: 'c:ingots/dawnstone' } },
        pattern: ['AAA'],
        result: { id: 'emendatusenigmatica:dawnstone_plate', count: 1 },
        show_notification: false,
        tier: 'stone'
      }
    },
    {
      id: 'overgeared_forging/iron_plate',
      json: {
        type: 'overgeared:forging',
        hammering: 3,
        has_quality: false,
        need_quenching: false,
        key: { A: { tag: 'c:ingots/iron' } },
        pattern: ['AAA'],
        result: { id: 'emendatusenigmatica:iron_plate', count: 1 },
        show_notification: false,
        tier: 'iron'
      }
    },
    {
      id: 'overgeared_forging/copper_gear',
      json: {
        type: 'overgeared:forging',
        hammering: 3,
        has_quality: false,
        need_quenching: false,
        key: { A: { tag: 'c:ingots/copper' } },
        pattern: [' A ', 'A A', ' A '],
        result: { id: 'emendatusenigmatica:copper_gear', count: 1 },
        show_notification: false,
        tier: 'stone'
      }
    },
    {
      id: 'overgeared_forging/iron_gear',
      json: {
        type: 'overgeared:forging',
        hammering: 3,
        has_quality: false,
        need_quenching: false,
        key: { A: { tag: 'c:ingots/iron' } },
        pattern: [' A ', 'A A', ' A '],
        result: { id: 'emendatusenigmatica:iron_gear', count: 1 },
        show_notification: false,
        tier: 'iron'
      }
    },
    {
      id: 'overgeared_forging/iron_rod',
      json: {
        type: 'overgeared:forging',
        hammering: 3,
        has_quality: false,
        need_quenching: false,
        key: { A: { tag: 'c:ingots/iron' } },
        pattern: ['A', 'A'],
        result: { id: 'emendatusenigmatica:iron_rod', count: 1 },
        show_notification: false,
        tier: 'iron'
      }
    },
    {
      id: 'mazusfurnaces_recycling/lead_ingot',
      json: {
        type: 'mazusfurnaces:recycling',
        furnace: 'bloomery',
        pieces: [
          { ingredient: { item: 'embers:lead_pickaxe' }, units: 27 },
          { ingredient: { item: 'embers:lead_axe' }, units: 27 },
          { ingredient: { item: 'embers:lead_sword' }, units: 18 },
          { ingredient: { item: 'embers:lead_hoe' }, units: 18 },
          { ingredient: { item: 'embers:lead_shovel' }, units: 9 },
          { ingredient: { item: 'embers:lead_pickaxe_head' }, units: 27 },
          { ingredient: { item: 'embers:lead_axe_head' }, units: 27 },
          { ingredient: { item: 'embers:lead_sword_blade' }, units: 18 },
          { ingredient: { item: 'embers:lead_hoe_head' }, units: 18 },
          { ingredient: { item: 'embers:lead_shovel_head' }, units: 9 }
        ],
        ingot: { id: 'emendatusenigmatica:lead_ingot' },
        nugget: { id: 'emendatusenigmatica:lead_nugget' },
        experience: 0.1,
        cookingtime: 240,
        min_temperature: 1085
      }
    },
    {
      id: 'mazusfurnaces_recycling/lead_ingot_2',
      json: {
        type: 'mazusfurnaces:recycling',
        furnace: 'iron_furnace',
        pieces: [
          { ingredient: { item: 'embers:lead_pickaxe' }, units: 27 },
          { ingredient: { item: 'embers:lead_axe' }, units: 27 },
          { ingredient: { item: 'embers:lead_sword' }, units: 18 },
          { ingredient: { item: 'embers:lead_hoe' }, units: 18 },
          { ingredient: { item: 'embers:lead_shovel' }, units: 9 },
          { ingredient: { item: 'embers:lead_pickaxe_head' }, units: 27 },
          { ingredient: { item: 'embers:lead_axe_head' }, units: 27 },
          { ingredient: { item: 'embers:lead_sword_blade' }, units: 18 },
          { ingredient: { item: 'embers:lead_hoe_head' }, units: 18 },
          { ingredient: { item: 'embers:lead_shovel_head' }, units: 9 }
        ],
        ingot: { id: 'emendatusenigmatica:lead_ingot' },
        nugget: { id: 'emendatusenigmatica:lead_nugget' },
        experience: 0.1,
        cookingtime: 360,
        min_temperature: 1085
      }
    },
    {
      id: 'mazusfurnaces_recycling/silver_ingot',
      json: {
        type: 'mazusfurnaces:recycling',
        furnace: 'bloomery',
        pieces: [
          { ingredient: { item: 'embers:silver_pickaxe' }, units: 27 },
          { ingredient: { item: 'embers:silver_axe' }, units: 27 },
          { ingredient: { item: 'embers:silver_sword' }, units: 18 },
          { ingredient: { item: 'embers:silver_hoe' }, units: 18 },
          { ingredient: { item: 'embers:silver_shovel' }, units: 9 },
          { ingredient: { item: 'embers:silver_pickaxe_head' }, units: 27 },
          { ingredient: { item: 'embers:silver_axe_head' }, units: 27 },
          { ingredient: { item: 'embers:silver_sword_blade' }, units: 18 },
          { ingredient: { item: 'embers:silver_hoe_head' }, units: 18 },
          { ingredient: { item: 'embers:silver_shovel_head' }, units: 9 }
        ],
        ingot: { id: 'emendatusenigmatica:silver_ingot' },
        nugget: { id: 'emendatusenigmatica:silver_nugget' },
        experience: 0.1,
        cookingtime: 240,
        min_temperature: 1085
      }
    },
    {
      id: 'mazusfurnaces_recycling/silver_ingot_2',
      json: {
        type: 'mazusfurnaces:recycling',
        furnace: 'iron_furnace',
        pieces: [
          { ingredient: { item: 'embers:silver_pickaxe' }, units: 27 },
          { ingredient: { item: 'embers:silver_axe' }, units: 27 },
          { ingredient: { item: 'embers:silver_sword' }, units: 18 },
          { ingredient: { item: 'embers:silver_hoe' }, units: 18 },
          { ingredient: { item: 'embers:silver_shovel' }, units: 9 },
          { ingredient: { item: 'embers:silver_pickaxe_head' }, units: 27 },
          { ingredient: { item: 'embers:silver_axe_head' }, units: 27 },
          { ingredient: { item: 'embers:silver_sword_blade' }, units: 18 },
          { ingredient: { item: 'embers:silver_hoe_head' }, units: 18 },
          { ingredient: { item: 'embers:silver_shovel_head' }, units: 9 }
        ],
        ingot: { id: 'emendatusenigmatica:silver_ingot' },
        nugget: { id: 'emendatusenigmatica:silver_nugget' },
        experience: 0.1,
        cookingtime: 360,
        min_temperature: 1085
      }
    },
    {
      id: 'horsepowered_pressing/coal_block',
      json: {
        type: 'horsepowered:pressing',
        ingredient: { item: 'minecraft:coal' },
        inputCount: 9,
        result: { count: 1, id: 'emendatusenigmatica:coal_block' }
      }
    },
    {
      id: 'railcraft_rolling/copper_plate',
      json: {
        type: 'railcraft:rolling',
        key: { a: { tag: 'c:ingots/copper' } },
        pattern: ['aa'],
        result: { count: 1, id: 'emendatusenigmatica:copper_plate' }
      }
    },
    {
      id: 'railcraft_rolling/brass_plate',
      json: {
        type: 'railcraft:rolling',
        key: { a: { tag: 'c:ingots/brass' } },
        pattern: ['aa'],
        result: { count: 1, id: 'emendatusenigmatica:brass_plate' }
      }
    },
    {
      id: 'railcraft_rolling/bronze_plate',
      json: {
        type: 'railcraft:rolling',
        key: { a: { tag: 'c:ingots/bronze' } },
        pattern: ['aa'],
        result: { count: 1, id: 'emendatusenigmatica:bronze_plate' }
      }
    },
    {
      id: 'railcraft_rolling/gold_plate',
      json: {
        type: 'railcraft:rolling',
        key: { a: { tag: 'c:ingots/gold' } },
        pattern: ['aa'],
        result: { count: 1, id: 'emendatusenigmatica:gold_plate' }
      }
    },
    {
      id: 'railcraft_rolling/invar_plate',
      json: {
        type: 'railcraft:rolling',
        key: { a: { tag: 'c:ingots/invar' } },
        pattern: ['aa'],
        result: { count: 1, id: 'emendatusenigmatica:invar_plate' }
      }
    },
    {
      id: 'railcraft_rolling/iron_plate',
      json: {
        type: 'railcraft:rolling',
        key: { a: { tag: 'c:ingots/iron' } },
        pattern: ['aa'],
        result: { count: 1, id: 'emendatusenigmatica:iron_plate' }
      }
    },
    {
      id: 'railcraft_rolling/lead_plate',
      json: {
        type: 'railcraft:rolling',
        key: { a: { tag: 'c:ingots/lead' } },
        pattern: ['aa'],
        result: { count: 1, id: 'emendatusenigmatica:lead_plate' }
      }
    },
    {
      id: 'railcraft_rolling/nickel_plate',
      json: {
        type: 'railcraft:rolling',
        key: { a: { tag: 'c:ingots/nickel' } },
        pattern: ['aa'],
        result: { count: 1, id: 'emendatusenigmatica:nickel_plate' }
      }
    },
    {
      id: 'railcraft_rolling/silver_plate',
      json: {
        type: 'railcraft:rolling',
        key: { a: { tag: 'c:ingots/silver' } },
        pattern: ['aa'],
        result: { count: 1, id: 'emendatusenigmatica:silver_plate' }
      }
    },
    {
      id: 'railcraft_rolling/steel_plate',
      json: {
        type: 'railcraft:rolling',
        key: { a: { tag: 'c:ingots/steel' } },
        pattern: ['aa'],
        result: { count: 1, id: 'emendatusenigmatica:steel_plate' }
      }
    },
    {
      id: 'railcraft_rolling/tin_plate',
      json: {
        type: 'railcraft:rolling',
        key: { a: { tag: 'c:ingots/tin' } },
        pattern: ['aa'],
        result: { count: 1, id: 'emendatusenigmatica:tin_plate' }
      }
    },
    {
      id: 'railcraft_rolling/zinc_plate',
      json: {
        type: 'railcraft:rolling',
        key: { a: { tag: 'c:ingots/zinc' } },
        pattern: ['aa'],
        result: { count: 1, id: 'emendatusenigmatica:zinc_plate' }
      }
    },
    {
      id: 'embers_stamping/brass_plate',
      json: {
        type: 'embers:stamping',
        fluid: { amount: 180, tag: 'c:molten_brass' },
        output: { item: 'emendatusenigmatica:brass_plate' },
        stamp: { item: 'embers:plate_stamp' }
      }
    },
    {
      id: 'embers_stamping/bronze_plate',
      json: {
        type: 'embers:stamping',
        fluid: { amount: 180, tag: 'c:molten_bronze' },
        output: { item: 'emendatusenigmatica:bronze_plate' },
        stamp: { item: 'embers:plate_stamp' }
      }
    },
    {
      id: 'embers_stamping/constantan_plate',
      json: {
        type: 'embers:stamping',
        fluid: { amount: 180, tag: 'c:molten_constantan' },
        output: { item: 'emendatusenigmatica:constantan_plate' },
        stamp: { item: 'embers:plate_stamp' }
      }
    },
    {
      id: 'embers_stamping/copper_plate',
      json: {
        type: 'embers:stamping',
        fluid: { amount: 180, tag: 'c:molten_copper' },
        output: { item: 'emendatusenigmatica:copper_plate' },
        stamp: { item: 'embers:plate_stamp' }
      }
    },
    {
      id: 'embers_stamping/dawnstone_plate',
      json: {
        type: 'embers:stamping',
        fluid: { amount: 180, tag: 'c:molten_dawnstone' },
        output: { item: 'emendatusenigmatica:dawnstone_plate' },
        stamp: { item: 'embers:plate_stamp' }
      }
    },
    {
      id: 'embers_stamping/electrum_plate',
      json: {
        type: 'embers:stamping',
        fluid: { amount: 180, tag: 'c:molten_electrum' },
        output: { item: 'emendatusenigmatica:electrum_plate' },
        stamp: { item: 'embers:plate_stamp' }
      }
    },
    {
      id: 'embers_stamping/gold_plate',
      json: {
        type: 'embers:stamping',
        fluid: { amount: 180, tag: 'c:molten_gold' },
        output: { item: 'emendatusenigmatica:gold_plate' },
        stamp: { item: 'embers:plate_stamp' }
      }
    },
    {
      id: 'embers_stamping/invar_plate',
      json: {
        type: 'embers:stamping',
        fluid: { amount: 180, tag: 'c:molten_invar' },
        output: { item: 'emendatusenigmatica:invar_plate' },
        stamp: { item: 'embers:plate_stamp' }
      }
    },
    {
      id: 'embers_stamping/iron_plate',
      json: {
        type: 'embers:stamping',
        fluid: { amount: 180, tag: 'c:molten_iron' },
        output: { item: 'emendatusenigmatica:iron_plate' },
        stamp: { item: 'embers:plate_stamp' }
      }
    },
    {
      id: 'embers_stamping/lead_plate',
      json: {
        type: 'embers:stamping',
        fluid: { amount: 180, tag: 'c:molten_lead' },
        output: { item: 'emendatusenigmatica:lead_plate' },
        stamp: { item: 'embers:plate_stamp' }
      }
    },
    {
      id: 'embers_stamping/nickel_plate',
      json: {
        type: 'embers:stamping',
        fluid: { amount: 180, tag: 'c:molten_nickel' },
        output: { item: 'emendatusenigmatica:nickel_plate' },
        stamp: { item: 'embers:plate_stamp' }
      }
    },
    {
      id: 'embers_stamping/platinum_plate',
      json: {
        type: 'embers:stamping',
        fluid: { amount: 180, tag: 'c:molten_platinum' },
        output: { item: 'emendatusenigmatica:platinum_plate' },
        stamp: { item: 'embers:plate_stamp' }
      }
    },
    {
      id: 'embers_stamping/silver_plate',
      json: {
        type: 'embers:stamping',
        fluid: { amount: 180, tag: 'c:molten_silver' },
        output: { item: 'emendatusenigmatica:silver_plate' },
        stamp: { item: 'embers:plate_stamp' }
      }
    },
    {
      id: 'embers_stamping/tin_plate',
      json: {
        type: 'embers:stamping',
        fluid: { amount: 180, tag: 'c:molten_tin' },
        output: { item: 'emendatusenigmatica:tin_plate' },
        stamp: { item: 'embers:plate_stamp' }
      }
    },
    {
      id: 'embers_stamping/zinc_plate',
      json: {
        type: 'embers:stamping',
        fluid: { amount: 180, tag: 'c:molten_zinc' },
        output: { item: 'emendatusenigmatica:zinc_plate' },
        stamp: { item: 'embers:plate_stamp' }
      }
    },
    {
      id: 'immersiveengineering_arc_furnace/refined_iron_ingot',
      json: {
        type: 'immersiveengineering:arc_furnace',
        additives: [
          { tag: 'decursio_companion:flux_sources' },
          { tag: 'c:dusts/saltpeter' },
          { tag: 'c:silicon' }
        ],
        energy: 204800,
        input: { tag: 'c:ingots/steel' },
        results: [
          {
            basePredicate: { item: 'emendatusenigmatica:refined_iron_ingot' },
            count: 1
          }
        ],
        time: 400
      }
    },
    {
      id: 'immersiveengineering_arc_furnace/refined_iron_ingot_2',
      json: {
        type: 'immersiveengineering:arc_furnace',
        additives: [
          { tag: 'decursio_companion:flux_sources' },
          { tag: 'c:dusts/saltpeter' },
          { tag: 'c:dusts/aluminum' }
        ],
        energy: 204800,
        input: { tag: 'c:ingots/steel' },
        results: [
          {
            basePredicate: { item: 'emendatusenigmatica:refined_iron_ingot' },
            count: 3
          }
        ],
        time: 200
      }
    },
    {
      id: 'embers_stamping/brass_gear',
      json: {
        type: 'embers:stamping',
        fluid: { amount: 360, tag: 'c:molten_brass' },
        output: { item: 'emendatusenigmatica:brass_gear' },
        stamp: { item: 'embers:gear_stamp' }
      }
    },
    {
      id: 'embers_stamping/copper_gear',
      json: {
        type: 'embers:stamping',
        fluid: { amount: 360, tag: 'c:molten_copper' },
        output: { item: 'emendatusenigmatica:copper_gear' },
        stamp: { item: 'embers:gear_stamp' }
      }
    },
    {
      id: 'embers_stamping/iron_gear',
      json: {
        type: 'embers:stamping',
        fluid: { amount: 360, tag: 'c:molten_iron' },
        output: { item: 'emendatusenigmatica:iron_gear' },
        stamp: { item: 'embers:gear_stamp' }
      }
    },
    {
      id: 'immersiveengineering_metal_press/brass_gear',
      json: {
        type: 'immersiveengineering:metal_press',
        energy: 2400,
        input: { basePredicate: { tag: 'c:ingots/brass' }, count: 3 },
        mold: 'immersiveengineering:mold_gear',
        result: { item: 'emendatusenigmatica:brass_gear' }
      }
    },
    {
      id: 'immersiveengineering_metal_press/copper_gear',
      json: {
        type: 'immersiveengineering:metal_press',
        energy: 2400,
        input: { basePredicate: { tag: 'c:ingots/copper' }, count: 3 },
        mold: 'immersiveengineering:mold_gear',
        result: { item: 'emendatusenigmatica:copper_gear' }
      }
    },
    {
      id: 'immersiveengineering_metal_press/iron_gear',
      json: {
        type: 'immersiveengineering:metal_press',
        energy: 2400,
        input: { basePredicate: { tag: 'c:ingots/iron' }, count: 3 },
        mold: 'immersiveengineering:mold_gear',
        result: { item: 'emendatusenigmatica:iron_gear' }
      }
    },
    {
      id: 'immersiveengineering_metal_press/steel_gear',
      json: {
        type: 'immersiveengineering:metal_press',
        energy: 2400,
        input: { basePredicate: { tag: 'c:ingots/steel' }, count: 3 },
        mold: 'immersiveengineering:mold_gear',
        result: { item: 'emendatusenigmatica:steel_gear' }
      }
    },
    {
      id: 'railcraft_rolling/aluminum_rod',
      json: {
        type: 'railcraft:rolling',
        pattern: ['a', 'a'],
        key: { a: { tag: 'c:ingots/aluminum' } },
        result: { id: 'emendatusenigmatica:aluminum_rod', count: 1 }
      }
    },
    {
      id: 'railcraft_rolling/iron_rod',
      json: {
        type: 'railcraft:rolling',
        pattern: ['a', 'a'],
        key: { a: { tag: 'c:ingots/iron' } },
        result: { id: 'emendatusenigmatica:iron_rod', count: 1 }
      }
    },
    {
      id: 'railcraft_rolling/netherite_rod',
      json: {
        type: 'railcraft:rolling',
        pattern: ['a', 'a'],
        key: { a: { tag: 'c:ingots/netherite' } },
        result: { id: 'emendatusenigmatica:netherite_rod', count: 1 }
      }
    },
    {
      id: 'railcraft_rolling/steel_rod',
      json: {
        type: 'railcraft:rolling',
        pattern: ['a', 'a'],
        key: { a: { tag: 'c:ingots/steel' } },
        result: { id: 'emendatusenigmatica:steel_rod', count: 1 }
      }
    },
    {
      id: 'mazusfurnaces_kiln/sulfur_dust',
      json: {
        type: 'mazusfurnaces:kiln',
        category: 'misc',
        ingredient: { item: 'immersiveengineering:slag' },
        result: { id: 'emendatusenigmatica:sulfur_dust' },
        experience: 0.2,
        cookingtime: 200,
        min_temperature: 450,
        chance: 0.5
      }
    },
    {
      id: 'immersiveengineering_crusher/coal_dust',
      json: {
        type: 'immersiveengineering:crusher',
        energy: 2400,
        input: { item: 'minecraft:coal' },
        result: { item: 'emendatusenigmatica:coal_dust' },
        secondaries: [
          {
            chance: 0.1,
            conditions: [
              {
                type: 'neoforge:not',
                value: { type: 'neoforge:tag_empty', tag: 'c:dusts/sulfur' }
              }
            ],
            output: { item: 'emendatusenigmatica:sulfur_dust' }
          }
        ]
      }
    },
    {
      id: 'immersiveengineering_crusher/lead_dust',
      json: {
        type: 'immersiveengineering:crusher',
        energy: 6000,
        input: { tag: 'c:raw_materials/lead' },
        result: { item: 'emendatusenigmatica:lead_dust' },
        secondaries: [
          {
            chance: 0.33333334,
            output: { item: 'emendatusenigmatica:lead_dust' }
          },
          {
            chance: 0.036,
            conditions: [
              {
                type: 'neoforge:not',
                value: { type: 'neoforge:tag_empty', tag: 'c:dusts/sulfur' }
              }
            ],
            output: { item: 'emendatusenigmatica:sulfur_dust' }
          }
        ]
      }
    },
    {
      id: 'immersiveengineering_crusher/nickel_dust',
      json: {
        type: 'immersiveengineering:crusher',
        energy: 6000,
        input: { tag: 'c:raw_materials/nickel' },
        result: { item: 'emendatusenigmatica:nickel_dust' },
        secondaries: [
          {
            chance: 0.33333334,
            output: { item: 'emendatusenigmatica:nickel_dust' }
          },
          {
            chance: 0.036,
            conditions: [
              {
                type: 'neoforge:not',
                value: { type: 'neoforge:tag_empty', tag: 'c:dusts/sulfur' }
              }
            ],
            output: { item: 'emendatusenigmatica:sulfur_dust' }
          }
        ]
      }
    },
    {
      id: 'immersiveengineering_crusher/lead_dust_2',
      json: {
        type: 'immersiveengineering:crusher',
        energy: 54000,
        input: { tag: 'c:storage_blocks/raw_lead' },
        result: {
          basePredicate: { item: 'emendatusenigmatica:lead_dust' },
          count: 12
        },
        secondaries: [
          {
            chance: 0.34,
            conditions: [
              {
                type: 'neoforge:not',
                value: { type: 'neoforge:tag_empty', tag: 'c:dusts/sulfur' }
              }
            ],
            output: { item: 'emendatusenigmatica:sulfur_dust' }
          }
        ]
      }
    },
    {
      id: 'immersiveengineering_crusher/nickel_dust_2',
      json: {
        type: 'immersiveengineering:crusher',
        energy: 54000,
        input: { tag: 'c:storage_blocks/raw_nickel' },
        result: {
          basePredicate: { item: 'emendatusenigmatica:nickel_dust' },
          count: 12
        },
        secondaries: [
          {
            chance: 0.34,
            conditions: [
              {
                type: 'neoforge:not',
                value: { type: 'neoforge:tag_empty', tag: 'c:dusts/sulfur' }
              }
            ],
            output: { item: 'emendatusenigmatica:sulfur_dust' }
          }
        ]
      }
    },
    {
      id: 'immersiveengineering_crusher/copper_dust',
      json: {
        type: 'immersiveengineering:crusher',
        energy: 6000,
        input: { tag: 'c:raw_materials/copper' },
        result: { item: 'emendatusenigmatica:copper_dust' },
        secondaries: [
          {
            chance: 0.33333334,
            output: { item: 'emendatusenigmatica:copper_dust' }
          },
          {
            chance: 0.036,
            conditions: [
              {
                type: 'neoforge:not',
                value: { type: 'neoforge:tag_empty', tag: 'c:dusts/sulfur' }
              }
            ],
            output: { item: 'emendatusenigmatica:sulfur_dust' }
          }
        ]
      }
    },
    {
      id: 'immersiveengineering_crusher/copper_dust_2',
      json: {
        type: 'immersiveengineering:crusher',
        energy: 54000,
        input: { tag: 'c:storage_blocks/raw_copper' },
        result: {
          basePredicate: { item: 'emendatusenigmatica:copper_dust' },
          count: 12
        },
        secondaries: [
          {
            chance: 0.34,
            conditions: [
              {
                type: 'neoforge:not',
                value: { type: 'neoforge:tag_empty', tag: 'c:dusts/sulfur' }
              }
            ],
            output: { item: 'emendatusenigmatica:sulfur_dust' }
          }
        ]
      }
    },
    {
      id: 'immersiveengineering_crusher/bauxite_dust',
      json: {
        type: 'immersiveengineering:crusher',
        energy: 6000,
        input: { tag: 'c:raw_materials/bauxite' },
        result: { item: 'emendatusenigmatica:bauxite_dust' },
        secondaries: [
          {
            chance: 0.33333334,
            output: { item: 'emendatusenigmatica:bauxite_dust' }
          }
        ]
      }
    },
    {
      id: 'immersiveengineering_crusher/bauxite_dust_2',
      json: {
        type: 'immersiveengineering:crusher',
        energy: 54000,
        input: { tag: 'c:storage_blocks/raw_bauxite' },
        result: {
          basePredicate: { item: 'emendatusenigmatica:bauxite_dust' },
          count: 12
        }
      }
    },
    {
      id: 'immersiveengineering_arc_furnace/aluminum_ingot',
      json: {
        type: 'immersiveengineering:arc_furnace',
        additives: [
          { tag: 'decursio_companion:flux_sources' },
          { tag: 'c:dusts/coke' }
        ],
        energy: 204800,
        input: { basePredicate: { tag: 'c:dusts/bauxite' }, count: 4 },
        results: [
          {
            basePredicate: { item: 'emendatusenigmatica:aluminum_ingot' },
            count: 1
          }
        ],
        slag: { tag: 'c:slag' },
        time: 200
      }
    },
    {
      id: 'techreborn_grinder/iridium_dust',
      json: {
        type: 'techreborn:grinder',
        ingredients: [{ tag: 'c:ingots/iridium' }],
        outputs: [{ count: 1, id: 'emendatusenigmatica:iridium_dust' }],
        power: 5,
        time: 200
      }
    },
    {
      id: 'techreborn_grinder/iridium_dust_2',
      json: {
        type: 'techreborn:grinder',
        ingredients: [{ tag: 'c:storage_blocks/iridium' }],
        outputs: [{ count: 9, id: 'emendatusenigmatica:iridium_dust' }],
        power: 5,
        time: 1500
      }
    },
    {
      id: 'techreborn_grinder/iridium_dust_3',
      json: {
        type: 'techreborn:grinder',
        ingredients: [{ tag: 'c:raw_materials/iridium' }],
        outputs: [{ count: 1, id: 'emendatusenigmatica:iridium_dust' }],
        power: 5,
        time: 270
      }
    },
    {
      id: 'enderio_sag_milling/iridium_dust',
      json: {
        type: 'enderio:sag_milling',
        bonus: 'none',
        energy: 2400,
        input: { tag: 'c:ingots/iridium' },
        outputs: [
          { item: { count: 1, id: 'emendatusenigmatica:iridium_dust' } }
        ]
      }
    },
    {
      id: 'enderio_sag_milling/iridium_dust_2',
      json: {
        type: 'enderio:sag_milling',
        energy: 2400,
        input: { tag: 'c:raw_materials/iridium' },
        outputs: [
          { item: { count: 1, id: 'emendatusenigmatica:iridium_dust' } },
          {
            chance: 0.33,
            item: { count: 1, id: 'emendatusenigmatica:iridium_dust' }
          }
        ]
      }
    },
    {
      id: 'mekanism_crushing/iridium_dust',
      json: {
        type: 'mekanism:crushing',
        input: { count: 1, tag: 'c:ingots/iridium' },
        output: { count: 1, id: 'emendatusenigmatica:iridium_dust' }
      }
    },
    {
      id: 'mekanism_enriching/iridium_dust',
      json: {
        type: 'mekanism:enriching',
        input: { count: 3, tag: 'c:raw_materials/iridium' },
        output: { count: 4, id: 'emendatusenigmatica:iridium_dust' }
      }
    },
    {
      id: 'oritech_grinder/iridium_dust_from_raw',
      json: {
        type: 'oritech:grinder',
        ingredients: [{ tag: 'c:raw_materials/iridium' }],
        results: [{ count: 1, id: 'emendatusenigmatica:iridium_dust' }],
        time: 40
      }
    },
    {
      id: 'oritech_grinder/iridium_dust',
      json: {
        type: 'oritech:grinder',
        ingredients: [{ tag: 'c:ingots/iridium' }],
        results: [{ count: 1, id: 'emendatusenigmatica:iridium_dust' }],
        time: 40
      }
    },
    {
      id: 'techreborn_blast_furnace/iridium_ingot',
      json: {
        type: 'techreborn:blast_furnace',
        heat: 2000,
        ingredients: [{ tag: 'c:dusts/iridium' }],
        outputs: [{ count: 1, id: 'emendatusenigmatica:iridium_ingot' }],
        power: 128,
        time: 800
      }
    },
    {
      id: 'techreborn_fusion_reactor/raw_iridium',
      json: {
        type: 'techreborn:fusion_reactor',
        ingredients: [
          {
            type: 'neoforge:components',
            items: 'techreborn:cell',
            components: { 'techreborn:fluid': 'techreborn:wolframium' },
            strict: false
          },
          {
            type: 'neoforge:components',
            items: 'techreborn:cell',
            components: { 'techreborn:fluid': 'mekanism:lithium' },
            strict: false
          }
        ],
        minSize: 1,
        outputs: [{ count: 1, id: 'emendatusenigmatica:raw_iridium' }],
        power: 1,
        startEnergy: 90000000,
        time: 4096
      }
    },
    {
      id: 'techreborn_industrial_grinder/iridium_dust',
      json: {
        type: 'techreborn:industrial_grinder',
        fluid: {
          amount: { value: 1000 },
          fluid: 'techreborn:sodium_persulfate'
        },
        ingredients: [{ tag: 'c:raw_materials/iridium' }],
        outputs: [
          { count: 4, id: 'emendatusenigmatica:iridium_dust' },
          { count: 3, id: 'techreborn:platinum_small_dust' }
        ],
        power: 64,
        time: 100
      }
    },
    {
      id: 'techreborn_industrial_grinder/iridium_dust_2',
      json: {
        type: 'techreborn:industrial_grinder',
        fluid: { amount: { value: 1000 }, fluid: 'techreborn:mercury' },
        ingredients: [{ tag: 'c:raw_materials/iridium' }],
        outputs: [
          { count: 3, id: 'emendatusenigmatica:iridium_dust' },
          { count: 2, id: 'techreborn:platinum_small_dust' }
        ],
        power: 64,
        time: 100
      }
    },
    {
      id: 'techreborn_industrial_grinder/iridium_dust_3',
      json: {
        type: 'techreborn:industrial_grinder',
        fluid: { amount: { value: 1000 }, fluid: 'minecraft:water' },
        ingredients: [{ tag: 'c:raw_materials/iridium' }],
        outputs: [
          { count: 2, id: 'emendatusenigmatica:iridium_dust' },
          { count: 1, id: 'techreborn:platinum_small_dust' }
        ],
        power: 64,
        time: 100
      }
    },
    {
      id: 'reborncore_padded/raw_iridium',
      json: {
        type: 'reborncore:padded',
        pattern: ['UUU', 'UU ', 'US '],
        key: {
          S: { item: 'emendatusenigmatica:raw_platinum' },
          U: { item: 'techreborn:uu_matter' }
        },
        result: { id: 'emendatusenigmatica:raw_iridium' }
      }
    },
    {
      id: 'techreborn_centrifuge/iridium_dust',
      json: {
        type: 'techreborn:centrifuge',
        ingredients: [{ count: 2, tag: 'c:dusts/platinum' }],
        outputs: [
          { count: 1, id: 'emendatusenigmatica:iridium_dust' },
          { count: 2, id: 'techreborn:nickel_small_dust' }
        ],
        power: 5,
        time: 3000
      }
    },
    {
      id: 'techreborn_fusion_reactor/platinum_dust',
      json: {
        type: 'techreborn:fusion_reactor',
        ingredients: [
          {
            type: 'neoforge:components',
            items: 'techreborn:cell',
            components: { 'techreborn:fluid': 'techreborn:wolframium' },
            strict: false
          },
          {
            type: 'neoforge:components',
            items: 'techreborn:cell',
            components: { 'techreborn:fluid': 'techreborn:beryllium' },
            strict: false
          }
        ],
        minSize: 1,
        outputs: [{ count: 1, id: 'emendatusenigmatica:platinum_dust' }],
        power: 1,
        startEnergy: 80000000,
        time: 1024
      }
    },
    {
      id: 'techreborn_alloy_smelter/black_steel_ingot',
      json: {
        type: 'techreborn:alloy_smelter',
        ingredients: [
          { count: 3, tag: 'c:ingots/iron' },
          { tag: 'c:dusts/sky_stone' }
        ],
        outputs: [{ count: 3, id: 'emendatusenigmatica:black_steel_ingot' }],
        power: 6,
        time: 200
      }
    },
    {
      id: 'enderio_alloy_smelting/osmiridium_ingot',
      json: {
        type: 'enderio:alloy_smelting',
        energy: 6400,
        experience: 0.3,
        inputs: [
          { count: 1, tag: 'c:ingots/osmium' },
          { count: 1, tag: 'decursio_companion:iridium_equivalent' },
          { count: 1, tag: 'c:ingots/end_steel' }
        ],
        output: { count: 3, id: 'emendatusenigmatica:osmiridium_ingot' }
      }
    },
    {
      id: 'techreborn_blast_furnace/tungsten_ingot',
      json: {
        type: 'techreborn:blast_furnace',
        heat: 2500,
        ingredients: [{ count: 1, tag: 'c:dusts/tungsten' }],
        outputs: [{ count: 1, id: 'emendatusenigmatica:tungsten_ingot' }],
        power: 128,
        time: 2000
      }
    },
    {
      id: 'techreborn_blast_furnace/osmium_ingot',
      json: {
        type: 'techreborn:blast_furnace',
        heat: 2000,
        ingredients: [{ count: 1, tag: 'c:dusts/osmium' }],
        outputs: [{ count: 1, id: 'emendatusenigmatica:osmium_ingot' }],
        power: 128,
        time: 3600
      }
    },
    {
      id: 'techreborn_industrial_electrolyzer/aluminum_dust',
      json: {
        type: 'techreborn:industrial_electrolyzer',
        ingredients: [
          { count: 29, item: 'techreborn:lazurite_dust' },
          {
            count: 10,
            type: 'neoforge:components',
            items: 'techreborn:cell',
            components: { 'techreborn:fluid': 'minecraft:empty' },
            strict: false
          }
        ],
        outputs: [
          { count: 3, id: 'emendatusenigmatica:aluminum_dust' },
          {
            components: { 'techreborn:fluid': 'techreborn:silicon' },
            count: 3,
            id: 'techreborn:cell'
          },
          {
            components: { 'techreborn:fluid': 'techreborn:calcium' },
            count: 3,
            id: 'techreborn:cell'
          },
          {
            components: { 'techreborn:fluid': 'mekanism:sodium' },
            count: 4,
            id: 'techreborn:cell'
          }
        ],
        power: 60,
        time: 1460
      }
    },
    {
      id: 'mekanism_compressing/refined_obsidian_ingot',
      json: {
        type: 'mekanism:compressing',
        chemical_input: { amount: 1, chemical: 'mekanism:refined_obsidian' },
        item_input: { count: 1, tag: 'c:ingots/refined_glowstone' },
        output: { count: 1, id: 'emendatusenigmatica:refined_obsidian_ingot' },
        per_tick_usage: true
      }
    },
    {
      id: 'techreborn_blast_furnace/refined_iron_ingot',
      json: {
        type: 'techreborn:blast_furnace',
        heat: 1000,
        ingredients: [
          { count: 3, tag: 'c:raw_materials/iron' },
          {
            type: 'neoforge:components',
            items: 'techreborn:cell',
            components: { 'techreborn:fluid': 'techreborn:calcium_carbonate' },
            strict: false
          }
        ],
        outputs: [
          { count: 3, id: 'emendatusenigmatica:refined_iron_ingot' },
          { count: 1, id: 'techreborn:cell' }
        ],
        power: 128,
        time: 100
      }
    },
    {
      id: 'techreborn_industrial_grinder/chorus_dust',
      json: {
        type: 'techreborn:industrial_grinder',
        fluid: {
          amount: { value: 250 },
          fluid: 'integrateddynamics:liquid_chorus'
        },
        ingredients: [{ tag: 'decursio_companion:flux_sources' }],
        outputs: [{ count: 1, id: 'emendatusenigmatica:chorus_dust' }],
        power: 64,
        time: 100
      }
    },
    {
      id: 'techreborn_industrial_grinder/menril_dust',
      json: {
        type: 'techreborn:industrial_grinder',
        fluid: {
          amount: { value: 250 },
          fluid: 'integrateddynamics:menril_resin'
        },
        ingredients: [{ tag: 'decursio_companion:flux_sources' }],
        outputs: [{ count: 1, id: 'emendatusenigmatica:menril_dust' }],
        power: 64,
        time: 100
      }
    },
    {
      id: 'oritech_grinder/iridium_dust_2',
      json: {
        type: 'oritech:grinder',
        ingredients: [{ tag: 'c:raw_materials/iridium' }],
        results: [{ count: 1, id: 'emendatusenigmatica:iridium_dust' }],
        time: 40
      }
    },

  // === Continuity & Industrial Continuity ===
  {
    id: "continuity/horsepowered_grinding/tin_dust",
    json: {
      "type": "horsepowered:grinding",
      "ingredient": {
        "tag": "c:raw_materials/tin"
      },
      "result": {
        "id": "emendatusenigmatica:tin_dust",
        "count": 1
      },
      "time": 8,
      "tier": "horse_only"
    }
  },
  {
    id: "continuity/horsepowered_grinding/nickel_dust",
    json: {
      "type": "horsepowered:grinding",
      "ingredient": {
        "tag": "c:raw_materials/nickel"
      },
      "result": {
        "id": "emendatusenigmatica:nickel_dust",
        "count": 1
      },
      "time": 8,
      "tier": "horse_only"
    }
  },
  {
    id: "continuity/horsepowered_grinding/zinc_dust",
    json: {
      "type": "horsepowered:grinding",
      "ingredient": {
        "tag": "c:raw_materials/zinc"
      },
      "result": {
        "id": "emendatusenigmatica:zinc_dust",
        "count": 1
      },
      "time": 8,
      "tier": "horse_only"
    }
  },
  {
    id: "continuity/horsepowered_grinding/iron_dust",
    json: {
      "type": "horsepowered:grinding",
      "ingredient": {
        "tag": "c:raw_materials/iron"
      },
      "result": {
        "id": "emendatusenigmatica:iron_dust",
        "count": 1
      },
      "time": 10,
      "tier": "horse_only"
    }
  },
  {
    id: "continuity/horsepowered_grinding/coal_dust",
    json: {
      "type": "horsepowered:grinding",
      "ingredient": {
        "item": "minecraft:coal"
      },
      "result": {
        "id": "emendatusenigmatica:coal_dust",
        "count": 1
      },
      "time": 8,
      "tier": "horse_only"
    }
  },
  {
    id: "continuity/horsepowered_grinding/charcoal_dust",
    json: {
      "type": "horsepowered:grinding",
      "ingredient": {
        "item": "minecraft:charcoal"
      },
      "result": {
        "id": "emendatusenigmatica:charcoal_dust",
        "count": 1
      },
      "time": 8,
      "tier": "horse_only"
    }
  },
  {
    id: "continuity/horsepowered_grinding/quartz_dust",
    json: {
      "type": "horsepowered:grinding",
      "ingredient": {
        "tag": "c:gems/quartz"
      },
      "result": {
        "id": "emendatusenigmatica:quartz_dust",
        "count": 1
      },
      "time": 12,
      "tier": "horse_only"
    }
  },
  {
    id: "continuity/horsepowered_pressing/tin_plate",
    json: {
      "type": "horsepowered:pressing",
      "ingredient": {
        "tag": "c:ingots/tin"
      },
      "inputCount": 3,
      "result": {
        "id": "emendatusenigmatica:tin_plate",
        "count": 1
      }
    }
  },
  {
    id: "continuity/horsepowered_pressing/zinc_plate",
    json: {
      "type": "horsepowered:pressing",
      "ingredient": {
        "tag": "c:ingots/zinc"
      },
      "inputCount": 3,
      "result": {
        "id": "emendatusenigmatica:zinc_plate",
        "count": 1
      }
    }
  },
  {
    id: "continuity/horsepowered_pressing/bronze_plate",
    json: {
      "type": "horsepowered:pressing",
      "ingredient": {
        "tag": "c:ingots/bronze"
      },
      "inputCount": 3,
      "result": {
        "id": "emendatusenigmatica:bronze_plate",
        "count": 1
      }
    }
  },
  {
    id: "continuity/horsepowered_pressing/brass_plate",
    json: {
      "type": "horsepowered:pressing",
      "ingredient": {
        "tag": "c:ingots/brass"
      },
      "inputCount": 3,
      "result": {
        "id": "emendatusenigmatica:brass_plate",
        "count": 1
      }
    }
  },
  {
    id: "continuity/horsepowered_pressing/tin_block",
    json: {
      "type": "horsepowered:pressing",
      "ingredient": {
        "tag": "c:ingots/tin"
      },
      "inputCount": 9,
      "result": {
        "id": "emendatusenigmatica:tin_block",
        "count": 1
      }
    }
  },
  {
    id: "continuity/horsepowered_pressing/zinc_block",
    json: {
      "type": "horsepowered:pressing",
      "ingredient": {
        "tag": "c:ingots/zinc"
      },
      "inputCount": 9,
      "result": {
        "id": "emendatusenigmatica:zinc_block",
        "count": 1
      }
    }
  },
  {
    id: "continuity/horsepowered_pressing/nickel_block",
    json: {
      "type": "horsepowered:pressing",
      "ingredient": {
        "tag": "c:ingots/nickel"
      },
      "inputCount": 9,
      "result": {
        "id": "emendatusenigmatica:nickel_block",
        "count": 1
      }
    }
  },
  {
    id: "continuity/horsepowered_pressing/bronze_block",
    json: {
      "type": "horsepowered:pressing",
      "ingredient": {
        "tag": "c:ingots/bronze"
      },
      "inputCount": 9,
      "result": {
        "id": "emendatusenigmatica:bronze_block",
        "count": 1
      }
    }
  },
  {
    id: "continuity/horsepowered_pressing/brass_block",
    json: {
      "type": "horsepowered:pressing",
      "ingredient": {
        "tag": "c:ingots/brass"
      },
      "inputCount": 9,
      "result": {
        "id": "emendatusenigmatica:brass_block",
        "count": 1
      }
    }
  },
  {
    id: "industrial/rc_rolling/aluminum_plate",
    json: {
      "type": "railcraft:rolling",
      "pattern": [
        "aa"
      ],
      "key": {
        "a": {
          "tag": "c:ingots/aluminum"
        }
      },
      "result": {
        "id": "emendatusenigmatica:aluminum_plate",
        "count": 1
      }
    }
  },
  {
    id: "industrial/tr_rolling_machine/aluminum_plate",
    json: {
      "type": "techreborn:rolling_machine",
      "category": "misc",
      "pattern": [
        "aa"
      ],
      "key": {
        "a": {
          "tag": "c:ingots/aluminum"
        }
      },
      "result": {
        "id": "emendatusenigmatica:aluminum_plate",
        "count": 1
      },
      "power": 5,
      "time": 200
    }
  },
  {
    id: "industrial/tr_rolling_machine/calorite_plate",
    json: {
      "type": "techreborn:rolling_machine",
      "category": "misc",
      "pattern": [
        "aa"
      ],
      "key": {
        "a": {
          "tag": "c:ingots/calorite"
        }
      },
      "result": {
        "id": "emendatusenigmatica:calorite_plate",
        "count": 1
      },
      "power": 5,
      "time": 200
    }
  },
  {
    id: "industrial/tr_rolling_machine/chromium_plate",
    json: {
      "type": "techreborn:rolling_machine",
      "category": "misc",
      "pattern": [
        "aa"
      ],
      "key": {
        "a": {
          "tag": "c:ingots/chromium"
        }
      },
      "result": {
        "id": "emendatusenigmatica:chromium_plate",
        "count": 1
      },
      "power": 5,
      "time": 200
    }
  },
  {
    id: "industrial/rc_rolling/constantan_plate",
    json: {
      "type": "railcraft:rolling",
      "pattern": [
        "aa"
      ],
      "key": {
        "a": {
          "tag": "c:ingots/constantan"
        }
      },
      "result": {
        "id": "emendatusenigmatica:constantan_plate",
        "count": 1
      }
    }
  },
  {
    id: "industrial/tr_rolling_machine/constantan_plate",
    json: {
      "type": "techreborn:rolling_machine",
      "category": "misc",
      "pattern": [
        "aa"
      ],
      "key": {
        "a": {
          "tag": "c:ingots/constantan"
        }
      },
      "result": {
        "id": "emendatusenigmatica:constantan_plate",
        "count": 1
      },
      "power": 5,
      "time": 200
    }
  },
  {
    id: "industrial/rc_rolling/dawnstone_plate",
    json: {
      "type": "railcraft:rolling",
      "pattern": [
        "aa"
      ],
      "key": {
        "a": {
          "tag": "c:ingots/dawnstone"
        }
      },
      "result": {
        "id": "emendatusenigmatica:dawnstone_plate",
        "count": 1
      }
    }
  },
  {
    id: "industrial/tr_rolling_machine/dawnstone_plate",
    json: {
      "type": "techreborn:rolling_machine",
      "category": "misc",
      "pattern": [
        "aa"
      ],
      "key": {
        "a": {
          "tag": "c:ingots/dawnstone"
        }
      },
      "result": {
        "id": "emendatusenigmatica:dawnstone_plate",
        "count": 1
      },
      "power": 5,
      "time": 200
    }
  },
  {
    id: "industrial/tr_rolling_machine/desh_plate",
    json: {
      "type": "techreborn:rolling_machine",
      "category": "misc",
      "pattern": [
        "aa"
      ],
      "key": {
        "a": {
          "tag": "c:ingots/desh"
        }
      },
      "result": {
        "id": "emendatusenigmatica:desh_plate",
        "count": 1
      },
      "power": 5,
      "time": 200
    }
  },
  {
    id: "industrial/rc_rolling/electrum_plate",
    json: {
      "type": "railcraft:rolling",
      "pattern": [
        "aa"
      ],
      "key": {
        "a": {
          "tag": "c:ingots/electrum"
        }
      },
      "result": {
        "id": "emendatusenigmatica:electrum_plate",
        "count": 1
      }
    }
  },
  {
    id: "industrial/tr_rolling_machine/electrum_plate",
    json: {
      "type": "techreborn:rolling_machine",
      "category": "misc",
      "pattern": [
        "aa"
      ],
      "key": {
        "a": {
          "tag": "c:ingots/electrum"
        }
      },
      "result": {
        "id": "emendatusenigmatica:electrum_plate",
        "count": 1
      },
      "power": 5,
      "time": 200
    }
  },
  {
    id: "industrial/rc_rolling/hop_graphite_plate",
    json: {
      "type": "railcraft:rolling",
      "pattern": [
        "aa"
      ],
      "key": {
        "a": {
          "tag": "c:ingots/hop_graphite"
        }
      },
      "result": {
        "id": "emendatusenigmatica:hop_graphite_plate",
        "count": 1
      }
    }
  },
  {
    id: "industrial/tr_rolling_machine/hop_graphite_plate",
    json: {
      "type": "techreborn:rolling_machine",
      "category": "misc",
      "pattern": [
        "aa"
      ],
      "key": {
        "a": {
          "tag": "c:ingots/hop_graphite"
        }
      },
      "result": {
        "id": "emendatusenigmatica:hop_graphite_plate",
        "count": 1
      },
      "power": 5,
      "time": 200
    }
  },
  {
    id: "industrial/tr_rolling_machine/iridium_plate",
    json: {
      "type": "techreborn:rolling_machine",
      "category": "misc",
      "pattern": [
        "aa"
      ],
      "key": {
        "a": {
          "tag": "c:ingots/iridium"
        }
      },
      "result": {
        "id": "emendatusenigmatica:iridium_plate",
        "count": 1
      },
      "power": 5,
      "time": 200
    }
  },
  {
    id: "industrial/tr_rolling_machine/ostrum_plate",
    json: {
      "type": "techreborn:rolling_machine",
      "category": "misc",
      "pattern": [
        "aa"
      ],
      "key": {
        "a": {
          "tag": "c:ingots/ostrum"
        }
      },
      "result": {
        "id": "emendatusenigmatica:ostrum_plate",
        "count": 1
      },
      "power": 5,
      "time": 200
    }
  },
  {
    id: "industrial/rc_rolling/platinum_plate",
    json: {
      "type": "railcraft:rolling",
      "pattern": [
        "aa"
      ],
      "key": {
        "a": {
          "tag": "c:ingots/platinum"
        }
      },
      "result": {
        "id": "emendatusenigmatica:platinum_plate",
        "count": 1
      }
    }
  },
  {
    id: "industrial/tr_rolling_machine/platinum_plate",
    json: {
      "type": "techreborn:rolling_machine",
      "category": "misc",
      "pattern": [
        "aa"
      ],
      "key": {
        "a": {
          "tag": "c:ingots/platinum"
        }
      },
      "result": {
        "id": "emendatusenigmatica:platinum_plate",
        "count": 1
      },
      "power": 5,
      "time": 200
    }
  },
  {
    id: "industrial/rc_rolling/thaumium_plate",
    json: {
      "type": "railcraft:rolling",
      "pattern": [
        "aa"
      ],
      "key": {
        "a": {
          "tag": "c:ingots/thaumium"
        }
      },
      "result": {
        "id": "emendatusenigmatica:thaumium_plate",
        "count": 1
      }
    }
  },
  {
    id: "industrial/tr_rolling_machine/thaumium_plate",
    json: {
      "type": "techreborn:rolling_machine",
      "category": "misc",
      "pattern": [
        "aa"
      ],
      "key": {
        "a": {
          "tag": "c:ingots/thaumium"
        }
      },
      "result": {
        "id": "emendatusenigmatica:thaumium_plate",
        "count": 1
      },
      "power": 5,
      "time": 200
    }
  },
  {
    id: "industrial/tr_rolling_machine/titanium_plate",
    json: {
      "type": "techreborn:rolling_machine",
      "category": "misc",
      "pattern": [
        "aa"
      ],
      "key": {
        "a": {
          "tag": "c:ingots/titanium"
        }
      },
      "result": {
        "id": "emendatusenigmatica:titanium_plate",
        "count": 1
      },
      "power": 5,
      "time": 200
    }
  },
  {
    id: "industrial/tr_rolling_machine/tungsten_plate",
    json: {
      "type": "techreborn:rolling_machine",
      "category": "misc",
      "pattern": [
        "aa"
      ],
      "key": {
        "a": {
          "tag": "c:ingots/tungsten"
        }
      },
      "result": {
        "id": "emendatusenigmatica:tungsten_plate",
        "count": 1
      },
      "power": 5,
      "time": 200
    }
  },
  {
    id: "industrial/tr_rolling_machine/tungstensteel_plate",
    json: {
      "type": "techreborn:rolling_machine",
      "category": "misc",
      "pattern": [
        "aa"
      ],
      "key": {
        "a": {
          "tag": "c:ingots/tungstensteel"
        }
      },
      "result": {
        "id": "emendatusenigmatica:tungstensteel_plate",
        "count": 1
      },
      "power": 5,
      "time": 200
    }
  },
  {
    id: "industrial/rc_rolling/uranium_plate",
    json: {
      "type": "railcraft:rolling",
      "pattern": [
        "aa"
      ],
      "key": {
        "a": {
          "tag": "c:ingots/uranium"
        }
      },
      "result": {
        "id": "emendatusenigmatica:uranium_plate",
        "count": 1
      }
    }
  },
  {
    id: "industrial/tr_rolling_machine/uranium_plate",
    json: {
      "type": "techreborn:rolling_machine",
      "category": "misc",
      "pattern": [
        "aa"
      ],
      "key": {
        "a": {
          "tag": "c:ingots/uranium"
        }
      },
      "result": {
        "id": "emendatusenigmatica:uranium_plate",
        "count": 1
      },
      "power": 5,
      "time": 200
    }
  },
  {
    id: "industrial/rc_rolling/void_metal_plate",
    json: {
      "type": "railcraft:rolling",
      "pattern": [
        "aa"
      ],
      "key": {
        "a": {
          "tag": "c:ingots/void_metal"
        }
      },
      "result": {
        "id": "emendatusenigmatica:void_metal_plate",
        "count": 1
      }
    }
  },
  {
    id: "industrial/tr_rolling_machine/void_metal_plate",
    json: {
      "type": "techreborn:rolling_machine",
      "category": "misc",
      "pattern": [
        "aa"
      ],
      "key": {
        "a": {
          "tag": "c:ingots/void_metal"
        }
      },
      "result": {
        "id": "emendatusenigmatica:void_metal_plate",
        "count": 1
      },
      "power": 5,
      "time": 200
    }
  },
  {
    id: "industrial/ie_metal_press/dawnstone_plate",
    json: {
      "type": "immersiveengineering:metal_press",
      "energy": 2400,
      "input": {
        "tag": "c:ingots/dawnstone"
      },
      "mold": "immersiveengineering:mold_plate",
      "result": {
        "id": "emendatusenigmatica:dawnstone_plate",
        "count": 1
      }
    }
  },
  {
    id: "industrial/ie_metal_press/hop_graphite_plate",
    json: {
      "type": "immersiveengineering:metal_press",
      "energy": 2400,
      "input": {
        "tag": "c:ingots/hop_graphite"
      },
      "mold": "immersiveengineering:mold_plate",
      "result": {
        "id": "emendatusenigmatica:hop_graphite_plate",
        "count": 1
      }
    }
  },
  {
    id: "industrial/ie_metal_press/thaumium_plate",
    json: {
      "type": "immersiveengineering:metal_press",
      "energy": 2400,
      "input": {
        "tag": "c:ingots/thaumium"
      },
      "mold": "immersiveengineering:mold_plate",
      "result": {
        "id": "emendatusenigmatica:thaumium_plate",
        "count": 1
      }
    }
  },
  {
    id: "industrial/ie_metal_press/void_metal_plate",
    json: {
      "type": "immersiveengineering:metal_press",
      "energy": 2400,
      "input": {
        "tag": "c:ingots/void_metal"
      },
      "mold": "immersiveengineering:mold_plate",
      "result": {
        "id": "emendatusenigmatica:void_metal_plate",
        "count": 1
      }
    }
  },
  {
    id: "industrial/ie_metal_press/diamond_plate",
    json: {
      "type": "immersiveengineering:metal_press",
      "energy": 2400,
      "input": {
        "tag": "c:gems/diamond"
      },
      "mold": "immersiveengineering:mold_plate",
      "result": {
        "id": "emendatusenigmatica:diamond_plate",
        "count": 1
      }
    }
  },
  {
    id: "industrial/ie_metal_press/silicon_plate",
    json: {
      "type": "immersiveengineering:metal_press",
      "energy": 2400,
      "input": {
        "tag": "c:silicon"
      },
      "mold": "immersiveengineering:mold_plate",
      "result": {
        "id": "emendatusenigmatica:silicon_plate",
        "count": 1
      }
    }
  },
  {
    id: "industrial/tr_compressor/calorite_plate",
    json: {
      "type": "techreborn:compressor",
      "ingredients": [
        {
          "tag": "c:ingots/calorite"
        }
      ],
      "outputs": [
        {
          "id": "emendatusenigmatica:calorite_plate",
          "count": 1
        }
      ],
      "power": 10,
      "time": 300
    }
  },
  {
    id: "industrial/tr_compressor/chromium_plate",
    json: {
      "type": "techreborn:compressor",
      "ingredients": [
        {
          "tag": "c:ingots/chromium"
        }
      ],
      "outputs": [
        {
          "id": "emendatusenigmatica:chromium_plate",
          "count": 1
        }
      ],
      "power": 10,
      "time": 300
    }
  },
  {
    id: "industrial/tr_compressor/chromium_plate_from_block",
    json: {
      "type": "techreborn:compressor",
      "ingredients": [
        {
          "tag": "c:storage_blocks/chromium"
        }
      ],
      "outputs": [
        {
          "id": "emendatusenigmatica:chromium_plate",
          "count": 9
        }
      ],
      "power": 10,
      "time": 300
    }
  },
  {
    id: "industrial/tr_compressor/constantan_plate",
    json: {
      "type": "techreborn:compressor",
      "ingredients": [
        {
          "tag": "c:ingots/constantan"
        }
      ],
      "outputs": [
        {
          "id": "emendatusenigmatica:constantan_plate",
          "count": 1
        }
      ],
      "power": 10,
      "time": 300
    }
  },
  {
    id: "industrial/tr_compressor/constantan_plate_from_block",
    json: {
      "type": "techreborn:compressor",
      "ingredients": [
        {
          "tag": "c:storage_blocks/constantan"
        }
      ],
      "outputs": [
        {
          "id": "emendatusenigmatica:constantan_plate",
          "count": 9
        }
      ],
      "power": 10,
      "time": 300
    }
  },
  {
    id: "industrial/tr_compressor/dawnstone_plate",
    json: {
      "type": "techreborn:compressor",
      "ingredients": [
        {
          "tag": "c:ingots/dawnstone"
        }
      ],
      "outputs": [
        {
          "id": "emendatusenigmatica:dawnstone_plate",
          "count": 1
        }
      ],
      "power": 10,
      "time": 300
    }
  },
  {
    id: "industrial/tr_compressor/dawnstone_plate_from_block",
    json: {
      "type": "techreborn:compressor",
      "ingredients": [
        {
          "tag": "c:storage_blocks/dawnstone"
        }
      ],
      "outputs": [
        {
          "id": "emendatusenigmatica:dawnstone_plate",
          "count": 9
        }
      ],
      "power": 10,
      "time": 300
    }
  },
  {
    id: "industrial/tr_compressor/desh_plate",
    json: {
      "type": "techreborn:compressor",
      "ingredients": [
        {
          "tag": "c:ingots/desh"
        }
      ],
      "outputs": [
        {
          "id": "emendatusenigmatica:desh_plate",
          "count": 1
        }
      ],
      "power": 10,
      "time": 300
    }
  },
  {
    id: "industrial/tr_compressor/hop_graphite_plate",
    json: {
      "type": "techreborn:compressor",
      "ingredients": [
        {
          "tag": "c:ingots/hop_graphite"
        }
      ],
      "outputs": [
        {
          "id": "emendatusenigmatica:hop_graphite_plate",
          "count": 1
        }
      ],
      "power": 10,
      "time": 300
    }
  },
  {
    id: "industrial/tr_compressor/hop_graphite_plate_from_block",
    json: {
      "type": "techreborn:compressor",
      "ingredients": [
        {
          "tag": "c:storage_blocks/hop_graphite"
        }
      ],
      "outputs": [
        {
          "id": "emendatusenigmatica:hop_graphite_plate",
          "count": 9
        }
      ],
      "power": 10,
      "time": 300
    }
  },
  {
    id: "industrial/tr_compressor/ostrum_plate",
    json: {
      "type": "techreborn:compressor",
      "ingredients": [
        {
          "tag": "c:ingots/ostrum"
        }
      ],
      "outputs": [
        {
          "id": "emendatusenigmatica:ostrum_plate",
          "count": 1
        }
      ],
      "power": 10,
      "time": 300
    }
  },
  {
    id: "industrial/tr_compressor/thaumium_plate",
    json: {
      "type": "techreborn:compressor",
      "ingredients": [
        {
          "tag": "c:ingots/thaumium"
        }
      ],
      "outputs": [
        {
          "id": "emendatusenigmatica:thaumium_plate",
          "count": 1
        }
      ],
      "power": 10,
      "time": 300
    }
  },
  {
    id: "industrial/tr_compressor/thaumium_plate_from_block",
    json: {
      "type": "techreborn:compressor",
      "ingredients": [
        {
          "tag": "c:storage_blocks/thaumium"
        }
      ],
      "outputs": [
        {
          "id": "emendatusenigmatica:thaumium_plate",
          "count": 9
        }
      ],
      "power": 10,
      "time": 300
    }
  },
  {
    id: "industrial/tr_compressor/uranium_plate",
    json: {
      "type": "techreborn:compressor",
      "ingredients": [
        {
          "tag": "c:ingots/uranium"
        }
      ],
      "outputs": [
        {
          "id": "emendatusenigmatica:uranium_plate",
          "count": 1
        }
      ],
      "power": 10,
      "time": 300
    }
  },
  {
    id: "industrial/tr_compressor/uranium_plate_from_block",
    json: {
      "type": "techreborn:compressor",
      "ingredients": [
        {
          "tag": "c:storage_blocks/uranium"
        }
      ],
      "outputs": [
        {
          "id": "emendatusenigmatica:uranium_plate",
          "count": 9
        }
      ],
      "power": 10,
      "time": 300
    }
  },
  {
    id: "industrial/tr_compressor/void_metal_plate",
    json: {
      "type": "techreborn:compressor",
      "ingredients": [
        {
          "tag": "c:ingots/void_metal"
        }
      ],
      "outputs": [
        {
          "id": "emendatusenigmatica:void_metal_plate",
          "count": 1
        }
      ],
      "power": 10,
      "time": 300
    }
  },
  {
    id: "industrial/tr_compressor/void_metal_plate_from_block",
    json: {
      "type": "techreborn:compressor",
      "ingredients": [
        {
          "tag": "c:storage_blocks/void_metal"
        }
      ],
      "outputs": [
        {
          "id": "emendatusenigmatica:void_metal_plate",
          "count": 9
        }
      ],
      "power": 10,
      "time": 300
    }
  },
  {
    id: "industrial/tr_compressor/silicon_plate",
    json: {
      "type": "techreborn:compressor",
      "ingredients": [
        {
          "tag": "c:silicon"
        }
      ],
      "outputs": [
        {
          "id": "emendatusenigmatica:silicon_plate",
          "count": 1
        }
      ],
      "power": 10,
      "time": 300
    }
  },
  {
    id: "industrial/tr_compressor/silicon_plate_from_block",
    json: {
      "type": "techreborn:compressor",
      "ingredients": [
        {
          "tag": "c:storage_blocks/silicon"
        }
      ],
      "outputs": [
        {
          "id": "emendatusenigmatica:silicon_plate",
          "count": 9
        }
      ],
      "power": 10,
      "time": 300
    }
  },
  {
    id: "industrial/rc_rolling/brass_gear",
    json: {
      "type": "railcraft:rolling",
      "pattern": [
        " a ",
        "a a",
        " a "
      ],
      "key": {
        "a": {
          "tag": "c:ingots/brass"
        }
      },
      "result": {
        "id": "emendatusenigmatica:brass_gear",
        "count": 1
      }
    }
  },
  {
    id: "industrial/tr_rolling_machine/brass_gear",
    json: {
      "type": "techreborn:rolling_machine",
      "category": "misc",
      "pattern": [
        " a ",
        "a a",
        " a "
      ],
      "key": {
        "a": {
          "tag": "c:ingots/brass"
        }
      },
      "result": {
        "id": "emendatusenigmatica:brass_gear",
        "count": 1
      },
      "power": 5,
      "time": 200
    }
  },
  {
    id: "industrial/tr_assembling_machine/brass_gear",
    json: {
      "type": "techreborn:assembling_machine",
      "ingredients": [
        {
          "count": 2,
          "tag": "c:plates/brass"
        },
        {
          "count": 1,
          "tag": "c:ingots/brass"
        }
      ],
      "outputs": [
        {
          "id": "emendatusenigmatica:brass_gear",
          "count": 1
        }
      ],
      "power": 16,
      "time": 200
    }
  },
  {
    id: "industrial/oritech_assembler/brass_gear",
    json: {
      "type": "oritech:assembler",
      "ingredients": [
        {
          "tag": "c:ingots/brass"
        },
        {
          "tag": "c:ingots/brass"
        },
        {
          "tag": "c:ingots/brass"
        },
        {
          "tag": "c:plates/brass"
        }
      ],
      "results": [
        {
          "id": "emendatusenigmatica:brass_gear",
          "count": 2
        }
      ],
      "time": 80
    }
  },
  {
    id: "industrial/rc_rolling/copper_gear",
    json: {
      "type": "railcraft:rolling",
      "pattern": [
        " a ",
        "a a",
        " a "
      ],
      "key": {
        "a": {
          "tag": "c:ingots/copper"
        }
      },
      "result": {
        "id": "emendatusenigmatica:copper_gear",
        "count": 1
      }
    }
  },
  {
    id: "industrial/tr_rolling_machine/copper_gear",
    json: {
      "type": "techreborn:rolling_machine",
      "category": "misc",
      "pattern": [
        " a ",
        "a a",
        " a "
      ],
      "key": {
        "a": {
          "tag": "c:ingots/copper"
        }
      },
      "result": {
        "id": "emendatusenigmatica:copper_gear",
        "count": 1
      },
      "power": 5,
      "time": 200
    }
  },
  {
    id: "industrial/tr_assembling_machine/copper_gear",
    json: {
      "type": "techreborn:assembling_machine",
      "ingredients": [
        {
          "count": 2,
          "tag": "c:plates/copper"
        },
        {
          "count": 1,
          "tag": "c:ingots/copper"
        }
      ],
      "outputs": [
        {
          "id": "emendatusenigmatica:copper_gear",
          "count": 1
        }
      ],
      "power": 16,
      "time": 200
    }
  },
  {
    id: "industrial/oritech_assembler/copper_gear",
    json: {
      "type": "oritech:assembler",
      "ingredients": [
        {
          "tag": "c:ingots/copper"
        },
        {
          "tag": "c:ingots/copper"
        },
        {
          "tag": "c:ingots/copper"
        },
        {
          "tag": "c:plates/copper"
        }
      ],
      "results": [
        {
          "id": "emendatusenigmatica:copper_gear",
          "count": 2
        }
      ],
      "time": 80
    }
  },
  {
    id: "industrial/rc_rolling/iron_gear",
    json: {
      "type": "railcraft:rolling",
      "pattern": [
        " a ",
        "a a",
        " a "
      ],
      "key": {
        "a": {
          "tag": "c:ingots/iron"
        }
      },
      "result": {
        "id": "emendatusenigmatica:iron_gear",
        "count": 1
      }
    }
  },
  {
    id: "industrial/tr_rolling_machine/iron_gear",
    json: {
      "type": "techreborn:rolling_machine",
      "category": "misc",
      "pattern": [
        " a ",
        "a a",
        " a "
      ],
      "key": {
        "a": {
          "tag": "c:ingots/iron"
        }
      },
      "result": {
        "id": "emendatusenigmatica:iron_gear",
        "count": 1
      },
      "power": 5,
      "time": 200
    }
  },
  {
    id: "industrial/tr_assembling_machine/iron_gear",
    json: {
      "type": "techreborn:assembling_machine",
      "ingredients": [
        {
          "count": 2,
          "tag": "c:plates/iron"
        },
        {
          "count": 1,
          "tag": "c:ingots/iron"
        }
      ],
      "outputs": [
        {
          "id": "emendatusenigmatica:iron_gear",
          "count": 1
        }
      ],
      "power": 16,
      "time": 200
    }
  },
  {
    id: "industrial/oritech_assembler/iron_gear",
    json: {
      "type": "oritech:assembler",
      "ingredients": [
        {
          "tag": "c:ingots/iron"
        },
        {
          "tag": "c:ingots/iron"
        },
        {
          "tag": "c:ingots/iron"
        },
        {
          "tag": "c:plates/iron"
        }
      ],
      "results": [
        {
          "id": "emendatusenigmatica:iron_gear",
          "count": 2
        }
      ],
      "time": 80
    }
  },
  {
    id: "industrial/rc_rolling/steel_gear",
    json: {
      "type": "railcraft:rolling",
      "pattern": [
        " a ",
        "a a",
        " a "
      ],
      "key": {
        "a": {
          "tag": "c:ingots/steel"
        }
      },
      "result": {
        "id": "emendatusenigmatica:steel_gear",
        "count": 1
      }
    }
  },
  {
    id: "industrial/tr_rolling_machine/steel_gear",
    json: {
      "type": "techreborn:rolling_machine",
      "category": "misc",
      "pattern": [
        " a ",
        "a a",
        " a "
      ],
      "key": {
        "a": {
          "tag": "c:ingots/steel"
        }
      },
      "result": {
        "id": "emendatusenigmatica:steel_gear",
        "count": 1
      },
      "power": 5,
      "time": 200
    }
  },
  {
    id: "industrial/tr_assembling_machine/steel_gear",
    json: {
      "type": "techreborn:assembling_machine",
      "ingredients": [
        {
          "count": 2,
          "tag": "c:plates/steel"
        },
        {
          "count": 1,
          "tag": "c:ingots/steel"
        }
      ],
      "outputs": [
        {
          "id": "emendatusenigmatica:steel_gear",
          "count": 1
        }
      ],
      "power": 16,
      "time": 200
    }
  },
  {
    id: "industrial/oritech_assembler/steel_gear",
    json: {
      "type": "oritech:assembler",
      "ingredients": [
        {
          "tag": "c:ingots/steel"
        },
        {
          "tag": "c:ingots/steel"
        },
        {
          "tag": "c:ingots/steel"
        },
        {
          "tag": "c:plates/steel"
        }
      ],
      "results": [
        {
          "id": "emendatusenigmatica:steel_gear",
          "count": 2
        }
      ],
      "time": 80
    }
  },
  {
    id: "industrial/tr_assembling_machine/wood_gear",
    json: {
      "type": "techreborn:assembling_machine",
      "ingredients": [
        {
          "count": 4,
          "tag": "minecraft:planks"
        },
        {
          "count": 1,
          "tag": "c:rods/wooden"
        }
      ],
      "outputs": [
        {
          "id": "emendatusenigmatica:wood_gear",
          "count": 1
        }
      ],
      "power": 8,
      "time": 120
    }
  },
  {
    id: "industrial/tr_rolling_machine/aluminum_rod",
    json: {
      "type": "techreborn:rolling_machine",
      "category": "misc",
      "pattern": [
        "a",
        "a"
      ],
      "key": {
        "a": {
          "tag": "c:ingots/aluminum"
        }
      },
      "result": {
        "id": "emendatusenigmatica:aluminum_rod",
        "count": 1
      },
      "power": 5,
      "time": 200
    }
  },
  {
    id: "industrial/tr_assembling_machine/aluminum_rod",
    json: {
      "type": "techreborn:assembling_machine",
      "ingredients": [
        {
          "count": 1,
          "tag": "c:plates/aluminum"
        },
        {
          "count": 1,
          "tag": "c:ingots/aluminum"
        }
      ],
      "outputs": [
        {
          "id": "emendatusenigmatica:aluminum_rod",
          "count": 4
        }
      ],
      "power": 12,
      "time": 160
    }
  },
  {
    id: "industrial/oritech_assembler/aluminum_rod",
    json: {
      "type": "oritech:assembler",
      "ingredients": [
        {
          "tag": "c:plates/aluminum"
        },
        {
          "tag": "c:plates/aluminum"
        },
        {
          "tag": "c:plates/aluminum"
        },
        {
          "tag": "c:plates/aluminum"
        }
      ],
      "results": [
        {
          "id": "emendatusenigmatica:aluminum_rod",
          "count": 10
        }
      ],
      "time": 80
    }
  },
  {
    id: "industrial/tr_rolling_machine/iron_rod",
    json: {
      "type": "techreborn:rolling_machine",
      "category": "misc",
      "pattern": [
        "a",
        "a"
      ],
      "key": {
        "a": {
          "tag": "c:ingots/iron"
        }
      },
      "result": {
        "id": "emendatusenigmatica:iron_rod",
        "count": 1
      },
      "power": 5,
      "time": 200
    }
  },
  {
    id: "industrial/tr_assembling_machine/iron_rod",
    json: {
      "type": "techreborn:assembling_machine",
      "ingredients": [
        {
          "count": 1,
          "tag": "c:plates/iron"
        },
        {
          "count": 1,
          "tag": "c:ingots/iron"
        }
      ],
      "outputs": [
        {
          "id": "emendatusenigmatica:iron_rod",
          "count": 4
        }
      ],
      "power": 12,
      "time": 160
    }
  },
  {
    id: "industrial/oritech_assembler/iron_rod",
    json: {
      "type": "oritech:assembler",
      "ingredients": [
        {
          "tag": "c:plates/iron"
        },
        {
          "tag": "c:plates/iron"
        },
        {
          "tag": "c:plates/iron"
        },
        {
          "tag": "c:plates/iron"
        }
      ],
      "results": [
        {
          "id": "emendatusenigmatica:iron_rod",
          "count": 10
        }
      ],
      "time": 80
    }
  },
  {
    id: "industrial/tr_rolling_machine/netherite_rod",
    json: {
      "type": "techreborn:rolling_machine",
      "category": "misc",
      "pattern": [
        "a",
        "a"
      ],
      "key": {
        "a": {
          "tag": "c:ingots/netherite"
        }
      },
      "result": {
        "id": "emendatusenigmatica:netherite_rod",
        "count": 1
      },
      "power": 5,
      "time": 200
    }
  },
  {
    id: "industrial/tr_assembling_machine/netherite_rod",
    json: {
      "type": "techreborn:assembling_machine",
      "ingredients": [
        {
          "count": 1,
          "tag": "c:plates/netherite"
        },
        {
          "count": 1,
          "tag": "c:ingots/netherite"
        }
      ],
      "outputs": [
        {
          "id": "emendatusenigmatica:netherite_rod",
          "count": 4
        }
      ],
      "power": 12,
      "time": 160
    }
  },
  {
    id: "industrial/oritech_assembler/netherite_rod",
    json: {
      "type": "oritech:assembler",
      "ingredients": [
        {
          "tag": "c:plates/netherite"
        },
        {
          "tag": "c:plates/netherite"
        }
      ],
      "results": [
        {
          "id": "emendatusenigmatica:netherite_rod",
          "count": 10
        }
      ],
      "time": 80
    }
  },
  {
    id: "industrial/tr_rolling_machine/steel_rod",
    json: {
      "type": "techreborn:rolling_machine",
      "category": "misc",
      "pattern": [
        "a",
        "a"
      ],
      "key": {
        "a": {
          "tag": "c:ingots/steel"
        }
      },
      "result": {
        "id": "emendatusenigmatica:steel_rod",
        "count": 1
      },
      "power": 5,
      "time": 200
    }
  },
  {
    id: "industrial/tr_assembling_machine/steel_rod",
    json: {
      "type": "techreborn:assembling_machine",
      "ingredients": [
        {
          "count": 1,
          "tag": "c:plates/steel"
        },
        {
          "count": 1,
          "tag": "c:ingots/steel"
        }
      ],
      "outputs": [
        {
          "id": "emendatusenigmatica:steel_rod",
          "count": 4
        }
      ],
      "power": 12,
      "time": 160
    }
  },
  {
    id: "industrial/oritech_assembler/steel_rod",
    json: {
      "type": "oritech:assembler",
      "ingredients": [
        {
          "tag": "c:plates/steel"
        },
        {
          "tag": "c:plates/steel"
        },
        {
          "tag": "c:plates/steel"
        },
        {
          "tag": "c:plates/steel"
        }
      ],
      "results": [
        {
          "id": "emendatusenigmatica:steel_rod",
          "count": 10
        }
      ],
      "time": 80
    }
  },
  {
    id: "industrial/tr_alloy_smelter/constantan_ingot",
    json: {
      "type": "techreborn:alloy_smelter",
      "ingredients": [
        {
          "count": 1,
          "tag": "c:ingots/copper"
        },
        {
          "count": 1,
          "tag": "c:ingots/nickel"
        }
      ],
      "outputs": [
        {
          "id": "emendatusenigmatica:constantan_ingot",
          "count": 2
        }
      ],
      "power": 6,
      "time": 200
    }
  },
  {
    id: "industrial/tr_alloy_smelter/dawnstone_ingot",
    json: {
      "type": "techreborn:alloy_smelter",
      "ingredients": [
        {
          "count": 1,
          "tag": "c:ingots/copper"
        },
        {
          "count": 1,
          "tag": "c:ingots/gold"
        }
      ],
      "outputs": [
        {
          "id": "emendatusenigmatica:dawnstone_ingot",
          "count": 2
        }
      ],
      "power": 6,
      "time": 200
    }
  },
  {
    id: "industrial/ie_alloy/dawnstone_ingot",
    json: {
      "type": "immersiveengineering:alloy",
      "input0": {
        "tag": "c:ingots/copper"
      },
      "input1": {
        "tag": "c:ingots/gold"
      },
      "result": {
        "id": "emendatusenigmatica:dawnstone_ingot",
        "count": 2
      }
    }
  },
  {
    id: "industrial/eio_alloy_smelting/brass_ingot",
    json: {
      "type": "enderio:alloy_smelting",
      "energy": 3200,
      "experience": 0.3,
      "inputs": [
        {
          "count": 1,
          "tag": "c:ingots/copper"
        },
        {
          "count": 1,
          "tag": "c:ingots/zinc"
        }
      ],
      "output": {
        "id": "emendatusenigmatica:brass_ingot",
        "count": 2
      }
    }
  },
  {
    id: "industrial/eio_alloy_smelting/bronze_ingot",
    json: {
      "type": "enderio:alloy_smelting",
      "energy": 3200,
      "experience": 0.3,
      "inputs": [
        {
          "count": 3,
          "tag": "c:ingots/copper"
        },
        {
          "count": 1,
          "tag": "c:ingots/tin"
        }
      ],
      "output": {
        "id": "emendatusenigmatica:bronze_ingot",
        "count": 4
      }
    }
  },
  {
    id: "industrial/eio_alloy_smelting/constantan_ingot",
    json: {
      "type": "enderio:alloy_smelting",
      "energy": 3200,
      "experience": 0.3,
      "inputs": [
        {
          "count": 1,
          "tag": "c:ingots/copper"
        },
        {
          "count": 1,
          "tag": "c:ingots/nickel"
        }
      ],
      "output": {
        "id": "emendatusenigmatica:constantan_ingot",
        "count": 2
      }
    }
  },
  {
    id: "industrial/eio_alloy_smelting/invar_ingot",
    json: {
      "type": "enderio:alloy_smelting",
      "energy": 3200,
      "experience": 0.3,
      "inputs": [
        {
          "count": 2,
          "tag": "c:ingots/iron"
        },
        {
          "count": 1,
          "tag": "c:ingots/nickel"
        }
      ],
      "output": {
        "id": "emendatusenigmatica:invar_ingot",
        "count": 3
      }
    }
  },
  {
    id: "industrial/eio_alloy_smelting/dawnstone_ingot",
    json: {
      "type": "enderio:alloy_smelting",
      "energy": 3200,
      "experience": 0.3,
      "inputs": [
        {
          "count": 1,
          "tag": "c:ingots/copper"
        },
        {
          "count": 1,
          "tag": "c:ingots/gold"
        }
      ],
      "output": {
        "id": "emendatusenigmatica:dawnstone_ingot",
        "count": 2
      }
    }
  },
  {
    id: "industrial/eio_alloy_smelting/black_steel_ingot",
    json: {
      "type": "enderio:alloy_smelting",
      "energy": 3200,
      "experience": 0.3,
      "inputs": [
        {
          "count": 3,
          "tag": "c:ingots/iron"
        },
        {
          "count": 1,
          "tag": "c:dusts/sky_stone"
        }
      ],
      "output": {
        "id": "emendatusenigmatica:black_steel_ingot",
        "count": 3
      }
    }
  },
  {
    id: "industrial/oritech_foundry/brass_ingot",
    json: {
      "type": "oritech:foundry",
      "ingredients": [
        {
          "tag": "c:ingots/copper"
        },
        {
          "tag": "c:ingots/zinc"
        }
      ],
      "results": [
        {
          "id": "emendatusenigmatica:brass_ingot",
          "count": 2
        }
      ],
      "time": 80
    }
  },
  {
    id: "industrial/oritech_foundry/dawnstone_ingot",
    json: {
      "type": "oritech:foundry",
      "ingredients": [
        {
          "tag": "c:ingots/copper"
        },
        {
          "tag": "c:ingots/gold"
        }
      ],
      "results": [
        {
          "id": "emendatusenigmatica:dawnstone_ingot",
          "count": 2
        }
      ],
      "time": 80
    }
  },
  {
    id: "industrial/oritech_foundry/invar_ingot",
    json: {
      "type": "oritech:foundry",
      "ingredients": [
        {
          "tag": "c:ingots/iron"
        },
        {
          "tag": "c:ingots/nickel"
        }
      ],
      "results": [
        {
          "id": "emendatusenigmatica:invar_ingot",
          "count": 2
        }
      ],
      "time": 80
    }
  }
]

  SHAPED_RECIPES.forEach(r => {
    let rec = e
      .shaped(r.output, r.pattern, r.key)
      .id(`decursio_companion:${r.id}`)
    if (r.group) rec.group(r.group)
    if (r.mods)
      r.mods.forEach(mod => {
        let m = mod[0],
          a = mod[1]
        if (m == 'keepIngredient') rec.keepIngredient(a[0])
        else if (m == 'damageIngredient')
          a.length > 1
            ? rec.damageIngredient(a[0], a[1])
            : rec.damageIngredient(a[0])
        else if (m == 'replaceIngredient') rec.replaceIngredient(a[0], a[1])
        else if (m == 'modifyResult') rec.modifyResult(a[0])
        else if (m == 'xp') rec.xp(a[0])
        else if (m == 'cookingTime') rec.cookingTime(a[0])
      })
  })
  SHAPELESS_RECIPES.forEach(r => {
    let rec = e
      .shapeless(r.output, r.ingredients)
      .id(`decursio_companion:${r.id}`)
    if (r.group) rec.group(r.group)
    if (r.mods)
      r.mods.forEach(mod => {
        let m = mod[0],
          a = mod[1]
        if (m == 'keepIngredient') rec.keepIngredient(a[0])
        else if (m == 'damageIngredient')
          a.length > 1
            ? rec.damageIngredient(a[0], a[1])
            : rec.damageIngredient(a[0])
        else if (m == 'replaceIngredient') rec.replaceIngredient(a[0], a[1])
        else if (m == 'modifyResult') rec.modifyResult(a[0])
        else if (m == 'xp') rec.xp(a[0])
        else if (m == 'cookingTime') rec.cookingTime(a[0])
      })
  })
  SMELTING_RECIPES.forEach(r => {
    e.smelting(r.output, r.input)
      .xp(r.xp)
      .cookingTime(r.time)
      .id(`decursio_companion:${r.id}`)
  })
  BLASTING_RECIPES.forEach(r => {
    e.blasting(r.output, r.input)
      .xp(r.xp)
      .cookingTime(r.time)
      .id(`decursio_companion:${r.id}`)
  })
  CUSTOM_RECIPES.forEach(r => {
    e.custom(r.json).id(`decursio_companion:${r.id}`)
  })
})
