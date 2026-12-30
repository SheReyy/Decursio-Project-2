// ============================================================================
// ppfluids — Recipes (Ported from KubeJS Studio)
// ============================================================================

ServerEvents.recipes(e => {
    const SHAPED_RECIPES = [
      {
        id: 'shaped/fluid_pipe_2',
        output: Item.of('ppfluids:fluid_pipe', 8),
        pattern: ['#A#', 'BCB', '#A#'],
        key: {
          '#': '#c:dusts/redstone',
          A: '#c:plates/silver',
          B: '#c:ingots/bronze',
          C: '#c:glass'
        }
      },
      {
        id: 'shaped/fluid_pipe_5',
        output: Item.of('ppfluids:fluid_pipe', 16),
        pattern: ['#A#', 'BCB', '#A#'],
        key: {
          '#': '#c:dusts/redstone',
          A: '#c:plates/silver',
          B: '#c:ingots/iron',
          C: '#c:glass'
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
})
