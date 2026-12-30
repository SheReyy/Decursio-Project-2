// ============================================================================
// twilightforest — Recipes (Ported from KubeJS Studio)
// ============================================================================

ServerEvents.recipes(e => {
    const SHAPED_RECIPES = [
      {
        id: 'shaped/twilight_oak_trapped_chest',
        output: 'twilightforest:twilight_oak_trapped_chest',
        pattern: ['#A'],
        key: {
          '#': 'twilightforest:twilight_oak_chest',
          A: 'minecraft:tripwire_hook'
        },
        group: 'trapped_chest'
      },
      {
        id: 'shaped/canopy_trapped_chest',
        output: 'twilightforest:canopy_trapped_chest',
        pattern: ['#A'],
        key: { '#': 'twilightforest:canopy_chest', A: 'minecraft:tripwire_hook' },
        group: 'trapped_chest'
      },
      {
        id: 'shaped/mangrove_trapped_chest',
        output: 'twilightforest:mangrove_trapped_chest',
        pattern: ['#A'],
        key: { '#': 'twilightforest:mangrove_chest', A: 'minecraft:tripwire_hook' },
        group: 'trapped_chest'
      },
      {
        id: 'shaped/dark_trapped_chest',
        output: 'twilightforest:dark_trapped_chest',
        pattern: ['#A'],
        key: { '#': 'twilightforest:dark_chest', A: 'minecraft:tripwire_hook' },
        group: 'trapped_chest'
      },
      {
        id: 'shaped/time_trapped_chest',
        output: 'twilightforest:time_trapped_chest',
        pattern: ['#A'],
        key: { '#': 'twilightforest:time_chest', A: 'minecraft:tripwire_hook' },
        group: 'trapped_chest'
      },
      {
        id: 'shaped/transformation_trapped_chest',
        output: 'twilightforest:transformation_trapped_chest',
        pattern: ['#A'],
        key: {
          '#': 'twilightforest:transformation_chest',
          A: 'minecraft:tripwire_hook'
        },
        group: 'trapped_chest'
      },
      {
        id: 'shaped/mining_trapped_chest',
        output: 'twilightforest:mining_trapped_chest',
        pattern: ['#A'],
        key: { '#': 'twilightforest:mining_chest', A: 'minecraft:tripwire_hook' },
        group: 'trapped_chest'
      },
      {
        id: 'shaped/sorting_trapped_chest',
        output: 'twilightforest:sorting_trapped_chest',
        pattern: ['#A'],
        key: { '#': 'twilightforest:sorting_chest', A: 'minecraft:tripwire_hook' },
        group: 'trapped_chest'
      },
      {
        id: 'shaped/twilight_oak_chest',
        output: 'twilightforest:twilight_oak_chest',
        pattern: ['###', '# #', '###'],
        key: { '#': 'twilightforest:twilight_oak_planks' },
        group: 'chest'
      },
      {
        id: 'shaped/canopy_chest',
        output: 'twilightforest:canopy_chest',
        pattern: ['###', '# #', '###'],
        key: { '#': 'twilightforest:canopy_planks' },
        group: 'chest'
      },
      {
        id: 'shaped/mangrove_chest',
        output: 'twilightforest:mangrove_chest',
        pattern: ['###', '# #', '###'],
        key: { '#': 'twilightforest:mangrove_planks' },
        group: 'chest'
      },
      {
        id: 'shaped/dark_chest',
        output: 'twilightforest:dark_chest',
        pattern: ['###', '# #', '###'],
        key: { '#': 'twilightforest:dark_planks' },
        group: 'chest'
      },
      {
        id: 'shaped/time_chest',
        output: 'twilightforest:time_chest',
        pattern: ['###', '# #', '###'],
        key: { '#': 'twilightforest:time_planks' },
        group: 'chest'
      },
      {
        id: 'shaped/transformation_chest',
        output: 'twilightforest:transformation_chest',
        pattern: ['###', '# #', '###'],
        key: { '#': 'twilightforest:transformation_planks' },
        group: 'chest'
      },
      {
        id: 'shaped/mining_chest',
        output: 'twilightforest:mining_chest',
        pattern: ['###', '# #', '###'],
        key: { '#': 'twilightforest:mining_planks' },
        group: 'chest'
      },
      {
        id: 'shaped/sorting_chest',
        output: 'twilightforest:sorting_chest',
        pattern: ['###', '# #', '###'],
        key: { '#': 'twilightforest:sorting_planks' },
        group: 'chest'
      }
    ]

    const CUSTOM_RECIPES = [
      {
        id: 'mazusfurnaces_kiln/cooked_meef',
        json: {
          type: 'mazusfurnaces:kiln',
          kiln: 'clay_kiln',
          category: 'food',
          ingredient: { item: 'twilightforest:raw_meef' },
          result: { count: 1, id: 'twilightforest:cooked_meef' },
          experience: 0.35,
          cookingtime: 300,
          min_temperature: 600
        }
      },
      {
        id: 'mazusfurnaces_kiln/cooked_venison_2',
        json: {
          type: 'mazusfurnaces:kiln',
          kiln: 'clay_kiln',
          category: 'food',
          ingredient: { item: 'twilightforest:raw_venison' },
          result: { count: 1, id: 'twilightforest:cooked_venison' },
          experience: 0.35,
          cookingtime: 300,
          min_temperature: 600
        }
      },
      {
        id: 'immersiveengineering_sawmill/canopy_planks',
        json: {
          type: 'immersiveengineering:sawmill',
          energy: 1600,
          input: { item: 'twilightforest:canopy_log' },
          result: { id: 'twilightforest:canopy_planks', count: 6 },
          secondaryOutputs: [{ tag: 'c:dusts/wood' }],
          stripped: { id: 'twilightforest:stripped_canopy_log' },
          strippingSecondaries: [{ tag: 'c:dusts/wood' }]
        }
      },
      {
        id: 'immersiveengineering_sawmill/canopy_planks_2',
        json: {
          type: 'immersiveengineering:sawmill',
          energy: 1600,
          input: { item: 'twilightforest:canopy_wood' },
          result: { id: 'twilightforest:canopy_planks', count: 6 },
          secondaryOutputs: [{ tag: 'c:dusts/wood' }],
          stripped: { id: 'twilightforest:stripped_canopy_wood' },
          strippingSecondaries: [{ tag: 'c:dusts/wood' }]
        }
      },
      {
        id: 'immersiveengineering_sawmill/canopy_planks_3',
        json: {
          type: 'immersiveengineering:sawmill',
          energy: 800,
          input: [
            { item: 'twilightforest:stripped_canopy_log' },
            { item: 'twilightforest:stripped_canopy_wood' }
          ],
          result: { id: 'twilightforest:canopy_planks', count: 6 },
          secondaryOutputs: [{ tag: 'c:dusts/wood' }],
          strippingSecondaries: []
        }
      },
      {
        id: 'immersiveengineering_sawmill/dark_planks',
        json: {
          type: 'immersiveengineering:sawmill',
          energy: 1600,
          input: { item: 'twilightforest:dark_log' },
          result: { id: 'twilightforest:dark_planks', count: 6 },
          secondaryOutputs: [{ tag: 'c:dusts/wood' }],
          stripped: { id: 'twilightforest:stripped_dark_log' },
          strippingSecondaries: [{ tag: 'c:dusts/wood' }]
        }
      },
      {
        id: 'immersiveengineering_sawmill/dark_planks_2',
        json: {
          type: 'immersiveengineering:sawmill',
          energy: 1600,
          input: { item: 'twilightforest:dark_wood' },
          result: { id: 'twilightforest:dark_planks', count: 6 },
          secondaryOutputs: [{ tag: 'c:dusts/wood' }],
          stripped: { id: 'twilightforest:stripped_dark_wood' },
          strippingSecondaries: [{ tag: 'c:dusts/wood' }]
        }
      },
      {
        id: 'immersiveengineering_sawmill/dark_planks_3',
        json: {
          type: 'immersiveengineering:sawmill',
          energy: 800,
          input: [
            { item: 'twilightforest:stripped_dark_log' },
            { item: 'twilightforest:stripped_dark_wood' }
          ],
          result: { id: 'twilightforest:dark_planks', count: 6 },
          secondaryOutputs: [{ tag: 'c:dusts/wood' }],
          strippingSecondaries: []
        }
      },
      {
        id: 'immersiveengineering_sawmill/mangrove_planks',
        json: {
          type: 'immersiveengineering:sawmill',
          energy: 1600,
          input: { item: 'twilightforest:mangrove_log' },
          result: { id: 'twilightforest:mangrove_planks', count: 6 },
          secondaryOutputs: [{ tag: 'c:dusts/wood' }],
          stripped: { id: 'twilightforest:stripped_mangrove_log' },
          strippingSecondaries: [{ tag: 'c:dusts/wood' }]
        }
      },
      {
        id: 'immersiveengineering_sawmill/mangrove_planks_2',
        json: {
          type: 'immersiveengineering:sawmill',
          energy: 1600,
          input: { item: 'twilightforest:mangrove_wood' },
          result: { id: 'twilightforest:mangrove_planks', count: 6 },
          secondaryOutputs: [{ tag: 'c:dusts/wood' }],
          stripped: { id: 'twilightforest:stripped_mangrove_wood' },
          strippingSecondaries: [{ tag: 'c:dusts/wood' }]
        }
      },
      {
        id: 'immersiveengineering_sawmill/mangrove_planks_3',
        json: {
          type: 'immersiveengineering:sawmill',
          energy: 800,
          input: [
            { item: 'twilightforest:stripped_mangrove_log' },
            { item: 'twilightforest:stripped_mangrove_wood' }
          ],
          result: { id: 'twilightforest:mangrove_planks', count: 6 },
          secondaryOutputs: [{ tag: 'c:dusts/wood' }],
          strippingSecondaries: []
        }
      },
      {
        id: 'immersiveengineering_sawmill/mining_planks',
        json: {
          type: 'immersiveengineering:sawmill',
          energy: 1600,
          input: { item: 'twilightforest:mining_log' },
          result: { id: 'twilightforest:mining_planks', count: 6 },
          secondaryOutputs: [{ tag: 'c:dusts/wood' }],
          stripped: { id: 'twilightforest:stripped_mining_log' },
          strippingSecondaries: [{ tag: 'c:dusts/wood' }]
        }
      },
      {
        id: 'immersiveengineering_sawmill/mining_planks_2',
        json: {
          type: 'immersiveengineering:sawmill',
          energy: 1600,
          input: { item: 'twilightforest:mining_wood' },
          result: { id: 'twilightforest:mining_planks', count: 6 },
          secondaryOutputs: [{ tag: 'c:dusts/wood' }],
          stripped: { id: 'twilightforest:stripped_mining_wood' },
          strippingSecondaries: [{ tag: 'c:dusts/wood' }]
        }
      },
      {
        id: 'immersiveengineering_sawmill/mining_planks_3',
        json: {
          type: 'immersiveengineering:sawmill',
          energy: 800,
          input: [
            { item: 'twilightforest:stripped_mining_log' },
            { item: 'twilightforest:stripped_mining_wood' }
          ],
          result: { id: 'twilightforest:mining_planks', count: 6 },
          secondaryOutputs: [{ tag: 'c:dusts/wood' }],
          strippingSecondaries: []
        }
      },
      {
        id: 'immersiveengineering_sawmill/sorting_planks',
        json: {
          type: 'immersiveengineering:sawmill',
          energy: 1600,
          input: { item: 'twilightforest:sorting_log' },
          result: { id: 'twilightforest:sorting_planks', count: 6 },
          secondaryOutputs: [{ tag: 'c:dusts/wood' }],
          stripped: { id: 'twilightforest:stripped_sorting_log' },
          strippingSecondaries: [{ tag: 'c:dusts/wood' }]
        }
      },
      {
        id: 'immersiveengineering_sawmill/sorting_planks_2',
        json: {
          type: 'immersiveengineering:sawmill',
          energy: 1600,
          input: { item: 'twilightforest:sorting_wood' },
          result: { id: 'twilightforest:sorting_planks', count: 6 },
          secondaryOutputs: [{ tag: 'c:dusts/wood' }],
          stripped: { id: 'twilightforest:stripped_sorting_wood' },
          strippingSecondaries: [{ tag: 'c:dusts/wood' }]
        }
      },
      {
        id: 'immersiveengineering_sawmill/sorting_planks_3',
        json: {
          type: 'immersiveengineering:sawmill',
          energy: 800,
          input: [
            { item: 'twilightforest:stripped_sorting_log' },
            { item: 'twilightforest:stripped_sorting_wood' }
          ],
          result: { id: 'twilightforest:sorting_planks', count: 6 },
          secondaryOutputs: [{ tag: 'c:dusts/wood' }],
          strippingSecondaries: []
        }
      },
      {
        id: 'immersiveengineering_sawmill/time_planks',
        json: {
          type: 'immersiveengineering:sawmill',
          energy: 1600,
          input: { item: 'twilightforest:time_log' },
          result: { id: 'twilightforest:time_planks', count: 6 },
          secondaryOutputs: [{ tag: 'c:dusts/wood' }],
          stripped: { id: 'twilightforest:stripped_time_log' },
          strippingSecondaries: [{ tag: 'c:dusts/wood' }]
        }
      },
      {
        id: 'immersiveengineering_sawmill/time_planks_2',
        json: {
          type: 'immersiveengineering:sawmill',
          energy: 1600,
          input: { item: 'twilightforest:time_wood' },
          result: { id: 'twilightforest:time_planks', count: 6 },
          secondaryOutputs: [{ tag: 'c:dusts/wood' }],
          stripped: { id: 'twilightforest:stripped_time_wood' },
          strippingSecondaries: [{ tag: 'c:dusts/wood' }]
        }
      },
      {
        id: 'immersiveengineering_sawmill/time_planks_3',
        json: {
          type: 'immersiveengineering:sawmill',
          energy: 800,
          input: [
            { item: 'twilightforest:stripped_time_log' },
            { item: 'twilightforest:stripped_time_wood' }
          ],
          result: { id: 'twilightforest:time_planks', count: 6 },
          secondaryOutputs: [{ tag: 'c:dusts/wood' }],
          strippingSecondaries: []
        }
      },
      {
        id: 'immersiveengineering_sawmill/transformation_planks',
        json: {
          type: 'immersiveengineering:sawmill',
          energy: 1600,
          input: { item: 'twilightforest:transformation_log' },
          result: { id: 'twilightforest:transformation_planks', count: 6 },
          secondaryOutputs: [{ tag: 'c:dusts/wood' }],
          stripped: { id: 'twilightforest:stripped_transformation_log' },
          strippingSecondaries: [{ tag: 'c:dusts/wood' }]
        }
      },
      {
        id: 'immersiveengineering_sawmill/transformation_planks_2',
        json: {
          type: 'immersiveengineering:sawmill',
          energy: 1600,
          input: { item: 'twilightforest:transformation_wood' },
          result: { id: 'twilightforest:transformation_planks', count: 6 },
          secondaryOutputs: [{ tag: 'c:dusts/wood' }],
          stripped: { id: 'twilightforest:stripped_transformation_wood' },
          strippingSecondaries: [{ tag: 'c:dusts/wood' }]
        }
      },
      {
        id: 'immersiveengineering_sawmill/transformation_planks_3',
        json: {
          type: 'immersiveengineering:sawmill',
          energy: 800,
          input: [
            { item: 'twilightforest:stripped_transformation_log' },
            { item: 'twilightforest:stripped_transformation_wood' }
          ],
          result: { id: 'twilightforest:transformation_planks', count: 6 },
          secondaryOutputs: [{ tag: 'c:dusts/wood' }],
          strippingSecondaries: []
        }
      },
      {
        id: 'immersiveengineering_sawmill/twilight_oak_planks',
        json: {
          type: 'immersiveengineering:sawmill',
          energy: 1600,
          input: { item: 'twilightforest:twilight_oak_log' },
          result: { id: 'twilightforest:twilight_oak_planks', count: 6 },
          secondaryOutputs: [{ tag: 'c:dusts/wood' }],
          stripped: { id: 'twilightforest:stripped_twilight_oak_log' },
          strippingSecondaries: [{ tag: 'c:dusts/wood' }]
        }
      },
      {
        id: 'immersiveengineering_sawmill/twilight_oak_planks_2',
        json: {
          type: 'immersiveengineering:sawmill',
          energy: 1600,
          input: { item: 'twilightforest:twilight_oak_wood' },
          result: { id: 'twilightforest:twilight_oak_planks', count: 6 },
          secondaryOutputs: [{ tag: 'c:dusts/wood' }],
          stripped: { id: 'twilightforest:stripped_twilight_oak_wood' },
          strippingSecondaries: [{ tag: 'c:dusts/wood' }]
        }
      },
      {
        id: 'immersiveengineering_sawmill/twilight_oak_planks_3',
        json: {
          type: 'immersiveengineering:sawmill',
          energy: 800,
          input: [
            { item: 'twilightforest:stripped_twilight_oak_log' },
            { item: 'twilightforest:stripped_twilight_oak_wood' }
          ],
          result: { id: 'twilightforest:twilight_oak_planks', count: 6 },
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
      id: 'twilightforest_canopy_planks_from_twilightforest_canopy_logs',
      ingredient: { tag: 'twilightforest:canopy_logs' },
      result: 'twilightforest:canopy_planks'
    },
    {
      id: 'twilightforest_dark_planks_from_twilightforest_darkwood_logs',
      ingredient: { tag: 'twilightforest:darkwood_logs' },
      result: 'twilightforest:dark_planks'
    },
    {
      id: 'twilightforest_mangrove_planks_from_twilightforest_mangrove_logs',
      ingredient: { tag: 'twilightforest:mangrove_logs' },
      result: 'twilightforest:mangrove_planks'
    },
    {
      id: 'twilightforest_mining_planks_from_twilightforest_mining_logs',
      ingredient: { tag: 'twilightforest:mining_logs' },
      result: 'twilightforest:mining_planks'
    },
    {
      id: 'twilightforest_sorting_planks_from_twilightforest_sortwood_logs',
      ingredient: { tag: 'twilightforest:sortwood_logs' },
      result: 'twilightforest:sorting_planks'
    },
    {
      id: 'twilightforest_time_planks_from_twilightforest_timewood_logs',
      ingredient: { tag: 'twilightforest:timewood_logs' },
      result: 'twilightforest:time_planks'
    },
    {
      id: 'twilightforest_transformation_planks_from_twilightforest_transwood_logs',
      ingredient: { tag: 'twilightforest:transwood_logs' },
      result: 'twilightforest:transformation_planks'
    },
    {
      id: 'twilightforest_twilight_oak_planks_from_twilightforest_twilight_oak_logs',
      ingredient: { tag: 'twilightforest:twilight_oak_logs' },
      result: 'twilightforest:twilight_oak_planks'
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
      id: 'twilightforest_canopy_slab_from_twilightforest_canopy_planks',
      plank: 'twilightforest:canopy_planks',
      slab: 'twilightforest:canopy_slab'
    },
    {
      id: 'twilightforest_dark_slab_from_twilightforest_dark_planks',
      plank: 'twilightforest:dark_planks',
      slab: 'twilightforest:dark_slab'
    },
    {
      id: 'twilightforest_mangrove_slab_from_twilightforest_mangrove_planks',
      plank: 'twilightforest:mangrove_planks',
      slab: 'twilightforest:mangrove_slab'
    },
    {
      id: 'twilightforest_mining_slab_from_twilightforest_mining_planks',
      plank: 'twilightforest:mining_planks',
      slab: 'twilightforest:mining_slab'
    },
    {
      id: 'twilightforest_sorting_slab_from_twilightforest_sorting_planks',
      plank: 'twilightforest:sorting_planks',
      slab: 'twilightforest:sorting_slab'
    },
    {
      id: 'twilightforest_time_slab_from_twilightforest_time_planks',
      plank: 'twilightforest:time_planks',
      slab: 'twilightforest:time_slab'
    },
    {
      id: 'twilightforest_transformation_slab_from_twilightforest_transformation_planks',
      plank: 'twilightforest:transformation_planks',
      slab: 'twilightforest:transformation_slab'
    },
    {
      id: 'twilightforest_twilight_oak_slab_from_twilightforest_twilight_oak_planks',
      plank: 'twilightforest:twilight_oak_planks',
      slab: 'twilightforest:twilight_oak_slab'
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
