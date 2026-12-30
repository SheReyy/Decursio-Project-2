// ============================================================================
// totemic — Recipes (Ported from KubeJS Studio)
// ============================================================================

ServerEvents.recipes(e => {
    const SHAPED_RECIPES = [
      {
        id: 'shaped/totem_whittling_knife',
        output: 'totemic:totem_whittling_knife',
        pattern: ['  #', ' AB', 'A  '],
        key: { A: '#c:rods/wooden', B: 'minecraft:flint', '#': '#c:plates/copper' }
      },
      {
        id: 'shaped/medicine_bag',
        output: 'totemic:medicine_bag',
        pattern: ['#AB', 'C C', ' C '],
        key: {
          '#': 'totemic:cedar_planks',
          A: '#c:strings',
          B: 'totemic:buffalo_tooth',
          C: 'totemic:buffalo_hide'
        }
      },
      {
        id: 'shaped/flute',
        output: 'totemic:flute',
        pattern: [' #A', ' A ', 'A  '],
        key: { '#': 'totemic:cedar_leaves', A: '#c:rods/wooden' }
      },
      {
        id: 'shaped/totem_torch',
        output: Item.of('totemic:totem_torch', 4),
        pattern: ['#', 'A', 'B'],
        key: { '#': '#c:straws', A: '#c:ropes', B: '#c:rods/wooden' }
      },
      {
        id: 'shaped/iron_bells',
        output: 'totemic:iron_bells',
        pattern: [' # ', '#A#', ' # '],
        key: { '#': '#c:plates/copper', A: '#c:nuggets/copper' }
      }
    ]

    const CUSTOM_RECIPES = [
      {
        id: 'mazusfurnaces_kiln/cooked_buffalo_meat',
        json: {
          type: 'mazusfurnaces:kiln',
          kiln: 'clay_kiln',
          category: 'food',
          ingredient: { item: 'totemic:buffalo_meat' },
          result: { count: 1, id: 'totemic:cooked_buffalo_meat' },
          experience: 0.35,
          cookingtime: 300,
          min_temperature: 600
        }
      },
      {
        id: 'immersiveengineering_sawmill/cedar_planks_4',
        json: {
          type: 'immersiveengineering:sawmill',
          energy: 1600,
          input: { item: 'totemic:cedar_log' },
          result: { id: 'totemic:cedar_planks', count: 6 },
          secondaryOutputs: [{ tag: 'c:dusts/wood' }],
          stripped: { id: 'totemic:stripped_cedar_log' },
          strippingSecondaries: [{ tag: 'c:dusts/wood' }]
        }
      },
      {
        id: 'immersiveengineering_sawmill/cedar_planks_5',
        json: {
          type: 'immersiveengineering:sawmill',
          energy: 1600,
          input: { item: 'totemic:cedar_wood' },
          result: { id: 'totemic:cedar_planks', count: 6 },
          secondaryOutputs: [{ tag: 'c:dusts/wood' }],
          stripped: { id: 'totemic:stripped_cedar_wood' },
          strippingSecondaries: [{ tag: 'c:dusts/wood' }]
        }
      },
      {
        id: 'immersiveengineering_sawmill/cedar_planks_6',
        json: {
          type: 'immersiveengineering:sawmill',
          energy: 800,
          input: [
            { item: 'totemic:stripped_cedar_log' },
            { item: 'totemic:stripped_cedar_wood' }
          ],
          result: { id: 'totemic:cedar_planks', count: 6 },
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
      id: 'totemic_cedar_planks_from_totemic_cedar_logs',
      ingredient: { tag: 'totemic:cedar_logs' },
      result: 'totemic:cedar_planks'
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
      id: 'totemic_cedar_slab_from_totemic_cedar_planks',
      plank: 'totemic:cedar_planks',
      slab: 'totemic:cedar_slab'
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
