// ============================================================================
// mazusfurnaces — Recipes (Ported from KubeJS Studio)
// ============================================================================

ServerEvents.recipes(e => {
    const SHAPED_RECIPES = [
      {
        id: 'shaped/bloomery',
        output: 'mazusfurnaces:bloomery',
        pattern: ['###', '#A#', 'BBB'],
        key: {
          A: 'firstworks:crucible',
          B: 'embers:caminite_bricks',
          '#': 'minecraft:mud_bricks'
        }
      },
      {
        id: 'shaped/clay_kiln',
        output: 'mazusfurnaces:clay_kiln',
        pattern: [' # ', '#A#', '###'],
        key: { '#': 'minecraft:bricks', A: 'minecraft:campfire' }
      },
      {
        id: 'shaped/earth_lining',
        output: 'mazusfurnaces:earth_lining',
        pattern: ['#A#', '###'],
        key: { '#': '#minecraft:dirt', A: '#c:straws' }
      },
      {
        id: 'shaped/iron_furnace',
        output: 'mazusfurnaces:iron_furnace',
        pattern: ['###', 'ABA', 'AAA'],
        key: {
          '#': '#c:plates/dawnstone',
          A: 'embers:caminite_bricks',
          B: 'embers:wildfire_core'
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
