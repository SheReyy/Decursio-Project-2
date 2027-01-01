// ============================================================================
// horsepowered — Recipes (Ported from KubeJS Studio)
// ============================================================================

ServerEvents.recipes(e => {
    const SHAPED_RECIPES = [
      {
        id: 'shaped/press',
        output: 'horsepowered:press',
        pattern: ['AAA', 'BCB', 'DDD'],
        key: {
          B: '#c:gears/copper',
          C: '#minecraft:logs',
          A: '#c:fences/wooden',
          D: '#minecraft:planks'
        }
      },
      {
        id: 'shaped/wooden_hopper',
        output: 'horsepowered:wooden_hopper',
        pattern: ['A A', 'ABA', ' A '],
        key: { A: '#minecraft:planks', B: '#ytech:wooden_boxes' }
      },
      {
        id: 'shaped/wooden_hopper_2',
        output: 'horsepowered:wooden_hopper',
        pattern: ['A A', 'ABA', ' A '],
        key: { A: '#minecraft:planks', B: '#c:chests/wooden' }
      },
      {
        id: 'shaped/grindstone',
        output: 'horsepowered:grindstone',
        pattern: ['ABA', 'ADA', 'CCC'],
        key: {
          B: '#c:fences/wooden',
          C: '#c:cobblestones',
          D: '#c:gears/copper',
          A: '#c:stones'
        }
      },
      {
        id: 'shaped/flint_and_tinder',
        output: 'horsepowered:flint_and_tinder',
        pattern: ['AC', 'B '],
        key: {
          B: 'minecraft:flint',
          C: 'overgeared:knappable_rock',
          A: 'farmersdelight:straw'
        }
      },
      {
        id: 'shaped/chopper',
        output: 'horsepowered:chopper',
        pattern: ['ADA', 'ABA', 'CCC'],
        key: {
          A: '#c:fences/wooden',
          B: ['#c:plates/copper', '#c:plates/lead', '#c:plates/silver'],
          C: '#minecraft:logs',
          D: '#c:gears/wood'
        }
      },
      {
        id: 'shaped/animal_trap',
        output: 'horsepowered:animal_trap',
        pattern: ['ABA', 'B B', 'ABA'],
        key: { A: '#minecraft:planks', B: '#c:fences/wooden' }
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
