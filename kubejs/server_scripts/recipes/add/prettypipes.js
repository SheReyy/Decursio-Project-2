// ============================================================================
// prettypipes — Recipes (Ported from KubeJS Studio)
// ============================================================================

ServerEvents.recipes(e => {
    const SHAPED_RECIPES = [
      {
        id: 'shaped/crafting_terminal',
        output: 'prettypipes:crafting_terminal',
        pattern: [' # ', 'ABA', ' A '],
        key: {
          '#': 'justenoughcraftingtables:crafting_station',
          A: '#c:dusts/redstone',
          B: 'prettypipes:item_terminal'
        }
      },
      {
        id: 'shaped/pressurizer',
        output: 'prettypipes:pressurizer',
        pattern: ['#A#', 'BCB', '#D#'],
        key: {
          '#': 'techreborn:rubber',
          A: 'prettypipes:high_speed_module',
          B: 'immersiveengineering:pipe_valve',
          C: 'immersiveengineering:capacitor_mv',
          D: 'thaumaturge:mechanism_complex'
        }
      },
      {
        id: 'shaped/pipe',
        output: Item.of('prettypipes:pipe', 8),
        pattern: ['#A#', 'BCB', '#A#'],
        key: {
          '#': '#c:dusts/redstone',
          A: '#c:plates/lead',
          B: '#c:ingots/bronze',
          C: '#c:glass'
        }
      },
      {
        id: 'shaped/pipe_2',
        output: Item.of('prettypipes:pipe', 16),
        pattern: ['#A#', 'BCB', '#A#'],
        key: {
          '#': '#c:dusts/redstone',
          A: '#c:plates/lead',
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
