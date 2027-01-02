// ============================================================================
// totemic — Recipes (Ported from KubeJS Studio)
// ============================================================================

ServerEvents.recipes(e => {
    const SHAPED_RECIPES = [
      {
        id: 'shaped/totem_whittling_knife',
        output: 'totemic:totem_whittling_knife',
        pattern: ['  A', ' BC', 'B  '],
        key: { B: '#c:rods/wooden', C: 'minecraft:flint', A: '#c:plates/copper' }
      },
      {
        id: 'shaped/medicine_bag',
        output: 'totemic:medicine_bag',
        pattern: ['ABC', 'D D', ' D '],
        key: {
          A: 'totemic:cedar_planks',
          B: '#c:strings',
          C: 'totemic:buffalo_tooth',
          D: 'totemic:buffalo_hide'
        }
      },
      {
        id: 'shaped/flute',
        output: 'totemic:flute',
        pattern: [' AB', ' B ', 'B  '],
        key: { A: 'totemic:cedar_leaves', B: '#c:rods/wooden' }
      },
      {
        id: 'shaped/totem_torch',
        output: Item.of('totemic:totem_torch', 8),
        pattern: ['A', 'B', 'C'],
        key: { A: '#c:straws', B: '#c:ropes', C: '#c:rods/wooden' }
      },
      {
        id: 'shaped/iron_bells',
        output: 'totemic:iron_bells',
        pattern: [' A ', 'ABA', ' A '],
        key: { A: '#c:plates/copper', B: '#c:nuggets/copper' }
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
