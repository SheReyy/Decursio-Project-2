// ============================================================================
// transmutation — Recipes (Ported from KubeJS Studio)
// ============================================================================

ServerEvents.recipes(e => {
  const SHAPED_RECIPES = [
    {
      id: 'shaped/transmutation_table',
      output: 'transmutation:transmutation_table',
      pattern: ['ABA', 'CDC', 'CCC'],
      key: {
        A: 'witchery:golden_ritual_chalk',
        B: 'goety:black_crystal',
        C: 'goety:dark_ingot',
        D: 'witchery:pentacle'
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

  e.shapeless(Item.of('transmutation:netherrack_dust', 40), [
    'goety:wartful_egg',
    'goety:jade', 'goety:jade', 'goety:jade', 'goety:jade',
    'goety:jade', 'goety:jade', 'goety:jade', 'goety:jade'
  ]).id('decursio_companion:shapeless/mundane_covalence_dust')

  e.shapeless(Item.of('transmutation:netherquartz_dust', 40), [
    'goety:pale_steel_ingot',
    'embers:ash'
  ]).id('decursio_companion:shapeless/mystical_covalence_dust')

  e.shapeless(Item.of('transmutation:blazing_dust', 40), [
    'goety:dark_ingot',
    'minecraft:diamond'
  ]).id('decursio_companion:shapeless/eldritch_covalence_dust')
})