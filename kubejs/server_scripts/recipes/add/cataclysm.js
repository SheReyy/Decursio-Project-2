// ============================================================================
// cataclysm — Recipes (Ported from KubeJS Studio)
// ============================================================================

ServerEvents.recipes(e => {
    const SHAPED_RECIPES = [
      {
        id: 'shaped/obsidian_bricks',
        output: Item.of('cataclysm:obsidian_bricks', 10),
        pattern: ['#A#', 'A#A', '#A#'],
        key: { '#': 'minecraft:obsidian', A: 'firstworks:mortar' }
      },
      {
        id: 'shaped/azure_seastone_bricks',
        output: Item.of('cataclysm:azure_seastone_bricks', 10),
        pattern: ['#A#', 'A#A', '#A#'],
        key: { '#': 'cataclysm:polished_azure_seastone', A: 'firstworks:mortar' }
      }
    ]

    const CUSTOM_RECIPES = [
      {
        id: 'immersiveengineering_sawmill/chorus_planks',
        json: {
          type: 'immersiveengineering:sawmill',
          energy: 800,
          input: { item: 'cataclysm:chorus_stem' },
          result: { id: 'cataclysm:chorus_planks', count: 6 },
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
      id: 'cataclysm_chorus_planks_from_cataclysm_chorus_stem',
      ingredient: { item: 'cataclysm:chorus_stem' },
      result: 'cataclysm:chorus_planks'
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
      id: 'cataclysm_chorus_slab_from_cataclysm_chorus_planks',
      plank: 'cataclysm:chorus_planks',
      slab: 'cataclysm:chorus_slab'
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
