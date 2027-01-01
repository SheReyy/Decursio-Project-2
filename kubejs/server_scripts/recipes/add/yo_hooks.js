// ============================================================================
// yo_hooks — Recipes (Ported from KubeJS Studio)
// ============================================================================

ServerEvents.recipes(e => {
    const SHAPED_RECIPES = [
      {
        id: 'shaped/copper_hook_head',
        output: 'yo_hooks:copper_hook_head',
        pattern: ['AA', 'BA'],
        key: { A: '#c:ingots/copper', B: '#c:nuggets/copper' }
      },
      {
        id: 'shaped/copper_grappling_hook',
        output: 'yo_hooks:copper_grappling_hook',
        pattern: ['  A', ' B ', 'C  '],
        key: {
          A: 'yo_hooks:copper_hook_head',
          B: 'minecraft:chain',
          C: 'minecraft:stick'
        }
      },
      {
        id: 'shaped/gold_hook_head',
        output: 'yo_hooks:gold_hook_head',
        pattern: ['AA', 'BA'],
        key: { A: '#c:ingots/bronze', B: '#c:nuggets/bronze' }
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
