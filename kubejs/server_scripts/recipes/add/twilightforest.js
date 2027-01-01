// ============================================================================
// twilightforest — Recipes (Ported from KubeJS Studio)
// ============================================================================

ServerEvents.recipes(e => {
    const SHAPED_RECIPES = [
      {
        id: 'shaped/twilight_oak_trapped_chest',
        output: 'twilightforest:twilight_oak_trapped_chest',
        pattern: ['AB'],
        key: {
          A: 'twilightforest:twilight_oak_chest',
          B: 'minecraft:tripwire_hook'
        },
        group: 'trapped_chest'
      },
      {
        id: 'shaped/canopy_trapped_chest',
        output: 'twilightforest:canopy_trapped_chest',
        pattern: ['AB'],
        key: { A: 'twilightforest:canopy_chest', B: 'minecraft:tripwire_hook' },
        group: 'trapped_chest'
      },
      {
        id: 'shaped/mangrove_trapped_chest',
        output: 'twilightforest:mangrove_trapped_chest',
        pattern: ['AB'],
        key: { A: 'twilightforest:mangrove_chest', B: 'minecraft:tripwire_hook' },
        group: 'trapped_chest'
      },
      {
        id: 'shaped/dark_trapped_chest',
        output: 'twilightforest:dark_trapped_chest',
        pattern: ['AB'],
        key: { A: 'twilightforest:dark_chest', B: 'minecraft:tripwire_hook' },
        group: 'trapped_chest'
      },
      {
        id: 'shaped/time_trapped_chest',
        output: 'twilightforest:time_trapped_chest',
        pattern: ['AB'],
        key: { A: 'twilightforest:time_chest', B: 'minecraft:tripwire_hook' },
        group: 'trapped_chest'
      },
      {
        id: 'shaped/transformation_trapped_chest',
        output: 'twilightforest:transformation_trapped_chest',
        pattern: ['AB'],
        key: {
          A: 'twilightforest:transformation_chest',
          B: 'minecraft:tripwire_hook'
        },
        group: 'trapped_chest'
      },
      {
        id: 'shaped/mining_trapped_chest',
        output: 'twilightforest:mining_trapped_chest',
        pattern: ['AB'],
        key: { A: 'twilightforest:mining_chest', B: 'minecraft:tripwire_hook' },
        group: 'trapped_chest'
      },
      {
        id: 'shaped/sorting_trapped_chest',
        output: 'twilightforest:sorting_trapped_chest',
        pattern: ['AB'],
        key: { A: 'twilightforest:sorting_chest', B: 'minecraft:tripwire_hook' },
        group: 'trapped_chest'
      },
      {
        id: 'shaped/twilight_oak_chest',
        output: 'twilightforest:twilight_oak_chest',
        pattern: ['AAA', 'A A', 'AAA'],
        key: { A: 'twilightforest:twilight_oak_planks' },
        group: 'chest'
      },
      {
        id: 'shaped/canopy_chest',
        output: 'twilightforest:canopy_chest',
        pattern: ['AAA', 'A A', 'AAA'],
        key: { A: 'twilightforest:canopy_planks' },
        group: 'chest'
      },
      {
        id: 'shaped/mangrove_chest',
        output: 'twilightforest:mangrove_chest',
        pattern: ['AAA', 'A A', 'AAA'],
        key: { A: 'twilightforest:mangrove_planks' },
        group: 'chest'
      },
      {
        id: 'shaped/dark_chest',
        output: 'twilightforest:dark_chest',
        pattern: ['AAA', 'A A', 'AAA'],
        key: { A: 'twilightforest:dark_planks' },
        group: 'chest'
      },
      {
        id: 'shaped/time_chest',
        output: 'twilightforest:time_chest',
        pattern: ['AAA', 'A A', 'AAA'],
        key: { A: 'twilightforest:time_planks' },
        group: 'chest'
      },
      {
        id: 'shaped/transformation_chest',
        output: 'twilightforest:transformation_chest',
        pattern: ['AAA', 'A A', 'AAA'],
        key: { A: 'twilightforest:transformation_planks' },
        group: 'chest'
      },
      {
        id: 'shaped/mining_chest',
        output: 'twilightforest:mining_chest',
        pattern: ['AAA', 'A A', 'AAA'],
        key: { A: 'twilightforest:mining_planks' },
        group: 'chest'
      },
      {
        id: 'shaped/sorting_chest',
        output: 'twilightforest:sorting_chest',
        pattern: ['AAA', 'A A', 'AAA'],
        key: { A: 'twilightforest:sorting_planks' },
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
