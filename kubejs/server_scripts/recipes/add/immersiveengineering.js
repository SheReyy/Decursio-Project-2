// ============================================================================
// immersiveengineering — Recipes (Ported from KubeJS Studio)
// ============================================================================

ServerEvents.recipes(e => {
  const SHAPED_RECIPES = [
    {
      id: 'shaped/blastbrick',
      output: Item.of('immersiveengineering:blastbrick', 3),
      pattern: ['ABA', 'BCB', 'ABA'],
      key: {
        A: '#botanypots:soil/soul_sand',
        B: '#c:bricks',
        C: 'minecraft:magma_block'
      }
    },
    {
      id: 'shaped/workbench',
      output: 'immersiveengineering:workbench',
      pattern: ['ABB', 'C D'],
      key: {
        A: '#c:ingots/brass',
        B: '#immersiveengineering:treated_wood_slab',
        C: 'immersiveengineering:craftingtable',
        D: 'immersiveengineering:treated_fence'
      }
    },
    {
      id: 'shaped/storage_uranium',
      output: 'immersiveengineering:storage_uranium',
      pattern: ['AAA', 'A A', 'AAA'],
      key: { A: '#c:ingots/uranium' }
    },
    {
      id: 'shaped/dynamo',
      output: 'immersiveengineering:dynamo',
      pattern: ['ABA', 'CDC'],
      key: {
        A: '#c:dusts/redstone',
        B: 'thaumaturge:vis_generator',
        C: '#c:ingots/iron',
        D: 'immersiveengineering:coil_lv'
      }
    },
    {
      id: 'shaped/wire_copper',
      output: 'immersiveengineering:wire_copper',
      pattern: ['AAA', ' B '],
      key: { A: '#c:plates/copper', B: 'immersiveengineering:wirecutter' },
      mods: [['damageIngredient', ['immersiveengineering:wirecutter']]]
    },
    {
      id: 'shaped/wire_lead',
      output: 'immersiveengineering:wire_lead',
      pattern: ['AAA', ' B '],
      key: { A: '#c:plates/lead', B: 'immersiveengineering:wirecutter' },
      mods: [['damageIngredient', ['immersiveengineering:wirecutter']]]
    },
    {
      id: 'shaped/wire_steel',
      output: 'immersiveengineering:wire_steel',
      pattern: ['AAA', ' B '],
      key: { A: '#c:plates/steel', B: 'immersiveengineering:wirecutter' },
      mods: [['damageIngredient', ['immersiveengineering:wirecutter']]]
    },
    {
      id: 'shaped/wire_electrum',
      output: 'immersiveengineering:wire_electrum',
      pattern: ['AAA', ' B '],
      key: { A: '#c:plates/electrum', B: 'immersiveengineering:wirecutter' },
      mods: [['damageIngredient', ['immersiveengineering:wirecutter']]]
    },
    {
      id: 'shaped/wire_aluminum',
      output: 'immersiveengineering:wire_aluminum',
      pattern: ['AAA', ' B '],
      key: { A: '#c:plates/aluminum', B: 'immersiveengineering:wirecutter' },
      mods: [['damageIngredient', ['immersiveengineering:wirecutter']]]
    },
    {
      id: 'shaped/slag_brick',
      output: Item.of('immersiveengineering:slag_brick', 10),
      pattern: ['ABA', 'BAB', 'ABA'],
      key: { A: '#c:slag', B: 'firstworks:mortar' }
    },
    {
      id: 'shaped/hempcrete_brick',
      output: Item.of('immersiveengineering:hempcrete_brick', 10),
      pattern: ['ABA', 'BAB', 'ABA'],
      key: { A: 'immersiveengineering:hempcrete', B: 'firstworks:mortar' }
    },
    {
      id: 'shaped/concrete_brick',
      output: Item.of('immersiveengineering:concrete_brick', 10),
      pattern: ['ABA', 'BAB', 'ABA'],
      key: { A: 'immersiveengineering:concrete_tile', B: 'firstworks:mortar' }
    }
  ]

  const SHAPELESS_RECIPES = [
    {
      id: 'shapeless/fertilizer',
      output: '9x immersiveengineering:fertilizer',
      ingredients: [
        'techreborn:cell[techreborn:fluid="techreborn:potassium"]',
        '#c:slag',
        '#c:dusts/sulfur'
      ],
      mods: [['replaceIngredient', ['techreborn:cell', 'techreborn:cell']]]
    }
  ]

  const CUSTOM_RECIPES = [
    {
      id: 'immersiveengineering_crusher/saltpeter',
      json: {
        type: 'immersiveengineering:crusher',
        energy: 6000,
        input: { tag: 'c:ores/saltpeter' },
        result: { basePredicate: { tag: 'c:dusts/saltpeter' }, count: 3 },
        secondaries: [
          { chance: 0.85, output: { tag: 'c:dusts/saltpeter' } },
          { chance: 0.35, output: { tag: 'c:dusts/saltpeter' } }
        ]
      }
    },
    {
      id: 'immersiveengineering_crusher/crusher_output',
      json: {
        type: 'immersiveengineering:crusher',
        energy: 3200,
        input: { item: 'railcraft:crushed_obsidian' },
        result: { tag: 'c:dusts/obsidian' },
        secondaries: [{ chance: 0.25, output: { tag: 'c:dusts/obsidian' } }]
      }
    },
    {
      id: 'immersiveengineering_crusher/crusher_output_2',
      json: {
        type: 'immersiveengineering:crusher',
        energy: 2400,
        input: { item: 'minecraft:ender_pearl' },
        result: { tag: 'c:dusts/ender_pearl' }
      }
    },
    {
      id: 'immersiveengineering_crusher/crusher_output_3',
      json: {
        type: 'immersiveengineering:crusher',
        energy: 3200,
        input: { tag: 'c:gems/diamond' },
        result: { tag: 'c:dusts/diamond' }
      }
    },
    {
      id: 'immersiveengineering_crusher/crusher_output_4',
      json: {
        type: 'immersiveengineering:crusher',
        energy: 3200,
        input: { tag: 'c:gems/emerald' },
        result: { tag: 'c:dusts/emerald' }
      }
    },
    {
      id: 'immersiveengineering_crusher/crusher_output_5',
      json: {
        type: 'immersiveengineering:crusher',
        energy: 2400,
        input: { tag: 'c:gems/quartz' },
        result: { tag: 'c:dusts/quartz' }
      }
    },
    {
      id: 'immersiveengineering_crusher/crusher_output_6',
      json: {
        type: 'immersiveengineering:crusher',
        energy: 6000,
        input: { tag: 'c:ingots/netherite' },
        result: { tag: 'c:dusts/netherite' }
      }
    },
    {
      id: 'immersiveengineering_crusher/coal_coke',
      json: {
        type: 'immersiveengineering:crusher',
        energy: 4800,
        input: { tag: 'c:storage_blocks/coke' },
        result: { basePredicate: { tag: 'c:dusts/coal_coke' }, count: 9 }
      }
    },
    {
      id: 'railcraft_rolling/sheetmetal_copper',
      json: {
        type: 'railcraft:rolling',
        pattern: [' a ', 'a a', ' a '],
        key: { a: { tag: 'c:plates/copper' } },
        result: { id: 'immersiveengineering:sheetmetal_copper', count: 4 }
      }
    },
    {
      id: 'railcraft_rolling/sheetmetal_aluminum',
      json: {
        type: 'railcraft:rolling',
        pattern: [' a ', 'a a', ' a '],
        key: { a: { tag: 'c:plates/aluminum' } },
        result: { id: 'immersiveengineering:sheetmetal_aluminum', count: 4 }
      }
    },
    {
      id: 'railcraft_rolling/sheetmetal_lead',
      json: {
        type: 'railcraft:rolling',
        pattern: [' a ', 'a a', ' a '],
        key: { a: { tag: 'c:plates/lead' } },
        result: { id: 'immersiveengineering:sheetmetal_lead', count: 4 }
      }
    },
    {
      id: 'railcraft_rolling/sheetmetal_silver',
      json: {
        type: 'railcraft:rolling',
        pattern: [' a ', 'a a', ' a '],
        key: { a: { tag: 'c:plates/silver' } },
        result: { id: 'immersiveengineering:sheetmetal_silver', count: 4 }
      }
    },
    {
      id: 'railcraft_rolling/sheetmetal_uranium',
      json: {
        type: 'railcraft:rolling',
        pattern: [' a ', 'a a', ' a '],
        key: { a: { tag: 'c:plates/uranium' } },
        result: { id: 'immersiveengineering:sheetmetal_uranium', count: 4 }
      }
    },
    {
      id: 'railcraft_rolling/sheetmetal_constantan',
      json: {
        type: 'railcraft:rolling',
        pattern: [' a ', 'a a', ' a '],
        key: { a: { tag: 'c:plates/constantan' } },
        result: { id: 'immersiveengineering:sheetmetal_constantan', count: 4 }
      }
    },
    {
      id: 'railcraft_rolling/sheetmetal_electrum',
      json: {
        type: 'railcraft:rolling',
        pattern: [' a ', 'a a', ' a '],
        key: { a: { tag: 'c:plates/electrum' } },
        result: { id: 'immersiveengineering:sheetmetal_electrum', count: 4 }
      }
    },
    {
      id: 'railcraft_rolling/sheetmetal_steel',
      json: {
        type: 'railcraft:rolling',
        pattern: [' a ', 'a a', ' a '],
        key: { a: { tag: 'c:plates/steel' } },
        result: { id: 'immersiveengineering:sheetmetal_steel', count: 4 }
      }
    },
    {
      id: 'railcraft_rolling/sheetmetal_iron',
      json: {
        type: 'railcraft:rolling',
        pattern: [' a ', 'a a', ' a '],
        key: { a: { tag: 'c:plates/iron' } },
        result: { id: 'immersiveengineering:sheetmetal_iron', count: 4 }
      }
    },
    {
      id: 'railcraft_rolling/sheetmetal_gold',
      json: {
        type: 'railcraft:rolling',
        pattern: [' a ', 'a a', ' a '],
        key: { a: { tag: 'c:plates/gold' } },
        result: { id: 'immersiveengineering:sheetmetal_gold', count: 4 }
      }
    },
    {
      id: 'immersiveengineering_fermenter/ethanol',
      json: {
        type: 'immersiveengineering:fermenter',
        energy: 6400,
        fluid: { id: 'immersiveengineering:ethanol', amount: 60 },
        input: { item: 'minecraft:carrot' }
      }
    },
    {
      id: 'immersiveengineering_fermenter/ethanol_2',
      json: {
        type: 'immersiveengineering:fermenter',
        energy: 6400,
        fluid: { id: 'immersiveengineering:ethanol', amount: 60 },
        input: { item: 'minecraft:wheat' }
      }
    },
    {
      id: 'immersiveengineering_fermenter/ethanol_3',
      json: {
        type: 'immersiveengineering:fermenter',
        energy: 6400,
        fluid: { id: 'immersiveengineering:ethanol', amount: 100 },
        input: { item: 'minecraft:chorus_fruit' }
      }
    },
    {
      id: 'immersiveengineering_fermenter/ethanol_4',
      json: {
        type: 'immersiveengineering:fermenter',
        energy: 6400,
        fluid: { id: 'immersiveengineering:ethanol', amount: 40 },
        input: { item: 'minecraft:cactus' }
      }
    },
    {
      id: 'immersiveengineering_fermenter/ethanol_5',
      json: {
        type: 'immersiveengineering:fermenter',
        energy: 6400,
        fluid: { id: 'immersiveengineering:ethanol', amount: 80 },
        input: { item: 'minecraft:sugar' }
      }
    },
    {
      id: 'immersiveengineering_fermenter/ethanol_6',
      json: {
        type: 'immersiveengineering:fermenter',
        energy: 6400,
        fluid: { id: 'immersiveengineering:ethanol', amount: 80 },
        input: { item: 'minecraft:baked_potato' }
      }
    },
    {
      id: 'immersiveengineering_fermenter/ethanol_7',
      json: {
        type: 'immersiveengineering:fermenter',
        energy: 6400,
        fluid: { id: 'immersiveengineering:ethanol', amount: 60 },
        input: { item: 'minecraft:pumpkin' }
      }
    },
    {
      id: 'immersiveengineering_fermenter/ethanol_8',
      json: {
        type: 'immersiveengineering:fermenter',
        energy: 6400,
        fluid: { id: 'immersiveengineering:ethanol', amount: 180 },
        input: { item: 'minecraft:melon' }
      }
    },
    {
      id: 'immersiveengineering_fermenter/ethanol_9',
      json: {
        type: 'immersiveengineering:fermenter',
        energy: 6400,
        fluid: { id: 'immersiveengineering:ethanol', amount: 60 },
        input: { item: 'farmersdelight:cabbage' }
      }
    },
    {
      id: 'immersiveengineering_fermenter/ethanol_10',
      json: {
        type: 'immersiveengineering:fermenter',
        energy: 6400,
        fluid: { id: 'immersiveengineering:ethanol', amount: 30 },
        input: { item: 'farmersdelight:cabbage_leaf' }
      }
    },
    {
      id: 'immersiveengineering_fermenter/ethanol_11',
      json: {
        type: 'immersiveengineering:fermenter',
        energy: 6400,
        fluid: { id: 'immersiveengineering:ethanol', amount: 60 },
        input: { item: 'farmersdelight:onion' }
      }
    },
    {
      id: 'immersiveengineering_fermenter/ethanol_12',
      json: {
        type: 'immersiveengineering:fermenter',
        energy: 6400,
        fluid: { id: 'immersiveengineering:ethanol', amount: 60 },
        input: { item: 'farmersdelight:rice' }
      }
    },
    {
      id: 'immersiveengineering_fermenter/ethanol_13',
      json: {
        type: 'immersiveengineering:fermenter',
        energy: 6400,
        fluid: { id: 'immersiveengineering:ethanol', amount: 60 },
        input: { item: 'farmersdelight:rice_panicle' }
      }
    },
    {
      id: 'immersiveengineering_fermenter/ethanol_14',
      json: {
        type: 'immersiveengineering:fermenter',
        energy: 6400,
        fluid: { id: 'immersiveengineering:ethanol', amount: 20 },
        input: { item: 'farmersdelight:pumpkin_slice' }
      }
    },
    {
      id: 'immersiveengineering_fermenter/ethanol_15',
      json: {
        type: 'immersiveengineering:fermenter',
        energy: 6400,
        fluid: { id: 'immersiveengineering:ethanol', amount: 100 },
        input: { item: 'farmersdelight:rotten_tomato' }
      }
    },
    {
      id: 'immersiveengineering_fermenter/ethanol_16',
      json: {
        type: 'immersiveengineering:fermenter',
        energy: 6400,
        fluid: { id: 'immersiveengineering:ethanol', amount: 60 },
        input: { item: 'natures_spirit:coconut_half' }
      }
    },
    {
      id: 'immersiveengineering_fermenter/ethanol_17',
      json: {
        type: 'immersiveengineering:fermenter',
        energy: 6400,
        fluid: { id: 'immersiveengineering:ethanol', amount: 60 },
        input: { item: 'natures_spirit:desert_turnip' }
      }
    },
    {
      id: 'immersiveengineering_fermenter/ethanol_18',
      json: {
        type: 'immersiveengineering:fermenter',
        energy: 6400,
        fluid: { id: 'immersiveengineering:ethanol', amount: 50 },
        input: { item: 'natures_spirit:green_bearberries' }
      }
    },
    {
      id: 'immersiveengineering_fermenter/ethanol_19',
      json: {
        type: 'immersiveengineering:fermenter',
        energy: 6400,
        fluid: { id: 'immersiveengineering:ethanol', amount: 50 },
        input: { item: 'natures_spirit:purple_bearberries' }
      }
    },
    {
      id: 'immersiveengineering_fermenter/ethanol_20',
      json: {
        type: 'immersiveengineering:fermenter',
        energy: 6400,
        fluid: { id: 'immersiveengineering:ethanol', amount: 50 },
        input: { item: 'natures_spirit:red_bearberries' }
      }
    },
    {
      id: 'immersiveengineering_fermenter/ethanol_21',
      json: {
        type: 'immersiveengineering:fermenter',
        energy: 6400,
        fluid: { id: 'immersiveengineering:ethanol', amount: 100 },
        input: { item: 'eternal_starlight:abyssal_fruit' }
      }
    },
    {
      id: 'immersiveengineering_fermenter/ethanol_22',
      json: {
        type: 'immersiveengineering:fermenter',
        energy: 6400,
        fluid: { id: 'immersiveengineering:ethanol', amount: 80 },
        input: { item: 'eternal_starlight:lunar_berries' }
      }
    },
    {
      id: 'immersiveengineering_fermenter/ethanol_23',
      json: {
        type: 'immersiveengineering:fermenter',
        energy: 6400,
        fluid: { id: 'immersiveengineering:ethanol', amount: 80 },
        input: { item: 'eternal_starlight:lunaris_cactus_fruit' }
      }
    },
    {
      id: 'immersiveengineering_fermenter/ethanol_24',
      json: {
        type: 'immersiveengineering:fermenter',
        energy: 6400,
        fluid: { id: 'immersiveengineering:ethanol', amount: 90 },
        input: { item: 'eternal_starlight:pungency_fruit' }
      }
    },
    {
      id: 'immersiveengineering_fermenter/ethanol_25',
      json: {
        type: 'immersiveengineering:fermenter',
        energy: 6400,
        fluid: { id: 'immersiveengineering:ethanol', amount: 60 },
        input: { item: 'eternal_starlight:crinoa' }
      }
    },
    {
      id: 'immersiveengineering_fermenter/ethanol_26',
      json: {
        type: 'immersiveengineering:fermenter',
        energy: 6400,
        fluid: { id: 'immersiveengineering:ethanol', amount: 60 },
        input: { item: 'eternal_starlight:nocturnal_millet' }
      }
    },
    {
      id: 'immersiveengineering_fermenter/ethanol_27',
      json: {
        type: 'immersiveengineering:fermenter',
        energy: 6400,
        fluid: { id: 'immersiveengineering:ethanol', amount: 70 },
        input: { item: 'undergarden:blisterberry' }
      }
    },
    {
      id: 'immersiveengineering_fermenter/ethanol_28',
      json: {
        type: 'immersiveengineering:fermenter',
        energy: 6400,
        fluid: { id: 'immersiveengineering:ethanol', amount: 60 },
        input: { item: 'undergarden:underbeans' }
      }
    },
    {
      id: 'immersiveengineering_fermenter/ethanol_29',
      json: {
        type: 'immersiveengineering:fermenter',
        energy: 6400,
        fluid: { id: 'immersiveengineering:ethanol', amount: 80 },
        input: { item: 'undergarden:gloomgourd' }
      }
    },
    {
      id: 'immersiveengineering_fermenter/ethanol_30',
      json: {
        type: 'immersiveengineering:fermenter',
        energy: 6400,
        fluid: { id: 'immersiveengineering:ethanol', amount: 50 },
        input: { item: 'twilightforest:blackberry' }
      }
    },
    {
      id: 'immersiveengineering_fermenter/ethanol_31',
      json: {
        type: 'immersiveengineering:fermenter',
        energy: 6400,
        fluid: { id: 'immersiveengineering:ethanol', amount: 50 },
        input: { item: 'twilightforest:blueberry' }
      }
    },
    {
      id: 'immersiveengineering_fermenter/ethanol_32',
      json: {
        type: 'immersiveengineering:fermenter',
        energy: 6400,
        fluid: { id: 'immersiveengineering:ethanol', amount: 50 },
        input: { item: 'twilightforest:raspberry' }
      }
    },
    {
      id: 'immersiveengineering_fermenter/ethanol_33',
      json: {
        type: 'immersiveengineering:fermenter',
        energy: 6400,
        fluid: { id: 'immersiveengineering:ethanol', amount: 50 },
        input: { item: 'twilightforest:maloberry' }
      }
    },
    {
      id: 'immersiveengineering_fermenter/ethanol_34',
      json: {
        type: 'immersiveengineering:fermenter',
        energy: 6400,
        fluid: { id: 'immersiveengineering:ethanol', amount: 50 },
        input: { item: 'twilightforest:duskberry' }
      }
    },
    {
      id: 'immersiveengineering_fermenter/ethanol_35',
      json: {
        type: 'immersiveengineering:fermenter',
        energy: 6400,
        fluid: { id: 'immersiveengineering:ethanol', amount: 50 },
        input: { item: 'twilightforest:skyberry' }
      }
    },
    {
      id: 'immersiveengineering_fermenter/ethanol_36',
      json: {
        type: 'immersiveengineering:fermenter',
        energy: 6400,
        fluid: { id: 'immersiveengineering:ethanol', amount: 50 },
        input: { item: 'twilightforest:blightberry' }
      }
    },
    {
      id: 'immersiveengineering_fermenter/ethanol_37',
      json: {
        type: 'immersiveengineering:fermenter',
        energy: 6400,
        fluid: { id: 'immersiveengineering:ethanol', amount: 50 },
        input: { item: 'twilightforest:stingberry' }
      }
    },
    {
      id: 'immersiveengineering_fermenter/ethanol_38',
      json: {
        type: 'immersiveengineering:fermenter',
        energy: 6400,
        fluid: { id: 'immersiveengineering:ethanol', amount: 80 },
        input: { item: 'twilightforest:torchberries' }
      }
    },
    {
      id: 'immersiveengineering_fermenter/ethanol_39',
      json: {
        type: 'immersiveengineering:fermenter',
        energy: 6400,
        fluid: { id: 'immersiveengineering:ethanol', amount: 80 },
        input: { item: 'twilightforest:mayapple' }
      }
    },
    {
      id: 'immersiveengineering_fermenter/ethanol_40',
      json: {
        type: 'immersiveengineering:fermenter',
        energy: 6400,
        fluid: { id: 'immersiveengineering:ethanol', amount: 80 },
        input: { item: 'goety:firethorn_berries' }
      }
    },
    {
      id: 'immersiveengineering_fermenter/ethanol_41',
      json: {
        type: 'immersiveengineering:fermenter',
        energy: 6400,
        fluid: { id: 'immersiveengineering:ethanol', amount: 80 },
        input: { item: 'witchery:rowan_berries' }
      }
    },
    {
      id: 'immersiveengineering_fermenter/ethanol_42',
      json: {
        type: 'immersiveengineering:fermenter',
        energy: 6400,
        fluid: { id: 'immersiveengineering:ethanol', amount: 40 },
        input: { item: 'witchery:garlic' }
      }
    },
    {
      id: 'immersiveengineering_fermenter/ethanol_43',
      json: {
        type: 'immersiveengineering:fermenter',
        energy: 6400,
        fluid: { id: 'immersiveengineering:ethanol', amount: 80 },
        input: { item: 'integrateddynamics:menril_berries' }
      }
    },
    {
      id: 'immersiveengineering_fermenter/ethanol_44',
      json: {
        type: 'immersiveengineering:fermenter',
        energy: 6400,
        fluid: { id: 'immersiveengineering:ethanol', amount: 100 },
        input: { item: 'oritech:banana' }
      }
    },
    {
      id: 'immersiveengineering_squeezer/plantoil',
      json: {
        type: 'immersiveengineering:squeezer',
        energy: 6400,
        fluid: { id: 'immersiveengineering:plantoil', amount: 100 },
        input: { item: 'minecraft:torchflower_seeds' }
      }
    },
    {
      id: 'immersiveengineering_squeezer/plantoil_2',
      json: {
        type: 'immersiveengineering:squeezer',
        energy: 6400,
        fluid: { id: 'immersiveengineering:plantoil', amount: 100 },
        input: { item: 'minecraft:pitcher_pod' }
      }
    },
    {
      id: 'immersiveengineering_squeezer/plantoil_3',
      json: {
        type: 'immersiveengineering:squeezer',
        energy: 6400,
        fluid: { id: 'immersiveengineering:plantoil', amount: 80 },
        input: { item: 'minecraft:cocoa_beans' }
      }
    },
    {
      id: 'immersiveengineering_squeezer/plantoil_4',
      json: {
        type: 'immersiveengineering:squeezer',
        energy: 6400,
        fluid: { id: 'immersiveengineering:plantoil', amount: 120 },
        input: { item: 'minecraft:sunflower' }
      }
    },
    {
      id: 'immersiveengineering_squeezer/plantoil_5',
      json: {
        type: 'immersiveengineering:squeezer',
        energy: 6400,
        fluid: { id: 'immersiveengineering:plantoil', amount: 140 },
        input: { item: 'natures_spirit:olives' }
      }
    },
    {
      id: 'immersiveengineering_squeezer/plantoil_6',
      json: {
        type: 'immersiveengineering:squeezer',
        energy: 6400,
        fluid: { id: 'immersiveengineering:plantoil', amount: 160 },
        input: { item: 'natures_spirit:coconut' }
      }
    },
    {
      id: 'immersiveengineering_squeezer/plantoil_7',
      json: {
        type: 'immersiveengineering:squeezer',
        energy: 6400,
        fluid: { id: 'immersiveengineering:plantoil', amount: 80 },
        input: { item: 'natures_spirit:coconut_half' }
      }
    },
    {
      id: 'immersiveengineering_squeezer/plantoil_8',
      json: {
        type: 'immersiveengineering:squeezer',
        energy: 6400,
        fluid: { id: 'immersiveengineering:plantoil', amount: 60 },
        input: { item: 'farmersdelight:rice' }
      }
    },
    {
      id: 'immersiveengineering_squeezer/plantoil_9',
      json: {
        type: 'immersiveengineering:squeezer',
        energy: 6400,
        fluid: { id: 'immersiveengineering:plantoil', amount: 80 },
        input: { item: 'eternal_starlight:crinoa_seeds' }
      }
    },
    {
      id: 'immersiveengineering_squeezer/plantoil_10',
      json: {
        type: 'immersiveengineering:squeezer',
        energy: 6400,
        fluid: { id: 'immersiveengineering:plantoil', amount: 80 },
        input: { item: 'eternal_starlight:nocturnal_millet_seeds' }
      }
    },
    {
      id: 'immersiveengineering_squeezer/plantoil_11',
      json: {
        type: 'immersiveengineering:squeezer',
        energy: 6400,
        fluid: { id: 'immersiveengineering:plantoil', amount: 80 },
        input: { item: 'eternal_starlight:pungency_fruit_seeds' }
      }
    },
    {
      id: 'immersiveengineering_squeezer/plantoil_12',
      json: {
        type: 'immersiveengineering:squeezer',
        energy: 6400,
        fluid: { id: 'immersiveengineering:plantoil', amount: 60 },
        input: { item: 'undergarden:gloomgourd_seeds' }
      }
    },
    {
      id: 'immersiveengineering_squeezer/plantoil_13',
      json: {
        type: 'immersiveengineering:squeezer',
        energy: 6400,
        fluid: { id: 'immersiveengineering:plantoil', amount: 80 },
        input: { item: 'undergarden:underbeans' }
      }
    },
    {
      id: 'immersiveengineering_squeezer/plantoil_14',
      json: {
        type: 'immersiveengineering:squeezer',
        energy: 6400,
        fluid: { id: 'immersiveengineering:plantoil', amount: 80 },
        input: { item: 'goety:henbane_seeds' }
      }
    },
    {
      id: 'immersiveengineering_squeezer/plantoil_15',
      json: {
        type: 'immersiveengineering:squeezer',
        energy: 6400,
        fluid: { id: 'immersiveengineering:plantoil', amount: 80 },
        input: { item: 'goety:nightshade_seeds' }
      }
    },
    {
      id: 'immersiveengineering_squeezer/plantoil_16',
      json: {
        type: 'immersiveengineering:squeezer',
        energy: 6400,
        fluid: { id: 'immersiveengineering:plantoil', amount: 80 },
        input: { item: 'witchery:belladonna_seeds' }
      }
    },
    {
      id: 'immersiveengineering_squeezer/plantoil_17',
      json: {
        type: 'immersiveengineering:squeezer',
        energy: 6400,
        fluid: { id: 'immersiveengineering:plantoil', amount: 80 },
        input: { item: 'witchery:mandrake_seeds' }
      }
    },
    {
      id: 'immersiveengineering_squeezer/plantoil_18',
      json: {
        type: 'immersiveengineering:squeezer',
        energy: 6400,
        fluid: { id: 'immersiveengineering:plantoil', amount: 80 },
        input: { item: 'witchery:snowbell_seeds' }
      }
    },
    {
      id: 'immersiveengineering_squeezer/plantoil_19',
      json: {
        type: 'immersiveengineering:squeezer',
        energy: 6400,
        fluid: { id: 'immersiveengineering:plantoil', amount: 80 },
        input: { item: 'witchery:water_artichoke_seeds' }
      }
    },
    {
      id: 'immersiveengineering_squeezer/plantoil_20',
      json: {
        type: 'immersiveengineering:squeezer',
        energy: 6400,
        fluid: { id: 'immersiveengineering:plantoil', amount: 80 },
        input: { item: 'witchery:wolfsbane_seeds' }
      }
    },
    {
      id: 'immersiveengineering_squeezer/plantoil_21',
      json: {
        type: 'immersiveengineering:squeezer',
        energy: 6400,
        fluid: { id: 'immersiveengineering:plantoil', amount: 80 },
        input: { item: 'witchery:wormwood_seeds' }
      }
    },
    {
      id: 'immersiveengineering_refinery/vinegar',
      json: {
        type: 'immersiveengineering:refinery',
        energy: 120,
        input0: { amount: 4, fluid: 'immersiveengineering:acetaldehyde' },
        input1: { amount: 12, fluid: 'minecraft:water' },
        result: { amount: 16, id: 'immersiveengineering:vinegar' }
      }
    },
    {
      id: 'railcraft_rolling/gunpart_barrel',
      json: {
        type: 'railcraft:rolling',
        key: { a: { tag: 'c:rods/steel' } },
        pattern: ['  a', ' a ', 'a  '],
        result: { count: 1, id: 'immersiveengineering:gunpart_barrel' }
      }
    },
    {
      id: 'fw_barrel/treated_wood_from_planks',
      json: {
        type: 'firstworks:barrel_processing',
        ingredient: { tag: 'minecraft:planks' },
        input_count: 1,
        fluid: 'immersiveengineering:creosote',
        fluid_amount: 125,
        result: {
          id: 'immersiveengineering:treated_wood_horizontal',
          count: 1
        },
        duration: 600,
        sealed: true
      }
    },
    {
      id: 'fw_barrel/treated_wood_from_logs',
      json: {
        type: 'firstworks:barrel_processing',
        ingredient: { tag: 'minecraft:logs' },
        input_count: 1,
        fluid: 'immersiveengineering:creosote',
        fluid_amount: 500,
        result: {
          id: 'immersiveengineering:treated_wood_horizontal',
          count: 4
        },
        duration: 1800,
        sealed: true
      }
    },
    {
      id: 'fw_barrel/treated_fence',
      json: {
        type: 'firstworks:barrel_processing',
        ingredient: { tag: 'minecraft:wooden_fences' },
        input_count: 1,
        fluid: 'immersiveengineering:creosote',
        fluid_amount: 125,
        result: { id: 'immersiveengineering:treated_fence', count: 1 },
        duration: 600,
        sealed: true
      }
    },

  // === Continuity & Industrial Continuity ===
  {
    id: "industrial/eio_alloy_smelting/electrum_ingot",
    json: {
      "type": "enderio:alloy_smelting",
      "energy": 3200,
      "experience": 0.3,
      "inputs": [
        {
          "count": 1,
          "tag": "c:ingots/gold"
        },
        {
          "count": 1,
          "tag": "c:ingots/silver"
        }
      ],
      "output": {
        "id": "immersiveengineering:ingot_electrum",
        "count": 2
      }
    }
  },
  {
    id: "industrial/oritech_foundry/electrum_ingot",
    json: {
      "type": "oritech:foundry",
      "ingredients": [
        {
          "tag": "c:ingots/gold"
        },
        {
          "tag": "c:ingots/silver"
        }
      ],
      "results": [
        {
          "id": "immersiveengineering:ingot_electrum",
          "count": 2
        }
      ],
      "time": 80
    }
  },
  {
    id: "industrial/rc_rolling/wire_copper",
    json: {
      "type": "railcraft:rolling",
      "pattern": [
        "aaa"
      ],
      "key": {
        "a": {
          "tag": "c:plates/copper"
        }
      },
      "result": {
        "id": "immersiveengineering:wire_copper",
        "count": 2
      }
    }
  },
  {
    id: "industrial/tr_wire_mill/wire_copper_from_plate",
    json: {
      "type": "techreborn:wire_mill",
      "ingredients": [
        {
          "tag": "c:plates/copper"
        }
      ],
      "outputs": [
        {
          "id": "immersiveengineering:wire_copper",
          "count": 2
        }
      ],
      "power": 2,
      "time": 160
    }
  },
  {
    id: "industrial/oritech_assembler/wire_copper",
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
          "tag": "c:ingots/copper"
        }
      ],
      "results": [
        {
          "id": "immersiveengineering:wire_copper",
          "count": 10
        }
      ],
      "time": 80
    }
  },
  {
    id: "industrial/rc_rolling/wire_electrum",
    json: {
      "type": "railcraft:rolling",
      "pattern": [
        "aaa"
      ],
      "key": {
        "a": {
          "tag": "c:plates/electrum"
        }
      },
      "result": {
        "id": "immersiveengineering:wire_electrum",
        "count": 2
      }
    }
  },
  {
    id: "industrial/tr_wire_mill/wire_electrum_from_plate",
    json: {
      "type": "techreborn:wire_mill",
      "ingredients": [
        {
          "tag": "c:plates/electrum"
        }
      ],
      "outputs": [
        {
          "id": "immersiveengineering:wire_electrum",
          "count": 2
        }
      ],
      "power": 2,
      "time": 160
    }
  },
  {
    id: "industrial/tr_wire_mill/wire_electrum_from_ingot",
    json: {
      "type": "techreborn:wire_mill",
      "ingredients": [
        {
          "tag": "c:ingots/electrum"
        }
      ],
      "outputs": [
        {
          "id": "immersiveengineering:wire_electrum",
          "count": 2
        }
      ],
      "power": 2,
      "time": 180
    }
  },
  {
    id: "industrial/oritech_assembler/wire_electrum",
    json: {
      "type": "oritech:assembler",
      "ingredients": [
        {
          "tag": "c:ingots/electrum"
        },
        {
          "tag": "c:ingots/electrum"
        },
        {
          "tag": "c:ingots/electrum"
        },
        {
          "tag": "c:ingots/electrum"
        }
      ],
      "results": [
        {
          "id": "immersiveengineering:wire_electrum",
          "count": 10
        }
      ],
      "time": 80
    }
  },
  {
    id: "industrial/rc_rolling/wire_aluminum",
    json: {
      "type": "railcraft:rolling",
      "pattern": [
        "aaa"
      ],
      "key": {
        "a": {
          "tag": "c:plates/aluminum"
        }
      },
      "result": {
        "id": "immersiveengineering:wire_aluminum",
        "count": 2
      }
    }
  },
  {
    id: "industrial/tr_wire_mill/wire_aluminum_from_plate",
    json: {
      "type": "techreborn:wire_mill",
      "ingredients": [
        {
          "tag": "c:plates/aluminum"
        }
      ],
      "outputs": [
        {
          "id": "immersiveengineering:wire_aluminum",
          "count": 2
        }
      ],
      "power": 2,
      "time": 160
    }
  },
  {
    id: "industrial/tr_wire_mill/wire_aluminum_from_ingot",
    json: {
      "type": "techreborn:wire_mill",
      "ingredients": [
        {
          "tag": "c:ingots/aluminum"
        }
      ],
      "outputs": [
        {
          "id": "immersiveengineering:wire_aluminum",
          "count": 2
        }
      ],
      "power": 2,
      "time": 180
    }
  },
  {
    id: "industrial/oritech_assembler/wire_aluminum",
    json: {
      "type": "oritech:assembler",
      "ingredients": [
        {
          "tag": "c:ingots/aluminum"
        },
        {
          "tag": "c:ingots/aluminum"
        },
        {
          "tag": "c:ingots/aluminum"
        },
        {
          "tag": "c:ingots/aluminum"
        }
      ],
      "results": [
        {
          "id": "immersiveengineering:wire_aluminum",
          "count": 10
        }
      ],
      "time": 80
    }
  },
  {
    id: "industrial/rc_rolling/wire_steel",
    json: {
      "type": "railcraft:rolling",
      "pattern": [
        "aaa"
      ],
      "key": {
        "a": {
          "tag": "c:plates/steel"
        }
      },
      "result": {
        "id": "immersiveengineering:wire_steel",
        "count": 2
      }
    }
  },
  {
    id: "industrial/tr_wire_mill/wire_steel_from_plate",
    json: {
      "type": "techreborn:wire_mill",
      "ingredients": [
        {
          "tag": "c:plates/steel"
        }
      ],
      "outputs": [
        {
          "id": "immersiveengineering:wire_steel",
          "count": 2
        }
      ],
      "power": 2,
      "time": 160
    }
  },
  {
    id: "industrial/tr_wire_mill/wire_steel_from_ingot",
    json: {
      "type": "techreborn:wire_mill",
      "ingredients": [
        {
          "tag": "c:ingots/steel"
        }
      ],
      "outputs": [
        {
          "id": "immersiveengineering:wire_steel",
          "count": 2
        }
      ],
      "power": 2,
      "time": 180
    }
  },
  {
    id: "industrial/oritech_assembler/wire_steel",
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
          "tag": "c:ingots/steel"
        }
      ],
      "results": [
        {
          "id": "immersiveengineering:wire_steel",
          "count": 10
        }
      ],
      "time": 80
    }
  },
  {
    id: "industrial/rc_rolling/wire_lead",
    json: {
      "type": "railcraft:rolling",
      "pattern": [
        "aaa"
      ],
      "key": {
        "a": {
          "tag": "c:plates/lead"
        }
      },
      "result": {
        "id": "immersiveengineering:wire_lead",
        "count": 2
      }
    }
  },
  {
    id: "industrial/tr_wire_mill/wire_lead_from_plate",
    json: {
      "type": "techreborn:wire_mill",
      "ingredients": [
        {
          "tag": "c:plates/lead"
        }
      ],
      "outputs": [
        {
          "id": "immersiveengineering:wire_lead",
          "count": 2
        }
      ],
      "power": 2,
      "time": 160
    }
  },
  {
    id: "industrial/tr_wire_mill/wire_lead_from_ingot",
    json: {
      "type": "techreborn:wire_mill",
      "ingredients": [
        {
          "tag": "c:ingots/lead"
        }
      ],
      "outputs": [
        {
          "id": "immersiveengineering:wire_lead",
          "count": 2
        }
      ],
      "power": 2,
      "time": 180
    }
  },
  {
    id: "industrial/oritech_assembler/wire_lead",
    json: {
      "type": "oritech:assembler",
      "ingredients": [
        {
          "tag": "c:ingots/lead"
        },
        {
          "tag": "c:ingots/lead"
        },
        {
          "tag": "c:ingots/lead"
        },
        {
          "tag": "c:ingots/lead"
        }
      ],
      "results": [
        {
          "id": "immersiveengineering:wire_lead",
          "count": 10
        }
      ],
      "time": 80
    }
  },
  {
    id: "industrial/tr_rolling_machine/sheetmetal_copper",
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
          "tag": "c:plates/copper"
        }
      },
      "result": {
        "id": "immersiveengineering:sheetmetal_copper",
        "count": 4
      },
      "power": 5,
      "time": 200
    }
  },
  {
    id: "industrial/tr_rolling_machine/sheetmetal_aluminum",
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
          "tag": "c:plates/aluminum"
        }
      },
      "result": {
        "id": "immersiveengineering:sheetmetal_aluminum",
        "count": 4
      },
      "power": 5,
      "time": 200
    }
  },
  {
    id: "industrial/tr_rolling_machine/sheetmetal_lead",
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
          "tag": "c:plates/lead"
        }
      },
      "result": {
        "id": "immersiveengineering:sheetmetal_lead",
        "count": 4
      },
      "power": 5,
      "time": 200
    }
  },
  {
    id: "industrial/tr_rolling_machine/sheetmetal_silver",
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
          "tag": "c:plates/silver"
        }
      },
      "result": {
        "id": "immersiveengineering:sheetmetal_silver",
        "count": 4
      },
      "power": 5,
      "time": 200
    }
  },
  {
    id: "industrial/tr_rolling_machine/sheetmetal_uranium",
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
          "tag": "c:plates/uranium"
        }
      },
      "result": {
        "id": "immersiveengineering:sheetmetal_uranium",
        "count": 4
      },
      "power": 5,
      "time": 200
    }
  },
  {
    id: "industrial/tr_rolling_machine/sheetmetal_constantan",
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
          "tag": "c:plates/constantan"
        }
      },
      "result": {
        "id": "immersiveengineering:sheetmetal_constantan",
        "count": 4
      },
      "power": 5,
      "time": 200
    }
  },
  {
    id: "industrial/tr_rolling_machine/sheetmetal_electrum",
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
          "tag": "c:plates/electrum"
        }
      },
      "result": {
        "id": "immersiveengineering:sheetmetal_electrum",
        "count": 4
      },
      "power": 5,
      "time": 200
    }
  },
  {
    id: "industrial/tr_rolling_machine/sheetmetal_steel",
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
          "tag": "c:plates/steel"
        }
      },
      "result": {
        "id": "immersiveengineering:sheetmetal_steel",
        "count": 4
      },
      "power": 5,
      "time": 200
    }
  },
  {
    id: "industrial/tr_rolling_machine/sheetmetal_iron",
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
          "tag": "c:plates/iron"
        }
      },
      "result": {
        "id": "immersiveengineering:sheetmetal_iron",
        "count": 4
      },
      "power": 5,
      "time": 200
    }
  },
  {
    id: "industrial/tr_rolling_machine/sheetmetal_gold",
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
          "tag": "c:plates/gold"
        }
      },
      "result": {
        "id": "immersiveengineering:sheetmetal_gold",
        "count": 4
      },
      "power": 5,
      "time": 200
    }
  },
  {
    id: "industrial/tr_rolling_machine/gunpart_barrel",
    json: {
      "type": "techreborn:rolling_machine",
      "category": "misc",
      "pattern": [
        "  a",
        " a ",
        "a  "
      ],
      "key": {
        "a": {
          "tag": "c:rods/steel"
        }
      },
      "result": {
        "id": "immersiveengineering:gunpart_barrel",
        "count": 1
      },
      "power": 5,
      "time": 200
    }
  },
  {
    id: "industrial/tr_assembling_machine/wirecoil_copper",
    json: {
      "type": "techreborn:assembling_machine",
      "ingredients": [
        {
          "count": 4,
          "tag": "c:wires/copper"
        },
        {
          "count": 1,
          "tag": "c:rods/wooden"
        }
      ],
      "outputs": [
        {
          "id": "immersiveengineering:wirecoil_copper",
          "count": 4
        }
      ],
      "power": 10,
      "time": 140
    }
  },
  {
    id: "industrial/tr_assembling_machine/wirecoil_electrum",
    json: {
      "type": "techreborn:assembling_machine",
      "ingredients": [
        {
          "count": 4,
          "tag": "c:wires/electrum"
        },
        {
          "count": 1,
          "tag": "c:rods/wooden"
        }
      ],
      "outputs": [
        {
          "id": "immersiveengineering:wirecoil_electrum",
          "count": 4
        }
      ],
      "power": 10,
      "time": 140
    }
  },
  {
    id: "industrial/tr_assembling_machine/hemp_fabric",
    json: {
      "type": "techreborn:assembling_machine",
      "ingredients": [
        {
          "count": 4,
          "item": "immersiveengineering:hemp_fiber"
        },
        {
          "count": 1,
          "tag": "c:strings"
        }
      ],
      "outputs": [
        {
          "id": "immersiveengineering:hemp_fabric",
          "count": 2
        }
      ],
      "power": 10,
      "time": 160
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
  CUSTOM_RECIPES.forEach(r => {
    e.custom(r.json).id(`decursio_companion:${r.id}`)
  })
})
