// ============================================================================
// entangled — Recipes (Ported from KubeJS Studio)
// ============================================================================

ServerEvents.recipes(e => {
    const SHAPED_RECIPES = [
      {
        id: 'shaped/block',
        output: 'entangled:block',
        pattern: ['#A#', 'ABA', '#A#'],
        key: {
          '#': '#c:ender_pearls',
          A: '#c:obsidians',
          B: 'thaumictinkerer:transvector_interface'
        }
      },
      {
        id: 'shaped/item',
        output: 'entangled:item',
        pattern: [' #A', '#B#', 'A# '],
        key: {
          '#': '#c:ender_pearls',
          A: '#c:gems/diamond',
          B: 'thaumictinkerer:transvector_binder'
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
