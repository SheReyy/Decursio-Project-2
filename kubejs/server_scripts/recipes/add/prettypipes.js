// ============================================================================
// prettypipes — Recipes (Ported from KubeJS Studio)
// ============================================================================

ServerEvents.recipes(e => {
    const SHAPED_RECIPES = [
      {
        id: 'shaped/crafting_terminal',
        output: 'prettypipes:crafting_terminal',
        pattern: [' A ', 'BCB', ' B '],
        key: {
          A: 'justenoughcraftingtables:crafting_station',
          B: '#c:dusts/redstone',
          C: 'prettypipes:item_terminal'
        }
      },
      {
        id: 'shaped/pressurizer',
        output: 'prettypipes:pressurizer',
        pattern: ['ABA', 'CDC', 'AEA'],
        key: {
          A: 'techreborn:rubber',
          B: 'prettypipes:high_speed_module',
          C: 'immersiveengineering:pipe_valve',
          D: 'immersiveengineering:capacitor_mv',
          E: 'thaumaturge:mechanism_complex'
        }
      },
      {
        id: 'shaped/pipe',
        output: Item.of('prettypipes:pipe', 8),
        pattern: ['ABA', 'CDC', 'ABA'],
        key: {
          A: '#c:dusts/redstone',
          B: '#c:plates/lead',
          C: '#c:ingots/bronze',
          D: '#c:glass'
        }
      },
      {
        id: 'shaped/pipe_2',
        output: Item.of('prettypipes:pipe', 16),
        pattern: ['ABA', 'CDC', 'ABA'],
        key: {
          A: '#c:dusts/redstone',
          B: '#c:plates/lead',
          C: '#c:ingots/iron',
          D: '#c:glass'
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
