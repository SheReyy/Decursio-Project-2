// ============================================================================
// minecraft — Recipes (Ported from KubeJS Studio)
// ============================================================================

ServerEvents.recipes(e => {
  const SHAPED_RECIPES = [
    {
      id: 'shaped/red_bed',
      output: 'minecraft:red_bed',
      pattern: ['AAA', 'BBB'],
      key: { B: '#immersiveengineering:treated_wood', A: '#c:wools/red' }
    },
    {
      id: 'shaped/gray_bed',
      output: 'minecraft:gray_bed',
      pattern: ['AAA', 'BBB'],
      key: { B: '#immersiveengineering:treated_wood', A: '#c:wools/gray' }
    },
    {
      id: 'shaped/yellow_bed',
      output: 'minecraft:yellow_bed',
      pattern: ['AAA', 'BBB'],
      key: { B: '#immersiveengineering:treated_wood', A: '#c:wools/yellow' }
    },
    {
      id: 'shaped/orange_bed',
      output: 'minecraft:orange_bed',
      pattern: ['AAA', 'BBB'],
      key: { B: '#immersiveengineering:treated_wood', A: '#c:wools/orange' }
    },
    {
      id: 'shaped/light_gray_bed',
      output: 'minecraft:light_gray_bed',
      pattern: ['AAA', 'BBB'],
      key: {
        B: '#immersiveengineering:treated_wood',
        A: '#c:wools/light_gray'
      }
    },
    {
      id: 'shaped/light_blue_bed',
      output: 'minecraft:light_blue_bed',
      pattern: ['AAA', 'BBB'],
      key: {
        B: '#immersiveengineering:treated_wood',
        A: '#c:wools/light_blue'
      }
    },
    {
      id: 'shaped/green_bed',
      output: 'minecraft:green_bed',
      pattern: ['AAA', 'BBB'],
      key: { B: '#immersiveengineering:treated_wood', A: '#c:wools/green' }
    },
    {
      id: 'shaped/lime_bed',
      output: 'minecraft:lime_bed',
      pattern: ['AAA', 'BBB'],
      key: { B: '#immersiveengineering:treated_wood', A: '#c:wools/lime' }
    },
    {
      id: 'shaped/purple_bed',
      output: 'minecraft:purple_bed',
      pattern: ['AAA', 'BBB'],
      key: { B: '#immersiveengineering:treated_wood', A: '#c:wools/purple' }
    },
    {
      id: 'shaped/magenta_bed',
      output: 'minecraft:magenta_bed',
      pattern: ['AAA', 'BBB'],
      key: { B: '#immersiveengineering:treated_wood', A: '#c:wools/magenta' }
    },
    {
      id: 'shaped/pink_bed',
      output: 'minecraft:pink_bed',
      pattern: ['AAA', 'BBB'],
      key: { B: '#immersiveengineering:treated_wood', A: '#c:wools/pink' }
    },
    {
      id: 'shaped/cyan_bed',
      output: 'minecraft:cyan_bed',
      pattern: ['AAA', 'BBB'],
      key: { B: '#immersiveengineering:treated_wood', A: '#c:wools/cyan' }
    },
    {
      id: 'shaped/brown_bed',
      output: 'minecraft:brown_bed',
      pattern: ['AAA', 'BBB'],
      key: { B: '#immersiveengineering:treated_wood', A: '#c:wools/brown' }
    },
    {
      id: 'shaped/iron_pickaxe',
      output: 'minecraft:iron_pickaxe',
      pattern: ['AAA', ' B ', ' B '],
      key: { B: '#c:rods/wooden', A: '#c:ingots/iron' }
    },
    {
      id: 'shaped/campfire',
      output: 'minecraft:campfire',
      pattern: [' A ', 'ABA', 'CCC'],
      key: { A: 'minecraft:stick', B: '#c:charcoal', C: '#minecraft:logs' }
    },
    {
      id: 'shaped/torch',
      output: Item.of('minecraft:torch', 2),
      pattern: ['A', 'B'],
      key: { A: 'undergarden:ditchbulb_paste', B: '#c:rods/wooden' }
    },
    {
      id: 'shaped/chain',
      output: Item.of('minecraft:chain', 12),
      pattern: ['A', 'B', 'A'],
      key: { A: '#c:nuggets/steel', B: '#c:ingots/steel' }
    },
    {
      id: 'shaped/chain_2',
      output: Item.of('minecraft:chain', 6),
      pattern: ['A', 'B', 'A'],
      key: { A: '#c:nuggets/iron', B: '#c:ingots/iron' }
    },
    {
      id: 'shaped/chest_2',
      output: 'minecraft:chest',
      pattern: ['CBC', 'BAB', 'CBC'],
      key: {
        A: '#c:nuggets/bronze',
        B: 'totemic:cedar_planks',
        C: '#totemic:cedar_logs'
      }
    },
    {
      id: 'shaped/chest_3',
      output: Item.of('minecraft:chest', 4),
      pattern: ['CBC', 'BAB', 'CBC'],
      key: {
        A: '#c:nuggets/bronze',
        B: '#minecraft:planks',
        C: 'embers:sealed_planks'
      }
    },
    {
      id: 'shaped/chest_4',
      output: Item.of('minecraft:chest', 16),
      pattern: ['AAA', 'A A', 'AAA'],
      key: { A: '#immersiveengineering:treated_wood' }
    },
    {
      id: 'shaped/crafting_table',
      output: 'minecraft:crafting_table',
      pattern: ['AA', 'AA'],
      key: { A: '#minecraft:planks' }
    },
    {
      id: 'shaped/trident',
      output: 'minecraft:trident',
      pattern: ['AA ', 'AB ', '  C'],
      key: {
        A: 'goety:savage_tooth',
        B: 'minecraft:heart_of_the_sea',
        C: 'minecraft:prismarine_shard'
      }
    },
    {
      id: 'shaped/stone_hoe',
      output: 'minecraft:stone_hoe',
      pattern: ['AA', ' B', ' B'],
      key: { A: '#c:cobblestones', B: '#c:rods/wooden' }
    },
    {
      id: 'shaped/map',
      output: 'minecraft:map',
      pattern: ['AAA', 'AAA', 'AAA'],
      key: { A: 'minecraft:paper' }
    },
    {
      id: 'shaped/saddle',
      output: 'minecraft:saddle',
      pattern: ['AAA', 'ABA'],
      key: { A: '#c:leathers', B: 'minecraft:tripwire_hook' }
    },
    {
      id: 'shaped/chain_x3',
      output: 'minecraft:chain x3',
      pattern: ['A', 'B', 'A'],
      key: { A: '#c:nuggets/copper', B: '#c:ingots/copper' }
    },
    {
      id: 'shaped/copper_ingot',
      output: 'minecraft:copper_ingot',
      pattern: ['AAA', 'AAA', 'AAA'],
      key: { A: '#c:nuggets/copper' },
      group: 'emendatusenigmatica'
    },
    {
      id: 'shaped/shears',
      output: 'minecraft:shears',
      pattern: [' A ', 'B A', 'BB '],
      key: { A: '#c:plates/iron', B: '#c:ingots/iron' }
    },
    {
      id: 'shaped/bricks',
      output: Item.of('minecraft:bricks', 10),
      pattern: ['ABA', 'BAB', 'ABA'],
      key: { A: 'minecraft:brick', B: 'firstworks:mortar' }
    },
    {
      id: 'shaped/stone_bricks',
      output: Item.of('minecraft:stone_bricks', 10),
      pattern: ['ABA', 'BAB', 'ABA'],
      key: { A: 'minecraft:stone', B: 'firstworks:mortar' }
    },
    {
      id: 'shaped/deepslate_bricks',
      output: Item.of('minecraft:deepslate_bricks', 10),
      pattern: ['ABA', 'BAB', 'ABA'],
      key: { A: 'minecraft:polished_deepslate', B: 'firstworks:mortar' }
    },
    {
      id: 'shaped/mud_bricks',
      output: Item.of('minecraft:mud_bricks', 10),
      pattern: ['ABA', 'BAB', 'ABA'],
      key: { A: 'minecraft:packed_mud', B: 'firstworks:mortar' }
    },
    {
      id: 'shaped/nether_bricks',
      output: Item.of('minecraft:nether_bricks', 10),
      pattern: ['ABA', 'BAB', 'ABA'],
      key: { A: 'minecraft:nether_brick', B: 'firstworks:mortar' }
    },
    {
      id: 'shaped/red_nether_bricks',
      output: Item.of('minecraft:red_nether_bricks', 10),
      pattern: ['ABA', 'BCB', 'ABA'],
      key: {
        A: 'minecraft:nether_brick',
        B: 'firstworks:mortar',
        C: 'minecraft:nether_wart'
      }
    },
    {
      id: 'shaped/polished_blackstone_bricks',
      output: Item.of('minecraft:polished_blackstone_bricks', 10),
      pattern: ['ABA', 'BAB', 'ABA'],
      key: { A: 'minecraft:polished_blackstone', B: 'firstworks:mortar' }
    },
    {
      id: 'shaped/end_stone_bricks',
      output: Item.of('minecraft:end_stone_bricks', 10),
      pattern: ['ABA', 'BAB', 'ABA'],
      key: { A: 'minecraft:end_stone', B: 'firstworks:mortar' }
    },
    {
      id: 'shaped/quartz_bricks',
      output: Item.of('minecraft:quartz_bricks', 10),
      pattern: ['ABA', 'BAB', 'ABA'],
      key: { A: 'minecraft:quartz_block', B: 'firstworks:mortar' }
    },
    {
      id: 'shaped/string',
      output: 'minecraft:string',
      pattern: ['AAA'],
      key: { A: 'immersiveengineering:hemp_fiber' }
    },
    {
      id: 'shaped/white_bed',
      output: 'minecraft:white_bed',
      pattern: ['AAA', 'BBB'],
      key: { A: '#c:wools/white', B: '#immersiveengineering:treated_wood' }
    },
    {
      id: 'shaped/black_bed',
      output: 'minecraft:black_bed',
      pattern: ['AAA', 'BBB'],
      key: { A: '#c:wools/black', B: '#immersiveengineering:treated_wood' }
    },
    {
      id: 'shaped/blue_bed',
      output: 'minecraft:blue_bed',
      pattern: ['AAA', 'BBB'],
      key: { A: '#c:wools/blue', B: '#immersiveengineering:treated_wood' }
    },
    {
      id: 'shaped/cobblestone',
      output: 'minecraft:cobblestone',
      pattern: ['AA', 'AA'],
      key: { A: 'overgeared:knappable_rock' }
    }
  ]

  const SHAPELESS_RECIPES = [
    {
      id: 'shapeless/flint',
      output: 'minecraft:flint',
      ingredients: ['#c:gravels', '#c:gravels', '#c:gravels']
    },
    {
      id: 'shapeless/mud',
      output: 'minecraft:mud',
      ingredients: ['#minecraft:dirt', 'minecraft:clay']
    },
    {
      id: 'shapeless/packed_mud',
      output: 'minecraft:packed_mud',
      ingredients: ['minecraft:mud', 'farmersdelight:straw']
    },
    {
      id: 'shapeless/prismarine_bricks',
      output: Item.of('minecraft:prismarine_bricks', 10),
      ingredients: [
        'minecraft:prismarine_shard',
        'firstworks:mortar',
        'minecraft:prismarine_shard',
        'firstworks:mortar',
        'minecraft:prismarine_shard',
        'firstworks:mortar',
        'minecraft:prismarine_shard',
        'firstworks:mortar',
        'minecraft:prismarine_shard'
      ]
    }
  ]

  const SMELTING_RECIPES = [
    {
      id: 'smelting/glass',
      output: 'minecraft:glass',
      input: 'minecraft:quartz',
      xp: 0.1,
      time: 200
    },
    {
      id: 'smelting/flower_pot',
      output: 'minecraft:flower_pot',
      input: 'ytech:unfired_flower_pot',
      xp: 0.3,
      time: 200
    },
    {
      id: 'smelting/brick',
      output: 'minecraft:brick',
      input: 'firstworks:unfired_clay_brick',
      xp: 0.3,
      time: 200
    }
  ]

  const BLASTING_RECIPES = [
    {
      id: 'blasting/brick',
      output: 'minecraft:brick',
      input: 'firstworks:unfired_clay_brick',
      xp: 0.3,
      time: 100
    }
  ]

  const CUSTOM_RECIPES = [
    {
      id: 'firstworks_barrel_processing/leather',
      json: {
        type: 'firstworks:barrel_processing',
        ingredient: { item: 'firstworks:scraped_hide' },
        fluid: 'firstworks:tannin_solution',
        fluid_amount: 250,
        result: { id: 'minecraft:leather' },
        duration: 12000,
        sealed: true
      }
    },
    {
      id: 'firstworks_spinning/string',
      json: {
        type: 'firstworks:spinning',
        ingredient: { item: 'immersiveengineering:hemp_fiber' },
        result: { id: 'minecraft:string' },
        input_count: 4,
        duration: 60
      }
    },
    {
      id: 'firstworks_spinning/string_2',
      json: {
        type: 'firstworks:spinning',
        ingredient: { item: 'firstworks:raw_fleece' },
        result: { id: 'minecraft:string', count: 4 },
        input_count: 1,
        duration: 60
      }
    },
    {
      id: 'horsepowered_pressing/mud',
      json: {
        type: 'horsepowered:pressing',
        ingredient: { item: 'minecraft:clay' },
        inputCount: 1,
        result: { id: 'minecraft:mud', count: 1 }
      }
    },
    {
      id: 'horsepowered_pressing/copper_block',
      json: {
        type: 'horsepowered:pressing',
        ingredient: { tag: 'c:ingots/copper' },
        inputCount: 9,
        result: { count: 1, id: 'minecraft:copper_block' }
      }
    },
    {
      id: 'horsepowered_pressing/gold_block',
      json: {
        type: 'horsepowered:pressing',
        ingredient: { tag: 'c:ingots/gold' },
        inputCount: 9,
        result: { count: 1, id: 'minecraft:gold_block' }
      }
    },
    {
      id: 'firstworks_quern_grinding/bone_meal',
      json: {
        type: 'firstworks:quern_grinding',
        result: { id: 'minecraft:bone_meal', count: 3 },
        ingredient: [
          { item: 'cataclysm:koboleton_bone' },
          { item: 'born_in_chaos_v1:fused_bone' },
          { item: 'bhc:wither_bone' },
          { item: 'undergarden:brute_tusk' },
          { item: 'minecraft:bone' },
          { item: 'born_in_chaos_v1:shattered_skull' },
          { item: 'born_in_chaos_v1:nightmare_stalker_skull' }
        ],
        input_count: 1,
        work: 60
      }
    },
    {
      id: 'mazusfurnaces_kiln/brick',
      json: {
        type: 'mazusfurnaces:kiln',
        category: 'misc',
        ingredient: { item: 'firstworks:unfired_clay_brick' },
        result: { id: 'minecraft:brick' },
        experience: 0.3,
        cookingtime: 300,
        min_temperature: 600
      }
    },
    {
      id: 'firstworks_loom_weaving/white_wool',
      json: {
        type: 'firstworks:loom_weaving',
        ingredient: { tag: 'c:strings' },
        result: { id: 'minecraft:white_wool' },
        input_count: 16,
        strokes: 6
      }
    },
    {
      id: 'horsepowered_drying/leather',
      json: {
        type: 'horsepowered:drying',
        ingredient: { item: 'minecraft:rotten_flesh' },
        result: { count: 1, id: 'minecraft:leather' },
        time: 24000
      }
    },
    {
      id: 'horsepowered_drying/sponge',
      json: {
        type: 'horsepowered:drying',
        ingredient: { item: 'minecraft:wet_sponge' },
        result: { count: 1, id: 'minecraft:sponge' },
        time: 6000
      }
    },
    {
      id: 'horsepowered_drying/dirt',
      json: {
        type: 'horsepowered:drying',
        ingredient: { item: 'minecraft:mud' },
        result: { count: 1, id: 'minecraft:dirt' },
        time: 6000
      }
    },
    {
      id: 'horsepowered_drying/dried_kelp',
      json: {
        type: 'horsepowered:drying',
        ingredient: { item: 'minecraft:kelp' },
        result: { count: 1, id: 'minecraft:dried_kelp' },
        time: 3000
      }
    },
    {
      id: 'overgeared_forging/iron_ingot',
      json: {
        type: 'overgeared:forging',
        hammering: 4,
        has_quality: false,
        key: { A: { item: 'ytech:iron_bloom' } },
        need_quenching: false,
        pattern: ['A'],
        result: { count: 1, id: 'minecraft:iron_ingot' },
        show_notification: false,
        tier: 'iron'
      }
    },
    {
      id: 'firstworks_quern_grinding/sand',
      json: {
        type: 'firstworks:quern_grinding',
        ingredient: { item: 'minecraft:gravel' },
        input_count: 1,
        result: { id: 'minecraft:sand', count: 1 },
        work: 80
      }
    },
    {
      id: 'firstworks_quern_grinding/green_dye',
      json: {
        type: 'firstworks:quern_grinding',
        ingredient: { item: 'minecraft:cactus' },
        input_count: 1,
        result: { id: 'minecraft:green_dye', count: 4 },
        work: 40
      }
    },
    {
      id: 'firstworks_quern_grinding/black_dye',
      json: {
        type: 'firstworks:quern_grinding',
        ingredient: { item: 'minecraft:wither_rose' },
        input_count: 1,
        result: { id: 'minecraft:black_dye', count: 4 },
        work: 40
      }
    },
    {
      id: 'firstworks_quern_grinding/blue_dye',
      json: {
        type: 'firstworks:quern_grinding',
        ingredient: { item: 'minecraft:cornflower' },
        input_count: 1,
        result: { id: 'minecraft:blue_dye', count: 4 },
        work: 40
      }
    },
    {
      id: 'firstworks_quern_grinding/cyan_dye',
      json: {
        type: 'firstworks:quern_grinding',
        ingredient: { item: 'minecraft:pitcher_plant' },
        input_count: 1,
        result: { id: 'minecraft:cyan_dye', count: 4 },
        work: 40
      }
    },
    {
      id: 'firstworks_quern_grinding/light_blue_dye',
      json: {
        type: 'firstworks:quern_grinding',
        ingredient: { item: 'minecraft:blue_orchid' },
        input_count: 1,
        result: { id: 'minecraft:light_blue_dye', count: 4 },
        work: 40
      }
    },
    {
      id: 'firstworks_quern_grinding/light_gray_dye',
      json: {
        type: 'firstworks:quern_grinding',
        ingredient: { item: 'minecraft:azure_bluet' },
        input_count: 1,
        result: { id: 'minecraft:light_gray_dye', count: 4 },
        work: 40
      }
    },
    {
      id: 'firstworks_quern_grinding/light_gray_dye_2',
      json: {
        type: 'firstworks:quern_grinding',
        ingredient: { item: 'minecraft:oxeye_daisy' },
        input_count: 1,
        result: { id: 'minecraft:light_gray_dye', count: 4 },
        work: 40
      }
    },
    {
      id: 'firstworks_quern_grinding/light_gray_dye_3',
      json: {
        type: 'firstworks:quern_grinding',
        ingredient: { item: 'minecraft:white_tulip' },
        input_count: 1,
        result: { id: 'minecraft:light_gray_dye', count: 4 },
        work: 40
      }
    },
    {
      id: 'firstworks_quern_grinding/magenta_dye',
      json: {
        type: 'firstworks:quern_grinding',
        ingredient: { item: 'minecraft:allium' },
        input_count: 1,
        result: { id: 'minecraft:magenta_dye', count: 4 },
        work: 40
      }
    },
    {
      id: 'firstworks_quern_grinding/magenta_dye_2',
      json: {
        type: 'firstworks:quern_grinding',
        ingredient: { item: 'minecraft:lilac' },
        input_count: 1,
        result: { id: 'minecraft:magenta_dye', count: 4 },
        work: 40
      }
    },
    {
      id: 'firstworks_quern_grinding/orange_dye',
      json: {
        type: 'firstworks:quern_grinding',
        ingredient: { item: 'minecraft:orange_tulip' },
        input_count: 1,
        result: { id: 'minecraft:orange_dye', count: 4 },
        work: 40
      }
    },
    {
      id: 'firstworks_quern_grinding/orange_dye_2',
      json: {
        type: 'firstworks:quern_grinding',
        ingredient: { item: 'minecraft:torchflower' },
        input_count: 1,
        result: { id: 'minecraft:orange_dye', count: 4 },
        work: 40
      }
    },
    {
      id: 'firstworks_quern_grinding/pink_dye',
      json: {
        type: 'firstworks:quern_grinding',
        ingredient: { item: 'minecraft:peony' },
        input_count: 1,
        result: { id: 'minecraft:pink_dye', count: 4 },
        work: 40
      }
    },
    {
      id: 'firstworks_quern_grinding/pink_dye_2',
      json: {
        type: 'firstworks:quern_grinding',
        ingredient: { item: 'minecraft:pink_petals' },
        input_count: 1,
        result: { id: 'minecraft:pink_dye', count: 4 },
        work: 40
      }
    },
    {
      id: 'firstworks_quern_grinding/pink_dye_3',
      json: {
        type: 'firstworks:quern_grinding',
        ingredient: { item: 'minecraft:pink_tulip' },
        input_count: 1,
        result: { id: 'minecraft:pink_dye', count: 4 },
        work: 40
      }
    },
    {
      id: 'firstworks_quern_grinding/red_dye',
      json: {
        type: 'firstworks:quern_grinding',
        ingredient: { item: 'minecraft:poppy' },
        input_count: 1,
        result: { id: 'minecraft:red_dye', count: 4 },
        work: 40
      }
    },
    {
      id: 'firstworks_quern_grinding/red_dye_2',
      json: {
        type: 'firstworks:quern_grinding',
        ingredient: { item: 'minecraft:rose_bush' },
        input_count: 1,
        result: { id: 'minecraft:red_dye', count: 4 },
        work: 40
      }
    },
    {
      id: 'firstworks_quern_grinding/red_dye_3',
      json: {
        type: 'firstworks:quern_grinding',
        ingredient: { item: 'minecraft:red_tulip' },
        input_count: 1,
        result: { id: 'minecraft:red_dye', count: 4 },
        work: 40
      }
    },
    {
      id: 'firstworks_quern_grinding/white_dye',
      json: {
        type: 'firstworks:quern_grinding',
        ingredient: { item: 'minecraft:lily_of_the_valley' },
        input_count: 1,
        result: { id: 'minecraft:white_dye', count: 4 },
        work: 40
      }
    },
    {
      id: 'firstworks_quern_grinding/yellow_dye',
      json: {
        type: 'firstworks:quern_grinding',
        ingredient: { item: 'minecraft:dandelion' },
        input_count: 1,
        result: { id: 'minecraft:yellow_dye', count: 4 },
        work: 40
      }
    },
    {
      id: 'firstworks_quern_grinding/yellow_dye_2',
      json: {
        type: 'firstworks:quern_grinding',
        ingredient: { item: 'minecraft:sunflower' },
        input_count: 1,
        result: { id: 'minecraft:yellow_dye', count: 4 },
        work: 40
      }
    },
    {
      id: 'firstworks_quern_grinding/blue_dye_2',
      json: {
        type: 'firstworks:quern_grinding',
        ingredient: { item: 'eternal_starlight:blue_crystalfleur' },
        input_count: 1,
        result: { id: 'minecraft:blue_dye', count: 4 },
        work: 40
      }
    },
    {
      id: 'firstworks_quern_grinding/blue_dye_3',
      json: {
        type: 'firstworks:quern_grinding',
        ingredient: { item: 'eternal_starlight:starlight_flower' },
        input_count: 1,
        result: { id: 'minecraft:blue_dye', count: 4 },
        work: 40
      }
    },
    {
      id: 'firstworks_quern_grinding/brown_dye',
      json: {
        type: 'firstworks:quern_grinding',
        ingredient: { item: 'eternal_starlight:conebloom' },
        input_count: 1,
        result: { id: 'minecraft:brown_dye', count: 4 },
        work: 40
      }
    },
    {
      id: 'firstworks_quern_grinding/green_dye_2',
      json: {
        type: 'firstworks:quern_grinding',
        ingredient: { item: 'eternal_starlight:swamp_rose' },
        input_count: 1,
        result: { id: 'minecraft:green_dye', count: 4 },
        work: 40
      }
    },
    {
      id: 'firstworks_quern_grinding/orange_dye_3',
      json: {
        type: 'firstworks:quern_grinding',
        ingredient: { item: 'eternal_starlight:orange_scarlet_bud' },
        input_count: 1,
        result: { id: 'minecraft:orange_dye', count: 4 },
        work: 40
      }
    },
    {
      id: 'firstworks_quern_grinding/orange_dye_4',
      json: {
        type: 'firstworks:quern_grinding',
        ingredient: { item: 'eternal_starlight:sunset_thornbloom' },
        input_count: 1,
        result: { id: 'minecraft:orange_dye', count: 4 },
        work: 40
      }
    },
    {
      id: 'firstworks_quern_grinding/orange_dye_5',
      json: {
        type: 'firstworks:quern_grinding',
        ingredient: { item: 'eternal_starlight:withered_starlight_flower' },
        input_count: 1,
        result: { id: 'minecraft:orange_dye', count: 4 },
        work: 40
      }
    },
    {
      id: 'firstworks_quern_grinding/pink_dye_4',
      json: {
        type: 'firstworks:quern_grinding',
        ingredient: { item: 'eternal_starlight:pink_rose' },
        input_count: 1,
        result: { id: 'minecraft:pink_dye', count: 4 },
        work: 40
      }
    },
    {
      id: 'firstworks_quern_grinding/pink_dye_5',
      json: {
        type: 'firstworks:quern_grinding',
        ingredient: { item: 'eternal_starlight:pink_rose_bush' },
        input_count: 1,
        result: { id: 'minecraft:pink_dye', count: 4 },
        work: 40
      }
    },
    {
      id: 'firstworks_quern_grinding/pink_dye_6',
      json: {
        type: 'firstworks:quern_grinding',
        ingredient: { item: 'eternal_starlight:whisperbloom' },
        input_count: 1,
        result: { id: 'minecraft:pink_dye', count: 4 },
        work: 40
      }
    },
    {
      id: 'firstworks_quern_grinding/purple_dye',
      json: {
        type: 'firstworks:quern_grinding',
        ingredient: { item: 'eternal_starlight:desert_amethysia' },
        input_count: 1,
        result: { id: 'minecraft:purple_dye', count: 4 },
        work: 40
      }
    },
    {
      id: 'firstworks_quern_grinding/purple_dye_2',
      json: {
        type: 'firstworks:quern_grinding',
        ingredient: { item: 'eternal_starlight:purple_scarlet_bud' },
        input_count: 1,
        result: { id: 'minecraft:purple_dye', count: 4 },
        work: 40
      }
    },
    {
      id: 'firstworks_quern_grinding/purple_dye_3',
      json: {
        type: 'firstworks:quern_grinding',
        ingredient: { item: 'eternal_starlight:withered_desert_amethysia' },
        input_count: 1,
        result: { id: 'minecraft:purple_dye', count: 4 },
        work: 40
      }
    },
    {
      id: 'firstworks_quern_grinding/red_dye_4',
      json: {
        type: 'firstworks:quern_grinding',
        ingredient: { item: 'eternal_starlight:fire_orchid' },
        input_count: 1,
        result: { id: 'minecraft:red_dye', count: 4 },
        work: 40
      }
    },
    {
      id: 'firstworks_quern_grinding/red_dye_5',
      json: {
        type: 'firstworks:quern_grinding',
        ingredient: { item: 'eternal_starlight:red_crystalfleur' },
        input_count: 1,
        result: { id: 'minecraft:red_dye', count: 4 },
        work: 40
      }
    },
    {
      id: 'firstworks_quern_grinding/red_dye_6',
      json: {
        type: 'firstworks:quern_grinding',
        ingredient: { item: 'eternal_starlight:red_scarlet_bud' },
        input_count: 1,
        result: { id: 'minecraft:red_dye', count: 4 },
        work: 40
      }
    },
    {
      id: 'firstworks_quern_grinding/red_dye_7',
      json: {
        type: 'firstworks:quern_grinding',
        ingredient: { item: 'eternal_starlight:red_velvetumoss_flower' },
        input_count: 1,
        result: { id: 'minecraft:red_dye', count: 4 },
        work: 40
      }
    },
    {
      id: 'firstworks_quern_grinding/yellow_dye_3',
      json: {
        type: 'firstworks:quern_grinding',
        ingredient: { item: 'eternal_starlight:aureate_flower' },
        input_count: 1,
        result: { id: 'minecraft:yellow_dye', count: 4 },
        work: 40
      }
    },
    {
      id: 'firstworks_quern_grinding/yellow_dye_4',
      json: {
        type: 'firstworks:quern_grinding',
        ingredient: { item: 'eternal_starlight:sacred_starlight_flower' },
        input_count: 1,
        result: { id: 'minecraft:yellow_dye', count: 4 },
        work: 40
      }
    },
    {
      id: 'firstworks_quern_grinding/yellow_dye_5',
      json: {
        type: 'firstworks:quern_grinding',
        ingredient: { item: 'eternal_starlight:starlight_torchflower' },
        input_count: 1,
        result: { id: 'minecraft:yellow_dye', count: 4 },
        work: 40
      }
    },
    {
      id: 'firstworks_quern_grinding/magenta_dye_3',
      json: {
        type: 'firstworks:quern_grinding',
        ingredient: { item: 'goety:corpse_blossom' },
        input_count: 1,
        result: { id: 'minecraft:magenta_dye', count: 4 },
        work: 40
      }
    },
    {
      id: 'firstworks_quern_grinding/pink_dye_7',
      json: {
        type: 'firstworks:quern_grinding',
        ingredient: { item: 'natures_spirit:dwarf_blossoms' },
        input_count: 1,
        result: { id: 'minecraft:pink_dye', count: 4 },
        work: 40
      }
    },
    {
      id: 'firstworks_quern_grinding/yellow_dye_6',
      json: {
        type: 'firstworks:quern_grinding',
        ingredient: { item: 'natures_spirit:yellow_wildflower' },
        input_count: 1,
        result: { id: 'minecraft:yellow_dye', count: 4 },
        work: 40
      }
    },
    {
      id: 'firstworks_quern_grinding/red_dye_8',
      json: {
        type: 'firstworks:quern_grinding',
        ingredient: { item: 'natures_spirit:red_heather' },
        input_count: 1,
        result: { id: 'minecraft:red_dye', count: 4 },
        work: 40
      }
    },
    {
      id: 'firstworks_quern_grinding/pink_dye_8',
      json: {
        type: 'firstworks:quern_grinding',
        ingredient: { item: 'natures_spirit:snapdragon' },
        input_count: 1,
        result: { id: 'minecraft:pink_dye', count: 4 },
        work: 40
      }
    },
    {
      id: 'firstworks_quern_grinding/purple_dye_4',
      json: {
        type: 'firstworks:quern_grinding',
        ingredient: { item: 'natures_spirit:lavender' },
        input_count: 1,
        result: { id: 'minecraft:purple_dye', count: 4 },
        work: 40
      }
    },
    {
      id: 'firstworks_quern_grinding/magenta_dye_4',
      json: {
        type: 'firstworks:quern_grinding',
        ingredient: { item: 'natures_spirit:anemone' },
        input_count: 1,
        result: { id: 'minecraft:magenta_dye', count: 4 },
        work: 40
      }
    },
    {
      id: 'firstworks_quern_grinding/white_dye_2',
      json: {
        type: 'firstworks:quern_grinding',
        ingredient: { item: 'natures_spirit:gardenia' },
        input_count: 1,
        result: { id: 'minecraft:white_dye', count: 4 },
        work: 40
      }
    },
    {
      id: 'firstworks_quern_grinding/blue_dye_4',
      json: {
        type: 'firstworks:quern_grinding',
        ingredient: { item: 'natures_spirit:bluebell' },
        input_count: 1,
        result: { id: 'minecraft:blue_dye', count: 4 },
        work: 40
      }
    },
    {
      id: 'firstworks_quern_grinding/purple_dye_5',
      json: {
        type: 'firstworks:quern_grinding',
        ingredient: { item: 'natures_spirit:foxglove' },
        input_count: 1,
        result: { id: 'minecraft:purple_dye', count: 4 },
        work: 40
      }
    },
    {
      id: 'firstworks_quern_grinding/orange_dye_6',
      json: {
        type: 'firstworks:quern_grinding',
        ingredient: { item: 'natures_spirit:tiger_lily' },
        input_count: 1,
        result: { id: 'minecraft:orange_dye', count: 4 },
        work: 40
      }
    },
    {
      id: 'firstworks_quern_grinding/light_blue_dye_2',
      json: {
        type: 'firstworks:quern_grinding',
        ingredient: { item: 'natures_spirit:blue_iris' },
        input_count: 1,
        result: { id: 'minecraft:light_blue_dye', count: 4 },
        work: 40
      }
    },
    {
      id: 'firstworks_quern_grinding/orange_dye_7',
      json: {
        type: 'firstworks:quern_grinding',
        ingredient: { item: 'natures_spirit:marigold' },
        input_count: 1,
        result: { id: 'minecraft:orange_dye', count: 4 },
        work: 40
      }
    },
    {
      id: 'firstworks_quern_grinding/purple_dye_6',
      json: {
        type: 'firstworks:quern_grinding',
        ingredient: { item: 'natures_spirit:purple_heather' },
        input_count: 1,
        result: { id: 'minecraft:purple_dye', count: 4 },
        work: 40
      }
    },
    {
      id: 'firstworks_quern_grinding/pink_dye_9',
      json: {
        type: 'firstworks:quern_grinding',
        ingredient: { item: 'natures_spirit:bleeding_heart' },
        input_count: 1,
        result: { id: 'minecraft:pink_dye', count: 8 },
        work: 40
      }
    },
    {
      id: 'firstworks_quern_grinding/red_dye_9',
      json: {
        type: 'firstworks:quern_grinding',
        ingredient: { item: 'natures_spirit:hibiscus' },
        input_count: 1,
        result: { id: 'minecraft:red_dye', count: 4 },
        work: 40
      }
    },
    {
      id: 'firstworks_quern_grinding/white_dye_3',
      json: {
        type: 'firstworks:quern_grinding',
        ingredient: { item: 'natures_spirit:helvola_flower' },
        input_count: 1,
        result: { id: 'minecraft:white_dye', count: 4 },
        work: 40
      }
    },
    {
      id: 'firstworks_quern_grinding/blue_dye_5',
      json: {
        type: 'firstworks:quern_grinding',
        ingredient: { item: 'natures_spirit:blue_bulbs' },
        input_count: 1,
        result: { id: 'minecraft:blue_dye', count: 4 },
        work: 40
      }
    },
    {
      id: 'firstworks_quern_grinding/red_dye_10',
      json: {
        type: 'firstworks:quern_grinding',
        ingredient: { item: 'natures_spirit:ruby_blossoms' },
        input_count: 1,
        result: { id: 'minecraft:red_dye', count: 4 },
        work: 40
      }
    },
    {
      id: 'firstworks_quern_grinding/purple_dye_7',
      json: {
        type: 'firstworks:quern_grinding',
        ingredient: { item: 'natures_spirit:purple_wildflower' },
        input_count: 1,
        result: { id: 'minecraft:purple_dye', count: 4 },
        work: 40
      }
    },
    {
      id: 'firstworks_quern_grinding/red_dye_11',
      json: {
        type: 'firstworks:quern_grinding',
        ingredient: { item: 'natures_spirit:carnation' },
        input_count: 1,
        result: { id: 'minecraft:red_dye', count: 8 },
        work: 40
      }
    },
    {
      id: 'firstworks_quern_grinding/black_dye_2',
      json: {
        type: 'firstworks:quern_grinding',
        ingredient: { item: 'natures_spirit:black_iris' },
        input_count: 1,
        result: { id: 'minecraft:black_dye', count: 4 },
        work: 40
      }
    },
    {
      id: 'firstworks_quern_grinding/pink_dye_10',
      json: {
        type: 'firstworks:quern_grinding',
        ingredient: { item: 'natures_spirit:protea' },
        input_count: 1,
        result: { id: 'minecraft:pink_dye', count: 4 },
        work: 40
      }
    },
    {
      id: 'firstworks_quern_grinding/orange_dye_8',
      json: {
        type: 'firstworks:quern_grinding',
        ingredient: { item: 'natures_spirit:begonia' },
        input_count: 1,
        result: { id: 'minecraft:orange_dye', count: 4 },
        work: 40
      }
    },
    {
      id: 'firstworks_quern_grinding/white_dye_4',
      json: {
        type: 'firstworks:quern_grinding',
        ingredient: { item: 'natures_spirit:white_heather' },
        input_count: 1,
        result: { id: 'minecraft:white_dye', count: 4 },
        work: 40
      }
    },
    {
      id: 'firstworks_quern_grinding/pink_dye_11',
      json: {
        type: 'firstworks:quern_grinding',
        ingredient: { item: 'natures_spirit:lotus_flower' },
        input_count: 1,
        result: { id: 'minecraft:pink_dye', count: 4 },
        work: 40
      }
    },
    {
      id: 'firstworks_quern_grinding/pink_dye_12',
      json: {
        type: 'firstworks:quern_grinding',
        ingredient: { item: 'undergarden:amorous_bristle' },
        input_count: 1,
        result: { id: 'minecraft:pink_dye', count: 1 },
        work: 40
      }
    },
    {
      id: 'firstworks_quern_grinding/light_blue_dye_3',
      json: {
        type: 'firstworks:quern_grinding',
        ingredient: { item: 'undergarden:miserabell' },
        input_count: 1,
        result: { id: 'minecraft:light_blue_dye', count: 4 },
        work: 40
      }
    },
    {
      id: 'firstworks_quern_grinding/yellow_dye_7',
      json: {
        type: 'firstworks:quern_grinding',
        ingredient: { item: 'undergarden:butterbunch' },
        input_count: 1,
        result: { id: 'minecraft:yellow_dye', count: 4 },
        work: 40
      }
    },
    {
      id: 'firstworks_quern_grinding/red_dye_12',
      json: {
        type: 'firstworks:quern_grinding',
        ingredient: { item: 'twilightforest:thorn_rose' },
        input_count: 1,
        result: { id: 'minecraft:red_dye', count: 4 },
        work: 40
      }
    },
    {
      id: 'horsepowered_grinding/redstone',
      json: {
        type: 'horsepowered:grinding',
        ingredient: { tag: 'c:raw_materials/cinnabar' },
        result: { id: 'minecraft:redstone', count: 4 },
        time: 8,
        tier: 'horse_only'
      }
    },
    {
      id: 'horsepowered_grinding/bone_meal',
      json: {
        type: 'horsepowered:grinding',
        ingredient: [
          { item: 'cataclysm:koboleton_bone' },
          { item: 'born_in_chaos_v1:fused_bone' },
          { item: 'bhc:wither_bone' },
          { item: 'undergarden:brute_tusk' },
          { item: 'minecraft:bone' },
          { item: 'born_in_chaos_v1:shattered_skull' },
          { item: 'born_in_chaos_v1:nightmare_stalker_skull' }
        ],
        result: { id: 'minecraft:bone_meal', count: 3 },
        time: 8,
        tier: 'horse_only'
      }
    },
    {
      id: 'horsepowered_grinding/sand',
      json: {
        type: 'horsepowered:grinding',
        ingredient: { item: 'minecraft:gravel' },
        result: { id: 'minecraft:sand', count: 1 },
        time: 8,
        tier: 'horse_only'
      }
    },
    {
      id: 'horsepowered_grinding/green_dye',
      json: {
        type: 'horsepowered:grinding',
        ingredient: { item: 'minecraft:cactus' },
        result: { id: 'minecraft:green_dye', count: 1 },
        time: 8,
        tier: 'horse_only'
      }
    },
    {
      id: 'horsepowered_grinding/black_dye',
      json: {
        type: 'horsepowered:grinding',
        ingredient: { item: 'minecraft:wither_rose' },
        result: { id: 'minecraft:black_dye', count: 1 },
        time: 8,
        tier: 'horse_only'
      }
    },
    {
      id: 'horsepowered_grinding/blue_dye',
      json: {
        type: 'horsepowered:grinding',
        ingredient: { item: 'minecraft:cornflower' },
        result: { id: 'minecraft:blue_dye', count: 1 },
        time: 8,
        tier: 'horse_only'
      }
    },
    {
      id: 'horsepowered_grinding/cyan_dye',
      json: {
        type: 'horsepowered:grinding',
        ingredient: { item: 'minecraft:pitcher_plant' },
        result: { id: 'minecraft:cyan_dye', count: 2 },
        time: 8,
        tier: 'horse_only'
      }
    },
    {
      id: 'horsepowered_grinding/light_blue_dye',
      json: {
        type: 'horsepowered:grinding',
        ingredient: { item: 'minecraft:blue_orchid' },
        result: { id: 'minecraft:light_blue_dye', count: 1 },
        time: 8,
        tier: 'horse_only'
      }
    },
    {
      id: 'horsepowered_grinding/light_gray_dye',
      json: {
        type: 'horsepowered:grinding',
        ingredient: { item: 'minecraft:azure_bluet' },
        result: { id: 'minecraft:light_gray_dye', count: 1 },
        time: 8,
        tier: 'horse_only'
      }
    },
    {
      id: 'horsepowered_grinding/light_gray_dye_2',
      json: {
        type: 'horsepowered:grinding',
        ingredient: { item: 'minecraft:oxeye_daisy' },
        result: { id: 'minecraft:light_gray_dye', count: 1 },
        time: 8,
        tier: 'horse_only'
      }
    },
    {
      id: 'horsepowered_grinding/light_gray_dye_3',
      json: {
        type: 'horsepowered:grinding',
        ingredient: { item: 'minecraft:white_tulip' },
        result: { id: 'minecraft:light_gray_dye', count: 1 },
        time: 8,
        tier: 'horse_only'
      }
    },
    {
      id: 'horsepowered_grinding/magenta_dye',
      json: {
        type: 'horsepowered:grinding',
        ingredient: { item: 'minecraft:allium' },
        result: { id: 'minecraft:magenta_dye', count: 1 },
        time: 8,
        tier: 'horse_only'
      }
    },
    {
      id: 'horsepowered_grinding/magenta_dye_2',
      json: {
        type: 'horsepowered:grinding',
        ingredient: { item: 'minecraft:lilac' },
        result: { id: 'minecraft:magenta_dye', count: 2 },
        time: 8,
        tier: 'horse_only'
      }
    },
    {
      id: 'horsepowered_grinding/orange_dye',
      json: {
        type: 'horsepowered:grinding',
        ingredient: { item: 'minecraft:orange_tulip' },
        result: { id: 'minecraft:orange_dye', count: 1 },
        time: 8,
        tier: 'horse_only'
      }
    },
    {
      id: 'horsepowered_grinding/orange_dye_2',
      json: {
        type: 'horsepowered:grinding',
        ingredient: { item: 'minecraft:torchflower' },
        result: { id: 'minecraft:orange_dye', count: 1 },
        time: 8,
        tier: 'horse_only'
      }
    },
    {
      id: 'horsepowered_grinding/pink_dye',
      json: {
        type: 'horsepowered:grinding',
        ingredient: { item: 'minecraft:peony' },
        result: { id: 'minecraft:pink_dye', count: 2 },
        time: 8,
        tier: 'horse_only'
      }
    },
    {
      id: 'horsepowered_grinding/pink_dye_2',
      json: {
        type: 'horsepowered:grinding',
        ingredient: { item: 'minecraft:pink_petals' },
        result: { id: 'minecraft:pink_dye', count: 1 },
        time: 8,
        tier: 'horse_only'
      }
    },
    {
      id: 'horsepowered_grinding/pink_dye_3',
      json: {
        type: 'horsepowered:grinding',
        ingredient: { item: 'minecraft:pink_tulip' },
        result: { id: 'minecraft:pink_dye', count: 1 },
        time: 8,
        tier: 'horse_only'
      }
    },
    {
      id: 'horsepowered_grinding/red_dye',
      json: {
        type: 'horsepowered:grinding',
        ingredient: { item: 'minecraft:poppy' },
        result: { id: 'minecraft:red_dye', count: 1 },
        time: 8,
        tier: 'horse_only'
      }
    },
    {
      id: 'horsepowered_grinding/red_dye_2',
      json: {
        type: 'horsepowered:grinding',
        ingredient: { item: 'minecraft:rose_bush' },
        result: { id: 'minecraft:red_dye', count: 2 },
        time: 8,
        tier: 'horse_only'
      }
    },
    {
      id: 'horsepowered_grinding/red_dye_3',
      json: {
        type: 'horsepowered:grinding',
        ingredient: { item: 'minecraft:red_tulip' },
        result: { id: 'minecraft:red_dye', count: 1 },
        time: 8,
        tier: 'horse_only'
      }
    },
    {
      id: 'horsepowered_grinding/white_dye',
      json: {
        type: 'horsepowered:grinding',
        ingredient: { item: 'minecraft:lily_of_the_valley' },
        result: { id: 'minecraft:white_dye', count: 1 },
        time: 8,
        tier: 'horse_only'
      }
    },
    {
      id: 'horsepowered_grinding/yellow_dye',
      json: {
        type: 'horsepowered:grinding',
        ingredient: { item: 'minecraft:dandelion' },
        result: { id: 'minecraft:yellow_dye', count: 1 },
        time: 8,
        tier: 'horse_only'
      }
    },
    {
      id: 'horsepowered_grinding/yellow_dye_2',
      json: {
        type: 'horsepowered:grinding',
        ingredient: { item: 'minecraft:sunflower' },
        result: { id: 'minecraft:yellow_dye', count: 2 },
        time: 8,
        tier: 'horse_only'
      }
    },
    {
      id: 'horsepowered_grinding/blue_dye_2',
      json: {
        type: 'horsepowered:grinding',
        ingredient: { item: 'eternal_starlight:blue_crystalfleur' },
        result: { id: 'minecraft:blue_dye', count: 1 },
        time: 8,
        tier: 'horse_only'
      }
    },
    {
      id: 'horsepowered_grinding/blue_dye_3',
      json: {
        type: 'horsepowered:grinding',
        ingredient: { item: 'eternal_starlight:starlight_flower' },
        result: { id: 'minecraft:blue_dye', count: 1 },
        time: 8,
        tier: 'horse_only'
      }
    },
    {
      id: 'horsepowered_grinding/brown_dye',
      json: {
        type: 'horsepowered:grinding',
        ingredient: { item: 'eternal_starlight:conebloom' },
        result: { id: 'minecraft:brown_dye', count: 1 },
        time: 8,
        tier: 'horse_only'
      }
    },
    {
      id: 'horsepowered_grinding/green_dye_2',
      json: {
        type: 'horsepowered:grinding',
        ingredient: { item: 'eternal_starlight:swamp_rose' },
        result: { id: 'minecraft:green_dye', count: 1 },
        time: 8,
        tier: 'horse_only'
      }
    },
    {
      id: 'horsepowered_grinding/orange_dye_3',
      json: {
        type: 'horsepowered:grinding',
        ingredient: { item: 'eternal_starlight:orange_scarlet_bud' },
        result: { id: 'minecraft:orange_dye', count: 1 },
        time: 8,
        tier: 'horse_only'
      }
    },
    {
      id: 'horsepowered_grinding/orange_dye_4',
      json: {
        type: 'horsepowered:grinding',
        ingredient: { item: 'eternal_starlight:sunset_thornbloom' },
        result: { id: 'minecraft:orange_dye', count: 1 },
        time: 8,
        tier: 'horse_only'
      }
    },
    {
      id: 'horsepowered_grinding/orange_dye_5',
      json: {
        type: 'horsepowered:grinding',
        ingredient: { item: 'eternal_starlight:withered_starlight_flower' },
        result: { id: 'minecraft:orange_dye', count: 1 },
        time: 8,
        tier: 'horse_only'
      }
    },
    {
      id: 'horsepowered_grinding/pink_dye_4',
      json: {
        type: 'horsepowered:grinding',
        ingredient: { item: 'eternal_starlight:pink_rose' },
        result: { id: 'minecraft:pink_dye', count: 1 },
        time: 8,
        tier: 'horse_only'
      }
    },
    {
      id: 'horsepowered_grinding/pink_dye_5',
      json: {
        type: 'horsepowered:grinding',
        ingredient: { item: 'eternal_starlight:pink_rose_bush' },
        result: { id: 'minecraft:pink_dye', count: 1 },
        time: 8,
        tier: 'horse_only'
      }
    },
    {
      id: 'horsepowered_grinding/pink_dye_6',
      json: {
        type: 'horsepowered:grinding',
        ingredient: { item: 'eternal_starlight:whisperbloom' },
        result: { id: 'minecraft:pink_dye', count: 1 },
        time: 8,
        tier: 'horse_only'
      }
    },
    {
      id: 'horsepowered_grinding/purple_dye',
      json: {
        type: 'horsepowered:grinding',
        ingredient: { item: 'eternal_starlight:desert_amethysia' },
        result: { id: 'minecraft:purple_dye', count: 1 },
        time: 8,
        tier: 'horse_only'
      }
    },
    {
      id: 'horsepowered_grinding/purple_dye_2',
      json: {
        type: 'horsepowered:grinding',
        ingredient: { item: 'eternal_starlight:purple_scarlet_bud' },
        result: { id: 'minecraft:purple_dye', count: 1 },
        time: 8,
        tier: 'horse_only'
      }
    },
    {
      id: 'horsepowered_grinding/purple_dye_3',
      json: {
        type: 'horsepowered:grinding',
        ingredient: { item: 'eternal_starlight:withered_desert_amethysia' },
        result: { id: 'minecraft:purple_dye', count: 1 },
        time: 8,
        tier: 'horse_only'
      }
    },
    {
      id: 'horsepowered_grinding/red_dye_4',
      json: {
        type: 'horsepowered:grinding',
        ingredient: { item: 'eternal_starlight:fire_orchid' },
        result: { id: 'minecraft:red_dye', count: 1 },
        time: 8,
        tier: 'horse_only'
      }
    },
    {
      id: 'horsepowered_grinding/red_dye_5',
      json: {
        type: 'horsepowered:grinding',
        ingredient: { item: 'eternal_starlight:red_crystalfleur' },
        result: { id: 'minecraft:red_dye', count: 1 },
        time: 8,
        tier: 'horse_only'
      }
    },
    {
      id: 'horsepowered_grinding/red_dye_6',
      json: {
        type: 'horsepowered:grinding',
        ingredient: { item: 'eternal_starlight:red_scarlet_bud' },
        result: { id: 'minecraft:red_dye', count: 1 },
        time: 8,
        tier: 'horse_only'
      }
    },
    {
      id: 'horsepowered_grinding/red_dye_7',
      json: {
        type: 'horsepowered:grinding',
        ingredient: { item: 'eternal_starlight:red_velvetumoss_flower' },
        result: { id: 'minecraft:red_dye', count: 1 },
        time: 8,
        tier: 'horse_only'
      }
    },
    {
      id: 'horsepowered_grinding/yellow_dye_3',
      json: {
        type: 'horsepowered:grinding',
        ingredient: { item: 'eternal_starlight:aureate_flower' },
        result: { id: 'minecraft:yellow_dye', count: 1 },
        time: 8,
        tier: 'horse_only'
      }
    },
    {
      id: 'horsepowered_grinding/yellow_dye_4',
      json: {
        type: 'horsepowered:grinding',
        ingredient: { item: 'eternal_starlight:sacred_starlight_flower' },
        result: { id: 'minecraft:yellow_dye', count: 1 },
        time: 8,
        tier: 'horse_only'
      }
    },
    {
      id: 'horsepowered_grinding/yellow_dye_5',
      json: {
        type: 'horsepowered:grinding',
        ingredient: { item: 'eternal_starlight:starlight_torchflower' },
        result: { id: 'minecraft:yellow_dye', count: 1 },
        time: 8,
        tier: 'horse_only'
      }
    },
    {
      id: 'horsepowered_grinding/magenta_dye_3',
      json: {
        type: 'horsepowered:grinding',
        ingredient: { item: 'goety:corpse_blossom' },
        result: { id: 'minecraft:magenta_dye', count: 2 },
        time: 8,
        tier: 'horse_only'
      }
    },
    {
      id: 'horsepowered_grinding/pink_dye_7',
      json: {
        type: 'horsepowered:grinding',
        ingredient: { item: 'natures_spirit:dwarf_blossoms' },
        result: { id: 'minecraft:pink_dye', count: 1 },
        time: 8,
        tier: 'horse_only'
      }
    },
    {
      id: 'horsepowered_grinding/yellow_dye_6',
      json: {
        type: 'horsepowered:grinding',
        ingredient: { item: 'natures_spirit:yellow_wildflower' },
        result: { id: 'minecraft:yellow_dye', count: 2 },
        time: 8,
        tier: 'horse_only'
      }
    },
    {
      id: 'horsepowered_grinding/red_dye_8',
      json: {
        type: 'horsepowered:grinding',
        ingredient: { item: 'natures_spirit:red_heather' },
        result: { id: 'minecraft:red_dye', count: 2 },
        time: 8,
        tier: 'horse_only'
      }
    },
    {
      id: 'horsepowered_grinding/pink_dye_8',
      json: {
        type: 'horsepowered:grinding',
        ingredient: { item: 'natures_spirit:snapdragon' },
        result: { id: 'minecraft:pink_dye', count: 2 },
        time: 8,
        tier: 'horse_only'
      }
    },
    {
      id: 'horsepowered_grinding/purple_dye_4',
      json: {
        type: 'horsepowered:grinding',
        ingredient: { item: 'natures_spirit:lavender' },
        result: { id: 'minecraft:purple_dye', count: 4 },
        time: 8,
        tier: 'horse_only'
      }
    },
    {
      id: 'horsepowered_grinding/magenta_dye_4',
      json: {
        type: 'horsepowered:grinding',
        ingredient: { item: 'natures_spirit:anemone' },
        result: { id: 'minecraft:magenta_dye', count: 1 },
        time: 8,
        tier: 'horse_only'
      }
    },
    {
      id: 'horsepowered_grinding/white_dye_2',
      json: {
        type: 'horsepowered:grinding',
        ingredient: { item: 'natures_spirit:gardenia' },
        result: { id: 'minecraft:white_dye', count: 2 },
        time: 8,
        tier: 'horse_only'
      }
    },
    {
      id: 'horsepowered_grinding/blue_dye_4',
      json: {
        type: 'horsepowered:grinding',
        ingredient: { item: 'natures_spirit:bluebell' },
        result: { id: 'minecraft:blue_dye', count: 2 },
        time: 8,
        tier: 'horse_only'
      }
    },
    {
      id: 'horsepowered_grinding/purple_dye_5',
      json: {
        type: 'horsepowered:grinding',
        ingredient: { item: 'natures_spirit:foxglove' },
        result: { id: 'minecraft:purple_dye', count: 2 },
        time: 8,
        tier: 'horse_only'
      }
    },
    {
      id: 'horsepowered_grinding/orange_dye_6',
      json: {
        type: 'horsepowered:grinding',
        ingredient: { item: 'natures_spirit:tiger_lily' },
        result: { id: 'minecraft:orange_dye', count: 2 },
        time: 8,
        tier: 'horse_only'
      }
    },
    {
      id: 'horsepowered_grinding/light_blue_dye_2',
      json: {
        type: 'horsepowered:grinding',
        ingredient: { item: 'natures_spirit:blue_iris' },
        result: { id: 'minecraft:light_blue_dye', count: 1 },
        time: 8,
        tier: 'horse_only'
      }
    },
    {
      id: 'horsepowered_grinding/orange_dye_7',
      json: {
        type: 'horsepowered:grinding',
        ingredient: { item: 'natures_spirit:marigold' },
        result: { id: 'minecraft:orange_dye', count: 2 },
        time: 8,
        tier: 'horse_only'
      }
    },
    {
      id: 'horsepowered_grinding/purple_dye_6',
      json: {
        type: 'horsepowered:grinding',
        ingredient: { item: 'natures_spirit:purple_heather' },
        result: { id: 'minecraft:purple_dye', count: 2 },
        time: 8,
        tier: 'horse_only'
      }
    },
    {
      id: 'horsepowered_grinding/pink_dye_9',
      json: {
        type: 'horsepowered:grinding',
        ingredient: { item: 'natures_spirit:bleeding_heart' },
        result: { id: 'minecraft:pink_dye', count: 4 },
        time: 8,
        tier: 'horse_only'
      }
    },
    {
      id: 'horsepowered_grinding/red_dye_9',
      json: {
        type: 'horsepowered:grinding',
        ingredient: { item: 'natures_spirit:hibiscus' },
        result: { id: 'minecraft:red_dye', count: 1 },
        time: 8,
        tier: 'horse_only'
      }
    },
    {
      id: 'horsepowered_grinding/white_dye_3',
      json: {
        type: 'horsepowered:grinding',
        ingredient: { item: 'natures_spirit:helvola_flower' },
        result: { id: 'minecraft:white_dye', count: 1 },
        time: 8,
        tier: 'horse_only'
      }
    },
    {
      id: 'horsepowered_grinding/blue_dye_5',
      json: {
        type: 'horsepowered:grinding',
        ingredient: { item: 'natures_spirit:blue_bulbs' },
        result: { id: 'minecraft:blue_dye', count: 4 },
        time: 8,
        tier: 'horse_only'
      }
    },
    {
      id: 'horsepowered_grinding/red_dye_10',
      json: {
        type: 'horsepowered:grinding',
        ingredient: { item: 'natures_spirit:ruby_blossoms' },
        result: { id: 'minecraft:red_dye', count: 2 },
        time: 8,
        tier: 'horse_only'
      }
    },
    {
      id: 'horsepowered_grinding/purple_dye_7',
      json: {
        type: 'horsepowered:grinding',
        ingredient: { item: 'natures_spirit:purple_wildflower' },
        result: { id: 'minecraft:purple_dye', count: 2 },
        time: 8,
        tier: 'horse_only'
      }
    },
    {
      id: 'horsepowered_grinding/red_dye_11',
      json: {
        type: 'horsepowered:grinding',
        ingredient: { item: 'natures_spirit:carnation' },
        result: { id: 'minecraft:red_dye', count: 4 },
        time: 8,
        tier: 'horse_only'
      }
    },
    {
      id: 'horsepowered_grinding/black_dye_2',
      json: {
        type: 'horsepowered:grinding',
        ingredient: { item: 'natures_spirit:black_iris' },
        result: { id: 'minecraft:black_dye', count: 1 },
        time: 8,
        tier: 'horse_only'
      }
    },
    {
      id: 'horsepowered_grinding/pink_dye_10',
      json: {
        type: 'horsepowered:grinding',
        ingredient: { item: 'natures_spirit:protea' },
        result: { id: 'minecraft:pink_dye', count: 1 },
        time: 8,
        tier: 'horse_only'
      }
    },
    {
      id: 'horsepowered_grinding/orange_dye_8',
      json: {
        type: 'horsepowered:grinding',
        ingredient: { item: 'natures_spirit:begonia' },
        result: { id: 'minecraft:orange_dye', count: 2 },
        time: 8,
        tier: 'horse_only'
      }
    },
    {
      id: 'horsepowered_grinding/white_dye_4',
      json: {
        type: 'horsepowered:grinding',
        ingredient: { item: 'natures_spirit:white_heather' },
        result: { id: 'minecraft:white_dye', count: 2 },
        time: 8,
        tier: 'horse_only'
      }
    },
    {
      id: 'horsepowered_grinding/pink_dye_11',
      json: {
        type: 'horsepowered:grinding',
        ingredient: { item: 'natures_spirit:lotus_flower' },
        result: { id: 'minecraft:pink_dye', count: 1 },
        time: 8,
        tier: 'horse_only'
      }
    },
    {
      id: 'horsepowered_grinding/pink_dye_12',
      json: {
        type: 'horsepowered:grinding',
        ingredient: { item: 'undergarden:amorous_bristle' },
        result: { id: 'minecraft:pink_dye', count: 1 },
        time: 8,
        tier: 'horse_only'
      }
    },
    {
      id: 'horsepowered_grinding/light_blue_dye_3',
      json: {
        type: 'horsepowered:grinding',
        ingredient: { item: 'undergarden:miserabell' },
        result: { id: 'minecraft:light_blue_dye', count: 1 },
        time: 8,
        tier: 'horse_only'
      }
    },
    {
      id: 'horsepowered_grinding/yellow_dye_7',
      json: {
        type: 'horsepowered:grinding',
        ingredient: { item: 'undergarden:butterbunch' },
        result: { id: 'minecraft:yellow_dye', count: 1 },
        time: 8,
        tier: 'horse_only'
      }
    },
    {
      id: 'horsepowered_grinding/red_dye_12',
      json: {
        type: 'horsepowered:grinding',
        ingredient: { item: 'twilightforest:thorn_rose' },
        result: { id: 'minecraft:red_dye', count: 1 },
        time: 8,
        tier: 'horse_only'
      }
    },
    {
      id: 'horsepowered_grinding/gravel',
      json: {
        type: 'horsepowered:grinding',
        ingredient: { item: 'minecraft:cobblestone' },
        result: { id: 'minecraft:gravel', count: 1 },
        time: 8,
        tier: 'horse_only'
      }
    },
    {
      id: 'overgeared_forging/iron_helmet',
      json: {
        type: 'overgeared:forging',
        category: 'ARMORS',
        hammering: 3,
        has_polishing: false,
        need_quenching: false,
        key: { A: { item: 'overgeared:heated_iron_ingot' } },
        pattern: ['AAA', 'A A'],
        result: { id: 'minecraft:iron_helmet', count: 1 },
        show_notification: false,
        tier: 'iron'
      }
    },
    {
      id: 'overgeared_forging/iron_chestplate',
      json: {
        type: 'overgeared:forging',
        category: 'ARMORS',
        hammering: 5,
        has_polishing: false,
        need_quenching: false,
        key: { A: { item: 'overgeared:heated_iron_ingot' } },
        pattern: ['A A', 'AAA', 'AAA'],
        result: { id: 'minecraft:iron_chestplate', count: 1 },
        show_notification: false,
        tier: 'iron'
      }
    },
    {
      id: 'overgeared_forging/iron_leggings',
      json: {
        type: 'overgeared:forging',
        category: 'ARMORS',
        hammering: 4,
        has_polishing: false,
        need_quenching: false,
        key: { A: { item: 'overgeared:heated_iron_ingot' } },
        pattern: ['AAA', 'A A', 'A A'],
        result: { id: 'minecraft:iron_leggings', count: 1 },
        show_notification: false,
        tier: 'iron'
      }
    },
    {
      id: 'overgeared_forging/iron_boots',
      json: {
        type: 'overgeared:forging',
        category: 'ARMORS',
        hammering: 3,
        has_polishing: false,
        need_quenching: false,
        key: { A: { item: 'overgeared:heated_iron_ingot' } },
        pattern: ['A A', 'A A'],
        result: { id: 'minecraft:iron_boots', count: 1 },
        show_notification: false,
        tier: 'iron'
      }
    },
    {
      id: 'mazusfurnaces_recycling/copper_ingot',
      json: {
        type: 'mazusfurnaces:recycling',
        furnace: 'bloomery',
        pieces: [
          { ingredient: { item: 'overgeared:copper_pickaxe' }, units: 27 },
          { ingredient: { item: 'overgeared:copper_axe' }, units: 27 },
          { ingredient: { item: 'overgeared:copper_sword' }, units: 18 },
          { ingredient: { item: 'overgeared:copper_hoe' }, units: 18 },
          { ingredient: { item: 'overgeared:copper_shovel' }, units: 9 },
          { ingredient: { item: 'overgeared:copper_pickaxe_head' }, units: 27 },
          { ingredient: { item: 'overgeared:copper_axe_head' }, units: 27 },
          { ingredient: { item: 'overgeared:copper_sword_blade' }, units: 18 },
          { ingredient: { item: 'overgeared:copper_hoe_head' }, units: 18 },
          { ingredient: { item: 'overgeared:copper_shovel_head' }, units: 9 },
          { ingredient: { item: 'overgeared:copper_helmet' }, units: 45 },
          { ingredient: { item: 'overgeared:copper_chestplate' }, units: 72 },
          { ingredient: { item: 'overgeared:copper_leggings' }, units: 63 },
          { ingredient: { item: 'overgeared:copper_boots' }, units: 36 },
          { ingredient: { item: 'overgeared:copper_hammer_head' }, units: 18 },
          {
            ingredient: { item: 'overgeared:copper_smithing_hammer' },
            units: 18
          },
          { ingredient: { item: 'overgeared:iron_tong' }, units: 36 },
          { ingredient: { item: 'ytech:copper_knife' }, units: 9 },
          { ingredient: { item: 'ytech:copper_shears' }, units: 18 }
        ],
        ingot: { id: 'minecraft:copper_ingot' },
        nugget: { id: 'emendatusenigmatica:copper_nugget' },
        experience: 0.1,
        cookingtime: 240,
        min_temperature: 1085
      }
    },
    {
      id: 'mazusfurnaces_recycling/copper_ingot_2',
      json: {
        type: 'mazusfurnaces:recycling',
        furnace: 'iron_furnace',
        pieces: [
          { ingredient: { item: 'overgeared:copper_pickaxe' }, units: 27 },
          { ingredient: { item: 'overgeared:copper_axe' }, units: 27 },
          { ingredient: { item: 'overgeared:copper_sword' }, units: 18 },
          { ingredient: { item: 'overgeared:copper_hoe' }, units: 18 },
          { ingredient: { item: 'overgeared:copper_shovel' }, units: 9 },
          { ingredient: { item: 'overgeared:copper_pickaxe_head' }, units: 27 },
          { ingredient: { item: 'overgeared:copper_axe_head' }, units: 27 },
          { ingredient: { item: 'overgeared:copper_sword_blade' }, units: 18 },
          { ingredient: { item: 'overgeared:copper_hoe_head' }, units: 18 },
          { ingredient: { item: 'overgeared:copper_shovel_head' }, units: 9 },
          { ingredient: { item: 'overgeared:copper_helmet' }, units: 45 },
          { ingredient: { item: 'overgeared:copper_chestplate' }, units: 72 },
          { ingredient: { item: 'overgeared:copper_leggings' }, units: 63 },
          { ingredient: { item: 'overgeared:copper_boots' }, units: 36 },
          { ingredient: { item: 'overgeared:copper_hammer_head' }, units: 18 },
          {
            ingredient: { item: 'overgeared:copper_smithing_hammer' },
            units: 18
          },
          { ingredient: { item: 'ytech:copper_knife' }, units: 9 },
          { ingredient: { item: 'ytech:copper_shears' }, units: 18 }
        ],
        ingot: { id: 'minecraft:copper_ingot' },
        nugget: { id: 'emendatusenigmatica:copper_nugget' },
        experience: 0.1,
        cookingtime: 360,
        min_temperature: 1085
      }
    },
    {
      id: 'mazusfurnaces_recycling/gold_ingot',
      json: {
        type: 'mazusfurnaces:recycling',
        furnace: 'bloomery',
        pieces: [
          { ingredient: { item: 'minecraft:golden_helmet' }, units: 45 },
          { ingredient: { item: 'minecraft:golden_chestplate' }, units: 72 },
          { ingredient: { item: 'minecraft:golden_leggings' }, units: 63 },
          { ingredient: { item: 'minecraft:golden_boots' }, units: 36 },
          { ingredient: { item: 'minecraft:golden_horse_armor' }, units: 63 }
        ],
        ingot: { id: 'minecraft:gold_ingot' },
        nugget: { id: 'minecraft:gold_nugget' },
        experience: 0.1,
        cookingtime: 240,
        min_temperature: 1085
      }
    },
    {
      id: 'mazusfurnaces_recycling/gold_ingot_2',
      json: {
        type: 'mazusfurnaces:recycling',
        furnace: 'iron_furnace',
        pieces: [
          { ingredient: { item: 'minecraft:golden_helmet' }, units: 45 },
          { ingredient: { item: 'minecraft:golden_chestplate' }, units: 72 },
          { ingredient: { item: 'minecraft:golden_leggings' }, units: 63 },
          { ingredient: { item: 'minecraft:golden_boots' }, units: 36 },
          { ingredient: { item: 'minecraft:golden_horse_armor' }, units: 63 }
        ],
        ingot: { id: 'minecraft:gold_ingot' },
        nugget: { id: 'minecraft:gold_nugget' },
        experience: 0.1,
        cookingtime: 360,
        min_temperature: 1085
      }
    },
    {
      id: 'mazusfurnaces_recycling/iron_ingot',
      json: {
        type: 'mazusfurnaces:recycling',
        furnace: 'iron_furnace',
        pieces: [
          { ingredient: { item: 'minecraft:iron_pickaxe' }, units: 27 },
          { ingredient: { item: 'minecraft:iron_axe' }, units: 27 },
          { ingredient: { item: 'minecraft:iron_sword' }, units: 18 },
          { ingredient: { item: 'minecraft:iron_hoe' }, units: 18 },
          { ingredient: { item: 'minecraft:iron_shovel' }, units: 9 },
          { ingredient: { item: 'overgeared:iron_pickaxe_head' }, units: 27 },
          { ingredient: { item: 'overgeared:iron_axe_head' }, units: 27 },
          { ingredient: { item: 'overgeared:iron_sword_blade' }, units: 18 },
          { ingredient: { item: 'overgeared:iron_hoe_head' }, units: 18 },
          { ingredient: { item: 'overgeared:iron_shovel_head' }, units: 9 },
          { ingredient: { item: 'minecraft:iron_helmet' }, units: 45 },
          { ingredient: { item: 'minecraft:iron_chestplate' }, units: 72 },
          { ingredient: { item: 'minecraft:iron_leggings' }, units: 63 },
          { ingredient: { item: 'minecraft:iron_boots' }, units: 36 },
          { ingredient: { item: 'minecraft:iron_horse_armor' }, units: 63 },
          { ingredient: { item: 'minecraft:shears' }, units: 72 },
          { ingredient: { item: 'minecraft:flint_and_steel' }, units: 9 }
        ],
        ingot: { id: 'minecraft:iron_ingot' },
        nugget: { id: 'minecraft:iron_nugget' },
        experience: 0.1,
        cookingtime: 360,
        min_temperature: 1450
      }
    },
    {
      id: 'mazusfurnaces_bloomery/charcoal',
      json: {
        type: 'mazusfurnaces:bloomery',
        ingredients: [
          { ingredient: [{ tag: 'minecraft:logs_that_burn' }], count: 1 }
        ],
        result: { id: 'minecraft:charcoal', count: 1 },
        experience: 0.7,
        cookingtime: 600,
        min_temperature: 1085
      }
    },
    {
      id: 'mazusfurnaces_iron_furnace/charcoal',
      json: {
        type: 'mazusfurnaces:iron_furnace',
        ingredients: [
          { ingredient: [{ tag: 'minecraft:logs_that_burn' }], count: 1 }
        ],
        result: { id: 'minecraft:charcoal', count: 1 },
        experience: 0.7,
        cookingtime: 400,
        min_temperature: 1085
      }
    },
    {
      id: 'mazusfurnaces_kiln/dried_kelp',
      json: {
        type: 'mazusfurnaces:kiln',
        kiln: 'clay_kiln',
        category: 'food',
        ingredient: { item: 'eternal_starlight:spiral_kelp' },
        result: { count: 1, id: 'minecraft:dried_kelp' },
        experience: 0.1,
        cookingtime: 300,
        min_temperature: 600
      }
    },
    {
      id: 'mazusfurnaces_kiln/bread',
      json: {
        type: 'mazusfurnaces:kiln',
        kiln: 'clay_kiln',
        category: 'food',
        ingredient: { tag: 'c:doughs/wheat' },
        result: { id: 'minecraft:bread' },
        experience: 0.35,
        cookingtime: 300,
        min_temperature: 600
      }
    },
    {
      id: 'mazusfurnaces_kiln/dried_kelp_2',
      json: {
        type: 'mazusfurnaces:kiln',
        kiln: 'clay_kiln',
        category: 'food',
        ingredient: { item: 'undergarden:glitterkelp' },
        result: { count: 1, id: 'minecraft:dried_kelp' },
        experience: 0.1,
        cookingtime: 300,
        min_temperature: 600
      }
    },
    {
      id: 'mazusfurnaces_kiln/baked_potato',
      json: {
        type: 'mazusfurnaces:kiln',
        kiln: 'clay_kiln',
        category: 'food',
        ingredient: { item: 'minecraft:potato' },
        result: { id: 'minecraft:baked_potato' },
        experience: 0.35,
        cookingtime: 300,
        min_temperature: 600
      }
    },
    {
      id: 'mazusfurnaces_kiln/cooked_beef',
      json: {
        type: 'mazusfurnaces:kiln',
        kiln: 'clay_kiln',
        category: 'food',
        ingredient: { item: 'minecraft:beef' },
        result: { id: 'minecraft:cooked_beef' },
        experience: 0.35,
        cookingtime: 300,
        min_temperature: 600
      }
    },
    {
      id: 'mazusfurnaces_kiln/cooked_chicken',
      json: {
        type: 'mazusfurnaces:kiln',
        kiln: 'clay_kiln',
        category: 'food',
        ingredient: { item: 'minecraft:chicken' },
        result: { id: 'minecraft:cooked_chicken' },
        experience: 0.35,
        cookingtime: 300,
        min_temperature: 600
      }
    },
    {
      id: 'mazusfurnaces_kiln/cooked_cod',
      json: {
        type: 'mazusfurnaces:kiln',
        kiln: 'clay_kiln',
        category: 'food',
        ingredient: { item: 'minecraft:cod' },
        result: { id: 'minecraft:cooked_cod' },
        experience: 0.35,
        cookingtime: 300,
        min_temperature: 600
      }
    },
    {
      id: 'mazusfurnaces_kiln/cooked_mutton',
      json: {
        type: 'mazusfurnaces:kiln',
        kiln: 'clay_kiln',
        category: 'food',
        ingredient: { item: 'minecraft:mutton' },
        result: { id: 'minecraft:cooked_mutton' },
        experience: 0.35,
        cookingtime: 300,
        min_temperature: 600
      }
    },
    {
      id: 'mazusfurnaces_kiln/cooked_porkchop',
      json: {
        type: 'mazusfurnaces:kiln',
        kiln: 'clay_kiln',
        category: 'food',
        ingredient: { item: 'minecraft:porkchop' },
        result: { id: 'minecraft:cooked_porkchop' },
        experience: 0.35,
        cookingtime: 300,
        min_temperature: 600
      }
    },
    {
      id: 'mazusfurnaces_kiln/cooked_rabbit',
      json: {
        type: 'mazusfurnaces:kiln',
        kiln: 'clay_kiln',
        category: 'food',
        ingredient: { item: 'minecraft:rabbit' },
        result: { id: 'minecraft:cooked_rabbit' },
        experience: 0.35,
        cookingtime: 300,
        min_temperature: 600
      }
    },
    {
      id: 'mazusfurnaces_kiln/cooked_salmon',
      json: {
        type: 'mazusfurnaces:kiln',
        kiln: 'clay_kiln',
        category: 'food',
        ingredient: { item: 'minecraft:salmon' },
        result: { id: 'minecraft:cooked_salmon' },
        experience: 0.35,
        cookingtime: 300,
        min_temperature: 600
      }
    },
    {
      id: 'immersiveengineering_shaped_fluid/torch',
      json: {
        type: 'immersiveengineering:shaped_fluid',
        category: 'misc',
        key: {
          c: {
            type: 'immersiveengineering:fluid_stack',
            amount: 1000,
            tag: 'c:creosote'
          },
          s: { tag: 'c:rods/wooden' },
          w: { tag: 'minecraft:wool' }
        },
        pattern: ['wc ', 'sss'],
        result: { count: 64, id: 'minecraft:torch' }
      }
    },
    {
      id: 'overgeared_cooling/gold_ingot',
      json: {
        type: 'overgeared:cooling',
        output: { id: 'minecraft:gold_ingot' },
        input: { item: 'overgeared:heated_gold_ingot' }
      }
    },
    {
      id: 'mazusfurnaces_kiln/flower_pot',
      json: {
        type: 'mazusfurnaces:kiln',
        category: 'misc',
        ingredient: { item: 'ytech:unfired_flower_pot' },
        result: { id: 'minecraft:flower_pot' },
        experience: 0.3,
        cookingtime: 300,
        min_temperature: 600
      }
    },
    {
      id: 'immersiveengineering_crusher/snow_block',
      json: {
        type: 'immersiveengineering:crusher',
        energy: 1600,
        input: { item: 'minecraft:ice' },
        result: { id: 'minecraft:snow_block' },
        secondaries: [{ chance: 0.25, output: { id: 'minecraft:snowball' } }]
      }
    },
    {
      id: 'immersiveengineering_crusher/glowstone_dust',
      json: {
        type: 'immersiveengineering:crusher',
        energy: 3200,
        input: { item: 'minecraft:redstone_lamp' },
        result: { id: 'minecraft:glowstone_dust', count: 3 },
        secondaries: [
          { chance: 0.75, output: { id: 'minecraft:glowstone_dust' } },
          { chance: 1, output: { id: 'minecraft:redstone', count: 3 } },
          { chance: 0.75, output: { id: 'minecraft:redstone' } }
        ]
      }
    },
    {
      id: 'immersiveengineering_crusher/brick',
      json: {
        type: 'immersiveengineering:crusher',
        energy: 3200,
        input: { item: 'minecraft:bricks' },
        result: { id: 'minecraft:brick', count: 3 },
        secondaries: [{ chance: 0.5, output: { id: 'minecraft:brick' } }]
      }
    },
    {
      id: 'immersiveengineering_crusher/brick_2',
      json: {
        type: 'immersiveengineering:crusher',
        energy: 1600,
        input: { item: 'minecraft:brick_slab' },
        result: { id: 'minecraft:brick' },
        secondaries: [{ chance: 0.75, output: { id: 'minecraft:brick' } }]
      }
    },
    {
      id: 'immersiveengineering_crusher/brick_3',
      json: {
        type: 'immersiveengineering:crusher',
        energy: 3200,
        input: { item: 'minecraft:brick_stairs' },
        result: { id: 'minecraft:brick', count: 4 },
        secondaries: [
          { chance: 0.5, output: { id: 'minecraft:brick' } },
          { chance: 0.5, output: { id: 'minecraft:brick' } }
        ]
      }
    },
    {
      id: 'immersiveengineering_crusher/nether_brick',
      json: {
        type: 'immersiveengineering:crusher',
        energy: 1600,
        input: { item: 'minecraft:nether_brick_fence' },
        result: { id: 'minecraft:nether_brick' }
      }
    },
    {
      id: 'immersiveengineering_crusher/nether_brick_2',
      json: {
        type: 'immersiveengineering:crusher',
        energy: 1600,
        input: { item: 'minecraft:nether_brick_stairs' },
        result: { id: 'minecraft:nether_brick' }
      }
    },
    {
      id: 'immersiveengineering_crusher/cobblestone',
      json: {
        type: 'immersiveengineering:crusher',
        energy: 3200,
        input: { tag: 'minecraft:stone_bricks' },
        result: { id: 'minecraft:cobblestone' }
      }
    },
    {
      id: 'immersiveengineering_crusher/cobblestone_2',
      json: {
        type: 'immersiveengineering:crusher',
        energy: 3200,
        input: { item: 'minecraft:stone_brick_stairs' },
        result: { id: 'minecraft:cobblestone' }
      }
    },
    {
      id: 'immersiveengineering_crusher/gravel',
      json: {
        type: 'immersiveengineering:crusher',
        energy: 3200,
        input: { item: 'minecraft:cobblestone_stairs' },
        result: { id: 'minecraft:gravel' }
      }
    },
    {
      id: 'immersiveengineering_crusher/sand',
      json: {
        type: 'immersiveengineering:crusher',
        energy: 1600,
        input: { item: 'minecraft:sandstone_slab' },
        result: { id: 'minecraft:sand' }
      }
    },
    {
      id: 'shaped/orange_wool',
      json: {
        type: 'minecraft:crafting_shaped',
        pattern: ['A'],
        key: {
          A: {
            type: 'neoforge:components',
            items: 'firstworks:raw_fleece',
            components: { 'firstworks:fleece_color': 'orange' }
          }
        },
        result: { id: 'minecraft:orange_wool', count: 1 }
      }
    },
    {
      id: 'shaped/magenta_wool',
      json: {
        type: 'minecraft:crafting_shaped',
        pattern: ['A'],
        key: {
          A: {
            type: 'neoforge:components',
            items: 'firstworks:raw_fleece',
            components: { 'firstworks:fleece_color': 'magenta' }
          }
        },
        result: { id: 'minecraft:magenta_wool', count: 1 }
      }
    },
    {
      id: 'shaped/light_blue_wool',
      json: {
        type: 'minecraft:crafting_shaped',
        pattern: ['A'],
        key: {
          A: {
            type: 'neoforge:components',
            items: 'firstworks:raw_fleece',
            components: { 'firstworks:fleece_color': 'light_blue' }
          }
        },
        result: { id: 'minecraft:light_blue_wool', count: 1 }
      }
    },
    {
      id: 'shaped/yellow_wool',
      json: {
        type: 'minecraft:crafting_shaped',
        pattern: ['A'],
        key: {
          A: {
            type: 'neoforge:components',
            items: 'firstworks:raw_fleece',
            components: { 'firstworks:fleece_color': 'yellow' }
          }
        },
        result: { id: 'minecraft:yellow_wool', count: 1 }
      }
    },
    {
      id: 'shaped/lime_wool',
      json: {
        type: 'minecraft:crafting_shaped',
        pattern: ['A'],
        key: {
          A: {
            type: 'neoforge:components',
            items: 'firstworks:raw_fleece',
            components: { 'firstworks:fleece_color': 'lime' }
          }
        },
        result: { id: 'minecraft:lime_wool', count: 1 }
      }
    },
    {
      id: 'shaped/pink_wool',
      json: {
        type: 'minecraft:crafting_shaped',
        pattern: ['A'],
        key: {
          A: {
            type: 'neoforge:components',
            items: 'firstworks:raw_fleece',
            components: { 'firstworks:fleece_color': 'pink' }
          }
        },
        result: { id: 'minecraft:pink_wool', count: 1 }
      }
    },
    {
      id: 'shaped/gray_wool',
      json: {
        type: 'minecraft:crafting_shaped',
        pattern: ['A'],
        key: {
          A: {
            type: 'neoforge:components',
            items: 'firstworks:raw_fleece',
            components: { 'firstworks:fleece_color': 'gray' }
          }
        },
        result: { id: 'minecraft:gray_wool', count: 1 }
      }
    },
    {
      id: 'shaped/light_gray_wool',
      json: {
        type: 'minecraft:crafting_shaped',
        pattern: ['A'],
        key: {
          A: {
            type: 'neoforge:components',
            items: 'firstworks:raw_fleece',
            components: { 'firstworks:fleece_color': 'light_gray' }
          }
        },
        result: { id: 'minecraft:light_gray_wool', count: 1 }
      }
    },
    {
      id: 'shaped/cyan_wool',
      json: {
        type: 'minecraft:crafting_shaped',
        pattern: ['A'],
        key: {
          A: {
            type: 'neoforge:components',
            items: 'firstworks:raw_fleece',
            components: { 'firstworks:fleece_color': 'cyan' }
          }
        },
        result: { id: 'minecraft:cyan_wool', count: 1 }
      }
    },
    {
      id: 'shaped/purple_wool',
      json: {
        type: 'minecraft:crafting_shaped',
        pattern: ['A'],
        key: {
          A: {
            type: 'neoforge:components',
            items: 'firstworks:raw_fleece',
            components: { 'firstworks:fleece_color': 'purple' }
          }
        },
        result: { id: 'minecraft:purple_wool', count: 1 }
      }
    },
    {
      id: 'shaped/blue_wool',
      json: {
        type: 'minecraft:crafting_shaped',
        pattern: ['A'],
        key: {
          A: {
            type: 'neoforge:components',
            items: 'firstworks:raw_fleece',
            components: { 'firstworks:fleece_color': 'blue' }
          }
        },
        result: { id: 'minecraft:blue_wool', count: 1 }
      }
    },
    {
      id: 'shaped/brown_wool',
      json: {
        type: 'minecraft:crafting_shaped',
        pattern: ['A'],
        key: {
          A: {
            type: 'neoforge:components',
            items: 'firstworks:raw_fleece',
            components: { 'firstworks:fleece_color': 'brown' }
          }
        },
        result: { id: 'minecraft:brown_wool', count: 1 }
      }
    },
    {
      id: 'shaped/green_wool',
      json: {
        type: 'minecraft:crafting_shaped',
        pattern: ['A'],
        key: {
          A: {
            type: 'neoforge:components',
            items: 'firstworks:raw_fleece',
            components: { 'firstworks:fleece_color': 'green' }
          }
        },
        result: { id: 'minecraft:green_wool', count: 1 }
      }
    },
    {
      id: 'shaped/red_wool',
      json: {
        type: 'minecraft:crafting_shaped',
        pattern: ['A'],
        key: {
          A: {
            type: 'neoforge:components',
            items: 'firstworks:raw_fleece',
            components: { 'firstworks:fleece_color': 'red' }
          }
        },
        result: { id: 'minecraft:red_wool', count: 1 }
      }
    },
    {
      id: 'shaped/black_wool',
      json: {
        type: 'minecraft:crafting_shaped',
        pattern: ['A'],
        key: {
          A: {
            type: 'neoforge:components',
            items: 'firstworks:raw_fleece',
            components: { 'firstworks:fleece_color': 'black' }
          }
        },
        result: { id: 'minecraft:black_wool', count: 1 }
      }
    },
    {
      id: 'immersiveengineering_squeezer/water',
      json: {
        type: 'immersiveengineering:squeezer',
        energy: 6400,
        fluid: { id: 'minecraft:water', amount: 1000 },
        input: { item: 'minecraft:wet_sponge' },
        result: { id: 'minecraft:sponge' }
      }
    },
    {
      id: 'immersiveengineering_squeezer/water_2',
      json: {
        type: 'immersiveengineering:squeezer',
        energy: 6400,
        fluid: { id: 'minecraft:water', amount: 1000 },
        input: { item: 'minecraft:ice' }
      }
    },
    {
      id: 'immersiveengineering_squeezer/water_3',
      json: {
        type: 'immersiveengineering:squeezer',
        energy: 6400,
        fluid: { id: 'minecraft:water', amount: 250 },
        input: { item: 'minecraft:snow_block' }
      }
    },
    {
      id: 'immersiveengineering_squeezer/water_4',
      json: {
        type: 'immersiveengineering:squeezer',
        energy: 6400,
        fluid: { id: 'minecraft:water', amount: 250 },
        input: { item: 'minecraft:cactus' },
        result: { id: 'minecraft:green_dye' }
      }
    },
    {
      id: 'immersiveengineering_squeezer/water_5',
      json: {
        type: 'immersiveengineering:squeezer',
        energy: 6400,
        fluid: { id: 'minecraft:water', amount: 250 },
        input: { item: 'eternal_starlight:lunaris_cactus_gel' }
      }
    },
    {
      id: 'immersiveengineering_crusher/glowstone_dust_2',
      json: {
        type: 'immersiveengineering:crusher',
        energy: 3200,
        input: { item: 'minecraft:glowstone' },
        result: { count: 4, id: 'minecraft:glowstone_dust' },
        secondaries: [
          {
            chance: 0.5,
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
      id: 'enderio_sag_milling/cobblestone',
      json: {
        type: 'enderio:sag_milling',
        bonus: 'chance_only',
        energy: 2400,
        input: { tag: 'c:cobblestones/deepslate' },
        outputs: [
          { item: { count: 1, id: 'minecraft:cobblestone' } },
          { chance: 0.05, item: { count: 1, id: 'enderio:grains_of_infinity' } }
        ]
      }
    },
    {
      id: 'techreborn_centrifuge/sand',
      json: {
        type: 'techreborn:centrifuge',
        ingredients: [
          { count: 16, item: 'minecraft:soul_sand' },
          {
            type: 'neoforge:components',
            items: 'techreborn:cell',
            components: { 'techreborn:fluid': 'minecraft:empty' },
            strict: false
          }
        ],
        outputs: [
          { count: 10, id: 'minecraft:sand' },
          { count: 4, id: 'eternal_starlight:saltpeter_powder' },
          { count: 1, id: 'emendatusenigmatica:coal_dust' },
          {
            components: { 'techreborn:fluid': 'oritech:still_oil' },
            count: 1,
            id: 'techreborn:cell'
          }
        ],
        power: 5,
        time: 2500
      }
    },
    {
      id: 'techreborn_centrifuge/dirt',
      json: {
        type: 'techreborn:centrifuge',
        ingredients: [
          { count: 16, item: 'minecraft:soul_soil' },
          {
            type: 'neoforge:components',
            items: 'techreborn:cell',
            components: { 'techreborn:fluid': 'minecraft:empty' },
            strict: false
          }
        ],
        outputs: [
          { count: 8, id: 'minecraft:dirt' },
          { count: 4, id: 'eternal_starlight:saltpeter_powder' },
          { count: 1, id: 'emendatusenigmatica:coal_dust' },
          {
            components: { 'techreborn:fluid': 'oritech:still_oil' },
            count: 1,
            id: 'techreborn:cell'
          }
        ],
        power: 5,
        time: 2500
      }
    },
    {
      id: 'mazusfurnaces_kiln/glass',
      json: {
        type: 'mazusfurnaces:kiln',
        kiln: 'clay_kiln',
        category: 'food',
        ingredient: { tag: 'c:sands' },
        result: { id: 'minecraft:glass' },
        experience: 0.35,
        cookingtime: 300,
        min_temperature: 300,
        chance: 0.9
      }
    },
    {
      id: 'oritech_grinder/gravel',
      json: {
        type: 'oritech:grinder',
        ingredients: [{ tag: 'oritech:recyclable/gravel' }],
        results: [{ count: 1, id: 'minecraft:gravel' }],
        time: 120
      }
    },
    {
      id: 'oritech_grinder/red_sand',
      json: {
        type: 'oritech:grinder',
        ingredients: [{ tag: 'oritech:recyclable/red_sand' }],
        results: [{ count: 1, id: 'minecraft:red_sand' }],
        time: 120
      }
    },
    {
      id: 'oritech_grinder/redstone',
      json: {
        type: 'oritech:grinder',
        ingredients: [{ tag: 'oritech:recyclable/redstone_dust' }],
        results: [{ count: 1, id: 'minecraft:redstone' }],
        time: 120
      }
    },
    {
      id: 'oritech_grinder/sand',
      json: {
        type: 'oritech:grinder',
        ingredients: [{ tag: 'oritech:recyclable/sand' }],
        results: [{ count: 1, id: 'minecraft:sand' }],
        time: 120
      }
    },
    {
      id: 'oritech_grinder/string',
      json: {
        type: 'oritech:grinder',
        ingredients: [{ tag: 'oritech:recyclable/string' }],
        results: [{ count: 2, id: 'minecraft:string' }],
        time: 120
      }
    },
    {
      id: 'shaped/white_wool',
      json: {
        type: 'minecraft:crafting_shaped',
        pattern: ['A'],
        key: {
          A: {
            type: 'neoforge:compound',
            children: [
              {
                type: 'neoforge:components',
                items: 'firstworks:raw_fleece',
                components: {},
                strict: true
              },
              {
                type: 'neoforge:components',
                items: 'firstworks:raw_fleece',
                components: { 'firstworks:fleece_color': 'white' }
              }
            ]
          }
        },
        result: { id: 'minecraft:white_wool', count: 1 }
      }
    },
    {
      id: 'smithing/diamond_chestplate',
      json: {
        type: 'minecraft:smithing_transform',
        template: { item: 'overgeared:diamond_upgrade_smithing_template' },
        base: { item: 'immersiveengineering:armor_steel_chestplate' },
        addition: { tag: 'c:gems/diamond' },
        result: { id: 'minecraft:diamond_chestplate', count: 1 }
      }
    },
    {
      id: 'smithing/diamond_helmet',
      json: {
        type: 'minecraft:smithing_transform',
        template: { item: 'overgeared:diamond_upgrade_smithing_template' },
        base: { item: 'immersiveengineering:armor_steel_helmet' },
        addition: { tag: 'c:gems/diamond' },
        result: { id: 'minecraft:diamond_helmet', count: 1 }
      }
    },
    {
      id: 'smithing/diamond_leggings',
      json: {
        type: 'minecraft:smithing_transform',
        template: { item: 'overgeared:diamond_upgrade_smithing_template' },
        base: { item: 'immersiveengineering:armor_steel_leggings' },
        addition: { tag: 'c:gems/diamond' },
        result: { id: 'minecraft:diamond_leggings', count: 1 }
      }
    },
    {
      id: 'smithing/diamond_boots',
      json: {
        type: 'minecraft:smithing_transform',
        template: { item: 'overgeared:diamond_upgrade_smithing_template' },
        base: { item: 'immersiveengineering:armor_steel_boots' },
        addition: { tag: 'c:gems/diamond' },
        result: { id: 'minecraft:diamond_boots', count: 1 }
      }
    },
    {
      id: 'smithing/diamond_sword',
      json: {
        type: 'minecraft:smithing_transform',
        template: { item: 'overgeared:diamond_upgrade_smithing_template' },
        base: { item: 'immersiveengineering:sword_steel' },
        addition: { tag: 'c:gems/diamond' },
        result: { id: 'minecraft:diamond_sword', count: 1 }
      }
    },
    {
      id: 'smithing/diamond_pickaxe',
      json: {
        type: 'minecraft:smithing_transform',
        template: { item: 'overgeared:diamond_upgrade_smithing_template' },
        base: { item: 'immersiveengineering:pickaxe_steel' },
        addition: { tag: 'c:gems/diamond' },
        result: { id: 'minecraft:diamond_pickaxe', count: 1 }
      }
    },
    {
      id: 'smithing/diamond_shovel',
      json: {
        type: 'minecraft:smithing_transform',
        template: { item: 'overgeared:diamond_upgrade_smithing_template' },
        base: { item: 'immersiveengineering:shovel_steel' },
        addition: { tag: 'c:gems/diamond' },
        result: { id: 'minecraft:diamond_shovel', count: 1 }
      }
    },
    {
      id: 'smithing/diamond_axe',
      json: {
        type: 'minecraft:smithing_transform',
        template: { item: 'overgeared:diamond_upgrade_smithing_template' },
        base: { item: 'immersiveengineering:axe_steel' },
        addition: { tag: 'c:gems/diamond' },
        result: { id: 'minecraft:diamond_axe', count: 1 }
      }
    },
    {
      id: 'smithing/diamond_hoe',
      json: {
        type: 'minecraft:smithing_transform',
        template: { item: 'overgeared:diamond_upgrade_smithing_template' },
        base: { item: 'immersiveengineering:hoe_steel' },
        addition: { tag: 'c:gems/diamond' },
        result: { id: 'minecraft:diamond_hoe', count: 1 }
      }
    },
    {
      id: 'overgeared_crafting_shapeless/iron_sword',
      json: {
        type: 'overgeared:crafting_shapeless',
        ingredients: [
          { tag: 'c:rods/wooden' },
          { item: 'overgeared:iron_sword_blade' }
        ],
        result: { id: 'minecraft:iron_sword', count: 1 }
      }
    },
    {
      id: 'overgeared_crafting_shapeless/iron_pickaxe',
      json: {
        type: 'overgeared:crafting_shapeless',
        ingredients: [
          { tag: 'c:rods/wooden' },
          { item: 'overgeared:iron_pickaxe_head' }
        ],
        result: { id: 'minecraft:iron_pickaxe', count: 1 }
      }
    },
    {
      id: 'overgeared_crafting_shapeless/iron_axe',
      json: {
        type: 'overgeared:crafting_shapeless',
        ingredients: [
          { tag: 'c:rods/wooden' },
          { item: 'overgeared:iron_axe_head' }
        ],
        result: { id: 'minecraft:iron_axe', count: 1 }
      }
    },
    {
      id: 'overgeared_crafting_shapeless/iron_shovel',
      json: {
        type: 'overgeared:crafting_shapeless',
        ingredients: [
          { tag: 'c:rods/wooden' },
          { item: 'overgeared:iron_shovel_head' }
        ],
        result: { id: 'minecraft:iron_shovel', count: 1 }
      }
    },
    {
      id: 'overgeared_crafting_shapeless/iron_hoe',
      json: {
        type: 'overgeared:crafting_shapeless',
        ingredients: [
          { tag: 'c:rods/wooden' },
          { item: 'overgeared:iron_hoe_head' }
        ],
        result: { id: 'minecraft:iron_hoe', count: 1 }
      }
    },
    {
      id: 'fw_barrel/wash_gravel',
      json: {
        type: 'firstworks:barrel_processing',
        ingredient: { item: 'minecraft:gravel' },
        input_count: 2,
        fluid: 'minecraft:water',
        fluid_amount: 250,
        result: { id: 'minecraft:sand', count: 2 },
        duration: 400,
        sealed: false,
        byproduct: { id: 'minecraft:flint', count: 1 },
        byproduct_chance: 0.35
      }
    },
    {
      id: 'fw_barrel/wash_coarse_dirt',
      json: {
        type: 'firstworks:barrel_processing',
        ingredient: { item: 'minecraft:coarse_dirt' },
        input_count: 1,
        fluid: 'minecraft:water',
        fluid_amount: 250,
        result: { id: 'minecraft:dirt', count: 1 },
        duration: 400,
        sealed: false,
        byproduct: { id: 'minecraft:gravel', count: 1 },
        byproduct_chance: 0.25
      }
    },
    {
      id: 'fw_barrel/wash_soul_sand',
      json: {
        type: 'firstworks:barrel_processing',
        ingredient: { item: 'minecraft:soul_sand' },
        input_count: 1,
        fluid: 'minecraft:water',
        fluid_amount: 250,
        result: { id: 'minecraft:sand', count: 1 },
        duration: 400,
        sealed: false,
        byproduct: { id: 'minecraft:quartz', count: 1 },
        byproduct_chance: 0.15
      }
    },
    {
      id: 'fw_barrel/clay_from_red_sand',
      json: {
        type: 'firstworks:barrel_processing',
        ingredient: { item: 'minecraft:red_sand' },
        input_count: 4,
        fluid: 'minecraft:water',
        fluid_amount: 500,
        result: { id: 'minecraft:clay', count: 1 },
        duration: 1200,
        sealed: true,
        byproduct: { id: 'minecraft:clay_ball', count: 1 },
        byproduct_chance: 0.25
      }
    },
    {
      id: 'fw_barrel/clay_from_packed_mud',
      json: {
        type: 'firstworks:barrel_processing',
        ingredient: { item: 'minecraft:packed_mud' },
        input_count: 1,
        fluid: 'minecraft:water',
        fluid_amount: 250,
        result: { id: 'minecraft:clay', count: 1 },
        duration: 300,
        sealed: false
      }
    },
    {
      id: 'fw_barrel/moss_from_saplings',
      json: {
        type: 'firstworks:barrel_processing',
        ingredient: { tag: 'minecraft:saplings' },
        input_count: 2,
        fluid: 'minecraft:water',
        fluid_amount: 500,
        result: { id: 'minecraft:moss_block', count: 1 },
        duration: 1800,
        sealed: true
      }
    },
    {
      id: 'fw_barrel/moss_from_carpet',
      json: {
        type: 'firstworks:barrel_processing',
        ingredient: { item: 'minecraft:moss_carpet' },
        input_count: 2,
        fluid: 'minecraft:water',
        fluid_amount: 250,
        result: { id: 'minecraft:moss_block', count: 1 },
        duration: 800,
        sealed: true
      }
    },
    {
      id: 'fw_barrel/slime_from_kelp',
      json: {
        type: 'firstworks:barrel_processing',
        ingredient: { item: 'minecraft:kelp' },
        input_count: 4,
        fluid: 'minecraft:water',
        fluid_amount: 500,
        result: { id: 'minecraft:slime_ball', count: 1 },
        duration: 9600,
        sealed: true
      }
    },
    {
      id: 'fw_barrel/slime_from_cactus',
      json: {
        type: 'firstworks:barrel_processing',
        ingredient: { item: 'minecraft:cactus' },
        input_count: 4,
        fluid: 'minecraft:water',
        fluid_amount: 500,
        result: { id: 'minecraft:slime_ball', count: 1 },
        duration: 9600,
        sealed: true
      }
    },
    {
      id: 'fw_barrel/paper_from_bamboo',
      json: {
        type: 'firstworks:barrel_processing',
        ingredient: { item: 'minecraft:bamboo' },
        input_count: 4,
        fluid: 'minecraft:water',
        fluid_amount: 250,
        result: { id: 'minecraft:paper', count: 2 },
        duration: 1200,
        sealed: true
      }
    },
    {
      id: 'fw_barrel/macerate_bone',
      json: {
        type: 'firstworks:barrel_processing',
        ingredient: { item: 'minecraft:bone' },
        input_count: 2,
        fluid: 'minecraft:water',
        fluid_amount: 500,
        result: { id: 'minecraft:bone_meal', count: 6 },
        duration: 1200,
        sealed: true,
        byproduct: { id: 'minecraft:white_dye', count: 1 },
        byproduct_chance: 0.25
      }
    },
    {
      id: 'fw_barrel/fermented_spider_eye',
      json: {
        type: 'firstworks:barrel_processing',
        ingredient: { item: 'minecraft:spider_eye' },
        input_count: 16,
        fluid: 'minecraft:water',
        fluid_amount: 1000,
        result: { id: 'minecraft:fermented_spider_eye', count: 16 },
        duration: 9600,
        sealed: true
      }
    },
    {
      id: 'fw_barrel/black_dye_from_ink',
      json: {
        type: 'firstworks:barrel_processing',
        ingredient: { item: 'minecraft:ink_sac' },
        input_count: 1,
        fluid: 'minecraft:water',
        fluid_amount: 250,
        result: { id: 'minecraft:black_dye', count: 3 },
        duration: 400,
        sealed: false
      }
    },
    {
      id: 'fw_barrel/oxidize_copper',
      json: {
        type: 'firstworks:barrel_processing',
        ingredient: { item: 'minecraft:copper_block' },
        input_count: 1,
        fluid: 'minecraft:water',
        fluid_amount: 250,
        result: { id: 'minecraft:exposed_copper', count: 1 },
        duration: 3600,
        sealed: false
      }
    },
    {
      id: 'fw_barrel/oxidize_exposed_copper',
      json: {
        type: 'firstworks:barrel_processing',
        ingredient: { item: 'minecraft:exposed_copper' },
        input_count: 1,
        fluid: 'minecraft:water',
        fluid_amount: 250,
        result: { id: 'minecraft:weathered_copper', count: 1 },
        duration: 3600,
        sealed: false
      }
    },
    {
      id: 'fw_barrel/oxidize_weathered_copper',
      json: {
        type: 'firstworks:barrel_processing',
        ingredient: { item: 'minecraft:weathered_copper' },
        input_count: 1,
        fluid: 'minecraft:water',
        fluid_amount: 250,
        result: { id: 'minecraft:oxidized_copper', count: 1 },
        duration: 3600,
        sealed: false
      }
    },
    {
      id: 'fw_barrel/ice_from_snow',
      json: {
        type: 'firstworks:barrel_processing',
        ingredient: { item: 'minecraft:snow_block' },
        input_count: 2,
        fluid: 'minecraft:water',
        fluid_amount: 250,
        result: { id: 'minecraft:ice', count: 1 },
        duration: 1200,
        sealed: true
      }
    },
    {
      id: 'fw_barrel/packed_ice_from_ice',
      json: {
        type: 'firstworks:barrel_processing',
        ingredient: { item: 'minecraft:ice' },
        input_count: 4,
        fluid: 'minecraft:water',
        fluid_amount: 250,
        result: { id: 'minecraft:packed_ice', count: 1 },
        duration: 2400,
        sealed: true
      }
    },
    {
      id: 'fw_barrel/blue_ice_from_packed',
      json: {
        type: 'firstworks:barrel_processing',
        ingredient: { item: 'minecraft:packed_ice' },
        input_count: 4,
        fluid: 'minecraft:water',
        fluid_amount: 500,
        result: { id: 'minecraft:blue_ice', count: 1 },
        duration: 3600,
        sealed: true
      }
    },

  // === Continuity & Industrial Continuity ===
  {
    id: "continuity/hp_chopping/minecraft_allium_to_minecraft_magenta_dye",
    json: {
      "type": "horsepowered:chopping",
      "ingredient": {
        "item": "minecraft:allium"
      },
      "result": {
        "id": "minecraft:magenta_dye",
        "count": 2
      },
      "time": 1,
      "tier": "horse_only"
    }
  },
  {
    id: "continuity/hp_chopping/minecraft_azure_bluet_to_minecraft_light_gray_dye",
    json: {
      "type": "horsepowered:chopping",
      "ingredient": {
        "item": "minecraft:azure_bluet"
      },
      "result": {
        "id": "minecraft:light_gray_dye",
        "count": 2
      },
      "time": 1,
      "tier": "horse_only"
    }
  },
  {
    id: "continuity/hp_chopping/minecraft_blue_orchid_to_minecraft_light_blue_dye",
    json: {
      "type": "horsepowered:chopping",
      "ingredient": {
        "item": "minecraft:blue_orchid"
      },
      "result": {
        "id": "minecraft:light_blue_dye",
        "count": 2
      },
      "time": 1,
      "tier": "horse_only"
    }
  },
  {
    id: "continuity/hp_chopping/farmersdelight_brown_mushroom_colony_to_minecraft_brown_mushroom",
    json: {
      "type": "horsepowered:chopping",
      "ingredient": {
        "item": "farmersdelight:brown_mushroom_colony"
      },
      "result": {
        "id": "minecraft:brown_mushroom",
        "count": 5
      },
      "time": 1,
      "tier": "horse_only"
    }
  },
  {
    id: "continuity/hp_chopping/minecraft_clay_to_minecraft_clay_ball",
    json: {
      "type": "horsepowered:chopping",
      "ingredient": {
        "item": "minecraft:clay"
      },
      "result": {
        "id": "minecraft:clay_ball",
        "count": 4
      },
      "time": 1,
      "tier": "horse_only"
    }
  },
  {
    id: "continuity/hp_chopping/minecraft_cornflower_to_minecraft_blue_dye",
    json: {
      "type": "horsepowered:chopping",
      "ingredient": {
        "item": "minecraft:cornflower"
      },
      "result": {
        "id": "minecraft:blue_dye",
        "count": 2
      },
      "time": 1,
      "tier": "horse_only"
    }
  },
  {
    id: "continuity/hp_chopping/minecraft_dandelion_to_minecraft_yellow_dye",
    json: {
      "type": "horsepowered:chopping",
      "ingredient": {
        "item": "minecraft:dandelion"
      },
      "result": {
        "id": "minecraft:yellow_dye",
        "count": 2
      },
      "time": 1,
      "tier": "horse_only"
    }
  },
  {
    id: "continuity/hp_chopping/minecraft_gravel_to_minecraft_gravel",
    json: {
      "type": "horsepowered:chopping",
      "ingredient": {
        "item": "minecraft:gravel"
      },
      "result": {
        "id": "minecraft:gravel",
        "count": 1
      },
      "time": 1,
      "tier": "horse_only"
    }
  },
  {
    id: "continuity/hp_chopping/farmersdelight_ham_to_minecraft_porkchop",
    json: {
      "type": "horsepowered:chopping",
      "ingredient": {
        "item": "farmersdelight:ham"
      },
      "result": {
        "id": "minecraft:porkchop",
        "count": 2
      },
      "time": 1,
      "tier": "horse_only"
    }
  },
  {
    id: "continuity/hp_chopping/minecraft_ink_sac_to_minecraft_black_dye",
    json: {
      "type": "horsepowered:chopping",
      "ingredient": {
        "item": "minecraft:ink_sac"
      },
      "result": {
        "id": "minecraft:black_dye",
        "count": 2
      },
      "time": 1,
      "tier": "horse_only"
    }
  },
  {
    id: "continuity/hp_chopping/minecraft_lily_of_the_valley_to_minecraft_white_dye",
    json: {
      "type": "horsepowered:chopping",
      "ingredient": {
        "item": "minecraft:lily_of_the_valley"
      },
      "result": {
        "id": "minecraft:white_dye",
        "count": 2
      },
      "time": 1,
      "tier": "horse_only"
    }
  },
  {
    id: "continuity/hp_chopping/minecraft_melon_to_minecraft_melon_slice",
    json: {
      "type": "horsepowered:chopping",
      "ingredient": {
        "item": "minecraft:melon"
      },
      "result": {
        "id": "minecraft:melon_slice",
        "count": 9
      },
      "time": 1,
      "tier": "horse_only"
    }
  },
  {
    id: "continuity/hp_chopping/minecraft_orange_tulip_to_minecraft_orange_dye",
    json: {
      "type": "horsepowered:chopping",
      "ingredient": {
        "item": "minecraft:orange_tulip"
      },
      "result": {
        "id": "minecraft:orange_dye",
        "count": 2
      },
      "time": 1,
      "tier": "horse_only"
    }
  },
  {
    id: "continuity/hp_chopping/minecraft_oxeye_daisy_to_minecraft_light_gray_dye",
    json: {
      "type": "horsepowered:chopping",
      "ingredient": {
        "item": "minecraft:oxeye_daisy"
      },
      "result": {
        "id": "minecraft:light_gray_dye",
        "count": 2
      },
      "time": 1,
      "tier": "horse_only"
    }
  },
  {
    id: "continuity/hp_chopping/minecraft_pink_tulip_to_minecraft_pink_dye",
    json: {
      "type": "horsepowered:chopping",
      "ingredient": {
        "item": "minecraft:pink_tulip"
      },
      "result": {
        "id": "minecraft:pink_dye",
        "count": 2
      },
      "time": 1,
      "tier": "horse_only"
    }
  },
  {
    id: "continuity/hp_chopping/minecraft_poppy_to_minecraft_red_dye",
    json: {
      "type": "horsepowered:chopping",
      "ingredient": {
        "item": "minecraft:poppy"
      },
      "result": {
        "id": "minecraft:red_dye",
        "count": 2
      },
      "time": 1,
      "tier": "horse_only"
    }
  },
  {
    id: "continuity/hp_chopping/farmersdelight_red_mushroom_colony_to_minecraft_red_mushroom",
    json: {
      "type": "horsepowered:chopping",
      "ingredient": {
        "item": "farmersdelight:red_mushroom_colony"
      },
      "result": {
        "id": "minecraft:red_mushroom",
        "count": 5
      },
      "time": 1,
      "tier": "horse_only"
    }
  },
  {
    id: "continuity/hp_chopping/minecraft_red_tulip_to_minecraft_red_dye",
    json: {
      "type": "horsepowered:chopping",
      "ingredient": {
        "item": "minecraft:red_tulip"
      },
      "result": {
        "id": "minecraft:red_dye",
        "count": 2
      },
      "time": 1,
      "tier": "horse_only"
    }
  },
  {
    id: "continuity/hp_chopping/farmersdelight_smoked_ham_to_minecraft_cooked_porkchop",
    json: {
      "type": "horsepowered:chopping",
      "ingredient": {
        "item": "farmersdelight:smoked_ham"
      },
      "result": {
        "id": "minecraft:cooked_porkchop",
        "count": 2
      },
      "time": 1,
      "tier": "horse_only"
    }
  },
  {
    id: "continuity/hp_chopping/minecraft_torchflower_to_minecraft_orange_dye",
    json: {
      "type": "horsepowered:chopping",
      "ingredient": {
        "item": "minecraft:torchflower"
      },
      "result": {
        "id": "minecraft:orange_dye",
        "count": 2
      },
      "time": 1,
      "tier": "horse_only"
    }
  },
  {
    id: "continuity/hp_chopping/minecraft_white_tulip_to_minecraft_light_gray_dye",
    json: {
      "type": "horsepowered:chopping",
      "ingredient": {
        "item": "minecraft:white_tulip"
      },
      "result": {
        "id": "minecraft:light_gray_dye",
        "count": 2
      },
      "time": 1,
      "tier": "horse_only"
    }
  },
  {
    id: "continuity/hp_chopping/farmersdelight_wild_beetroots_to_minecraft_beetroot_seeds",
    json: {
      "type": "horsepowered:chopping",
      "ingredient": {
        "item": "farmersdelight:wild_beetroots"
      },
      "result": {
        "id": "minecraft:beetroot_seeds",
        "count": 1
      },
      "time": 1,
      "tier": "horse_only"
    }
  },
  {
    id: "continuity/hp_chopping/farmersdelight_wild_carrots_to_minecraft_carrot",
    json: {
      "type": "horsepowered:chopping",
      "ingredient": {
        "item": "farmersdelight:wild_carrots"
      },
      "result": {
        "id": "minecraft:carrot",
        "count": 1
      },
      "time": 1,
      "tier": "horse_only"
    }
  },
  {
    id: "continuity/hp_chopping/farmersdelight_wild_potatoes_to_minecraft_potato",
    json: {
      "type": "horsepowered:chopping",
      "ingredient": {
        "item": "farmersdelight:wild_potatoes"
      },
      "result": {
        "id": "minecraft:potato",
        "count": 1
      },
      "time": 1,
      "tier": "horse_only"
    }
  },
  {
    id: "continuity/hp_chopping/minecraft_wither_rose_to_minecraft_black_dye",
    json: {
      "type": "horsepowered:chopping",
      "ingredient": {
        "item": "minecraft:wither_rose"
      },
      "result": {
        "id": "minecraft:black_dye",
        "count": 2
      },
      "time": 1,
      "tier": "horse_only"
    }
  },
  {
    id: "continuity/hp_chopping/natures_spirit_imperial_succulent_to_minecraft_purple_dye",
    json: {
      "type": "horsepowered:chopping",
      "ingredient": {
        "item": "natures_spirit:imperial_succulent"
      },
      "result": {
        "id": "minecraft:purple_dye",
        "count": 2
      },
      "time": 1,
      "tier": "horse_only"
    }
  },
  {
    id: "continuity/hp_chopping/natures_spirit_aureate_succulent_to_minecraft_yellow_dye",
    json: {
      "type": "horsepowered:chopping",
      "ingredient": {
        "item": "natures_spirit:aureate_succulent"
      },
      "result": {
        "id": "minecraft:yellow_dye",
        "count": 2
      },
      "time": 1,
      "tier": "horse_only"
    }
  },
  {
    id: "continuity/hp_chopping/natures_spirit_foamy_succulent_to_minecraft_light_blue_dye",
    json: {
      "type": "horsepowered:chopping",
      "ingredient": {
        "item": "natures_spirit:foamy_succulent"
      },
      "result": {
        "id": "minecraft:light_blue_dye",
        "count": 2
      },
      "time": 1,
      "tier": "horse_only"
    }
  },
  {
    id: "continuity/hp_chopping/natures_spirit_purple_heather_to_minecraft_purple_dye",
    json: {
      "type": "horsepowered:chopping",
      "ingredient": {
        "item": "natures_spirit:purple_heather"
      },
      "result": {
        "id": "minecraft:purple_dye",
        "count": 2
      },
      "time": 1,
      "tier": "horse_only"
    }
  },
  {
    id: "continuity/hp_chopping/natures_spirit_black_iris_to_minecraft_black_dye",
    json: {
      "type": "horsepowered:chopping",
      "ingredient": {
        "item": "natures_spirit:black_iris"
      },
      "result": {
        "id": "minecraft:black_dye",
        "count": 2
      },
      "time": 1,
      "tier": "horse_only"
    }
  },
  {
    id: "continuity/hp_chopping/natures_spirit_protea_to_minecraft_pink_dye",
    json: {
      "type": "horsepowered:chopping",
      "ingredient": {
        "item": "natures_spirit:protea"
      },
      "result": {
        "id": "minecraft:pink_dye",
        "count": 2
      },
      "time": 1,
      "tier": "horse_only"
    }
  },
  {
    id: "continuity/hp_chopping/natures_spirit_yellow_wildflower_to_minecraft_yellow_dye",
    json: {
      "type": "horsepowered:chopping",
      "ingredient": {
        "item": "natures_spirit:yellow_wildflower"
      },
      "result": {
        "id": "minecraft:yellow_dye",
        "count": 3
      },
      "time": 1,
      "tier": "horse_only"
    }
  },
  {
    id: "continuity/hp_chopping/natures_spirit_anemone_to_minecraft_magenta_dye",
    json: {
      "type": "horsepowered:chopping",
      "ingredient": {
        "item": "natures_spirit:anemone"
      },
      "result": {
        "id": "minecraft:magenta_dye",
        "count": 2
      },
      "time": 1,
      "tier": "horse_only"
    }
  },
  {
    id: "continuity/hp_chopping/natures_spirit_white_heather_to_minecraft_white_dye",
    json: {
      "type": "horsepowered:chopping",
      "ingredient": {
        "item": "natures_spirit:white_heather"
      },
      "result": {
        "id": "minecraft:white_dye",
        "count": 2
      },
      "time": 1,
      "tier": "horse_only"
    }
  },
  {
    id: "continuity/hp_chopping/natures_spirit_ruby_blossoms_to_minecraft_red_dye",
    json: {
      "type": "horsepowered:chopping",
      "ingredient": {
        "item": "natures_spirit:ruby_blossoms"
      },
      "result": {
        "id": "minecraft:red_dye",
        "count": 3
      },
      "time": 1,
      "tier": "horse_only"
    }
  },
  {
    id: "continuity/hp_chopping/natures_spirit_regal_succulent_to_minecraft_pink_dye",
    json: {
      "type": "horsepowered:chopping",
      "ingredient": {
        "item": "natures_spirit:regal_succulent"
      },
      "result": {
        "id": "minecraft:pink_dye",
        "count": 2
      },
      "time": 1,
      "tier": "horse_only"
    }
  },
  {
    id: "continuity/hp_chopping/natures_spirit_tiger_lily_to_minecraft_orange_dye",
    json: {
      "type": "horsepowered:chopping",
      "ingredient": {
        "item": "natures_spirit:tiger_lily"
      },
      "result": {
        "id": "minecraft:orange_dye",
        "count": 3
      },
      "time": 1,
      "tier": "horse_only"
    }
  },
  {
    id: "continuity/hp_chopping/natures_spirit_dwarf_blossoms_to_minecraft_pink_dye",
    json: {
      "type": "horsepowered:chopping",
      "ingredient": {
        "item": "natures_spirit:dwarf_blossoms"
      },
      "result": {
        "id": "minecraft:pink_dye",
        "count": 2
      },
      "time": 1,
      "tier": "horse_only"
    }
  },
  {
    id: "continuity/hp_chopping/natures_spirit_bluebell_to_minecraft_blue_dye",
    json: {
      "type": "horsepowered:chopping",
      "ingredient": {
        "item": "natures_spirit:bluebell"
      },
      "result": {
        "id": "minecraft:blue_dye",
        "count": 3
      },
      "time": 1,
      "tier": "horse_only"
    }
  },
  {
    id: "continuity/hp_chopping/natures_spirit_blue_iris_to_minecraft_blue_dye",
    json: {
      "type": "horsepowered:chopping",
      "ingredient": {
        "item": "natures_spirit:blue_iris"
      },
      "result": {
        "id": "minecraft:blue_dye",
        "count": 2
      },
      "time": 1,
      "tier": "horse_only"
    }
  },
  {
    id: "continuity/hp_chopping/natures_spirit_red_heather_to_minecraft_red_dye",
    json: {
      "type": "horsepowered:chopping",
      "ingredient": {
        "item": "natures_spirit:red_heather"
      },
      "result": {
        "id": "minecraft:red_dye",
        "count": 2
      },
      "time": 1,
      "tier": "horse_only"
    }
  },
  {
    id: "continuity/hp_chopping/natures_spirit_lotus_flower_to_minecraft_pink_dye",
    json: {
      "type": "horsepowered:chopping",
      "ingredient": {
        "item": "natures_spirit:lotus_flower"
      },
      "result": {
        "id": "minecraft:pink_dye",
        "count": 2
      },
      "time": 1,
      "tier": "horse_only"
    }
  },
  {
    id: "continuity/hp_chopping/natures_spirit_sage_succulent_to_minecraft_green_dye",
    json: {
      "type": "horsepowered:chopping",
      "ingredient": {
        "item": "natures_spirit:sage_succulent"
      },
      "result": {
        "id": "minecraft:green_dye",
        "count": 2
      },
      "time": 1,
      "tier": "horse_only"
    }
  },
  {
    id: "continuity/hp_chopping/natures_spirit_ornate_succulent_to_minecraft_red_dye",
    json: {
      "type": "horsepowered:chopping",
      "ingredient": {
        "item": "natures_spirit:ornate_succulent"
      },
      "result": {
        "id": "minecraft:red_dye",
        "count": 2
      },
      "time": 1,
      "tier": "horse_only"
    }
  },
  {
    id: "continuity/hp_chopping/natures_spirit_purple_wildflower_to_minecraft_purple_dye",
    json: {
      "type": "horsepowered:chopping",
      "ingredient": {
        "item": "natures_spirit:purple_wildflower"
      },
      "result": {
        "id": "minecraft:purple_dye",
        "count": 3
      },
      "time": 1,
      "tier": "horse_only"
    }
  },
  {
    id: "continuity/hp_chopping/natures_spirit_helvola_pad_to_minecraft_white_dye",
    json: {
      "type": "horsepowered:chopping",
      "ingredient": {
        "item": "natures_spirit:helvola_pad"
      },
      "result": {
        "id": "minecraft:white_dye",
        "count": 2
      },
      "time": 1,
      "tier": "horse_only"
    }
  },
  {
    id: "continuity/hp_chopping/natures_spirit_drowsy_succulent_to_minecraft_green_dye",
    json: {
      "type": "horsepowered:chopping",
      "ingredient": {
        "item": "natures_spirit:drowsy_succulent"
      },
      "result": {
        "id": "minecraft:green_dye",
        "count": 2
      },
      "time": 1,
      "tier": "horse_only"
    }
  },
  {
    id: "continuity/hp_chopping/natures_spirit_hibiscus_to_minecraft_red_dye",
    json: {
      "type": "horsepowered:chopping",
      "ingredient": {
        "item": "natures_spirit:hibiscus"
      },
      "result": {
        "id": "minecraft:red_dye",
        "count": 2
      },
      "time": 1,
      "tier": "horse_only"
    }
  },
  {
    id: "continuity/tr_extractor/dye_minecraft_cactus",
    json: {
      "type": "techreborn:extractor",
      "ingredients": [
        {
          "item": "minecraft:cactus"
        }
      ],
      "outputs": [
        {
          "count": 4,
          "id": "minecraft:green_dye"
        }
      ],
      "power": 10,
      "time": 240
    }
  },
  {
    id: "continuity/mek_crushing/dye_minecraft_cactus",
    json: {
      "type": "mekanism:crushing",
      "input": {
        "count": 1,
        "item": "minecraft:cactus"
      },
      "output": {
        "count": 4,
        "id": "minecraft:green_dye"
      }
    }
  },
  {
    id: "continuity/eio_sag_milling/dye_minecraft_cactus",
    json: {
      "type": "enderio:sag_milling",
      "bonus": "chance_only",
      "energy": 1600,
      "input": {
        "item": "minecraft:cactus"
      },
      "outputs": [
        {
          "item": {
            "count": 4,
            "id": "minecraft:green_dye"
          }
        },
        {
          "chance": 0.25,
          "item": {
            "count": 1,
            "id": "minecraft:green_dye"
          }
        }
      ]
    }
  },
  {
    id: "continuity/oritech_grinder/dye_minecraft_cactus",
    json: {
      "type": "oritech:grinder",
      "ingredients": [
        {
          "item": "minecraft:cactus"
        }
      ],
      "results": [
        {
          "count": 4,
          "id": "minecraft:green_dye"
        }
      ],
      "time": 80
    }
  },
  {
    id: "continuity/tr_extractor/dye_minecraft_wither_rose",
    json: {
      "type": "techreborn:extractor",
      "ingredients": [
        {
          "item": "minecraft:wither_rose"
        }
      ],
      "outputs": [
        {
          "count": 4,
          "id": "minecraft:black_dye"
        }
      ],
      "power": 10,
      "time": 240
    }
  },
  {
    id: "continuity/mek_crushing/dye_minecraft_wither_rose",
    json: {
      "type": "mekanism:crushing",
      "input": {
        "count": 1,
        "item": "minecraft:wither_rose"
      },
      "output": {
        "count": 4,
        "id": "minecraft:black_dye"
      }
    }
  },
  {
    id: "continuity/eio_sag_milling/dye_minecraft_wither_rose",
    json: {
      "type": "enderio:sag_milling",
      "bonus": "chance_only",
      "energy": 1600,
      "input": {
        "item": "minecraft:wither_rose"
      },
      "outputs": [
        {
          "item": {
            "count": 4,
            "id": "minecraft:black_dye"
          }
        },
        {
          "chance": 0.25,
          "item": {
            "count": 1,
            "id": "minecraft:black_dye"
          }
        }
      ]
    }
  },
  {
    id: "continuity/tr_extractor/dye_minecraft_cornflower",
    json: {
      "type": "techreborn:extractor",
      "ingredients": [
        {
          "item": "minecraft:cornflower"
        }
      ],
      "outputs": [
        {
          "count": 4,
          "id": "minecraft:blue_dye"
        }
      ],
      "power": 10,
      "time": 240
    }
  },
  {
    id: "continuity/mek_crushing/dye_minecraft_cornflower",
    json: {
      "type": "mekanism:crushing",
      "input": {
        "count": 1,
        "item": "minecraft:cornflower"
      },
      "output": {
        "count": 4,
        "id": "minecraft:blue_dye"
      }
    }
  },
  {
    id: "continuity/eio_sag_milling/dye_minecraft_cornflower",
    json: {
      "type": "enderio:sag_milling",
      "bonus": "chance_only",
      "energy": 1600,
      "input": {
        "item": "minecraft:cornflower"
      },
      "outputs": [
        {
          "item": {
            "count": 4,
            "id": "minecraft:blue_dye"
          }
        },
        {
          "chance": 0.25,
          "item": {
            "count": 1,
            "id": "minecraft:blue_dye"
          }
        }
      ]
    }
  },
  {
    id: "continuity/tr_extractor/dye_minecraft_pitcher_plant",
    json: {
      "type": "techreborn:extractor",
      "ingredients": [
        {
          "item": "minecraft:pitcher_plant"
        }
      ],
      "outputs": [
        {
          "count": 4,
          "id": "minecraft:cyan_dye"
        }
      ],
      "power": 10,
      "time": 240
    }
  },
  {
    id: "continuity/mek_crushing/dye_minecraft_pitcher_plant",
    json: {
      "type": "mekanism:crushing",
      "input": {
        "count": 1,
        "item": "minecraft:pitcher_plant"
      },
      "output": {
        "count": 4,
        "id": "minecraft:cyan_dye"
      }
    }
  },
  {
    id: "continuity/eio_sag_milling/dye_minecraft_pitcher_plant",
    json: {
      "type": "enderio:sag_milling",
      "bonus": "chance_only",
      "energy": 1600,
      "input": {
        "item": "minecraft:pitcher_plant"
      },
      "outputs": [
        {
          "item": {
            "count": 4,
            "id": "minecraft:cyan_dye"
          }
        },
        {
          "chance": 0.25,
          "item": {
            "count": 1,
            "id": "minecraft:cyan_dye"
          }
        }
      ]
    }
  },
  {
    id: "continuity/tr_extractor/dye_minecraft_blue_orchid",
    json: {
      "type": "techreborn:extractor",
      "ingredients": [
        {
          "item": "minecraft:blue_orchid"
        }
      ],
      "outputs": [
        {
          "count": 4,
          "id": "minecraft:light_blue_dye"
        }
      ],
      "power": 10,
      "time": 240
    }
  },
  {
    id: "continuity/mek_crushing/dye_minecraft_blue_orchid",
    json: {
      "type": "mekanism:crushing",
      "input": {
        "count": 1,
        "item": "minecraft:blue_orchid"
      },
      "output": {
        "count": 4,
        "id": "minecraft:light_blue_dye"
      }
    }
  },
  {
    id: "continuity/eio_sag_milling/dye_minecraft_blue_orchid",
    json: {
      "type": "enderio:sag_milling",
      "bonus": "chance_only",
      "energy": 1600,
      "input": {
        "item": "minecraft:blue_orchid"
      },
      "outputs": [
        {
          "item": {
            "count": 4,
            "id": "minecraft:light_blue_dye"
          }
        },
        {
          "chance": 0.25,
          "item": {
            "count": 1,
            "id": "minecraft:light_blue_dye"
          }
        }
      ]
    }
  },
  {
    id: "continuity/oritech_grinder/dye_minecraft_blue_orchid",
    json: {
      "type": "oritech:grinder",
      "ingredients": [
        {
          "item": "minecraft:blue_orchid"
        }
      ],
      "results": [
        {
          "count": 4,
          "id": "minecraft:light_blue_dye"
        }
      ],
      "time": 80
    }
  },
  {
    id: "continuity/tr_extractor/dye_minecraft_azure_bluet",
    json: {
      "type": "techreborn:extractor",
      "ingredients": [
        {
          "item": "minecraft:azure_bluet"
        }
      ],
      "outputs": [
        {
          "count": 4,
          "id": "minecraft:light_gray_dye"
        }
      ],
      "power": 10,
      "time": 240
    }
  },
  {
    id: "continuity/mek_crushing/dye_minecraft_azure_bluet",
    json: {
      "type": "mekanism:crushing",
      "input": {
        "count": 1,
        "item": "minecraft:azure_bluet"
      },
      "output": {
        "count": 4,
        "id": "minecraft:light_gray_dye"
      }
    }
  },
  {
    id: "continuity/eio_sag_milling/dye_minecraft_azure_bluet",
    json: {
      "type": "enderio:sag_milling",
      "bonus": "chance_only",
      "energy": 1600,
      "input": {
        "item": "minecraft:azure_bluet"
      },
      "outputs": [
        {
          "item": {
            "count": 4,
            "id": "minecraft:light_gray_dye"
          }
        },
        {
          "chance": 0.25,
          "item": {
            "count": 1,
            "id": "minecraft:light_gray_dye"
          }
        }
      ]
    }
  },
  {
    id: "continuity/tr_extractor/dye_minecraft_oxeye_daisy",
    json: {
      "type": "techreborn:extractor",
      "ingredients": [
        {
          "item": "minecraft:oxeye_daisy"
        }
      ],
      "outputs": [
        {
          "count": 4,
          "id": "minecraft:light_gray_dye"
        }
      ],
      "power": 10,
      "time": 240
    }
  },
  {
    id: "continuity/mek_crushing/dye_minecraft_oxeye_daisy",
    json: {
      "type": "mekanism:crushing",
      "input": {
        "count": 1,
        "item": "minecraft:oxeye_daisy"
      },
      "output": {
        "count": 4,
        "id": "minecraft:light_gray_dye"
      }
    }
  },
  {
    id: "continuity/eio_sag_milling/dye_minecraft_oxeye_daisy",
    json: {
      "type": "enderio:sag_milling",
      "bonus": "chance_only",
      "energy": 1600,
      "input": {
        "item": "minecraft:oxeye_daisy"
      },
      "outputs": [
        {
          "item": {
            "count": 4,
            "id": "minecraft:light_gray_dye"
          }
        },
        {
          "chance": 0.25,
          "item": {
            "count": 1,
            "id": "minecraft:light_gray_dye"
          }
        }
      ]
    }
  },
  {
    id: "continuity/tr_extractor/dye_minecraft_white_tulip",
    json: {
      "type": "techreborn:extractor",
      "ingredients": [
        {
          "item": "minecraft:white_tulip"
        }
      ],
      "outputs": [
        {
          "count": 4,
          "id": "minecraft:light_gray_dye"
        }
      ],
      "power": 10,
      "time": 240
    }
  },
  {
    id: "continuity/mek_crushing/dye_minecraft_white_tulip",
    json: {
      "type": "mekanism:crushing",
      "input": {
        "count": 1,
        "item": "minecraft:white_tulip"
      },
      "output": {
        "count": 4,
        "id": "minecraft:light_gray_dye"
      }
    }
  },
  {
    id: "continuity/eio_sag_milling/dye_minecraft_white_tulip",
    json: {
      "type": "enderio:sag_milling",
      "bonus": "chance_only",
      "energy": 1600,
      "input": {
        "item": "minecraft:white_tulip"
      },
      "outputs": [
        {
          "item": {
            "count": 4,
            "id": "minecraft:light_gray_dye"
          }
        },
        {
          "chance": 0.25,
          "item": {
            "count": 1,
            "id": "minecraft:light_gray_dye"
          }
        }
      ]
    }
  },
  {
    id: "continuity/tr_extractor/dye_minecraft_allium",
    json: {
      "type": "techreborn:extractor",
      "ingredients": [
        {
          "item": "minecraft:allium"
        }
      ],
      "outputs": [
        {
          "count": 4,
          "id": "minecraft:magenta_dye"
        }
      ],
      "power": 10,
      "time": 240
    }
  },
  {
    id: "continuity/mek_crushing/dye_minecraft_allium",
    json: {
      "type": "mekanism:crushing",
      "input": {
        "count": 1,
        "item": "minecraft:allium"
      },
      "output": {
        "count": 4,
        "id": "minecraft:magenta_dye"
      }
    }
  },
  {
    id: "continuity/eio_sag_milling/dye_minecraft_allium",
    json: {
      "type": "enderio:sag_milling",
      "bonus": "chance_only",
      "energy": 1600,
      "input": {
        "item": "minecraft:allium"
      },
      "outputs": [
        {
          "item": {
            "count": 4,
            "id": "minecraft:magenta_dye"
          }
        },
        {
          "chance": 0.25,
          "item": {
            "count": 1,
            "id": "minecraft:magenta_dye"
          }
        }
      ]
    }
  },
  {
    id: "continuity/tr_extractor/dye_minecraft_lilac",
    json: {
      "type": "techreborn:extractor",
      "ingredients": [
        {
          "item": "minecraft:lilac"
        }
      ],
      "outputs": [
        {
          "count": 4,
          "id": "minecraft:magenta_dye"
        }
      ],
      "power": 10,
      "time": 240
    }
  },
  {
    id: "continuity/mek_crushing/dye_minecraft_lilac",
    json: {
      "type": "mekanism:crushing",
      "input": {
        "count": 1,
        "item": "minecraft:lilac"
      },
      "output": {
        "count": 4,
        "id": "minecraft:magenta_dye"
      }
    }
  },
  {
    id: "continuity/eio_sag_milling/dye_minecraft_lilac",
    json: {
      "type": "enderio:sag_milling",
      "bonus": "chance_only",
      "energy": 1600,
      "input": {
        "item": "minecraft:lilac"
      },
      "outputs": [
        {
          "item": {
            "count": 4,
            "id": "minecraft:magenta_dye"
          }
        },
        {
          "chance": 0.25,
          "item": {
            "count": 1,
            "id": "minecraft:magenta_dye"
          }
        }
      ]
    }
  },
  {
    id: "continuity/tr_extractor/dye_minecraft_orange_tulip",
    json: {
      "type": "techreborn:extractor",
      "ingredients": [
        {
          "item": "minecraft:orange_tulip"
        }
      ],
      "outputs": [
        {
          "count": 4,
          "id": "minecraft:orange_dye"
        }
      ],
      "power": 10,
      "time": 240
    }
  },
  {
    id: "continuity/mek_crushing/dye_minecraft_orange_tulip",
    json: {
      "type": "mekanism:crushing",
      "input": {
        "count": 1,
        "item": "minecraft:orange_tulip"
      },
      "output": {
        "count": 4,
        "id": "minecraft:orange_dye"
      }
    }
  },
  {
    id: "continuity/eio_sag_milling/dye_minecraft_orange_tulip",
    json: {
      "type": "enderio:sag_milling",
      "bonus": "chance_only",
      "energy": 1600,
      "input": {
        "item": "minecraft:orange_tulip"
      },
      "outputs": [
        {
          "item": {
            "count": 4,
            "id": "minecraft:orange_dye"
          }
        },
        {
          "chance": 0.25,
          "item": {
            "count": 1,
            "id": "minecraft:orange_dye"
          }
        }
      ]
    }
  },
  {
    id: "continuity/tr_extractor/dye_minecraft_torchflower",
    json: {
      "type": "techreborn:extractor",
      "ingredients": [
        {
          "item": "minecraft:torchflower"
        }
      ],
      "outputs": [
        {
          "count": 4,
          "id": "minecraft:orange_dye"
        }
      ],
      "power": 10,
      "time": 240
    }
  },
  {
    id: "continuity/mek_crushing/dye_minecraft_torchflower",
    json: {
      "type": "mekanism:crushing",
      "input": {
        "count": 1,
        "item": "minecraft:torchflower"
      },
      "output": {
        "count": 4,
        "id": "minecraft:orange_dye"
      }
    }
  },
  {
    id: "continuity/eio_sag_milling/dye_minecraft_torchflower",
    json: {
      "type": "enderio:sag_milling",
      "bonus": "chance_only",
      "energy": 1600,
      "input": {
        "item": "minecraft:torchflower"
      },
      "outputs": [
        {
          "item": {
            "count": 4,
            "id": "minecraft:orange_dye"
          }
        },
        {
          "chance": 0.25,
          "item": {
            "count": 1,
            "id": "minecraft:orange_dye"
          }
        }
      ]
    }
  },
  {
    id: "continuity/tr_extractor/dye_minecraft_peony",
    json: {
      "type": "techreborn:extractor",
      "ingredients": [
        {
          "item": "minecraft:peony"
        }
      ],
      "outputs": [
        {
          "count": 4,
          "id": "minecraft:pink_dye"
        }
      ],
      "power": 10,
      "time": 240
    }
  },
  {
    id: "continuity/mek_crushing/dye_minecraft_peony",
    json: {
      "type": "mekanism:crushing",
      "input": {
        "count": 1,
        "item": "minecraft:peony"
      },
      "output": {
        "count": 4,
        "id": "minecraft:pink_dye"
      }
    }
  },
  {
    id: "continuity/eio_sag_milling/dye_minecraft_peony",
    json: {
      "type": "enderio:sag_milling",
      "bonus": "chance_only",
      "energy": 1600,
      "input": {
        "item": "minecraft:peony"
      },
      "outputs": [
        {
          "item": {
            "count": 4,
            "id": "minecraft:pink_dye"
          }
        },
        {
          "chance": 0.25,
          "item": {
            "count": 1,
            "id": "minecraft:pink_dye"
          }
        }
      ]
    }
  },
  {
    id: "continuity/tr_extractor/dye_minecraft_pink_petals",
    json: {
      "type": "techreborn:extractor",
      "ingredients": [
        {
          "item": "minecraft:pink_petals"
        }
      ],
      "outputs": [
        {
          "count": 4,
          "id": "minecraft:pink_dye"
        }
      ],
      "power": 10,
      "time": 240
    }
  },
  {
    id: "continuity/mek_crushing/dye_minecraft_pink_petals",
    json: {
      "type": "mekanism:crushing",
      "input": {
        "count": 1,
        "item": "minecraft:pink_petals"
      },
      "output": {
        "count": 4,
        "id": "minecraft:pink_dye"
      }
    }
  },
  {
    id: "continuity/eio_sag_milling/dye_minecraft_pink_petals",
    json: {
      "type": "enderio:sag_milling",
      "bonus": "chance_only",
      "energy": 1600,
      "input": {
        "item": "minecraft:pink_petals"
      },
      "outputs": [
        {
          "item": {
            "count": 4,
            "id": "minecraft:pink_dye"
          }
        },
        {
          "chance": 0.25,
          "item": {
            "count": 1,
            "id": "minecraft:pink_dye"
          }
        }
      ]
    }
  },
  {
    id: "continuity/tr_extractor/dye_minecraft_pink_tulip",
    json: {
      "type": "techreborn:extractor",
      "ingredients": [
        {
          "item": "minecraft:pink_tulip"
        }
      ],
      "outputs": [
        {
          "count": 4,
          "id": "minecraft:pink_dye"
        }
      ],
      "power": 10,
      "time": 240
    }
  },
  {
    id: "continuity/mek_crushing/dye_minecraft_pink_tulip",
    json: {
      "type": "mekanism:crushing",
      "input": {
        "count": 1,
        "item": "minecraft:pink_tulip"
      },
      "output": {
        "count": 4,
        "id": "minecraft:pink_dye"
      }
    }
  },
  {
    id: "continuity/eio_sag_milling/dye_minecraft_pink_tulip",
    json: {
      "type": "enderio:sag_milling",
      "bonus": "chance_only",
      "energy": 1600,
      "input": {
        "item": "minecraft:pink_tulip"
      },
      "outputs": [
        {
          "item": {
            "count": 4,
            "id": "minecraft:pink_dye"
          }
        },
        {
          "chance": 0.25,
          "item": {
            "count": 1,
            "id": "minecraft:pink_dye"
          }
        }
      ]
    }
  },
  {
    id: "continuity/tr_extractor/dye_minecraft_poppy",
    json: {
      "type": "techreborn:extractor",
      "ingredients": [
        {
          "item": "minecraft:poppy"
        }
      ],
      "outputs": [
        {
          "count": 4,
          "id": "minecraft:red_dye"
        }
      ],
      "power": 10,
      "time": 240
    }
  },
  {
    id: "continuity/mek_crushing/dye_minecraft_poppy",
    json: {
      "type": "mekanism:crushing",
      "input": {
        "count": 1,
        "item": "minecraft:poppy"
      },
      "output": {
        "count": 4,
        "id": "minecraft:red_dye"
      }
    }
  },
  {
    id: "continuity/eio_sag_milling/dye_minecraft_poppy",
    json: {
      "type": "enderio:sag_milling",
      "bonus": "chance_only",
      "energy": 1600,
      "input": {
        "item": "minecraft:poppy"
      },
      "outputs": [
        {
          "item": {
            "count": 4,
            "id": "minecraft:red_dye"
          }
        },
        {
          "chance": 0.25,
          "item": {
            "count": 1,
            "id": "minecraft:red_dye"
          }
        }
      ]
    }
  },
  {
    id: "continuity/tr_extractor/dye_minecraft_rose_bush",
    json: {
      "type": "techreborn:extractor",
      "ingredients": [
        {
          "item": "minecraft:rose_bush"
        }
      ],
      "outputs": [
        {
          "count": 4,
          "id": "minecraft:red_dye"
        }
      ],
      "power": 10,
      "time": 240
    }
  },
  {
    id: "continuity/mek_crushing/dye_minecraft_rose_bush",
    json: {
      "type": "mekanism:crushing",
      "input": {
        "count": 1,
        "item": "minecraft:rose_bush"
      },
      "output": {
        "count": 4,
        "id": "minecraft:red_dye"
      }
    }
  },
  {
    id: "continuity/eio_sag_milling/dye_minecraft_rose_bush",
    json: {
      "type": "enderio:sag_milling",
      "bonus": "chance_only",
      "energy": 1600,
      "input": {
        "item": "minecraft:rose_bush"
      },
      "outputs": [
        {
          "item": {
            "count": 4,
            "id": "minecraft:red_dye"
          }
        },
        {
          "chance": 0.25,
          "item": {
            "count": 1,
            "id": "minecraft:red_dye"
          }
        }
      ]
    }
  },
  {
    id: "continuity/tr_extractor/dye_minecraft_red_tulip",
    json: {
      "type": "techreborn:extractor",
      "ingredients": [
        {
          "item": "minecraft:red_tulip"
        }
      ],
      "outputs": [
        {
          "count": 4,
          "id": "minecraft:red_dye"
        }
      ],
      "power": 10,
      "time": 240
    }
  },
  {
    id: "continuity/mek_crushing/dye_minecraft_red_tulip",
    json: {
      "type": "mekanism:crushing",
      "input": {
        "count": 1,
        "item": "minecraft:red_tulip"
      },
      "output": {
        "count": 4,
        "id": "minecraft:red_dye"
      }
    }
  },
  {
    id: "continuity/eio_sag_milling/dye_minecraft_red_tulip",
    json: {
      "type": "enderio:sag_milling",
      "bonus": "chance_only",
      "energy": 1600,
      "input": {
        "item": "minecraft:red_tulip"
      },
      "outputs": [
        {
          "item": {
            "count": 4,
            "id": "minecraft:red_dye"
          }
        },
        {
          "chance": 0.25,
          "item": {
            "count": 1,
            "id": "minecraft:red_dye"
          }
        }
      ]
    }
  },
  {
    id: "continuity/tr_extractor/dye_minecraft_lily_of_the_valley",
    json: {
      "type": "techreborn:extractor",
      "ingredients": [
        {
          "item": "minecraft:lily_of_the_valley"
        }
      ],
      "outputs": [
        {
          "count": 4,
          "id": "minecraft:white_dye"
        }
      ],
      "power": 10,
      "time": 240
    }
  },
  {
    id: "continuity/mek_crushing/dye_minecraft_lily_of_the_valley",
    json: {
      "type": "mekanism:crushing",
      "input": {
        "count": 1,
        "item": "minecraft:lily_of_the_valley"
      },
      "output": {
        "count": 4,
        "id": "minecraft:white_dye"
      }
    }
  },
  {
    id: "continuity/eio_sag_milling/dye_minecraft_lily_of_the_valley",
    json: {
      "type": "enderio:sag_milling",
      "bonus": "chance_only",
      "energy": 1600,
      "input": {
        "item": "minecraft:lily_of_the_valley"
      },
      "outputs": [
        {
          "item": {
            "count": 4,
            "id": "minecraft:white_dye"
          }
        },
        {
          "chance": 0.25,
          "item": {
            "count": 1,
            "id": "minecraft:white_dye"
          }
        }
      ]
    }
  },
  {
    id: "continuity/oritech_grinder/dye_minecraft_lily_of_the_valley",
    json: {
      "type": "oritech:grinder",
      "ingredients": [
        {
          "item": "minecraft:lily_of_the_valley"
        }
      ],
      "results": [
        {
          "count": 4,
          "id": "minecraft:white_dye"
        }
      ],
      "time": 80
    }
  },
  {
    id: "continuity/tr_extractor/dye_minecraft_dandelion",
    json: {
      "type": "techreborn:extractor",
      "ingredients": [
        {
          "item": "minecraft:dandelion"
        }
      ],
      "outputs": [
        {
          "count": 4,
          "id": "minecraft:yellow_dye"
        }
      ],
      "power": 10,
      "time": 240
    }
  },
  {
    id: "continuity/mek_crushing/dye_minecraft_dandelion",
    json: {
      "type": "mekanism:crushing",
      "input": {
        "count": 1,
        "item": "minecraft:dandelion"
      },
      "output": {
        "count": 4,
        "id": "minecraft:yellow_dye"
      }
    }
  },
  {
    id: "continuity/eio_sag_milling/dye_minecraft_dandelion",
    json: {
      "type": "enderio:sag_milling",
      "bonus": "chance_only",
      "energy": 1600,
      "input": {
        "item": "minecraft:dandelion"
      },
      "outputs": [
        {
          "item": {
            "count": 4,
            "id": "minecraft:yellow_dye"
          }
        },
        {
          "chance": 0.25,
          "item": {
            "count": 1,
            "id": "minecraft:yellow_dye"
          }
        }
      ]
    }
  },
  {
    id: "continuity/tr_extractor/dye_minecraft_sunflower",
    json: {
      "type": "techreborn:extractor",
      "ingredients": [
        {
          "item": "minecraft:sunflower"
        }
      ],
      "outputs": [
        {
          "count": 4,
          "id": "minecraft:yellow_dye"
        }
      ],
      "power": 10,
      "time": 240
    }
  },
  {
    id: "continuity/mek_crushing/dye_minecraft_sunflower",
    json: {
      "type": "mekanism:crushing",
      "input": {
        "count": 1,
        "item": "minecraft:sunflower"
      },
      "output": {
        "count": 4,
        "id": "minecraft:yellow_dye"
      }
    }
  },
  {
    id: "continuity/eio_sag_milling/dye_minecraft_sunflower",
    json: {
      "type": "enderio:sag_milling",
      "bonus": "chance_only",
      "energy": 1600,
      "input": {
        "item": "minecraft:sunflower"
      },
      "outputs": [
        {
          "item": {
            "count": 4,
            "id": "minecraft:yellow_dye"
          }
        },
        {
          "chance": 0.25,
          "item": {
            "count": 1,
            "id": "minecraft:yellow_dye"
          }
        }
      ]
    }
  },
  {
    id: "continuity/tr_extractor/dye_eternal_starlight_blue_crystalfleur",
    json: {
      "type": "techreborn:extractor",
      "ingredients": [
        {
          "item": "eternal_starlight:blue_crystalfleur"
        }
      ],
      "outputs": [
        {
          "count": 4,
          "id": "minecraft:blue_dye"
        }
      ],
      "power": 10,
      "time": 240
    }
  },
  {
    id: "continuity/mek_crushing/dye_eternal_starlight_blue_crystalfleur",
    json: {
      "type": "mekanism:crushing",
      "input": {
        "count": 1,
        "item": "eternal_starlight:blue_crystalfleur"
      },
      "output": {
        "count": 4,
        "id": "minecraft:blue_dye"
      }
    }
  },
  {
    id: "continuity/eio_sag_milling/dye_eternal_starlight_blue_crystalfleur",
    json: {
      "type": "enderio:sag_milling",
      "bonus": "chance_only",
      "energy": 1600,
      "input": {
        "item": "eternal_starlight:blue_crystalfleur"
      },
      "outputs": [
        {
          "item": {
            "count": 4,
            "id": "minecraft:blue_dye"
          }
        },
        {
          "chance": 0.25,
          "item": {
            "count": 1,
            "id": "minecraft:blue_dye"
          }
        }
      ]
    }
  },
  {
    id: "continuity/oritech_grinder/dye_eternal_starlight_blue_crystalfleur",
    json: {
      "type": "oritech:grinder",
      "ingredients": [
        {
          "item": "eternal_starlight:blue_crystalfleur"
        }
      ],
      "results": [
        {
          "count": 4,
          "id": "minecraft:blue_dye"
        }
      ],
      "time": 80
    }
  },
  {
    id: "continuity/tr_extractor/dye_eternal_starlight_starlight_flower",
    json: {
      "type": "techreborn:extractor",
      "ingredients": [
        {
          "item": "eternal_starlight:starlight_flower"
        }
      ],
      "outputs": [
        {
          "count": 4,
          "id": "minecraft:blue_dye"
        }
      ],
      "power": 10,
      "time": 240
    }
  },
  {
    id: "continuity/mek_crushing/dye_eternal_starlight_starlight_flower",
    json: {
      "type": "mekanism:crushing",
      "input": {
        "count": 1,
        "item": "eternal_starlight:starlight_flower"
      },
      "output": {
        "count": 4,
        "id": "minecraft:blue_dye"
      }
    }
  },
  {
    id: "continuity/eio_sag_milling/dye_eternal_starlight_starlight_flower",
    json: {
      "type": "enderio:sag_milling",
      "bonus": "chance_only",
      "energy": 1600,
      "input": {
        "item": "eternal_starlight:starlight_flower"
      },
      "outputs": [
        {
          "item": {
            "count": 4,
            "id": "minecraft:blue_dye"
          }
        },
        {
          "chance": 0.25,
          "item": {
            "count": 1,
            "id": "minecraft:blue_dye"
          }
        }
      ]
    }
  },
  {
    id: "continuity/oritech_grinder/dye_eternal_starlight_starlight_flower",
    json: {
      "type": "oritech:grinder",
      "ingredients": [
        {
          "item": "eternal_starlight:starlight_flower"
        }
      ],
      "results": [
        {
          "count": 4,
          "id": "minecraft:blue_dye"
        }
      ],
      "time": 80
    }
  },
  {
    id: "continuity/tr_extractor/dye_eternal_starlight_conebloom",
    json: {
      "type": "techreborn:extractor",
      "ingredients": [
        {
          "item": "eternal_starlight:conebloom"
        }
      ],
      "outputs": [
        {
          "count": 4,
          "id": "minecraft:brown_dye"
        }
      ],
      "power": 10,
      "time": 240
    }
  },
  {
    id: "continuity/mek_crushing/dye_eternal_starlight_conebloom",
    json: {
      "type": "mekanism:crushing",
      "input": {
        "count": 1,
        "item": "eternal_starlight:conebloom"
      },
      "output": {
        "count": 4,
        "id": "minecraft:brown_dye"
      }
    }
  },
  {
    id: "continuity/eio_sag_milling/dye_eternal_starlight_conebloom",
    json: {
      "type": "enderio:sag_milling",
      "bonus": "chance_only",
      "energy": 1600,
      "input": {
        "item": "eternal_starlight:conebloom"
      },
      "outputs": [
        {
          "item": {
            "count": 4,
            "id": "minecraft:brown_dye"
          }
        },
        {
          "chance": 0.25,
          "item": {
            "count": 1,
            "id": "minecraft:brown_dye"
          }
        }
      ]
    }
  },
  {
    id: "continuity/oritech_grinder/dye_eternal_starlight_conebloom",
    json: {
      "type": "oritech:grinder",
      "ingredients": [
        {
          "item": "eternal_starlight:conebloom"
        }
      ],
      "results": [
        {
          "count": 4,
          "id": "minecraft:brown_dye"
        }
      ],
      "time": 80
    }
  },
  {
    id: "continuity/tr_extractor/dye_eternal_starlight_swamp_rose",
    json: {
      "type": "techreborn:extractor",
      "ingredients": [
        {
          "item": "eternal_starlight:swamp_rose"
        }
      ],
      "outputs": [
        {
          "count": 4,
          "id": "minecraft:green_dye"
        }
      ],
      "power": 10,
      "time": 240
    }
  },
  {
    id: "continuity/mek_crushing/dye_eternal_starlight_swamp_rose",
    json: {
      "type": "mekanism:crushing",
      "input": {
        "count": 1,
        "item": "eternal_starlight:swamp_rose"
      },
      "output": {
        "count": 4,
        "id": "minecraft:green_dye"
      }
    }
  },
  {
    id: "continuity/eio_sag_milling/dye_eternal_starlight_swamp_rose",
    json: {
      "type": "enderio:sag_milling",
      "bonus": "chance_only",
      "energy": 1600,
      "input": {
        "item": "eternal_starlight:swamp_rose"
      },
      "outputs": [
        {
          "item": {
            "count": 4,
            "id": "minecraft:green_dye"
          }
        },
        {
          "chance": 0.25,
          "item": {
            "count": 1,
            "id": "minecraft:green_dye"
          }
        }
      ]
    }
  },
  {
    id: "continuity/oritech_grinder/dye_eternal_starlight_swamp_rose",
    json: {
      "type": "oritech:grinder",
      "ingredients": [
        {
          "item": "eternal_starlight:swamp_rose"
        }
      ],
      "results": [
        {
          "count": 4,
          "id": "minecraft:green_dye"
        }
      ],
      "time": 80
    }
  },
  {
    id: "continuity/tr_extractor/dye_eternal_starlight_orange_scarlet_bud",
    json: {
      "type": "techreborn:extractor",
      "ingredients": [
        {
          "item": "eternal_starlight:orange_scarlet_bud"
        }
      ],
      "outputs": [
        {
          "count": 4,
          "id": "minecraft:orange_dye"
        }
      ],
      "power": 10,
      "time": 240
    }
  },
  {
    id: "continuity/mek_crushing/dye_eternal_starlight_orange_scarlet_bud",
    json: {
      "type": "mekanism:crushing",
      "input": {
        "count": 1,
        "item": "eternal_starlight:orange_scarlet_bud"
      },
      "output": {
        "count": 4,
        "id": "minecraft:orange_dye"
      }
    }
  },
  {
    id: "continuity/eio_sag_milling/dye_eternal_starlight_orange_scarlet_bud",
    json: {
      "type": "enderio:sag_milling",
      "bonus": "chance_only",
      "energy": 1600,
      "input": {
        "item": "eternal_starlight:orange_scarlet_bud"
      },
      "outputs": [
        {
          "item": {
            "count": 4,
            "id": "minecraft:orange_dye"
          }
        },
        {
          "chance": 0.25,
          "item": {
            "count": 1,
            "id": "minecraft:orange_dye"
          }
        }
      ]
    }
  },
  {
    id: "continuity/oritech_grinder/dye_eternal_starlight_orange_scarlet_bud",
    json: {
      "type": "oritech:grinder",
      "ingredients": [
        {
          "item": "eternal_starlight:orange_scarlet_bud"
        }
      ],
      "results": [
        {
          "count": 4,
          "id": "minecraft:orange_dye"
        }
      ],
      "time": 80
    }
  },
  {
    id: "continuity/tr_extractor/dye_eternal_starlight_sunset_thornbloom",
    json: {
      "type": "techreborn:extractor",
      "ingredients": [
        {
          "item": "eternal_starlight:sunset_thornbloom"
        }
      ],
      "outputs": [
        {
          "count": 4,
          "id": "minecraft:orange_dye"
        }
      ],
      "power": 10,
      "time": 240
    }
  },
  {
    id: "continuity/mek_crushing/dye_eternal_starlight_sunset_thornbloom",
    json: {
      "type": "mekanism:crushing",
      "input": {
        "count": 1,
        "item": "eternal_starlight:sunset_thornbloom"
      },
      "output": {
        "count": 4,
        "id": "minecraft:orange_dye"
      }
    }
  },
  {
    id: "continuity/eio_sag_milling/dye_eternal_starlight_sunset_thornbloom",
    json: {
      "type": "enderio:sag_milling",
      "bonus": "chance_only",
      "energy": 1600,
      "input": {
        "item": "eternal_starlight:sunset_thornbloom"
      },
      "outputs": [
        {
          "item": {
            "count": 4,
            "id": "minecraft:orange_dye"
          }
        },
        {
          "chance": 0.25,
          "item": {
            "count": 1,
            "id": "minecraft:orange_dye"
          }
        }
      ]
    }
  },
  {
    id: "continuity/oritech_grinder/dye_eternal_starlight_sunset_thornbloom",
    json: {
      "type": "oritech:grinder",
      "ingredients": [
        {
          "item": "eternal_starlight:sunset_thornbloom"
        }
      ],
      "results": [
        {
          "count": 4,
          "id": "minecraft:orange_dye"
        }
      ],
      "time": 80
    }
  },
  {
    id: "continuity/tr_extractor/dye_eternal_starlight_withered_starlight_flower",
    json: {
      "type": "techreborn:extractor",
      "ingredients": [
        {
          "item": "eternal_starlight:withered_starlight_flower"
        }
      ],
      "outputs": [
        {
          "count": 4,
          "id": "minecraft:orange_dye"
        }
      ],
      "power": 10,
      "time": 240
    }
  },
  {
    id: "continuity/mek_crushing/dye_eternal_starlight_withered_starlight_flower",
    json: {
      "type": "mekanism:crushing",
      "input": {
        "count": 1,
        "item": "eternal_starlight:withered_starlight_flower"
      },
      "output": {
        "count": 4,
        "id": "minecraft:orange_dye"
      }
    }
  },
  {
    id: "continuity/eio_sag_milling/dye_eternal_starlight_withered_starlight_flower",
    json: {
      "type": "enderio:sag_milling",
      "bonus": "chance_only",
      "energy": 1600,
      "input": {
        "item": "eternal_starlight:withered_starlight_flower"
      },
      "outputs": [
        {
          "item": {
            "count": 4,
            "id": "minecraft:orange_dye"
          }
        },
        {
          "chance": 0.25,
          "item": {
            "count": 1,
            "id": "minecraft:orange_dye"
          }
        }
      ]
    }
  },
  {
    id: "continuity/oritech_grinder/dye_eternal_starlight_withered_starlight_flower",
    json: {
      "type": "oritech:grinder",
      "ingredients": [
        {
          "item": "eternal_starlight:withered_starlight_flower"
        }
      ],
      "results": [
        {
          "count": 4,
          "id": "minecraft:orange_dye"
        }
      ],
      "time": 80
    }
  },
  {
    id: "continuity/tr_extractor/dye_eternal_starlight_pink_rose",
    json: {
      "type": "techreborn:extractor",
      "ingredients": [
        {
          "item": "eternal_starlight:pink_rose"
        }
      ],
      "outputs": [
        {
          "count": 4,
          "id": "minecraft:pink_dye"
        }
      ],
      "power": 10,
      "time": 240
    }
  },
  {
    id: "continuity/mek_crushing/dye_eternal_starlight_pink_rose",
    json: {
      "type": "mekanism:crushing",
      "input": {
        "count": 1,
        "item": "eternal_starlight:pink_rose"
      },
      "output": {
        "count": 4,
        "id": "minecraft:pink_dye"
      }
    }
  },
  {
    id: "continuity/eio_sag_milling/dye_eternal_starlight_pink_rose",
    json: {
      "type": "enderio:sag_milling",
      "bonus": "chance_only",
      "energy": 1600,
      "input": {
        "item": "eternal_starlight:pink_rose"
      },
      "outputs": [
        {
          "item": {
            "count": 4,
            "id": "minecraft:pink_dye"
          }
        },
        {
          "chance": 0.25,
          "item": {
            "count": 1,
            "id": "minecraft:pink_dye"
          }
        }
      ]
    }
  },
  {
    id: "continuity/oritech_grinder/dye_eternal_starlight_pink_rose",
    json: {
      "type": "oritech:grinder",
      "ingredients": [
        {
          "item": "eternal_starlight:pink_rose"
        }
      ],
      "results": [
        {
          "count": 4,
          "id": "minecraft:pink_dye"
        }
      ],
      "time": 80
    }
  },
  {
    id: "continuity/tr_extractor/dye_eternal_starlight_pink_rose_bush",
    json: {
      "type": "techreborn:extractor",
      "ingredients": [
        {
          "item": "eternal_starlight:pink_rose_bush"
        }
      ],
      "outputs": [
        {
          "count": 4,
          "id": "minecraft:pink_dye"
        }
      ],
      "power": 10,
      "time": 240
    }
  },
  {
    id: "continuity/mek_crushing/dye_eternal_starlight_pink_rose_bush",
    json: {
      "type": "mekanism:crushing",
      "input": {
        "count": 1,
        "item": "eternal_starlight:pink_rose_bush"
      },
      "output": {
        "count": 4,
        "id": "minecraft:pink_dye"
      }
    }
  },
  {
    id: "continuity/eio_sag_milling/dye_eternal_starlight_pink_rose_bush",
    json: {
      "type": "enderio:sag_milling",
      "bonus": "chance_only",
      "energy": 1600,
      "input": {
        "item": "eternal_starlight:pink_rose_bush"
      },
      "outputs": [
        {
          "item": {
            "count": 4,
            "id": "minecraft:pink_dye"
          }
        },
        {
          "chance": 0.25,
          "item": {
            "count": 1,
            "id": "minecraft:pink_dye"
          }
        }
      ]
    }
  },
  {
    id: "continuity/oritech_grinder/dye_eternal_starlight_pink_rose_bush",
    json: {
      "type": "oritech:grinder",
      "ingredients": [
        {
          "item": "eternal_starlight:pink_rose_bush"
        }
      ],
      "results": [
        {
          "count": 4,
          "id": "minecraft:pink_dye"
        }
      ],
      "time": 80
    }
  },
  {
    id: "continuity/tr_extractor/dye_eternal_starlight_whisperbloom",
    json: {
      "type": "techreborn:extractor",
      "ingredients": [
        {
          "item": "eternal_starlight:whisperbloom"
        }
      ],
      "outputs": [
        {
          "count": 4,
          "id": "minecraft:pink_dye"
        }
      ],
      "power": 10,
      "time": 240
    }
  },
  {
    id: "continuity/mek_crushing/dye_eternal_starlight_whisperbloom",
    json: {
      "type": "mekanism:crushing",
      "input": {
        "count": 1,
        "item": "eternal_starlight:whisperbloom"
      },
      "output": {
        "count": 4,
        "id": "minecraft:pink_dye"
      }
    }
  },
  {
    id: "continuity/eio_sag_milling/dye_eternal_starlight_whisperbloom",
    json: {
      "type": "enderio:sag_milling",
      "bonus": "chance_only",
      "energy": 1600,
      "input": {
        "item": "eternal_starlight:whisperbloom"
      },
      "outputs": [
        {
          "item": {
            "count": 4,
            "id": "minecraft:pink_dye"
          }
        },
        {
          "chance": 0.25,
          "item": {
            "count": 1,
            "id": "minecraft:pink_dye"
          }
        }
      ]
    }
  },
  {
    id: "continuity/oritech_grinder/dye_eternal_starlight_whisperbloom",
    json: {
      "type": "oritech:grinder",
      "ingredients": [
        {
          "item": "eternal_starlight:whisperbloom"
        }
      ],
      "results": [
        {
          "count": 4,
          "id": "minecraft:pink_dye"
        }
      ],
      "time": 80
    }
  },
  {
    id: "continuity/tr_extractor/dye_eternal_starlight_desert_amethysia",
    json: {
      "type": "techreborn:extractor",
      "ingredients": [
        {
          "item": "eternal_starlight:desert_amethysia"
        }
      ],
      "outputs": [
        {
          "count": 4,
          "id": "minecraft:purple_dye"
        }
      ],
      "power": 10,
      "time": 240
    }
  },
  {
    id: "continuity/mek_crushing/dye_eternal_starlight_desert_amethysia",
    json: {
      "type": "mekanism:crushing",
      "input": {
        "count": 1,
        "item": "eternal_starlight:desert_amethysia"
      },
      "output": {
        "count": 4,
        "id": "minecraft:purple_dye"
      }
    }
  },
  {
    id: "continuity/eio_sag_milling/dye_eternal_starlight_desert_amethysia",
    json: {
      "type": "enderio:sag_milling",
      "bonus": "chance_only",
      "energy": 1600,
      "input": {
        "item": "eternal_starlight:desert_amethysia"
      },
      "outputs": [
        {
          "item": {
            "count": 4,
            "id": "minecraft:purple_dye"
          }
        },
        {
          "chance": 0.25,
          "item": {
            "count": 1,
            "id": "minecraft:purple_dye"
          }
        }
      ]
    }
  },
  {
    id: "continuity/oritech_grinder/dye_eternal_starlight_desert_amethysia",
    json: {
      "type": "oritech:grinder",
      "ingredients": [
        {
          "item": "eternal_starlight:desert_amethysia"
        }
      ],
      "results": [
        {
          "count": 4,
          "id": "minecraft:purple_dye"
        }
      ],
      "time": 80
    }
  },
  {
    id: "continuity/tr_extractor/dye_eternal_starlight_purple_scarlet_bud",
    json: {
      "type": "techreborn:extractor",
      "ingredients": [
        {
          "item": "eternal_starlight:purple_scarlet_bud"
        }
      ],
      "outputs": [
        {
          "count": 4,
          "id": "minecraft:purple_dye"
        }
      ],
      "power": 10,
      "time": 240
    }
  },
  {
    id: "continuity/mek_crushing/dye_eternal_starlight_purple_scarlet_bud",
    json: {
      "type": "mekanism:crushing",
      "input": {
        "count": 1,
        "item": "eternal_starlight:purple_scarlet_bud"
      },
      "output": {
        "count": 4,
        "id": "minecraft:purple_dye"
      }
    }
  },
  {
    id: "continuity/eio_sag_milling/dye_eternal_starlight_purple_scarlet_bud",
    json: {
      "type": "enderio:sag_milling",
      "bonus": "chance_only",
      "energy": 1600,
      "input": {
        "item": "eternal_starlight:purple_scarlet_bud"
      },
      "outputs": [
        {
          "item": {
            "count": 4,
            "id": "minecraft:purple_dye"
          }
        },
        {
          "chance": 0.25,
          "item": {
            "count": 1,
            "id": "minecraft:purple_dye"
          }
        }
      ]
    }
  },
  {
    id: "continuity/oritech_grinder/dye_eternal_starlight_purple_scarlet_bud",
    json: {
      "type": "oritech:grinder",
      "ingredients": [
        {
          "item": "eternal_starlight:purple_scarlet_bud"
        }
      ],
      "results": [
        {
          "count": 4,
          "id": "minecraft:purple_dye"
        }
      ],
      "time": 80
    }
  },
  {
    id: "continuity/tr_extractor/dye_eternal_starlight_withered_desert_amethysia",
    json: {
      "type": "techreborn:extractor",
      "ingredients": [
        {
          "item": "eternal_starlight:withered_desert_amethysia"
        }
      ],
      "outputs": [
        {
          "count": 4,
          "id": "minecraft:purple_dye"
        }
      ],
      "power": 10,
      "time": 240
    }
  },
  {
    id: "continuity/mek_crushing/dye_eternal_starlight_withered_desert_amethysia",
    json: {
      "type": "mekanism:crushing",
      "input": {
        "count": 1,
        "item": "eternal_starlight:withered_desert_amethysia"
      },
      "output": {
        "count": 4,
        "id": "minecraft:purple_dye"
      }
    }
  },
  {
    id: "continuity/eio_sag_milling/dye_eternal_starlight_withered_desert_amethysia",
    json: {
      "type": "enderio:sag_milling",
      "bonus": "chance_only",
      "energy": 1600,
      "input": {
        "item": "eternal_starlight:withered_desert_amethysia"
      },
      "outputs": [
        {
          "item": {
            "count": 4,
            "id": "minecraft:purple_dye"
          }
        },
        {
          "chance": 0.25,
          "item": {
            "count": 1,
            "id": "minecraft:purple_dye"
          }
        }
      ]
    }
  },
  {
    id: "continuity/oritech_grinder/dye_eternal_starlight_withered_desert_amethysia",
    json: {
      "type": "oritech:grinder",
      "ingredients": [
        {
          "item": "eternal_starlight:withered_desert_amethysia"
        }
      ],
      "results": [
        {
          "count": 4,
          "id": "minecraft:purple_dye"
        }
      ],
      "time": 80
    }
  },
  {
    id: "continuity/tr_extractor/dye_eternal_starlight_fire_orchid",
    json: {
      "type": "techreborn:extractor",
      "ingredients": [
        {
          "item": "eternal_starlight:fire_orchid"
        }
      ],
      "outputs": [
        {
          "count": 4,
          "id": "minecraft:red_dye"
        }
      ],
      "power": 10,
      "time": 240
    }
  },
  {
    id: "continuity/mek_crushing/dye_eternal_starlight_fire_orchid",
    json: {
      "type": "mekanism:crushing",
      "input": {
        "count": 1,
        "item": "eternal_starlight:fire_orchid"
      },
      "output": {
        "count": 4,
        "id": "minecraft:red_dye"
      }
    }
  },
  {
    id: "continuity/eio_sag_milling/dye_eternal_starlight_fire_orchid",
    json: {
      "type": "enderio:sag_milling",
      "bonus": "chance_only",
      "energy": 1600,
      "input": {
        "item": "eternal_starlight:fire_orchid"
      },
      "outputs": [
        {
          "item": {
            "count": 4,
            "id": "minecraft:red_dye"
          }
        },
        {
          "chance": 0.25,
          "item": {
            "count": 1,
            "id": "minecraft:red_dye"
          }
        }
      ]
    }
  },
  {
    id: "continuity/oritech_grinder/dye_eternal_starlight_fire_orchid",
    json: {
      "type": "oritech:grinder",
      "ingredients": [
        {
          "item": "eternal_starlight:fire_orchid"
        }
      ],
      "results": [
        {
          "count": 4,
          "id": "minecraft:red_dye"
        }
      ],
      "time": 80
    }
  },
  {
    id: "continuity/tr_extractor/dye_eternal_starlight_red_crystalfleur",
    json: {
      "type": "techreborn:extractor",
      "ingredients": [
        {
          "item": "eternal_starlight:red_crystalfleur"
        }
      ],
      "outputs": [
        {
          "count": 4,
          "id": "minecraft:red_dye"
        }
      ],
      "power": 10,
      "time": 240
    }
  },
  {
    id: "continuity/mek_crushing/dye_eternal_starlight_red_crystalfleur",
    json: {
      "type": "mekanism:crushing",
      "input": {
        "count": 1,
        "item": "eternal_starlight:red_crystalfleur"
      },
      "output": {
        "count": 4,
        "id": "minecraft:red_dye"
      }
    }
  },
  {
    id: "continuity/eio_sag_milling/dye_eternal_starlight_red_crystalfleur",
    json: {
      "type": "enderio:sag_milling",
      "bonus": "chance_only",
      "energy": 1600,
      "input": {
        "item": "eternal_starlight:red_crystalfleur"
      },
      "outputs": [
        {
          "item": {
            "count": 4,
            "id": "minecraft:red_dye"
          }
        },
        {
          "chance": 0.25,
          "item": {
            "count": 1,
            "id": "minecraft:red_dye"
          }
        }
      ]
    }
  },
  {
    id: "continuity/oritech_grinder/dye_eternal_starlight_red_crystalfleur",
    json: {
      "type": "oritech:grinder",
      "ingredients": [
        {
          "item": "eternal_starlight:red_crystalfleur"
        }
      ],
      "results": [
        {
          "count": 4,
          "id": "minecraft:red_dye"
        }
      ],
      "time": 80
    }
  },
  {
    id: "continuity/tr_extractor/dye_eternal_starlight_red_scarlet_bud",
    json: {
      "type": "techreborn:extractor",
      "ingredients": [
        {
          "item": "eternal_starlight:red_scarlet_bud"
        }
      ],
      "outputs": [
        {
          "count": 4,
          "id": "minecraft:red_dye"
        }
      ],
      "power": 10,
      "time": 240
    }
  },
  {
    id: "continuity/mek_crushing/dye_eternal_starlight_red_scarlet_bud",
    json: {
      "type": "mekanism:crushing",
      "input": {
        "count": 1,
        "item": "eternal_starlight:red_scarlet_bud"
      },
      "output": {
        "count": 4,
        "id": "minecraft:red_dye"
      }
    }
  },
  {
    id: "continuity/eio_sag_milling/dye_eternal_starlight_red_scarlet_bud",
    json: {
      "type": "enderio:sag_milling",
      "bonus": "chance_only",
      "energy": 1600,
      "input": {
        "item": "eternal_starlight:red_scarlet_bud"
      },
      "outputs": [
        {
          "item": {
            "count": 4,
            "id": "minecraft:red_dye"
          }
        },
        {
          "chance": 0.25,
          "item": {
            "count": 1,
            "id": "minecraft:red_dye"
          }
        }
      ]
    }
  },
  {
    id: "continuity/oritech_grinder/dye_eternal_starlight_red_scarlet_bud",
    json: {
      "type": "oritech:grinder",
      "ingredients": [
        {
          "item": "eternal_starlight:red_scarlet_bud"
        }
      ],
      "results": [
        {
          "count": 4,
          "id": "minecraft:red_dye"
        }
      ],
      "time": 80
    }
  },
  {
    id: "continuity/tr_extractor/dye_eternal_starlight_red_velvetumoss_flower",
    json: {
      "type": "techreborn:extractor",
      "ingredients": [
        {
          "item": "eternal_starlight:red_velvetumoss_flower"
        }
      ],
      "outputs": [
        {
          "count": 4,
          "id": "minecraft:red_dye"
        }
      ],
      "power": 10,
      "time": 240
    }
  },
  {
    id: "continuity/mek_crushing/dye_eternal_starlight_red_velvetumoss_flower",
    json: {
      "type": "mekanism:crushing",
      "input": {
        "count": 1,
        "item": "eternal_starlight:red_velvetumoss_flower"
      },
      "output": {
        "count": 4,
        "id": "minecraft:red_dye"
      }
    }
  },
  {
    id: "continuity/eio_sag_milling/dye_eternal_starlight_red_velvetumoss_flower",
    json: {
      "type": "enderio:sag_milling",
      "bonus": "chance_only",
      "energy": 1600,
      "input": {
        "item": "eternal_starlight:red_velvetumoss_flower"
      },
      "outputs": [
        {
          "item": {
            "count": 4,
            "id": "minecraft:red_dye"
          }
        },
        {
          "chance": 0.25,
          "item": {
            "count": 1,
            "id": "minecraft:red_dye"
          }
        }
      ]
    }
  },
  {
    id: "continuity/oritech_grinder/dye_eternal_starlight_red_velvetumoss_flower",
    json: {
      "type": "oritech:grinder",
      "ingredients": [
        {
          "item": "eternal_starlight:red_velvetumoss_flower"
        }
      ],
      "results": [
        {
          "count": 4,
          "id": "minecraft:red_dye"
        }
      ],
      "time": 80
    }
  },
  {
    id: "continuity/tr_extractor/dye_eternal_starlight_aureate_flower",
    json: {
      "type": "techreborn:extractor",
      "ingredients": [
        {
          "item": "eternal_starlight:aureate_flower"
        }
      ],
      "outputs": [
        {
          "count": 4,
          "id": "minecraft:yellow_dye"
        }
      ],
      "power": 10,
      "time": 240
    }
  },
  {
    id: "continuity/mek_crushing/dye_eternal_starlight_aureate_flower",
    json: {
      "type": "mekanism:crushing",
      "input": {
        "count": 1,
        "item": "eternal_starlight:aureate_flower"
      },
      "output": {
        "count": 4,
        "id": "minecraft:yellow_dye"
      }
    }
  },
  {
    id: "continuity/eio_sag_milling/dye_eternal_starlight_aureate_flower",
    json: {
      "type": "enderio:sag_milling",
      "bonus": "chance_only",
      "energy": 1600,
      "input": {
        "item": "eternal_starlight:aureate_flower"
      },
      "outputs": [
        {
          "item": {
            "count": 4,
            "id": "minecraft:yellow_dye"
          }
        },
        {
          "chance": 0.25,
          "item": {
            "count": 1,
            "id": "minecraft:yellow_dye"
          }
        }
      ]
    }
  },
  {
    id: "continuity/oritech_grinder/dye_eternal_starlight_aureate_flower",
    json: {
      "type": "oritech:grinder",
      "ingredients": [
        {
          "item": "eternal_starlight:aureate_flower"
        }
      ],
      "results": [
        {
          "count": 4,
          "id": "minecraft:yellow_dye"
        }
      ],
      "time": 80
    }
  },
  {
    id: "continuity/tr_extractor/dye_eternal_starlight_sacred_starlight_flower",
    json: {
      "type": "techreborn:extractor",
      "ingredients": [
        {
          "item": "eternal_starlight:sacred_starlight_flower"
        }
      ],
      "outputs": [
        {
          "count": 4,
          "id": "minecraft:yellow_dye"
        }
      ],
      "power": 10,
      "time": 240
    }
  },
  {
    id: "continuity/mek_crushing/dye_eternal_starlight_sacred_starlight_flower",
    json: {
      "type": "mekanism:crushing",
      "input": {
        "count": 1,
        "item": "eternal_starlight:sacred_starlight_flower"
      },
      "output": {
        "count": 4,
        "id": "minecraft:yellow_dye"
      }
    }
  },
  {
    id: "continuity/eio_sag_milling/dye_eternal_starlight_sacred_starlight_flower",
    json: {
      "type": "enderio:sag_milling",
      "bonus": "chance_only",
      "energy": 1600,
      "input": {
        "item": "eternal_starlight:sacred_starlight_flower"
      },
      "outputs": [
        {
          "item": {
            "count": 4,
            "id": "minecraft:yellow_dye"
          }
        },
        {
          "chance": 0.25,
          "item": {
            "count": 1,
            "id": "minecraft:yellow_dye"
          }
        }
      ]
    }
  },
  {
    id: "continuity/oritech_grinder/dye_eternal_starlight_sacred_starlight_flower",
    json: {
      "type": "oritech:grinder",
      "ingredients": [
        {
          "item": "eternal_starlight:sacred_starlight_flower"
        }
      ],
      "results": [
        {
          "count": 4,
          "id": "minecraft:yellow_dye"
        }
      ],
      "time": 80
    }
  },
  {
    id: "continuity/tr_extractor/dye_eternal_starlight_starlight_torchflower",
    json: {
      "type": "techreborn:extractor",
      "ingredients": [
        {
          "item": "eternal_starlight:starlight_torchflower"
        }
      ],
      "outputs": [
        {
          "count": 4,
          "id": "minecraft:yellow_dye"
        }
      ],
      "power": 10,
      "time": 240
    }
  },
  {
    id: "continuity/mek_crushing/dye_eternal_starlight_starlight_torchflower",
    json: {
      "type": "mekanism:crushing",
      "input": {
        "count": 1,
        "item": "eternal_starlight:starlight_torchflower"
      },
      "output": {
        "count": 4,
        "id": "minecraft:yellow_dye"
      }
    }
  },
  {
    id: "continuity/eio_sag_milling/dye_eternal_starlight_starlight_torchflower",
    json: {
      "type": "enderio:sag_milling",
      "bonus": "chance_only",
      "energy": 1600,
      "input": {
        "item": "eternal_starlight:starlight_torchflower"
      },
      "outputs": [
        {
          "item": {
            "count": 4,
            "id": "minecraft:yellow_dye"
          }
        },
        {
          "chance": 0.25,
          "item": {
            "count": 1,
            "id": "minecraft:yellow_dye"
          }
        }
      ]
    }
  },
  {
    id: "continuity/oritech_grinder/dye_eternal_starlight_starlight_torchflower",
    json: {
      "type": "oritech:grinder",
      "ingredients": [
        {
          "item": "eternal_starlight:starlight_torchflower"
        }
      ],
      "results": [
        {
          "count": 4,
          "id": "minecraft:yellow_dye"
        }
      ],
      "time": 80
    }
  },
  {
    id: "continuity/tr_extractor/dye_goety_corpse_blossom",
    json: {
      "type": "techreborn:extractor",
      "ingredients": [
        {
          "item": "goety:corpse_blossom"
        }
      ],
      "outputs": [
        {
          "count": 4,
          "id": "minecraft:magenta_dye"
        }
      ],
      "power": 10,
      "time": 240
    }
  },
  {
    id: "continuity/mek_crushing/dye_goety_corpse_blossom",
    json: {
      "type": "mekanism:crushing",
      "input": {
        "count": 1,
        "item": "goety:corpse_blossom"
      },
      "output": {
        "count": 4,
        "id": "minecraft:magenta_dye"
      }
    }
  },
  {
    id: "continuity/eio_sag_milling/dye_goety_corpse_blossom",
    json: {
      "type": "enderio:sag_milling",
      "bonus": "chance_only",
      "energy": 1600,
      "input": {
        "item": "goety:corpse_blossom"
      },
      "outputs": [
        {
          "item": {
            "count": 4,
            "id": "minecraft:magenta_dye"
          }
        },
        {
          "chance": 0.25,
          "item": {
            "count": 1,
            "id": "minecraft:magenta_dye"
          }
        }
      ]
    }
  },
  {
    id: "continuity/oritech_grinder/dye_goety_corpse_blossom",
    json: {
      "type": "oritech:grinder",
      "ingredients": [
        {
          "item": "goety:corpse_blossom"
        }
      ],
      "results": [
        {
          "count": 4,
          "id": "minecraft:magenta_dye"
        }
      ],
      "time": 80
    }
  },
  {
    id: "continuity/tr_extractor/dye_natures_spirit_dwarf_blossoms",
    json: {
      "type": "techreborn:extractor",
      "ingredients": [
        {
          "item": "natures_spirit:dwarf_blossoms"
        }
      ],
      "outputs": [
        {
          "count": 4,
          "id": "minecraft:pink_dye"
        }
      ],
      "power": 10,
      "time": 240
    }
  },
  {
    id: "continuity/mek_crushing/dye_natures_spirit_dwarf_blossoms",
    json: {
      "type": "mekanism:crushing",
      "input": {
        "count": 1,
        "item": "natures_spirit:dwarf_blossoms"
      },
      "output": {
        "count": 4,
        "id": "minecraft:pink_dye"
      }
    }
  },
  {
    id: "continuity/eio_sag_milling/dye_natures_spirit_dwarf_blossoms",
    json: {
      "type": "enderio:sag_milling",
      "bonus": "chance_only",
      "energy": 1600,
      "input": {
        "item": "natures_spirit:dwarf_blossoms"
      },
      "outputs": [
        {
          "item": {
            "count": 4,
            "id": "minecraft:pink_dye"
          }
        },
        {
          "chance": 0.25,
          "item": {
            "count": 1,
            "id": "minecraft:pink_dye"
          }
        }
      ]
    }
  },
  {
    id: "continuity/oritech_grinder/dye_natures_spirit_dwarf_blossoms",
    json: {
      "type": "oritech:grinder",
      "ingredients": [
        {
          "item": "natures_spirit:dwarf_blossoms"
        }
      ],
      "results": [
        {
          "count": 4,
          "id": "minecraft:pink_dye"
        }
      ],
      "time": 80
    }
  },
  {
    id: "continuity/tr_extractor/dye_natures_spirit_yellow_wildflower",
    json: {
      "type": "techreborn:extractor",
      "ingredients": [
        {
          "item": "natures_spirit:yellow_wildflower"
        }
      ],
      "outputs": [
        {
          "count": 4,
          "id": "minecraft:yellow_dye"
        }
      ],
      "power": 10,
      "time": 240
    }
  },
  {
    id: "continuity/mek_crushing/dye_natures_spirit_yellow_wildflower",
    json: {
      "type": "mekanism:crushing",
      "input": {
        "count": 1,
        "item": "natures_spirit:yellow_wildflower"
      },
      "output": {
        "count": 4,
        "id": "minecraft:yellow_dye"
      }
    }
  },
  {
    id: "continuity/eio_sag_milling/dye_natures_spirit_yellow_wildflower",
    json: {
      "type": "enderio:sag_milling",
      "bonus": "chance_only",
      "energy": 1600,
      "input": {
        "item": "natures_spirit:yellow_wildflower"
      },
      "outputs": [
        {
          "item": {
            "count": 4,
            "id": "minecraft:yellow_dye"
          }
        },
        {
          "chance": 0.25,
          "item": {
            "count": 1,
            "id": "minecraft:yellow_dye"
          }
        }
      ]
    }
  },
  {
    id: "continuity/oritech_grinder/dye_natures_spirit_yellow_wildflower",
    json: {
      "type": "oritech:grinder",
      "ingredients": [
        {
          "item": "natures_spirit:yellow_wildflower"
        }
      ],
      "results": [
        {
          "count": 4,
          "id": "minecraft:yellow_dye"
        }
      ],
      "time": 80
    }
  },
  {
    id: "continuity/tr_extractor/dye_natures_spirit_red_heather",
    json: {
      "type": "techreborn:extractor",
      "ingredients": [
        {
          "item": "natures_spirit:red_heather"
        }
      ],
      "outputs": [
        {
          "count": 4,
          "id": "minecraft:red_dye"
        }
      ],
      "power": 10,
      "time": 240
    }
  },
  {
    id: "continuity/mek_crushing/dye_natures_spirit_red_heather",
    json: {
      "type": "mekanism:crushing",
      "input": {
        "count": 1,
        "item": "natures_spirit:red_heather"
      },
      "output": {
        "count": 4,
        "id": "minecraft:red_dye"
      }
    }
  },
  {
    id: "continuity/eio_sag_milling/dye_natures_spirit_red_heather",
    json: {
      "type": "enderio:sag_milling",
      "bonus": "chance_only",
      "energy": 1600,
      "input": {
        "item": "natures_spirit:red_heather"
      },
      "outputs": [
        {
          "item": {
            "count": 4,
            "id": "minecraft:red_dye"
          }
        },
        {
          "chance": 0.25,
          "item": {
            "count": 1,
            "id": "minecraft:red_dye"
          }
        }
      ]
    }
  },
  {
    id: "continuity/oritech_grinder/dye_natures_spirit_red_heather",
    json: {
      "type": "oritech:grinder",
      "ingredients": [
        {
          "item": "natures_spirit:red_heather"
        }
      ],
      "results": [
        {
          "count": 4,
          "id": "minecraft:red_dye"
        }
      ],
      "time": 80
    }
  },
  {
    id: "continuity/tr_extractor/dye_natures_spirit_snapdragon",
    json: {
      "type": "techreborn:extractor",
      "ingredients": [
        {
          "item": "natures_spirit:snapdragon"
        }
      ],
      "outputs": [
        {
          "count": 4,
          "id": "minecraft:pink_dye"
        }
      ],
      "power": 10,
      "time": 240
    }
  },
  {
    id: "continuity/mek_crushing/dye_natures_spirit_snapdragon",
    json: {
      "type": "mekanism:crushing",
      "input": {
        "count": 1,
        "item": "natures_spirit:snapdragon"
      },
      "output": {
        "count": 4,
        "id": "minecraft:pink_dye"
      }
    }
  },
  {
    id: "continuity/eio_sag_milling/dye_natures_spirit_snapdragon",
    json: {
      "type": "enderio:sag_milling",
      "bonus": "chance_only",
      "energy": 1600,
      "input": {
        "item": "natures_spirit:snapdragon"
      },
      "outputs": [
        {
          "item": {
            "count": 4,
            "id": "minecraft:pink_dye"
          }
        },
        {
          "chance": 0.25,
          "item": {
            "count": 1,
            "id": "minecraft:pink_dye"
          }
        }
      ]
    }
  },
  {
    id: "continuity/oritech_grinder/dye_natures_spirit_snapdragon",
    json: {
      "type": "oritech:grinder",
      "ingredients": [
        {
          "item": "natures_spirit:snapdragon"
        }
      ],
      "results": [
        {
          "count": 4,
          "id": "minecraft:pink_dye"
        }
      ],
      "time": 80
    }
  },
  {
    id: "continuity/tr_extractor/dye_natures_spirit_lavender",
    json: {
      "type": "techreborn:extractor",
      "ingredients": [
        {
          "item": "natures_spirit:lavender"
        }
      ],
      "outputs": [
        {
          "count": 4,
          "id": "minecraft:purple_dye"
        }
      ],
      "power": 10,
      "time": 240
    }
  },
  {
    id: "continuity/mek_crushing/dye_natures_spirit_lavender",
    json: {
      "type": "mekanism:crushing",
      "input": {
        "count": 1,
        "item": "natures_spirit:lavender"
      },
      "output": {
        "count": 4,
        "id": "minecraft:purple_dye"
      }
    }
  },
  {
    id: "continuity/eio_sag_milling/dye_natures_spirit_lavender",
    json: {
      "type": "enderio:sag_milling",
      "bonus": "chance_only",
      "energy": 1600,
      "input": {
        "item": "natures_spirit:lavender"
      },
      "outputs": [
        {
          "item": {
            "count": 4,
            "id": "minecraft:purple_dye"
          }
        },
        {
          "chance": 0.25,
          "item": {
            "count": 1,
            "id": "minecraft:purple_dye"
          }
        }
      ]
    }
  },
  {
    id: "continuity/oritech_grinder/dye_natures_spirit_lavender",
    json: {
      "type": "oritech:grinder",
      "ingredients": [
        {
          "item": "natures_spirit:lavender"
        }
      ],
      "results": [
        {
          "count": 4,
          "id": "minecraft:purple_dye"
        }
      ],
      "time": 80
    }
  },
  {
    id: "continuity/tr_extractor/dye_natures_spirit_anemone",
    json: {
      "type": "techreborn:extractor",
      "ingredients": [
        {
          "item": "natures_spirit:anemone"
        }
      ],
      "outputs": [
        {
          "count": 4,
          "id": "minecraft:magenta_dye"
        }
      ],
      "power": 10,
      "time": 240
    }
  },
  {
    id: "continuity/mek_crushing/dye_natures_spirit_anemone",
    json: {
      "type": "mekanism:crushing",
      "input": {
        "count": 1,
        "item": "natures_spirit:anemone"
      },
      "output": {
        "count": 4,
        "id": "minecraft:magenta_dye"
      }
    }
  },
  {
    id: "continuity/eio_sag_milling/dye_natures_spirit_anemone",
    json: {
      "type": "enderio:sag_milling",
      "bonus": "chance_only",
      "energy": 1600,
      "input": {
        "item": "natures_spirit:anemone"
      },
      "outputs": [
        {
          "item": {
            "count": 4,
            "id": "minecraft:magenta_dye"
          }
        },
        {
          "chance": 0.25,
          "item": {
            "count": 1,
            "id": "minecraft:magenta_dye"
          }
        }
      ]
    }
  },
  {
    id: "continuity/oritech_grinder/dye_natures_spirit_anemone",
    json: {
      "type": "oritech:grinder",
      "ingredients": [
        {
          "item": "natures_spirit:anemone"
        }
      ],
      "results": [
        {
          "count": 4,
          "id": "minecraft:magenta_dye"
        }
      ],
      "time": 80
    }
  },
  {
    id: "continuity/tr_extractor/dye_natures_spirit_gardenia",
    json: {
      "type": "techreborn:extractor",
      "ingredients": [
        {
          "item": "natures_spirit:gardenia"
        }
      ],
      "outputs": [
        {
          "count": 4,
          "id": "minecraft:white_dye"
        }
      ],
      "power": 10,
      "time": 240
    }
  },
  {
    id: "continuity/mek_crushing/dye_natures_spirit_gardenia",
    json: {
      "type": "mekanism:crushing",
      "input": {
        "count": 1,
        "item": "natures_spirit:gardenia"
      },
      "output": {
        "count": 4,
        "id": "minecraft:white_dye"
      }
    }
  },
  {
    id: "continuity/eio_sag_milling/dye_natures_spirit_gardenia",
    json: {
      "type": "enderio:sag_milling",
      "bonus": "chance_only",
      "energy": 1600,
      "input": {
        "item": "natures_spirit:gardenia"
      },
      "outputs": [
        {
          "item": {
            "count": 4,
            "id": "minecraft:white_dye"
          }
        },
        {
          "chance": 0.25,
          "item": {
            "count": 1,
            "id": "minecraft:white_dye"
          }
        }
      ]
    }
  },
  {
    id: "continuity/oritech_grinder/dye_natures_spirit_gardenia",
    json: {
      "type": "oritech:grinder",
      "ingredients": [
        {
          "item": "natures_spirit:gardenia"
        }
      ],
      "results": [
        {
          "count": 4,
          "id": "minecraft:white_dye"
        }
      ],
      "time": 80
    }
  },
  {
    id: "continuity/tr_extractor/dye_natures_spirit_bluebell",
    json: {
      "type": "techreborn:extractor",
      "ingredients": [
        {
          "item": "natures_spirit:bluebell"
        }
      ],
      "outputs": [
        {
          "count": 4,
          "id": "minecraft:blue_dye"
        }
      ],
      "power": 10,
      "time": 240
    }
  },
  {
    id: "continuity/mek_crushing/dye_natures_spirit_bluebell",
    json: {
      "type": "mekanism:crushing",
      "input": {
        "count": 1,
        "item": "natures_spirit:bluebell"
      },
      "output": {
        "count": 4,
        "id": "minecraft:blue_dye"
      }
    }
  },
  {
    id: "continuity/eio_sag_milling/dye_natures_spirit_bluebell",
    json: {
      "type": "enderio:sag_milling",
      "bonus": "chance_only",
      "energy": 1600,
      "input": {
        "item": "natures_spirit:bluebell"
      },
      "outputs": [
        {
          "item": {
            "count": 4,
            "id": "minecraft:blue_dye"
          }
        },
        {
          "chance": 0.25,
          "item": {
            "count": 1,
            "id": "minecraft:blue_dye"
          }
        }
      ]
    }
  },
  {
    id: "continuity/oritech_grinder/dye_natures_spirit_bluebell",
    json: {
      "type": "oritech:grinder",
      "ingredients": [
        {
          "item": "natures_spirit:bluebell"
        }
      ],
      "results": [
        {
          "count": 4,
          "id": "minecraft:blue_dye"
        }
      ],
      "time": 80
    }
  },
  {
    id: "continuity/tr_extractor/dye_natures_spirit_foxglove",
    json: {
      "type": "techreborn:extractor",
      "ingredients": [
        {
          "item": "natures_spirit:foxglove"
        }
      ],
      "outputs": [
        {
          "count": 4,
          "id": "minecraft:purple_dye"
        }
      ],
      "power": 10,
      "time": 240
    }
  },
  {
    id: "continuity/mek_crushing/dye_natures_spirit_foxglove",
    json: {
      "type": "mekanism:crushing",
      "input": {
        "count": 1,
        "item": "natures_spirit:foxglove"
      },
      "output": {
        "count": 4,
        "id": "minecraft:purple_dye"
      }
    }
  },
  {
    id: "continuity/eio_sag_milling/dye_natures_spirit_foxglove",
    json: {
      "type": "enderio:sag_milling",
      "bonus": "chance_only",
      "energy": 1600,
      "input": {
        "item": "natures_spirit:foxglove"
      },
      "outputs": [
        {
          "item": {
            "count": 4,
            "id": "minecraft:purple_dye"
          }
        },
        {
          "chance": 0.25,
          "item": {
            "count": 1,
            "id": "minecraft:purple_dye"
          }
        }
      ]
    }
  },
  {
    id: "continuity/oritech_grinder/dye_natures_spirit_foxglove",
    json: {
      "type": "oritech:grinder",
      "ingredients": [
        {
          "item": "natures_spirit:foxglove"
        }
      ],
      "results": [
        {
          "count": 4,
          "id": "minecraft:purple_dye"
        }
      ],
      "time": 80
    }
  },
  {
    id: "continuity/tr_extractor/dye_natures_spirit_tiger_lily",
    json: {
      "type": "techreborn:extractor",
      "ingredients": [
        {
          "item": "natures_spirit:tiger_lily"
        }
      ],
      "outputs": [
        {
          "count": 4,
          "id": "minecraft:orange_dye"
        }
      ],
      "power": 10,
      "time": 240
    }
  },
  {
    id: "continuity/mek_crushing/dye_natures_spirit_tiger_lily",
    json: {
      "type": "mekanism:crushing",
      "input": {
        "count": 1,
        "item": "natures_spirit:tiger_lily"
      },
      "output": {
        "count": 4,
        "id": "minecraft:orange_dye"
      }
    }
  },
  {
    id: "continuity/eio_sag_milling/dye_natures_spirit_tiger_lily",
    json: {
      "type": "enderio:sag_milling",
      "bonus": "chance_only",
      "energy": 1600,
      "input": {
        "item": "natures_spirit:tiger_lily"
      },
      "outputs": [
        {
          "item": {
            "count": 4,
            "id": "minecraft:orange_dye"
          }
        },
        {
          "chance": 0.25,
          "item": {
            "count": 1,
            "id": "minecraft:orange_dye"
          }
        }
      ]
    }
  },
  {
    id: "continuity/oritech_grinder/dye_natures_spirit_tiger_lily",
    json: {
      "type": "oritech:grinder",
      "ingredients": [
        {
          "item": "natures_spirit:tiger_lily"
        }
      ],
      "results": [
        {
          "count": 4,
          "id": "minecraft:orange_dye"
        }
      ],
      "time": 80
    }
  },
  {
    id: "continuity/tr_extractor/dye_natures_spirit_blue_iris",
    json: {
      "type": "techreborn:extractor",
      "ingredients": [
        {
          "item": "natures_spirit:blue_iris"
        }
      ],
      "outputs": [
        {
          "count": 4,
          "id": "minecraft:light_blue_dye"
        }
      ],
      "power": 10,
      "time": 240
    }
  },
  {
    id: "continuity/mek_crushing/dye_natures_spirit_blue_iris",
    json: {
      "type": "mekanism:crushing",
      "input": {
        "count": 1,
        "item": "natures_spirit:blue_iris"
      },
      "output": {
        "count": 4,
        "id": "minecraft:light_blue_dye"
      }
    }
  },
  {
    id: "continuity/eio_sag_milling/dye_natures_spirit_blue_iris",
    json: {
      "type": "enderio:sag_milling",
      "bonus": "chance_only",
      "energy": 1600,
      "input": {
        "item": "natures_spirit:blue_iris"
      },
      "outputs": [
        {
          "item": {
            "count": 4,
            "id": "minecraft:light_blue_dye"
          }
        },
        {
          "chance": 0.25,
          "item": {
            "count": 1,
            "id": "minecraft:light_blue_dye"
          }
        }
      ]
    }
  },
  {
    id: "continuity/oritech_grinder/dye_natures_spirit_blue_iris",
    json: {
      "type": "oritech:grinder",
      "ingredients": [
        {
          "item": "natures_spirit:blue_iris"
        }
      ],
      "results": [
        {
          "count": 4,
          "id": "minecraft:light_blue_dye"
        }
      ],
      "time": 80
    }
  },
  {
    id: "continuity/tr_extractor/dye_natures_spirit_marigold",
    json: {
      "type": "techreborn:extractor",
      "ingredients": [
        {
          "item": "natures_spirit:marigold"
        }
      ],
      "outputs": [
        {
          "count": 4,
          "id": "minecraft:orange_dye"
        }
      ],
      "power": 10,
      "time": 240
    }
  },
  {
    id: "continuity/mek_crushing/dye_natures_spirit_marigold",
    json: {
      "type": "mekanism:crushing",
      "input": {
        "count": 1,
        "item": "natures_spirit:marigold"
      },
      "output": {
        "count": 4,
        "id": "minecraft:orange_dye"
      }
    }
  },
  {
    id: "continuity/eio_sag_milling/dye_natures_spirit_marigold",
    json: {
      "type": "enderio:sag_milling",
      "bonus": "chance_only",
      "energy": 1600,
      "input": {
        "item": "natures_spirit:marigold"
      },
      "outputs": [
        {
          "item": {
            "count": 4,
            "id": "minecraft:orange_dye"
          }
        },
        {
          "chance": 0.25,
          "item": {
            "count": 1,
            "id": "minecraft:orange_dye"
          }
        }
      ]
    }
  },
  {
    id: "continuity/oritech_grinder/dye_natures_spirit_marigold",
    json: {
      "type": "oritech:grinder",
      "ingredients": [
        {
          "item": "natures_spirit:marigold"
        }
      ],
      "results": [
        {
          "count": 4,
          "id": "minecraft:orange_dye"
        }
      ],
      "time": 80
    }
  },
  {
    id: "continuity/tr_extractor/dye_natures_spirit_purple_heather",
    json: {
      "type": "techreborn:extractor",
      "ingredients": [
        {
          "item": "natures_spirit:purple_heather"
        }
      ],
      "outputs": [
        {
          "count": 4,
          "id": "minecraft:purple_dye"
        }
      ],
      "power": 10,
      "time": 240
    }
  },
  {
    id: "continuity/mek_crushing/dye_natures_spirit_purple_heather",
    json: {
      "type": "mekanism:crushing",
      "input": {
        "count": 1,
        "item": "natures_spirit:purple_heather"
      },
      "output": {
        "count": 4,
        "id": "minecraft:purple_dye"
      }
    }
  },
  {
    id: "continuity/eio_sag_milling/dye_natures_spirit_purple_heather",
    json: {
      "type": "enderio:sag_milling",
      "bonus": "chance_only",
      "energy": 1600,
      "input": {
        "item": "natures_spirit:purple_heather"
      },
      "outputs": [
        {
          "item": {
            "count": 4,
            "id": "minecraft:purple_dye"
          }
        },
        {
          "chance": 0.25,
          "item": {
            "count": 1,
            "id": "minecraft:purple_dye"
          }
        }
      ]
    }
  },
  {
    id: "continuity/oritech_grinder/dye_natures_spirit_purple_heather",
    json: {
      "type": "oritech:grinder",
      "ingredients": [
        {
          "item": "natures_spirit:purple_heather"
        }
      ],
      "results": [
        {
          "count": 4,
          "id": "minecraft:purple_dye"
        }
      ],
      "time": 80
    }
  },
  {
    id: "continuity/tr_extractor/dye_natures_spirit_bleeding_heart",
    json: {
      "type": "techreborn:extractor",
      "ingredients": [
        {
          "item": "natures_spirit:bleeding_heart"
        }
      ],
      "outputs": [
        {
          "count": 6,
          "id": "minecraft:pink_dye"
        }
      ],
      "power": 10,
      "time": 240
    }
  },
  {
    id: "continuity/mek_crushing/dye_natures_spirit_bleeding_heart",
    json: {
      "type": "mekanism:crushing",
      "input": {
        "count": 1,
        "item": "natures_spirit:bleeding_heart"
      },
      "output": {
        "count": 6,
        "id": "minecraft:pink_dye"
      }
    }
  },
  {
    id: "continuity/eio_sag_milling/dye_natures_spirit_bleeding_heart",
    json: {
      "type": "enderio:sag_milling",
      "bonus": "chance_only",
      "energy": 1600,
      "input": {
        "item": "natures_spirit:bleeding_heart"
      },
      "outputs": [
        {
          "item": {
            "count": 6,
            "id": "minecraft:pink_dye"
          }
        },
        {
          "chance": 0.25,
          "item": {
            "count": 1,
            "id": "minecraft:pink_dye"
          }
        }
      ]
    }
  },
  {
    id: "continuity/oritech_grinder/dye_natures_spirit_bleeding_heart",
    json: {
      "type": "oritech:grinder",
      "ingredients": [
        {
          "item": "natures_spirit:bleeding_heart"
        }
      ],
      "results": [
        {
          "count": 6,
          "id": "minecraft:pink_dye"
        }
      ],
      "time": 80
    }
  },
  {
    id: "continuity/tr_extractor/dye_natures_spirit_hibiscus",
    json: {
      "type": "techreborn:extractor",
      "ingredients": [
        {
          "item": "natures_spirit:hibiscus"
        }
      ],
      "outputs": [
        {
          "count": 4,
          "id": "minecraft:red_dye"
        }
      ],
      "power": 10,
      "time": 240
    }
  },
  {
    id: "continuity/mek_crushing/dye_natures_spirit_hibiscus",
    json: {
      "type": "mekanism:crushing",
      "input": {
        "count": 1,
        "item": "natures_spirit:hibiscus"
      },
      "output": {
        "count": 4,
        "id": "minecraft:red_dye"
      }
    }
  },
  {
    id: "continuity/eio_sag_milling/dye_natures_spirit_hibiscus",
    json: {
      "type": "enderio:sag_milling",
      "bonus": "chance_only",
      "energy": 1600,
      "input": {
        "item": "natures_spirit:hibiscus"
      },
      "outputs": [
        {
          "item": {
            "count": 4,
            "id": "minecraft:red_dye"
          }
        },
        {
          "chance": 0.25,
          "item": {
            "count": 1,
            "id": "minecraft:red_dye"
          }
        }
      ]
    }
  },
  {
    id: "continuity/oritech_grinder/dye_natures_spirit_hibiscus",
    json: {
      "type": "oritech:grinder",
      "ingredients": [
        {
          "item": "natures_spirit:hibiscus"
        }
      ],
      "results": [
        {
          "count": 4,
          "id": "minecraft:red_dye"
        }
      ],
      "time": 80
    }
  },
  {
    id: "continuity/tr_extractor/dye_natures_spirit_helvola_flower",
    json: {
      "type": "techreborn:extractor",
      "ingredients": [
        {
          "item": "natures_spirit:helvola_flower"
        }
      ],
      "outputs": [
        {
          "count": 4,
          "id": "minecraft:white_dye"
        }
      ],
      "power": 10,
      "time": 240
    }
  },
  {
    id: "continuity/mek_crushing/dye_natures_spirit_helvola_flower",
    json: {
      "type": "mekanism:crushing",
      "input": {
        "count": 1,
        "item": "natures_spirit:helvola_flower"
      },
      "output": {
        "count": 4,
        "id": "minecraft:white_dye"
      }
    }
  },
  {
    id: "continuity/eio_sag_milling/dye_natures_spirit_helvola_flower",
    json: {
      "type": "enderio:sag_milling",
      "bonus": "chance_only",
      "energy": 1600,
      "input": {
        "item": "natures_spirit:helvola_flower"
      },
      "outputs": [
        {
          "item": {
            "count": 4,
            "id": "minecraft:white_dye"
          }
        },
        {
          "chance": 0.25,
          "item": {
            "count": 1,
            "id": "minecraft:white_dye"
          }
        }
      ]
    }
  },
  {
    id: "continuity/oritech_grinder/dye_natures_spirit_helvola_flower",
    json: {
      "type": "oritech:grinder",
      "ingredients": [
        {
          "item": "natures_spirit:helvola_flower"
        }
      ],
      "results": [
        {
          "count": 4,
          "id": "minecraft:white_dye"
        }
      ],
      "time": 80
    }
  },
  {
    id: "continuity/tr_extractor/dye_natures_spirit_blue_bulbs",
    json: {
      "type": "techreborn:extractor",
      "ingredients": [
        {
          "item": "natures_spirit:blue_bulbs"
        }
      ],
      "outputs": [
        {
          "count": 4,
          "id": "minecraft:blue_dye"
        }
      ],
      "power": 10,
      "time": 240
    }
  },
  {
    id: "continuity/mek_crushing/dye_natures_spirit_blue_bulbs",
    json: {
      "type": "mekanism:crushing",
      "input": {
        "count": 1,
        "item": "natures_spirit:blue_bulbs"
      },
      "output": {
        "count": 4,
        "id": "minecraft:blue_dye"
      }
    }
  },
  {
    id: "continuity/eio_sag_milling/dye_natures_spirit_blue_bulbs",
    json: {
      "type": "enderio:sag_milling",
      "bonus": "chance_only",
      "energy": 1600,
      "input": {
        "item": "natures_spirit:blue_bulbs"
      },
      "outputs": [
        {
          "item": {
            "count": 4,
            "id": "minecraft:blue_dye"
          }
        },
        {
          "chance": 0.25,
          "item": {
            "count": 1,
            "id": "minecraft:blue_dye"
          }
        }
      ]
    }
  },
  {
    id: "continuity/oritech_grinder/dye_natures_spirit_blue_bulbs",
    json: {
      "type": "oritech:grinder",
      "ingredients": [
        {
          "item": "natures_spirit:blue_bulbs"
        }
      ],
      "results": [
        {
          "count": 4,
          "id": "minecraft:blue_dye"
        }
      ],
      "time": 80
    }
  },
  {
    id: "continuity/tr_extractor/dye_natures_spirit_ruby_blossoms",
    json: {
      "type": "techreborn:extractor",
      "ingredients": [
        {
          "item": "natures_spirit:ruby_blossoms"
        }
      ],
      "outputs": [
        {
          "count": 4,
          "id": "minecraft:red_dye"
        }
      ],
      "power": 10,
      "time": 240
    }
  },
  {
    id: "continuity/mek_crushing/dye_natures_spirit_ruby_blossoms",
    json: {
      "type": "mekanism:crushing",
      "input": {
        "count": 1,
        "item": "natures_spirit:ruby_blossoms"
      },
      "output": {
        "count": 4,
        "id": "minecraft:red_dye"
      }
    }
  },
  {
    id: "continuity/eio_sag_milling/dye_natures_spirit_ruby_blossoms",
    json: {
      "type": "enderio:sag_milling",
      "bonus": "chance_only",
      "energy": 1600,
      "input": {
        "item": "natures_spirit:ruby_blossoms"
      },
      "outputs": [
        {
          "item": {
            "count": 4,
            "id": "minecraft:red_dye"
          }
        },
        {
          "chance": 0.25,
          "item": {
            "count": 1,
            "id": "minecraft:red_dye"
          }
        }
      ]
    }
  },
  {
    id: "continuity/oritech_grinder/dye_natures_spirit_ruby_blossoms",
    json: {
      "type": "oritech:grinder",
      "ingredients": [
        {
          "item": "natures_spirit:ruby_blossoms"
        }
      ],
      "results": [
        {
          "count": 4,
          "id": "minecraft:red_dye"
        }
      ],
      "time": 80
    }
  },
  {
    id: "continuity/tr_extractor/dye_natures_spirit_purple_wildflower",
    json: {
      "type": "techreborn:extractor",
      "ingredients": [
        {
          "item": "natures_spirit:purple_wildflower"
        }
      ],
      "outputs": [
        {
          "count": 4,
          "id": "minecraft:purple_dye"
        }
      ],
      "power": 10,
      "time": 240
    }
  },
  {
    id: "continuity/mek_crushing/dye_natures_spirit_purple_wildflower",
    json: {
      "type": "mekanism:crushing",
      "input": {
        "count": 1,
        "item": "natures_spirit:purple_wildflower"
      },
      "output": {
        "count": 4,
        "id": "minecraft:purple_dye"
      }
    }
  },
  {
    id: "continuity/eio_sag_milling/dye_natures_spirit_purple_wildflower",
    json: {
      "type": "enderio:sag_milling",
      "bonus": "chance_only",
      "energy": 1600,
      "input": {
        "item": "natures_spirit:purple_wildflower"
      },
      "outputs": [
        {
          "item": {
            "count": 4,
            "id": "minecraft:purple_dye"
          }
        },
        {
          "chance": 0.25,
          "item": {
            "count": 1,
            "id": "minecraft:purple_dye"
          }
        }
      ]
    }
  },
  {
    id: "continuity/oritech_grinder/dye_natures_spirit_purple_wildflower",
    json: {
      "type": "oritech:grinder",
      "ingredients": [
        {
          "item": "natures_spirit:purple_wildflower"
        }
      ],
      "results": [
        {
          "count": 4,
          "id": "minecraft:purple_dye"
        }
      ],
      "time": 80
    }
  },
  {
    id: "continuity/tr_extractor/dye_natures_spirit_carnation",
    json: {
      "type": "techreborn:extractor",
      "ingredients": [
        {
          "item": "natures_spirit:carnation"
        }
      ],
      "outputs": [
        {
          "count": 6,
          "id": "minecraft:red_dye"
        }
      ],
      "power": 10,
      "time": 240
    }
  },
  {
    id: "continuity/mek_crushing/dye_natures_spirit_carnation",
    json: {
      "type": "mekanism:crushing",
      "input": {
        "count": 1,
        "item": "natures_spirit:carnation"
      },
      "output": {
        "count": 6,
        "id": "minecraft:red_dye"
      }
    }
  },
  {
    id: "continuity/eio_sag_milling/dye_natures_spirit_carnation",
    json: {
      "type": "enderio:sag_milling",
      "bonus": "chance_only",
      "energy": 1600,
      "input": {
        "item": "natures_spirit:carnation"
      },
      "outputs": [
        {
          "item": {
            "count": 6,
            "id": "minecraft:red_dye"
          }
        },
        {
          "chance": 0.25,
          "item": {
            "count": 1,
            "id": "minecraft:red_dye"
          }
        }
      ]
    }
  },
  {
    id: "continuity/oritech_grinder/dye_natures_spirit_carnation",
    json: {
      "type": "oritech:grinder",
      "ingredients": [
        {
          "item": "natures_spirit:carnation"
        }
      ],
      "results": [
        {
          "count": 6,
          "id": "minecraft:red_dye"
        }
      ],
      "time": 80
    }
  },
  {
    id: "continuity/tr_extractor/dye_natures_spirit_black_iris",
    json: {
      "type": "techreborn:extractor",
      "ingredients": [
        {
          "item": "natures_spirit:black_iris"
        }
      ],
      "outputs": [
        {
          "count": 4,
          "id": "minecraft:black_dye"
        }
      ],
      "power": 10,
      "time": 240
    }
  },
  {
    id: "continuity/mek_crushing/dye_natures_spirit_black_iris",
    json: {
      "type": "mekanism:crushing",
      "input": {
        "count": 1,
        "item": "natures_spirit:black_iris"
      },
      "output": {
        "count": 4,
        "id": "minecraft:black_dye"
      }
    }
  },
  {
    id: "continuity/eio_sag_milling/dye_natures_spirit_black_iris",
    json: {
      "type": "enderio:sag_milling",
      "bonus": "chance_only",
      "energy": 1600,
      "input": {
        "item": "natures_spirit:black_iris"
      },
      "outputs": [
        {
          "item": {
            "count": 4,
            "id": "minecraft:black_dye"
          }
        },
        {
          "chance": 0.25,
          "item": {
            "count": 1,
            "id": "minecraft:black_dye"
          }
        }
      ]
    }
  },
  {
    id: "continuity/oritech_grinder/dye_natures_spirit_black_iris",
    json: {
      "type": "oritech:grinder",
      "ingredients": [
        {
          "item": "natures_spirit:black_iris"
        }
      ],
      "results": [
        {
          "count": 4,
          "id": "minecraft:black_dye"
        }
      ],
      "time": 80
    }
  },
  {
    id: "continuity/tr_extractor/dye_natures_spirit_protea",
    json: {
      "type": "techreborn:extractor",
      "ingredients": [
        {
          "item": "natures_spirit:protea"
        }
      ],
      "outputs": [
        {
          "count": 4,
          "id": "minecraft:pink_dye"
        }
      ],
      "power": 10,
      "time": 240
    }
  },
  {
    id: "continuity/mek_crushing/dye_natures_spirit_protea",
    json: {
      "type": "mekanism:crushing",
      "input": {
        "count": 1,
        "item": "natures_spirit:protea"
      },
      "output": {
        "count": 4,
        "id": "minecraft:pink_dye"
      }
    }
  },
  {
    id: "continuity/eio_sag_milling/dye_natures_spirit_protea",
    json: {
      "type": "enderio:sag_milling",
      "bonus": "chance_only",
      "energy": 1600,
      "input": {
        "item": "natures_spirit:protea"
      },
      "outputs": [
        {
          "item": {
            "count": 4,
            "id": "minecraft:pink_dye"
          }
        },
        {
          "chance": 0.25,
          "item": {
            "count": 1,
            "id": "minecraft:pink_dye"
          }
        }
      ]
    }
  },
  {
    id: "continuity/oritech_grinder/dye_natures_spirit_protea",
    json: {
      "type": "oritech:grinder",
      "ingredients": [
        {
          "item": "natures_spirit:protea"
        }
      ],
      "results": [
        {
          "count": 4,
          "id": "minecraft:pink_dye"
        }
      ],
      "time": 80
    }
  },
  {
    id: "continuity/tr_extractor/dye_natures_spirit_begonia",
    json: {
      "type": "techreborn:extractor",
      "ingredients": [
        {
          "item": "natures_spirit:begonia"
        }
      ],
      "outputs": [
        {
          "count": 4,
          "id": "minecraft:orange_dye"
        }
      ],
      "power": 10,
      "time": 240
    }
  },
  {
    id: "continuity/mek_crushing/dye_natures_spirit_begonia",
    json: {
      "type": "mekanism:crushing",
      "input": {
        "count": 1,
        "item": "natures_spirit:begonia"
      },
      "output": {
        "count": 4,
        "id": "minecraft:orange_dye"
      }
    }
  },
  {
    id: "continuity/eio_sag_milling/dye_natures_spirit_begonia",
    json: {
      "type": "enderio:sag_milling",
      "bonus": "chance_only",
      "energy": 1600,
      "input": {
        "item": "natures_spirit:begonia"
      },
      "outputs": [
        {
          "item": {
            "count": 4,
            "id": "minecraft:orange_dye"
          }
        },
        {
          "chance": 0.25,
          "item": {
            "count": 1,
            "id": "minecraft:orange_dye"
          }
        }
      ]
    }
  },
  {
    id: "continuity/oritech_grinder/dye_natures_spirit_begonia",
    json: {
      "type": "oritech:grinder",
      "ingredients": [
        {
          "item": "natures_spirit:begonia"
        }
      ],
      "results": [
        {
          "count": 4,
          "id": "minecraft:orange_dye"
        }
      ],
      "time": 80
    }
  },
  {
    id: "continuity/tr_extractor/dye_natures_spirit_white_heather",
    json: {
      "type": "techreborn:extractor",
      "ingredients": [
        {
          "item": "natures_spirit:white_heather"
        }
      ],
      "outputs": [
        {
          "count": 4,
          "id": "minecraft:white_dye"
        }
      ],
      "power": 10,
      "time": 240
    }
  },
  {
    id: "continuity/mek_crushing/dye_natures_spirit_white_heather",
    json: {
      "type": "mekanism:crushing",
      "input": {
        "count": 1,
        "item": "natures_spirit:white_heather"
      },
      "output": {
        "count": 4,
        "id": "minecraft:white_dye"
      }
    }
  },
  {
    id: "continuity/eio_sag_milling/dye_natures_spirit_white_heather",
    json: {
      "type": "enderio:sag_milling",
      "bonus": "chance_only",
      "energy": 1600,
      "input": {
        "item": "natures_spirit:white_heather"
      },
      "outputs": [
        {
          "item": {
            "count": 4,
            "id": "minecraft:white_dye"
          }
        },
        {
          "chance": 0.25,
          "item": {
            "count": 1,
            "id": "minecraft:white_dye"
          }
        }
      ]
    }
  },
  {
    id: "continuity/oritech_grinder/dye_natures_spirit_white_heather",
    json: {
      "type": "oritech:grinder",
      "ingredients": [
        {
          "item": "natures_spirit:white_heather"
        }
      ],
      "results": [
        {
          "count": 4,
          "id": "minecraft:white_dye"
        }
      ],
      "time": 80
    }
  },
  {
    id: "continuity/tr_extractor/dye_natures_spirit_lotus_flower",
    json: {
      "type": "techreborn:extractor",
      "ingredients": [
        {
          "item": "natures_spirit:lotus_flower"
        }
      ],
      "outputs": [
        {
          "count": 4,
          "id": "minecraft:pink_dye"
        }
      ],
      "power": 10,
      "time": 240
    }
  },
  {
    id: "continuity/mek_crushing/dye_natures_spirit_lotus_flower",
    json: {
      "type": "mekanism:crushing",
      "input": {
        "count": 1,
        "item": "natures_spirit:lotus_flower"
      },
      "output": {
        "count": 4,
        "id": "minecraft:pink_dye"
      }
    }
  },
  {
    id: "continuity/eio_sag_milling/dye_natures_spirit_lotus_flower",
    json: {
      "type": "enderio:sag_milling",
      "bonus": "chance_only",
      "energy": 1600,
      "input": {
        "item": "natures_spirit:lotus_flower"
      },
      "outputs": [
        {
          "item": {
            "count": 4,
            "id": "minecraft:pink_dye"
          }
        },
        {
          "chance": 0.25,
          "item": {
            "count": 1,
            "id": "minecraft:pink_dye"
          }
        }
      ]
    }
  },
  {
    id: "continuity/oritech_grinder/dye_natures_spirit_lotus_flower",
    json: {
      "type": "oritech:grinder",
      "ingredients": [
        {
          "item": "natures_spirit:lotus_flower"
        }
      ],
      "results": [
        {
          "count": 4,
          "id": "minecraft:pink_dye"
        }
      ],
      "time": 80
    }
  },
  {
    id: "continuity/tr_extractor/dye_undergarden_amorous_bristle",
    json: {
      "type": "techreborn:extractor",
      "ingredients": [
        {
          "item": "undergarden:amorous_bristle"
        }
      ],
      "outputs": [
        {
          "count": 2,
          "id": "minecraft:pink_dye"
        }
      ],
      "power": 10,
      "time": 240
    }
  },
  {
    id: "continuity/mek_crushing/dye_undergarden_amorous_bristle",
    json: {
      "type": "mekanism:crushing",
      "input": {
        "count": 1,
        "item": "undergarden:amorous_bristle"
      },
      "output": {
        "count": 2,
        "id": "minecraft:pink_dye"
      }
    }
  },
  {
    id: "continuity/eio_sag_milling/dye_undergarden_amorous_bristle",
    json: {
      "type": "enderio:sag_milling",
      "bonus": "chance_only",
      "energy": 1600,
      "input": {
        "item": "undergarden:amorous_bristle"
      },
      "outputs": [
        {
          "item": {
            "count": 2,
            "id": "minecraft:pink_dye"
          }
        },
        {
          "chance": 0.25,
          "item": {
            "count": 1,
            "id": "minecraft:pink_dye"
          }
        }
      ]
    }
  },
  {
    id: "continuity/oritech_grinder/dye_undergarden_amorous_bristle",
    json: {
      "type": "oritech:grinder",
      "ingredients": [
        {
          "item": "undergarden:amorous_bristle"
        }
      ],
      "results": [
        {
          "count": 2,
          "id": "minecraft:pink_dye"
        }
      ],
      "time": 80
    }
  },
  {
    id: "continuity/tr_extractor/dye_undergarden_miserabell",
    json: {
      "type": "techreborn:extractor",
      "ingredients": [
        {
          "item": "undergarden:miserabell"
        }
      ],
      "outputs": [
        {
          "count": 4,
          "id": "minecraft:light_blue_dye"
        }
      ],
      "power": 10,
      "time": 240
    }
  },
  {
    id: "continuity/mek_crushing/dye_undergarden_miserabell",
    json: {
      "type": "mekanism:crushing",
      "input": {
        "count": 1,
        "item": "undergarden:miserabell"
      },
      "output": {
        "count": 4,
        "id": "minecraft:light_blue_dye"
      }
    }
  },
  {
    id: "continuity/eio_sag_milling/dye_undergarden_miserabell",
    json: {
      "type": "enderio:sag_milling",
      "bonus": "chance_only",
      "energy": 1600,
      "input": {
        "item": "undergarden:miserabell"
      },
      "outputs": [
        {
          "item": {
            "count": 4,
            "id": "minecraft:light_blue_dye"
          }
        },
        {
          "chance": 0.25,
          "item": {
            "count": 1,
            "id": "minecraft:light_blue_dye"
          }
        }
      ]
    }
  },
  {
    id: "continuity/oritech_grinder/dye_undergarden_miserabell",
    json: {
      "type": "oritech:grinder",
      "ingredients": [
        {
          "item": "undergarden:miserabell"
        }
      ],
      "results": [
        {
          "count": 4,
          "id": "minecraft:light_blue_dye"
        }
      ],
      "time": 80
    }
  },
  {
    id: "continuity/tr_extractor/dye_undergarden_butterbunch",
    json: {
      "type": "techreborn:extractor",
      "ingredients": [
        {
          "item": "undergarden:butterbunch"
        }
      ],
      "outputs": [
        {
          "count": 4,
          "id": "minecraft:yellow_dye"
        }
      ],
      "power": 10,
      "time": 240
    }
  },
  {
    id: "continuity/mek_crushing/dye_undergarden_butterbunch",
    json: {
      "type": "mekanism:crushing",
      "input": {
        "count": 1,
        "item": "undergarden:butterbunch"
      },
      "output": {
        "count": 4,
        "id": "minecraft:yellow_dye"
      }
    }
  },
  {
    id: "continuity/eio_sag_milling/dye_undergarden_butterbunch",
    json: {
      "type": "enderio:sag_milling",
      "bonus": "chance_only",
      "energy": 1600,
      "input": {
        "item": "undergarden:butterbunch"
      },
      "outputs": [
        {
          "item": {
            "count": 4,
            "id": "minecraft:yellow_dye"
          }
        },
        {
          "chance": 0.25,
          "item": {
            "count": 1,
            "id": "minecraft:yellow_dye"
          }
        }
      ]
    }
  },
  {
    id: "continuity/oritech_grinder/dye_undergarden_butterbunch",
    json: {
      "type": "oritech:grinder",
      "ingredients": [
        {
          "item": "undergarden:butterbunch"
        }
      ],
      "results": [
        {
          "count": 4,
          "id": "minecraft:yellow_dye"
        }
      ],
      "time": 80
    }
  },
  {
    id: "continuity/tr_extractor/dye_twilightforest_thorn_rose",
    json: {
      "type": "techreborn:extractor",
      "ingredients": [
        {
          "item": "twilightforest:thorn_rose"
        }
      ],
      "outputs": [
        {
          "count": 4,
          "id": "minecraft:red_dye"
        }
      ],
      "power": 10,
      "time": 240
    }
  },
  {
    id: "continuity/mek_crushing/dye_twilightforest_thorn_rose",
    json: {
      "type": "mekanism:crushing",
      "input": {
        "count": 1,
        "item": "twilightforest:thorn_rose"
      },
      "output": {
        "count": 4,
        "id": "minecraft:red_dye"
      }
    }
  },
  {
    id: "continuity/eio_sag_milling/dye_twilightforest_thorn_rose",
    json: {
      "type": "enderio:sag_milling",
      "bonus": "chance_only",
      "energy": 1600,
      "input": {
        "item": "twilightforest:thorn_rose"
      },
      "outputs": [
        {
          "item": {
            "count": 4,
            "id": "minecraft:red_dye"
          }
        },
        {
          "chance": 0.25,
          "item": {
            "count": 1,
            "id": "minecraft:red_dye"
          }
        }
      ]
    }
  },
  {
    id: "continuity/oritech_grinder/dye_twilightforest_thorn_rose",
    json: {
      "type": "oritech:grinder",
      "ingredients": [
        {
          "item": "twilightforest:thorn_rose"
        }
      ],
      "results": [
        {
          "count": 4,
          "id": "minecraft:red_dye"
        }
      ],
      "time": 80
    }
  },
  {
    id: "continuity/quern_grinding/minecraft_cocoa_beans_to_minecraft_brown_dye",
    json: {
      "type": "firstworks:quern_grinding",
      "ingredient": {
        "item": "minecraft:cocoa_beans"
      },
      "input_count": 1,
      "result": {
        "id": "minecraft:brown_dye",
        "count": 2
      },
      "work": 40
    }
  },
  {
    id: "continuity/quern_grinding/minecraft_lapis_lazuli_to_minecraft_blue_dye",
    json: {
      "type": "firstworks:quern_grinding",
      "ingredient": {
        "item": "minecraft:lapis_lazuli"
      },
      "input_count": 1,
      "result": {
        "id": "minecraft:blue_dye",
        "count": 2
      },
      "work": 40
    }
  },
  {
    id: "continuity/quern_grinding/minecraft_bone_meal_to_minecraft_white_dye",
    json: {
      "type": "firstworks:quern_grinding",
      "ingredient": {
        "item": "minecraft:bone_meal"
      },
      "input_count": 1,
      "result": {
        "id": "minecraft:white_dye",
        "count": 2
      },
      "work": 40
    }
  },
  {
    id: "continuity/quern_grinding/minecraft_beetroot_to_minecraft_red_dye",
    json: {
      "type": "firstworks:quern_grinding",
      "ingredient": {
        "item": "minecraft:beetroot"
      },
      "input_count": 1,
      "result": {
        "id": "minecraft:red_dye",
        "count": 2
      },
      "work": 40
    }
  },
  {
    id: "continuity/quern_grinding/minecraft_sweet_berries_to_minecraft_red_dye",
    json: {
      "type": "firstworks:quern_grinding",
      "ingredient": {
        "item": "minecraft:sweet_berries"
      },
      "input_count": 1,
      "result": {
        "id": "minecraft:red_dye",
        "count": 1
      },
      "work": 40
    }
  },
  {
    id: "continuity/quern_grinding/minecraft_glow_berries_to_minecraft_orange_dye",
    json: {
      "type": "firstworks:quern_grinding",
      "ingredient": {
        "item": "minecraft:glow_berries"
      },
      "input_count": 1,
      "result": {
        "id": "minecraft:orange_dye",
        "count": 1
      },
      "work": 40
    }
  },
  {
    id: "continuity/quern_grinding/sugar_from_sugar_cane",
    json: {
      "type": "firstworks:quern_grinding",
      "ingredient": {
        "item": "minecraft:sugar_cane"
      },
      "input_count": 1,
      "result": {
        "id": "minecraft:sugar",
        "count": 2
      },
      "work": 35
    }
  },
  {
    id: "continuity/horsepowered_grinding/sugar_from_sugar_cane",
    json: {
      "type": "horsepowered:grinding",
      "ingredient": {
        "item": "minecraft:sugar_cane"
      },
      "result": {
        "id": "minecraft:sugar",
        "count": 2
      },
      "time": 8,
      "tier": "horse_only"
    }
  },
  {
    id: "continuity/ie_crusher/sugar_from_sugar_cane",
    json: {
      "type": "immersiveengineering:crusher",
      "energy": 1600,
      "input": {
        "item": "minecraft:sugar_cane"
      },
      "result": {
        "id": "minecraft:sugar",
        "count": 3
      }
    }
  },
  {
    id: "continuity/mek_crushing/sugar_from_sugar_cane",
    json: {
      "type": "mekanism:crushing",
      "input": {
        "count": 1,
        "item": "minecraft:sugar_cane"
      },
      "output": {
        "count": 3,
        "id": "minecraft:sugar"
      }
    }
  },
  {
    id: "continuity/oritech_grinder/sugar_from_sugar_cane",
    json: {
      "type": "oritech:grinder",
      "ingredients": [
        {
          "item": "minecraft:sugar_cane"
        }
      ],
      "results": [
        {
          "count": 3,
          "id": "minecraft:sugar"
        }
      ],
      "time": 80
    }
  },
  {
    id: "continuity/horsepowered_grinding/blaze_powder",
    json: {
      "type": "horsepowered:grinding",
      "ingredient": {
        "item": "minecraft:blaze_rod"
      },
      "result": {
        "id": "minecraft:blaze_powder",
        "count": 3
      },
      "time": 10,
      "tier": "horse_only"
    }
  },
  {
    id: "continuity/horsepowered_grinding/wind_charge",
    json: {
      "type": "horsepowered:grinding",
      "ingredient": {
        "item": "minecraft:breeze_rod"
      },
      "result": {
        "id": "minecraft:wind_charge",
        "count": 4
      },
      "time": 10,
      "tier": "horse_only"
    }
  },
  {
    id: "continuity/horsepowered_grinding/bone_meal_from_block",
    json: {
      "type": "horsepowered:grinding",
      "ingredient": {
        "item": "minecraft:bone_block"
      },
      "result": {
        "id": "minecraft:bone_meal",
        "count": 9
      },
      "time": 12,
      "tier": "horse_only"
    }
  },
  {
    id: "continuity/horsepowered_grinding/pointed_dripstone",
    json: {
      "type": "horsepowered:grinding",
      "ingredient": {
        "item": "minecraft:dripstone_block"
      },
      "result": {
        "id": "minecraft:pointed_dripstone",
        "count": 4
      },
      "time": 8,
      "tier": "horse_only"
    }
  },
  {
    id: "continuity/horsepowered_grinding/glowstone_dust",
    json: {
      "type": "horsepowered:grinding",
      "ingredient": {
        "item": "minecraft:glowstone"
      },
      "result": {
        "id": "minecraft:glowstone_dust",
        "count": 4
      },
      "time": 8,
      "tier": "horse_only"
    }
  },
  {
    id: "continuity/horsepowered_grinding/sand_from_sandstone",
    json: {
      "type": "horsepowered:grinding",
      "ingredient": {
        "item": "minecraft:sandstone"
      },
      "result": {
        "id": "minecraft:sand",
        "count": 4
      },
      "time": 8,
      "tier": "horse_only"
    }
  },
  {
    id: "continuity/horsepowered_grinding/red_sand_from_red_sandstone",
    json: {
      "type": "horsepowered:grinding",
      "ingredient": {
        "item": "minecraft:red_sandstone"
      },
      "result": {
        "id": "minecraft:red_sand",
        "count": 4
      },
      "time": 8,
      "tier": "horse_only"
    }
  },
  {
    id: "continuity/horsepowered_grinding/string_from_wool",
    json: {
      "type": "horsepowered:grinding",
      "ingredient": {
        "tag": "minecraft:wool"
      },
      "result": {
        "id": "minecraft:string",
        "count": 4
      },
      "time": 8,
      "tier": "horse_only"
    }
  },
  {
    id: "continuity/horsepowered_grinding/cocoa_brown_dye",
    json: {
      "type": "horsepowered:grinding",
      "ingredient": {
        "item": "minecraft:cocoa_beans"
      },
      "result": {
        "id": "minecraft:brown_dye",
        "count": 2
      },
      "time": 6,
      "tier": "horse_only"
    }
  },
  {
    id: "continuity/horsepowered_grinding/lapis_blue_dye",
    json: {
      "type": "horsepowered:grinding",
      "ingredient": {
        "item": "minecraft:lapis_lazuli"
      },
      "result": {
        "id": "minecraft:blue_dye",
        "count": 2
      },
      "time": 6,
      "tier": "horse_only"
    }
  },
  {
    id: "continuity/horsepowered_crushing/gravel_from_cobble",
    json: {
      "type": "horsepowered:crushing",
      "ingredient": {
        "item": "minecraft:cobblestone"
      },
      "result": {
        "id": "minecraft:gravel",
        "count": 1
      },
      "time": 2
    }
  },
  {
    id: "continuity/horsepowered_crushing/gravel_from_cobbled_deepslate",
    json: {
      "type": "horsepowered:crushing",
      "ingredient": {
        "item": "minecraft:cobbled_deepslate"
      },
      "result": {
        "id": "minecraft:gravel",
        "count": 1
      },
      "time": 2
    }
  },
  {
    id: "continuity/horsepowered_crushing/gravel_from_blackstone",
    json: {
      "type": "horsepowered:crushing",
      "ingredient": {
        "item": "minecraft:blackstone"
      },
      "result": {
        "id": "minecraft:gravel",
        "count": 1
      },
      "time": 2
    }
  },
  {
    id: "continuity/horsepowered_crushing/cobbled_deepslate",
    json: {
      "type": "horsepowered:crushing",
      "ingredient": {
        "item": "minecraft:deepslate"
      },
      "result": {
        "id": "minecraft:cobbled_deepslate",
        "count": 1
      },
      "time": 2
    }
  },
  {
    id: "continuity/horsepowered_crushing/sand_from_gravel",
    json: {
      "type": "horsepowered:crushing",
      "ingredient": {
        "item": "minecraft:gravel"
      },
      "result": {
        "id": "minecraft:sand",
        "count": 1
      },
      "time": 2
    }
  },
  {
    id: "continuity/horsepowered_crushing/sand_from_sandstone",
    json: {
      "type": "horsepowered:crushing",
      "ingredient": {
        "item": "minecraft:sandstone"
      },
      "result": {
        "id": "minecraft:sand",
        "count": 4
      },
      "time": 2
    }
  },
  {
    id: "continuity/horsepowered_crushing/red_sand_from_red_sandstone",
    json: {
      "type": "horsepowered:crushing",
      "ingredient": {
        "item": "minecraft:red_sandstone"
      },
      "result": {
        "id": "minecraft:red_sand",
        "count": 4
      },
      "time": 2
    }
  },
  {
    id: "continuity/horsepowered_pressing/paper_from_sugar_cane",
    json: {
      "type": "horsepowered:pressing",
      "ingredient": {
        "item": "minecraft:sugar_cane"
      },
      "inputCount": 3,
      "result": {
        "id": "minecraft:paper",
        "count": 3
      }
    }
  },
  {
    id: "continuity/horsepowered_pressing/sponge_from_wet",
    json: {
      "type": "horsepowered:pressing",
      "ingredient": {
        "item": "minecraft:wet_sponge"
      },
      "result": {
        "id": "minecraft:sponge",
        "count": 1
      }
    }
  },
  {
    id: "continuity/horsepowered_drying/dead_bush_from_sapling",
    json: {
      "type": "horsepowered:drying",
      "ingredient": {
        "tag": "minecraft:saplings"
      },
      "result": {
        "id": "minecraft:dead_bush",
        "count": 1
      },
      "time": 1500
    }
  },
  {
    id: "continuity/horsepowered_drying/terracotta_from_clay",
    json: {
      "type": "horsepowered:drying",
      "ingredient": {
        "item": "minecraft:clay"
      },
      "result": {
        "id": "minecraft:terracotta",
        "count": 1
      },
      "time": 4000
    }
  },
  {
    id: "continuity/fw_spinning/string_from_cobweb",
    json: {
      "type": "firstworks:spinning",
      "ingredient": {
        "item": "minecraft:cobweb"
      },
      "input_count": 1,
      "result": {
        "id": "minecraft:string",
        "count": 4
      },
      "duration": 30
    }
  },
  {
    id: "continuity/fw_barrel/mud_from_dirt",
    json: {
      "type": "firstworks:barrel_processing",
      "ingredient": {
        "item": "minecraft:dirt"
      },
      "fluid": "minecraft:water",
      "fluid_amount": 250,
      "result": {
        "id": "minecraft:mud",
        "count": 1
      },
      "duration": 200,
      "sealed": false
    }
  },
  {
    id: "continuity/fw_barrel/wet_sponge",
    json: {
      "type": "firstworks:barrel_processing",
      "ingredient": {
        "item": "minecraft:sponge"
      },
      "fluid": "minecraft:water",
      "fluid_amount": 500,
      "result": {
        "id": "minecraft:wet_sponge",
        "count": 1
      },
      "duration": 200,
      "sealed": false
    }
  },
  {
    id: "continuity/fw_barrel/mossy_cobblestone",
    json: {
      "type": "firstworks:barrel_processing",
      "ingredient": {
        "item": "minecraft:cobblestone"
      },
      "fluid": "minecraft:water",
      "fluid_amount": 250,
      "result": {
        "id": "minecraft:mossy_cobblestone",
        "count": 1
      },
      "duration": 600,
      "sealed": false
    }
  },
  {
    id: "continuity/fw_barrel/mossy_stone_bricks",
    json: {
      "type": "firstworks:barrel_processing",
      "ingredient": {
        "item": "minecraft:stone_bricks"
      },
      "fluid": "minecraft:water",
      "fluid_amount": 250,
      "result": {
        "id": "minecraft:mossy_stone_bricks",
        "count": 1
      },
      "duration": 600,
      "sealed": false
    }
  },
  {
    id: "continuity/fw_barrel/white_concrete",
    json: {
      "type": "firstworks:barrel_processing",
      "ingredient": {
        "item": "minecraft:white_concrete_powder"
      },
      "fluid": "minecraft:water",
      "fluid_amount": 100,
      "result": {
        "id": "minecraft:white_concrete",
        "count": 1
      },
      "duration": 40,
      "sealed": false
    }
  },
  {
    id: "continuity/fw_barrel/orange_concrete",
    json: {
      "type": "firstworks:barrel_processing",
      "ingredient": {
        "item": "minecraft:orange_concrete_powder"
      },
      "fluid": "minecraft:water",
      "fluid_amount": 100,
      "result": {
        "id": "minecraft:orange_concrete",
        "count": 1
      },
      "duration": 40,
      "sealed": false
    }
  },
  {
    id: "continuity/fw_barrel/magenta_concrete",
    json: {
      "type": "firstworks:barrel_processing",
      "ingredient": {
        "item": "minecraft:magenta_concrete_powder"
      },
      "fluid": "minecraft:water",
      "fluid_amount": 100,
      "result": {
        "id": "minecraft:magenta_concrete",
        "count": 1
      },
      "duration": 40,
      "sealed": false
    }
  },
  {
    id: "continuity/fw_barrel/light_blue_concrete",
    json: {
      "type": "firstworks:barrel_processing",
      "ingredient": {
        "item": "minecraft:light_blue_concrete_powder"
      },
      "fluid": "minecraft:water",
      "fluid_amount": 100,
      "result": {
        "id": "minecraft:light_blue_concrete",
        "count": 1
      },
      "duration": 40,
      "sealed": false
    }
  },
  {
    id: "continuity/fw_barrel/yellow_concrete",
    json: {
      "type": "firstworks:barrel_processing",
      "ingredient": {
        "item": "minecraft:yellow_concrete_powder"
      },
      "fluid": "minecraft:water",
      "fluid_amount": 100,
      "result": {
        "id": "minecraft:yellow_concrete",
        "count": 1
      },
      "duration": 40,
      "sealed": false
    }
  },
  {
    id: "continuity/fw_barrel/lime_concrete",
    json: {
      "type": "firstworks:barrel_processing",
      "ingredient": {
        "item": "minecraft:lime_concrete_powder"
      },
      "fluid": "minecraft:water",
      "fluid_amount": 100,
      "result": {
        "id": "minecraft:lime_concrete",
        "count": 1
      },
      "duration": 40,
      "sealed": false
    }
  },
  {
    id: "continuity/fw_barrel/pink_concrete",
    json: {
      "type": "firstworks:barrel_processing",
      "ingredient": {
        "item": "minecraft:pink_concrete_powder"
      },
      "fluid": "minecraft:water",
      "fluid_amount": 100,
      "result": {
        "id": "minecraft:pink_concrete",
        "count": 1
      },
      "duration": 40,
      "sealed": false
    }
  },
  {
    id: "continuity/fw_barrel/gray_concrete",
    json: {
      "type": "firstworks:barrel_processing",
      "ingredient": {
        "item": "minecraft:gray_concrete_powder"
      },
      "fluid": "minecraft:water",
      "fluid_amount": 100,
      "result": {
        "id": "minecraft:gray_concrete",
        "count": 1
      },
      "duration": 40,
      "sealed": false
    }
  },
  {
    id: "continuity/fw_barrel/light_gray_concrete",
    json: {
      "type": "firstworks:barrel_processing",
      "ingredient": {
        "item": "minecraft:light_gray_concrete_powder"
      },
      "fluid": "minecraft:water",
      "fluid_amount": 100,
      "result": {
        "id": "minecraft:light_gray_concrete",
        "count": 1
      },
      "duration": 40,
      "sealed": false
    }
  },
  {
    id: "continuity/fw_barrel/cyan_concrete",
    json: {
      "type": "firstworks:barrel_processing",
      "ingredient": {
        "item": "minecraft:cyan_concrete_powder"
      },
      "fluid": "minecraft:water",
      "fluid_amount": 100,
      "result": {
        "id": "minecraft:cyan_concrete",
        "count": 1
      },
      "duration": 40,
      "sealed": false
    }
  },
  {
    id: "continuity/fw_barrel/purple_concrete",
    json: {
      "type": "firstworks:barrel_processing",
      "ingredient": {
        "item": "minecraft:purple_concrete_powder"
      },
      "fluid": "minecraft:water",
      "fluid_amount": 100,
      "result": {
        "id": "minecraft:purple_concrete",
        "count": 1
      },
      "duration": 40,
      "sealed": false
    }
  },
  {
    id: "continuity/fw_barrel/blue_concrete",
    json: {
      "type": "firstworks:barrel_processing",
      "ingredient": {
        "item": "minecraft:blue_concrete_powder"
      },
      "fluid": "minecraft:water",
      "fluid_amount": 100,
      "result": {
        "id": "minecraft:blue_concrete",
        "count": 1
      },
      "duration": 40,
      "sealed": false
    }
  },
  {
    id: "continuity/fw_barrel/brown_concrete",
    json: {
      "type": "firstworks:barrel_processing",
      "ingredient": {
        "item": "minecraft:brown_concrete_powder"
      },
      "fluid": "minecraft:water",
      "fluid_amount": 100,
      "result": {
        "id": "minecraft:brown_concrete",
        "count": 1
      },
      "duration": 40,
      "sealed": false
    }
  },
  {
    id: "continuity/fw_barrel/green_concrete",
    json: {
      "type": "firstworks:barrel_processing",
      "ingredient": {
        "item": "minecraft:green_concrete_powder"
      },
      "fluid": "minecraft:water",
      "fluid_amount": 100,
      "result": {
        "id": "minecraft:green_concrete",
        "count": 1
      },
      "duration": 40,
      "sealed": false
    }
  },
  {
    id: "continuity/fw_barrel/red_concrete",
    json: {
      "type": "firstworks:barrel_processing",
      "ingredient": {
        "item": "minecraft:red_concrete_powder"
      },
      "fluid": "minecraft:water",
      "fluid_amount": 100,
      "result": {
        "id": "minecraft:red_concrete",
        "count": 1
      },
      "duration": 40,
      "sealed": false
    }
  },
  {
    id: "continuity/fw_barrel/black_concrete",
    json: {
      "type": "firstworks:barrel_processing",
      "ingredient": {
        "item": "minecraft:black_concrete_powder"
      },
      "fluid": "minecraft:water",
      "fluid_amount": 100,
      "result": {
        "id": "minecraft:black_concrete",
        "count": 1
      },
      "duration": 40,
      "sealed": false
    }
  },
  {
    id: "continuity/quern_grinding/sand_from_sandstone",
    json: {
      "type": "firstworks:quern_grinding",
      "ingredient": {
        "item": "minecraft:sandstone"
      },
      "input_count": 1,
      "result": {
        "id": "minecraft:sand",
        "count": 4
      },
      "work": 60
    }
  },
  {
    id: "continuity/quern_grinding/red_sand_from_red_sandstone",
    json: {
      "type": "firstworks:quern_grinding",
      "ingredient": {
        "item": "minecraft:red_sandstone"
      },
      "input_count": 1,
      "result": {
        "id": "minecraft:red_sand",
        "count": 4
      },
      "work": 60
    }
  },
  {
    id: "continuity/quern_grinding/witchery_belladonna_flower_dye",
    json: {
      "type": "firstworks:quern_grinding",
      "ingredient": {
        "item": "witchery:belladonna_flower"
      },
      "input_count": 1,
      "result": {
        "id": "minecraft:purple_dye",
        "count": 2
      },
      "work": 40
    }
  },
  {
    id: "continuity/horsepowered_grinding/witchery_belladonna_flower_dye",
    json: {
      "type": "horsepowered:grinding",
      "ingredient": {
        "item": "witchery:belladonna_flower"
      },
      "result": {
        "id": "minecraft:purple_dye",
        "count": 2
      },
      "time": 8,
      "tier": "horse_only"
    }
  },
  {
    id: "continuity/tr_extractor/witchery_belladonna_flower_dye",
    json: {
      "type": "techreborn:extractor",
      "ingredients": [
        {
          "item": "witchery:belladonna_flower"
        }
      ],
      "outputs": [
        {
          "count": 2,
          "id": "minecraft:purple_dye"
        }
      ],
      "power": 10,
      "time": 240
    }
  },
  {
    id: "continuity/eio_sag_milling/witchery_belladonna_flower_dye",
    json: {
      "type": "enderio:sag_milling",
      "bonus": "chance_only",
      "energy": 1600,
      "input": {
        "item": "witchery:belladonna_flower"
      },
      "outputs": [
        {
          "item": {
            "count": 2,
            "id": "minecraft:purple_dye"
          }
        },
        {
          "chance": 0.25,
          "item": {
            "count": 1,
            "id": "minecraft:purple_dye"
          }
        }
      ]
    }
  },
  {
    id: "continuity/oritech_grinder/witchery_belladonna_flower_dye",
    json: {
      "type": "oritech:grinder",
      "ingredients": [
        {
          "item": "witchery:belladonna_flower"
        }
      ],
      "results": [
        {
          "count": 2,
          "id": "minecraft:purple_dye"
        }
      ],
      "time": 80
    }
  },
  {
    id: "continuity/quern_grinding/witchery_wolfsbane_dye",
    json: {
      "type": "firstworks:quern_grinding",
      "ingredient": {
        "item": "witchery:wolfsbane"
      },
      "input_count": 1,
      "result": {
        "id": "minecraft:yellow_dye",
        "count": 2
      },
      "work": 40
    }
  },
  {
    id: "continuity/horsepowered_grinding/witchery_wolfsbane_dye",
    json: {
      "type": "horsepowered:grinding",
      "ingredient": {
        "item": "witchery:wolfsbane"
      },
      "result": {
        "id": "minecraft:yellow_dye",
        "count": 2
      },
      "time": 8,
      "tier": "horse_only"
    }
  },
  {
    id: "continuity/tr_extractor/witchery_wolfsbane_dye",
    json: {
      "type": "techreborn:extractor",
      "ingredients": [
        {
          "item": "witchery:wolfsbane"
        }
      ],
      "outputs": [
        {
          "count": 2,
          "id": "minecraft:yellow_dye"
        }
      ],
      "power": 10,
      "time": 240
    }
  },
  {
    id: "continuity/eio_sag_milling/witchery_wolfsbane_dye",
    json: {
      "type": "enderio:sag_milling",
      "bonus": "chance_only",
      "energy": 1600,
      "input": {
        "item": "witchery:wolfsbane"
      },
      "outputs": [
        {
          "item": {
            "count": 2,
            "id": "minecraft:yellow_dye"
          }
        },
        {
          "chance": 0.25,
          "item": {
            "count": 1,
            "id": "minecraft:yellow_dye"
          }
        }
      ]
    }
  },
  {
    id: "continuity/oritech_grinder/witchery_wolfsbane_dye",
    json: {
      "type": "oritech:grinder",
      "ingredients": [
        {
          "item": "witchery:wolfsbane"
        }
      ],
      "results": [
        {
          "count": 2,
          "id": "minecraft:yellow_dye"
        }
      ],
      "time": 80
    }
  },
  {
    id: "continuity/quern_grinding/witchery_water_artichoke_globe_dye",
    json: {
      "type": "firstworks:quern_grinding",
      "ingredient": {
        "item": "witchery:water_artichoke_globe"
      },
      "input_count": 1,
      "result": {
        "id": "minecraft:green_dye",
        "count": 2
      },
      "work": 40
    }
  },
  {
    id: "continuity/horsepowered_grinding/witchery_water_artichoke_globe_dye",
    json: {
      "type": "horsepowered:grinding",
      "ingredient": {
        "item": "witchery:water_artichoke_globe"
      },
      "result": {
        "id": "minecraft:green_dye",
        "count": 2
      },
      "time": 8,
      "tier": "horse_only"
    }
  },
  {
    id: "continuity/tr_extractor/witchery_water_artichoke_globe_dye",
    json: {
      "type": "techreborn:extractor",
      "ingredients": [
        {
          "item": "witchery:water_artichoke_globe"
        }
      ],
      "outputs": [
        {
          "count": 2,
          "id": "minecraft:green_dye"
        }
      ],
      "power": 10,
      "time": 240
    }
  },
  {
    id: "continuity/mek_crushing/witchery_water_artichoke_globe_dye",
    json: {
      "type": "mekanism:crushing",
      "input": {
        "count": 1,
        "item": "witchery:water_artichoke_globe"
      },
      "output": {
        "count": 2,
        "id": "minecraft:green_dye"
      }
    }
  },
  {
    id: "continuity/eio_sag_milling/witchery_water_artichoke_globe_dye",
    json: {
      "type": "enderio:sag_milling",
      "bonus": "chance_only",
      "energy": 1600,
      "input": {
        "item": "witchery:water_artichoke_globe"
      },
      "outputs": [
        {
          "item": {
            "count": 2,
            "id": "minecraft:green_dye"
          }
        },
        {
          "chance": 0.25,
          "item": {
            "count": 1,
            "id": "minecraft:green_dye"
          }
        }
      ]
    }
  },
  {
    id: "continuity/oritech_grinder/witchery_water_artichoke_globe_dye",
    json: {
      "type": "oritech:grinder",
      "ingredients": [
        {
          "item": "witchery:water_artichoke_globe"
        }
      ],
      "results": [
        {
          "count": 2,
          "id": "minecraft:green_dye"
        }
      ],
      "time": 80
    }
  },
  {
    id: "continuity/quern_grinding/gypsum_to_white_dye",
    json: {
      "type": "firstworks:quern_grinding",
      "ingredient": {
        "item": "witchery:gypsum"
      },
      "input_count": 1,
      "result": {
        "id": "minecraft:white_dye",
        "count": 2
      },
      "work": 40
    }
  },
  {
    id: "continuity/horsepowered_grinding/gypsum_to_white_dye",
    json: {
      "type": "horsepowered:grinding",
      "ingredient": {
        "item": "witchery:gypsum"
      },
      "result": {
        "id": "minecraft:white_dye",
        "count": 2
      },
      "time": 8,
      "tier": "horse_only"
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

ServerEvents.recipes(e => {
  let slabs = [
    {
      id: 'minecraft_acacia_slab_from_minecraft_acacia_planks',
      plank: 'minecraft:acacia_planks',
      slab: 'minecraft:acacia_slab'
    },
    {
      id: 'minecraft_bamboo_slab_from_minecraft_bamboo_planks',
      plank: 'minecraft:bamboo_planks',
      slab: 'minecraft:bamboo_slab'
    },
    {
      id: 'minecraft_birch_slab_from_minecraft_birch_planks',
      plank: 'minecraft:birch_planks',
      slab: 'minecraft:birch_slab'
    },
    {
      id: 'minecraft_cherry_slab_from_minecraft_cherry_planks',
      plank: 'minecraft:cherry_planks',
      slab: 'minecraft:cherry_slab'
    },
    {
      id: 'minecraft_crimson_slab_from_minecraft_crimson_planks',
      plank: 'minecraft:crimson_planks',
      slab: 'minecraft:crimson_slab'
    },
    {
      id: 'minecraft_dark_oak_slab_from_minecraft_dark_oak_planks',
      plank: 'minecraft:dark_oak_planks',
      slab: 'minecraft:dark_oak_slab'
    },
    {
      id: 'minecraft_jungle_slab_from_minecraft_jungle_planks',
      plank: 'minecraft:jungle_planks',
      slab: 'minecraft:jungle_slab'
    },
    {
      id: 'minecraft_mangrove_slab_from_minecraft_mangrove_planks',
      plank: 'minecraft:mangrove_planks',
      slab: 'minecraft:mangrove_slab'
    },
    {
      id: 'minecraft_oak_slab_from_minecraft_oak_planks',
      plank: 'minecraft:oak_planks',
      slab: 'minecraft:oak_slab'
    },
    {
      id: 'minecraft_spruce_slab_from_minecraft_spruce_planks',
      plank: 'minecraft:spruce_planks',
      slab: 'minecraft:spruce_slab'
    },
    {
      id: 'minecraft_warped_slab_from_minecraft_warped_planks',
      plank: 'minecraft:warped_planks',
      slab: 'minecraft:warped_slab'
    }
  ]

  slabs.forEach(recipe => {
    e.custom({
      type: 'ytech:chopping',
      ingredient: { item: recipe.plank },
      tool: { tag: 'minecraft:axes' },
      hitCount: 8,
      result: { id: recipe.slab, count: 2 }
    }).id('decursio_companion:chopping/' + recipe.id)
  })
})
