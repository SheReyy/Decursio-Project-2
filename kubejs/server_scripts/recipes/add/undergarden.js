// ============================================================================
// undergarden — Recipes (Ported from KubeJS Studio)
// ============================================================================

ServerEvents.recipes(e => {
    const SHAPED_RECIPES = [
      {
        id: 'shaped/depthrock_bricks',
        output: Item.of('undergarden:depthrock_bricks', 10),
        pattern: ['#A#', 'A#A', '#A#'],
        key: { '#': 'undergarden:polished_depthrock', A: 'firstworks:mortar' }
      },
      {
        id: 'shaped/shiverstone_bricks',
        output: Item.of('undergarden:shiverstone_bricks', 10),
        pattern: ['#A#', 'A#A', '#A#'],
        key: { '#': 'undergarden:shiverstone', A: 'firstworks:mortar' }
      },
      {
        id: 'shaped/dreadrock_bricks',
        output: Item.of('undergarden:dreadrock_bricks', 10),
        pattern: ['#A#', 'A#A', '#A#'],
        key: { '#': 'undergarden:dreadrock', A: 'firstworks:mortar' }
      }
    ]

    const SMELTING_RECIPES = [
      {
        id: 'smelting/cloggrum_bucket',
        output: 'undergarden:cloggrum_bucket',
        input: 'undergarden:unfired_clay_jug',
        xp: 0.1,
        time: 200
      }
    ]

    const CUSTOM_RECIPES = [
      {
        id: 'firstworks_workshop_processing/unfired_clay_jug',
        json: {
          type: 'firstworks:workshop_processing',
          result: { id: 'undergarden:unfired_clay_jug' },
          ingredient: { item: 'minecraft:clay' },
          station: 'pottery_wheel',
          input_count: 1,
          work: 80
        }
      },
      {
        id: 'mazusfurnaces_kiln/cloggrum_bucket',
        json: {
          type: 'mazusfurnaces:kiln',
          category: 'misc',
          ingredient: { item: 'undergarden:unfired_clay_jug' },
          result: { id: 'undergarden:cloggrum_bucket' },
          experience: 0.35,
          cookingtime: 450,
          min_temperature: 700
        }
      },
      {
        id: 'mazusfurnaces_kiln/dweller_steak',
        json: {
          type: 'mazusfurnaces:kiln',
          kiln: 'clay_kiln',
          category: 'food',
          ingredient: { item: 'undergarden:raw_dweller_meat' },
          result: { count: 1, id: 'undergarden:dweller_steak' },
          experience: 0.35,
          cookingtime: 300,
          min_temperature: 600
        }
      },
      {
        id: 'mazusfurnaces_kiln/gloomper_leg',
        json: {
          type: 'mazusfurnaces:kiln',
          kiln: 'clay_kiln',
          category: 'food',
          ingredient: { item: 'undergarden:raw_gloomper_leg' },
          result: { count: 1, id: 'undergarden:gloomper_leg' },
          experience: 0.35,
          cookingtime: 300,
          min_temperature: 600
        }
      },
      {
        id: 'mazusfurnaces_kiln/cooked_gwibling',
        json: {
          type: 'mazusfurnaces:kiln',
          kiln: 'clay_kiln',
          category: 'food',
          ingredient: { item: 'undergarden:raw_gwibling' },
          result: { count: 1, id: 'undergarden:cooked_gwibling' },
          experience: 0.35,
          cookingtime: 300,
          min_temperature: 600
        }
      },
      {
        id: 'mazusfurnaces_kiln/roasted_underbeans',
        json: {
          type: 'mazusfurnaces:kiln',
          kiln: 'clay_kiln',
          category: 'food',
          ingredient: { item: 'undergarden:underbeans' },
          result: { count: 1, id: 'undergarden:roasted_underbeans' },
          experience: 0.35,
          cookingtime: 300,
          min_temperature: 600
        }
      },
      {
        id: 'immersiveengineering_fermenter/virulent_mix_source',
        json: {
          type: 'immersiveengineering:fermenter',
          energy: 6400,
          fluid: { id: 'undergarden:virulent_mix_source', amount: 250 },
          input: { item: 'undergarden:rotten_blisterberry' }
        }
      },
      {
        id: 'immersiveengineering_sawmill/grongle_planks',
        json: {
          type: 'immersiveengineering:sawmill',
          energy: 1600,
          input: { item: 'undergarden:grongle_log' },
          result: { id: 'undergarden:grongle_planks', count: 6 },
          secondaryOutputs: [{ tag: 'c:dusts/wood' }],
          stripped: { id: 'undergarden:stripped_grongle_log' },
          strippingSecondaries: [{ tag: 'c:dusts/wood' }]
        }
      },
      {
        id: 'immersiveengineering_sawmill/grongle_planks_2',
        json: {
          type: 'immersiveengineering:sawmill',
          energy: 1600,
          input: { item: 'undergarden:grongle_wood' },
          result: { id: 'undergarden:grongle_planks', count: 6 },
          secondaryOutputs: [{ tag: 'c:dusts/wood' }],
          stripped: { id: 'undergarden:stripped_grongle_wood' },
          strippingSecondaries: [{ tag: 'c:dusts/wood' }]
        }
      },
      {
        id: 'immersiveengineering_sawmill/grongle_planks_3',
        json: {
          type: 'immersiveengineering:sawmill',
          energy: 800,
          input: [
            { item: 'undergarden:stripped_grongle_log' },
            { item: 'undergarden:stripped_grongle_wood' }
          ],
          result: { id: 'undergarden:grongle_planks', count: 6 },
          secondaryOutputs: [{ tag: 'c:dusts/wood' }],
          strippingSecondaries: []
        }
      },
      {
        id: 'immersiveengineering_sawmill/smogstem_planks',
        json: {
          type: 'immersiveengineering:sawmill',
          energy: 1600,
          input: { item: 'undergarden:smogstem_log' },
          result: { id: 'undergarden:smogstem_planks', count: 6 },
          secondaryOutputs: [{ tag: 'c:dusts/wood' }],
          stripped: { id: 'undergarden:stripped_smogstem_log' },
          strippingSecondaries: [{ tag: 'c:dusts/wood' }]
        }
      },
      {
        id: 'immersiveengineering_sawmill/smogstem_planks_2',
        json: {
          type: 'immersiveengineering:sawmill',
          energy: 1600,
          input: { item: 'undergarden:smogstem_wood' },
          result: { id: 'undergarden:smogstem_planks', count: 6 },
          secondaryOutputs: [{ tag: 'c:dusts/wood' }],
          stripped: { id: 'undergarden:stripped_smogstem_wood' },
          strippingSecondaries: [{ tag: 'c:dusts/wood' }]
        }
      },
      {
        id: 'immersiveengineering_sawmill/smogstem_planks_3',
        json: {
          type: 'immersiveengineering:sawmill',
          energy: 800,
          input: [
            { item: 'undergarden:stripped_smogstem_log' },
            { item: 'undergarden:stripped_smogstem_wood' }
          ],
          result: { id: 'undergarden:smogstem_planks', count: 6 },
          secondaryOutputs: [{ tag: 'c:dusts/wood' }],
          strippingSecondaries: []
        }
      },
      {
        id: 'immersiveengineering_sawmill/wigglewood_planks',
        json: {
          type: 'immersiveengineering:sawmill',
          energy: 1600,
          input: { item: 'undergarden:wigglewood_log' },
          result: { id: 'undergarden:wigglewood_planks', count: 6 },
          secondaryOutputs: [{ tag: 'c:dusts/wood' }],
          stripped: { id: 'undergarden:stripped_wigglewood_log' },
          strippingSecondaries: [{ tag: 'c:dusts/wood' }]
        }
      },
      {
        id: 'immersiveengineering_sawmill/wigglewood_planks_2',
        json: {
          type: 'immersiveengineering:sawmill',
          energy: 1600,
          input: { item: 'undergarden:wigglewood_wood' },
          result: { id: 'undergarden:wigglewood_planks', count: 6 },
          secondaryOutputs: [{ tag: 'c:dusts/wood' }],
          stripped: { id: 'undergarden:stripped_wigglewood_wood' },
          strippingSecondaries: [{ tag: 'c:dusts/wood' }]
        }
      },
      {
        id: 'immersiveengineering_sawmill/wigglewood_planks_3',
        json: {
          type: 'immersiveengineering:sawmill',
          energy: 800,
          input: [
            { item: 'undergarden:stripped_wigglewood_log' },
            { item: 'undergarden:stripped_wigglewood_wood' }
          ],
          result: { id: 'undergarden:wigglewood_planks', count: 6 },
          secondaryOutputs: [{ tag: 'c:dusts/wood' }],
          strippingSecondaries: []
        }
      },
      {
        id: 'immersiveengineering_sawmill/ancient_root_planks',
        json: {
          type: 'immersiveengineering:sawmill',
          energy: 800,
          input: { item: 'undergarden:ancient_root' },
          result: { id: 'undergarden:ancient_root_planks', count: 6 },
          secondaryOutputs: [{ tag: 'c:dusts/wood' }],
          strippingSecondaries: []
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
  SMELTING_RECIPES.forEach(r => {
    e.smelting(r.output, r.input)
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
  let recipes = [
    {
      id: 'undergarden_ancient_root_planks_from_undergarden_ancient_root',
      ingredient: { item: 'undergarden:ancient_root' },
      result: 'undergarden:ancient_root_planks'
    },
    {
      id: 'undergarden_grongle_planks_from_undergarden_grongle_logs',
      ingredient: { tag: 'undergarden:grongle_logs' },
      result: 'undergarden:grongle_planks'
    },
    {
      id: 'undergarden_smogstem_planks_from_undergarden_smogstem_logs',
      ingredient: { tag: 'undergarden:smogstem_logs' },
      result: 'undergarden:smogstem_planks'
    },
    {
      id: 'undergarden_wigglewood_planks_from_undergarden_wigglewood_logs',
      ingredient: { tag: 'undergarden:wigglewood_logs' },
      result: 'undergarden:wigglewood_planks'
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
      id: 'undergarden_ancient_root_slab_from_undergarden_ancient_root_planks',
      plank: 'undergarden:ancient_root_planks',
      slab: 'undergarden:ancient_root_slab'
    },
    {
      id: 'undergarden_grongle_slab_from_undergarden_grongle_planks',
      plank: 'undergarden:grongle_planks',
      slab: 'undergarden:grongle_slab'
    },
    {
      id: 'undergarden_smogstem_slab_from_undergarden_smogstem_planks',
      plank: 'undergarden:smogstem_planks',
      slab: 'undergarden:smogstem_slab'
    },
    {
      id: 'undergarden_wigglewood_slab_from_undergarden_wigglewood_planks',
      plank: 'undergarden:wigglewood_planks',
      slab: 'undergarden:wigglewood_slab'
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
