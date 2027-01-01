// ============================================================================
// launchers_and_arrows — Recipes (Ported from KubeJS Studio)
// ============================================================================

ServerEvents.recipes(e => {
  const SHAPED_RECIPES = [
    {
      id: 'shaped/long_bow',
      output: 'launchers_and_arrows:long_bow',
      pattern: ['ABC', 'B C', 'ABC'],
      key: {
        A: 'farmersdelight:rope',
        B: '#minecraft:planks',
        C: 'minecraft:string'
      }
    },
    {
      id: 'shaped/multishot_bow',
      output: 'launchers_and_arrows:multishot_bow',
      pattern: [' BA', 'BDA', ' BA'],
      key: {
        A: 'farmersdelight:rope',
        B: '#minecraft:planks',
        D: 'totemic:buffalo_tooth'
      }
    },
    {
      id: 'shaped/slingshot',
      output: 'launchers_and_arrows:slingshot',
      pattern: ['BAB', 'CDC', ' B '],
      key: {
        A: '#c:leathers',
        B: '#c:rods/wooden',
        C: '#c:ropes',
        D: '#c:plates/copper'
      }
    },
    {
      id: 'shaped/rapid_bow',
      output: 'launchers_and_arrows:rapid_bow',
      pattern: [' BC', 'BDC', ' BC'],
      key: {
        B: '#minecraft:planks',
        C: 'minecraft:string',
        D: 'embers:winding_gears'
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
