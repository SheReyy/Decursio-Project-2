// ============================================================================
// minecraft — Recipes (Ported from KubeJS Studio)
// ============================================================================

ServerEvents.recipes(e => {
    const SHAPED_RECIPES = [
      {
        id: 'shaped/red_bed',
        output: 'minecraft:red_bed',
        pattern: ['###', 'AAA'],
        key: { A: '#immersiveengineering:treated_wood', '#': '#c:wools/red' }
      },
      {
        id: 'shaped/gray_bed',
        output: 'minecraft:gray_bed',
        pattern: ['###', 'AAA'],
        key: { A: '#immersiveengineering:treated_wood', '#': '#c:wools/gray' }
      },
      {
        id: 'shaped/yellow_bed',
        output: 'minecraft:yellow_bed',
        pattern: ['###', 'AAA'],
        key: { A: '#immersiveengineering:treated_wood', '#': '#c:wools/yellow' }
      },
      {
        id: 'shaped/orange_bed',
        output: 'minecraft:orange_bed',
        pattern: ['###', 'AAA'],
        key: { A: '#immersiveengineering:treated_wood', '#': '#c:wools/orange' }
      },
      {
        id: 'shaped/light_gray_bed',
        output: 'minecraft:light_gray_bed',
        pattern: ['###', 'AAA'],
        key: { A: '#immersiveengineering:treated_wood', '#': '#c:wools/light_gray' }
      },
      {
        id: 'shaped/light_blue_bed',
        output: 'minecraft:light_blue_bed',
        pattern: ['###', 'AAA'],
        key: { A: '#immersiveengineering:treated_wood', '#': '#c:wools/light_blue' }
      },
      {
        id: 'shaped/green_bed',
        output: 'minecraft:green_bed',
        pattern: ['###', 'AAA'],
        key: { A: '#immersiveengineering:treated_wood', '#': '#c:wools/green' }
      },
      {
        id: 'shaped/lime_bed',
        output: 'minecraft:lime_bed',
        pattern: ['###', 'AAA'],
        key: { A: '#immersiveengineering:treated_wood', '#': '#c:wools/lime' }
      },
      {
        id: 'shaped/purple_bed',
        output: 'minecraft:purple_bed',
        pattern: ['###', 'AAA'],
        key: { A: '#immersiveengineering:treated_wood', '#': '#c:wools/purple' }
      },
      {
        id: 'shaped/magenta_bed',
        output: 'minecraft:magenta_bed',
        pattern: ['###', 'AAA'],
        key: { A: '#immersiveengineering:treated_wood', '#': '#c:wools/magenta' }
      },
      {
        id: 'shaped/pink_bed',
        output: 'minecraft:pink_bed',
        pattern: ['###', 'AAA'],
        key: { A: '#immersiveengineering:treated_wood', '#': '#c:wools/pink' }
      },
      {
        id: 'shaped/cyan_bed',
        output: 'minecraft:cyan_bed',
        pattern: ['###', 'AAA'],
        key: { A: '#immersiveengineering:treated_wood', '#': '#c:wools/cyan' }
      },
      {
        id: 'shaped/brown_bed',
        output: 'minecraft:brown_bed',
        pattern: ['###', 'AAA'],
        key: { A: '#immersiveengineering:treated_wood', '#': '#c:wools/brown' }
      },
      {
        id: 'shaped/iron_pickaxe',
        output: 'minecraft:iron_pickaxe',
        pattern: ['###', ' A ', ' A '],
        key: { A: '#c:rods/wooden', '#': '#c:ingots/iron' }
      },
      {
        id: 'shaped/campfire',
        output: 'minecraft:campfire',
        pattern: [' # ', '#A#', 'BBB'],
        key: { '#': 'minecraft:stick', A: '#c:charcoal', B: '#minecraft:logs' }
      },
      {
        id: 'shaped/torch',
        output: Item.of('minecraft:torch', 2),
        pattern: ['#', 'A'],
        key: { '#': 'undergarden:ditchbulb_paste', A: '#c:rods/wooden' }
      },
      {
        id: 'shaped/chain',
        output: Item.of('minecraft:chain', 12),
        pattern: ['#', 'A', '#'],
        key: { '#': '#c:nuggets/steel', A: '#c:ingots/steel' }
      },
      {
        id: 'shaped/chain_2',
        output: Item.of('minecraft:chain', 6),
        pattern: ['#', 'A', '#'],
        key: { '#': '#c:nuggets/iron', A: '#c:ingots/iron' }
      },
      {
        id: 'shaped/chest_2',
        output: 'minecraft:chest',
        pattern: ['BAB', 'A#A', 'BAB'],
        key: {
          '#': '#c:nuggets/bronze',
          A: 'totemic:cedar_planks',
          B: '#totemic:cedar_logs'
        }
      },
      {
        id: 'shaped/chest_3',
        output: Item.of('minecraft:chest', 4),
        pattern: ['BAB', 'A#A', 'BAB'],
        key: {
          '#': '#c:nuggets/bronze',
          A: '#minecraft:planks',
          B: 'embers:sealed_planks'
        }
      },
      {
        id: 'shaped/chest_4',
        output: Item.of('minecraft:chest', 16),
        pattern: ['###', '# #', '###'],
        key: { '#': '#immersiveengineering:treated_wood' }
      },
      {
        id: 'shaped/crafting_table',
        output: 'minecraft:crafting_table',
        pattern: ['##', '##'],
        key: { '#': '#minecraft:planks' }
      },
      {
        id: 'shaped/crafting_table_2',
        output: 'minecraft:crafting_table',
        pattern: ['###', 'ABA', 'ACA'],
        key: {
          '#': 'minecraft:leather',
          A: '#minecraft:planks',
          B: '#c:gears/copper',
          C: 'primitive_crafting:primitive_table'
        }
      },
      {
        id: 'shaped/trident',
        output: 'minecraft:trident',
        pattern: ['## ', '#A ', '  B'],
        key: {
          '#': 'goety:savage_tooth',
          A: 'minecraft:heart_of_the_sea',
          B: 'minecraft:prismarine_shard'
        }
      },
      {
        id: 'shaped/stone_hoe',
        output: 'minecraft:stone_hoe',
        pattern: ['##', ' A', ' A'],
        key: { '#': '#c:cobblestones', A: '#c:rods/wooden' }
      },
      {
        id: 'shaped/map',
        output: 'minecraft:map',
        pattern: ['###', '###', '###'],
        key: { '#': 'minecraft:paper' }
      },
      {
        id: 'shaped/saddle',
        output: 'minecraft:saddle',
        pattern: ['###', '#A#'],
        key: { '#': '#c:leathers', A: 'minecraft:tripwire_hook' }
      },
      {
        id: 'shaped/chain_x3',
        output: 'minecraft:chain x3',
        pattern: ['#', 'A', '#'],
        key: { '#': '#c:nuggets/copper', A: '#c:ingots/copper' }
      },
      {
        id: 'shaped/copper_ingot',
        output: 'minecraft:copper_ingot',
        pattern: ['###', '###', '###'],
        key: { '#': '#c:nuggets/copper' },
        group: 'emendatusenigmatica'
      },
      {
        id: 'shaped/shears',
        output: 'minecraft:shears',
        pattern: [' # ', 'A #', 'AA '],
        key: { '#': '#c:plates/iron', A: '#c:ingots/iron' }
      },
      {
        id: 'shaped/bricks',
        output: Item.of('minecraft:bricks', 10),
        pattern: ['#A#', 'A#A', '#A#'],
        key: { '#': 'minecraft:brick', A: 'firstworks:mortar' }
      },
      {
        id: 'shaped/stone_bricks',
        output: Item.of('minecraft:stone_bricks', 10),
        pattern: ['#A#', 'A#A', '#A#'],
        key: { '#': 'minecraft:stone', A: 'firstworks:mortar' }
      },
      {
        id: 'shaped/deepslate_bricks',
        output: Item.of('minecraft:deepslate_bricks', 10),
        pattern: ['#A#', 'A#A', '#A#'],
        key: { '#': 'minecraft:polished_deepslate', A: 'firstworks:mortar' }
      },
      {
        id: 'shaped/mud_bricks',
        output: Item.of('minecraft:mud_bricks', 10),
        pattern: ['#A#', 'A#A', '#A#'],
        key: { '#': 'minecraft:packed_mud', A: 'firstworks:mortar' }
      },
      {
        id: 'shaped/nether_bricks',
        output: Item.of('minecraft:nether_bricks', 10),
        pattern: ['#A#', 'A#A', '#A#'],
        key: { '#': 'minecraft:nether_brick', A: 'firstworks:mortar' }
      },
      {
        id: 'shaped/red_nether_bricks',
        output: Item.of('minecraft:red_nether_bricks', 10),
        pattern: ['#A#', 'ABA', '#A#'],
        key: {
          '#': 'minecraft:nether_brick',
          A: 'firstworks:mortar',
          B: 'minecraft:nether_wart'
        }
      },
      {
        id: 'shaped/polished_blackstone_bricks',
        output: Item.of('minecraft:polished_blackstone_bricks', 10),
        pattern: ['#A#', 'A#A', '#A#'],
        key: { '#': 'minecraft:polished_blackstone', A: 'firstworks:mortar' }
      },
      {
        id: 'shaped/end_stone_bricks',
        output: Item.of('minecraft:end_stone_bricks', 10),
        pattern: ['#A#', 'A#A', '#A#'],
        key: { '#': 'minecraft:end_stone', A: 'firstworks:mortar' }
      },
      {
        id: 'shaped/quartz_bricks',
        output: Item.of('minecraft:quartz_bricks', 10),
        pattern: ['#A#', 'A#A', '#A#'],
        key: { '#': 'minecraft:quartz_block', A: 'firstworks:mortar' }
      },
      {
        id: 'shaped/string',
        output: 'minecraft:string',
        pattern: ['###'],
        key: { '#': 'immersiveengineering:hemp_fiber' }
      },
      {
        id: 'shaped/white_bed',
        output: 'minecraft:white_bed',
        pattern: ['###', 'AAA'],
        key: { '#': '#c:wools/white', A: '#immersiveengineering:treated_wood' }
      },
      {
        id: 'shaped/black_bed',
        output: 'minecraft:black_bed',
        pattern: ['###', 'AAA'],
        key: { '#': '#c:wools/black', A: '#immersiveengineering:treated_wood' }
      },
      {
        id: 'shaped/blue_bed',
        output: 'minecraft:blue_bed',
        pattern: ['###', 'AAA'],
        key: { '#': '#c:wools/blue', A: '#immersiveengineering:treated_wood' }
      },
      {
        id: 'shaped/cobblestone',
        output: 'minecraft:cobblestone',
        pattern: ['##', '##'],
        key: { '#': 'overgeared:knappable_rock' }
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
          key: { '#': { item: 'overgeared:heated_iron_ingot' } },
          pattern: ['###', '# #'],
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
          key: { '#': { item: 'overgeared:heated_iron_ingot' } },
          pattern: ['# #', '###', '###'],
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
          key: { '#': { item: 'overgeared:heated_iron_ingot' } },
          pattern: ['###', '# #', '# #'],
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
          key: { '#': { item: 'overgeared:heated_iron_ingot' } },
          pattern: ['# #', '# #'],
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
          pattern: ['#'],
          key: {
            '#': {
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
          pattern: ['#'],
          key: {
            '#': {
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
          pattern: ['#'],
          key: {
            '#': {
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
          pattern: ['#'],
          key: {
            '#': {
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
          pattern: ['#'],
          key: {
            '#': {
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
          pattern: ['#'],
          key: {
            '#': {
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
          pattern: ['#'],
          key: {
            '#': {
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
          pattern: ['#'],
          key: {
            '#': {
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
          pattern: ['#'],
          key: {
            '#': {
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
          pattern: ['#'],
          key: {
            '#': {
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
          pattern: ['#'],
          key: {
            '#': {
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
          pattern: ['#'],
          key: {
            '#': {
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
          pattern: ['#'],
          key: {
            '#': {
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
          pattern: ['#'],
          key: {
            '#': {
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
          pattern: ['#'],
          key: {
            '#': {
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
          pattern: ['#'],
          key: {
            '#': {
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
      }
    ]

  SHAPED_RECIPES.forEach(r => {
    let rec = e
      .shaped(r.output, r.pattern, r.key)
      .id(`decursio_companion:${r.id}`)
    if (r.group) rec.group(r.group)
        if (r.mods) r.mods.forEach(mod => {
            let m = mod[0], a = mod[1]
            if (m == 'keepIngredient') rec.keepIngredient(a[0])
            else if (m == 'damageIngredient') a.length > 1 ? rec.damageIngredient(a[0], a[1]) : rec.damageIngredient(a[0])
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
        if (r.mods) r.mods.forEach(mod => {
            let m = mod[0], a = mod[1]
            if (m == 'keepIngredient') rec.keepIngredient(a[0])
            else if (m == 'damageIngredient') a.length > 1 ? rec.damageIngredient(a[0], a[1]) : rec.damageIngredient(a[0])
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

// ============================================================================
// Existing hand-written recipes (preserved)
// ============================================================================
ServerEvents.recipes(e => {
  let oldRecipes = [
    'ytech:acacia_planks_from_chopping',
    'ytech:bamboo_planks_from_chopping',
    'ytech:birch_planks_from_chopping',
    'ytech:cherry_planks_from_chopping',
    'ytech:crimson_planks_from_chopping',
    'ytech:dark_oak_planks_from_chopping',
    'ytech:jungle_planks_from_chopping',
    'ytech:mangrove_planks_from_chopping',
    'ytech:oak_planks_from_chopping',
    'ytech:spruce_planks_from_chopping',
    'ytech:warped_planks_from_chopping'
  ]

  oldRecipes.forEach(recipe => {
    e.remove({ id: recipe })
  })

  let recipes = [
    {
      id: 'minecraft_acacia_planks_from_minecraft_acacia_logs',
      ingredient: { tag: 'minecraft:acacia_logs' },
      result: 'minecraft:acacia_planks'
    },
    {
      id: 'minecraft_bamboo_planks_from_minecraft_bamboo_blocks',
      ingredient: { tag: 'minecraft:bamboo_blocks' },
      result: 'minecraft:bamboo_planks'
    },
    {
      id: 'minecraft_birch_planks_from_minecraft_birch_logs',
      ingredient: { tag: 'minecraft:birch_logs' },
      result: 'minecraft:birch_planks'
    },
    {
      id: 'minecraft_cherry_planks_from_minecraft_cherry_logs',
      ingredient: { tag: 'minecraft:cherry_logs' },
      result: 'minecraft:cherry_planks'
    },
    {
      id: 'minecraft_crimson_planks_from_minecraft_crimson_stems',
      ingredient: { tag: 'minecraft:crimson_stems' },
      result: 'minecraft:crimson_planks'
    },
    {
      id: 'minecraft_dark_oak_planks_from_minecraft_dark_oak_logs',
      ingredient: { tag: 'minecraft:dark_oak_logs' },
      result: 'minecraft:dark_oak_planks'
    },
    {
      id: 'minecraft_jungle_planks_from_mowziesmobs_clawed_log',
      ingredient: { item: 'mowziesmobs:clawed_log' },
      result: 'minecraft:jungle_planks'
    },
    {
      id: 'minecraft_jungle_planks_from_minecraft_jungle_logs',
      ingredient: { tag: 'minecraft:jungle_logs' },
      result: 'minecraft:jungle_planks'
    },
    {
      id: 'minecraft_mangrove_planks_from_minecraft_mangrove_logs',
      ingredient: { tag: 'minecraft:mangrove_logs' },
      result: 'minecraft:mangrove_planks'
    },
    {
      id: 'minecraft_oak_planks_from_minecraft_oak_logs',
      ingredient: { tag: 'minecraft:oak_logs' },
      result: 'minecraft:oak_planks'
    },
    {
      id: 'minecraft_spruce_planks_from_minecraft_spruce_logs',
      ingredient: { tag: 'minecraft:spruce_logs' },
      result: 'minecraft:spruce_planks'
    },
    {
      id: 'minecraft_warped_planks_from_minecraft_warped_stems',
      ingredient: { tag: 'minecraft:warped_stems' },
      result: 'minecraft:warped_planks'
    }
  ]

  recipes.forEach(recipe => {
    e.custom({
      type: 'ytech:chopping',
      ingredient: recipe.ingredient,
      tool: { tag: 'minecraft:axes' },
      hitCount: 8,
      result: { id: recipe.result, count: 2 }
    }).id('decursio_companion:chopping/' + recipe.id)
  })

  recipes.forEach(recipe => {
    e.custom({
      type: 'horsepowered:chopping',
      ingredient: recipe.ingredient,
      result: { id: recipe.result, count: 2 },
      time: 1,
      tier: 'horse_only'
    }).id('decursio_companion:horsepowered/chopping/' + recipe.id)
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
