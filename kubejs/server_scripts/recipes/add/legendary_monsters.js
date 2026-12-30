// ============================================================================
// legendary_monsters — Recipes (Ported from KubeJS Studio)
// ============================================================================

ServerEvents.recipes(e => {
    const SHAPED_RECIPES = [
      {
        id: 'shaped/ancient_dripstone_bricks',
        output: Item.of('legendary_monsters:ancient_dripstone_bricks', 10),
        pattern: ['#A#', 'A#A', '#A#'],
        key: {
          '#': 'legendary_monsters:ancient_dripstone_block',
          A: 'firstworks:mortar'
        }
      },
      {
        id: 'shaped/enderstone_bricks',
        output: Item.of('legendary_monsters:enderstone_bricks', 10),
        pattern: ['#A#', 'A#A', '#A#'],
        key: { '#': 'legendary_monsters:enderstone', A: 'firstworks:mortar' }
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
