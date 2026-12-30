// ============================================================================
// horsepowered — Recipes (Ported from KubeJS Studio)
// ============================================================================

ServerEvents.recipes(e => {
    const SHAPED_RECIPES = [
      {
        id: 'shaped/press',
        output: 'horsepowered:press',
        pattern: ['###', 'ABA', 'CCC'],
        key: {
          A: '#c:gears/copper',
          B: '#minecraft:logs',
          '#': '#c:fences/wooden',
          C: '#minecraft:planks'
        }
      },
      {
        id: 'shaped/wooden_hopper',
        output: 'horsepowered:wooden_hopper',
        pattern: ['# #', '#A#', ' # '],
        key: { '#': '#minecraft:planks', A: '#ytech:wooden_boxes' }
      },
      {
        id: 'shaped/wooden_hopper_2',
        output: 'horsepowered:wooden_hopper',
        pattern: ['# #', '#A#', ' # '],
        key: { '#': '#minecraft:planks', A: '#c:chests/wooden' }
      },
      {
        id: 'shaped/grindstone',
        output: 'horsepowered:grindstone',
        pattern: ['#A#', '#C#', 'BBB'],
        key: {
          A: '#c:fences/wooden',
          B: '#c:cobblestones',
          C: '#c:gears/copper',
          '#': '#c:stones'
        }
      },
      {
        id: 'shaped/flint_and_tinder',
        output: 'horsepowered:flint_and_tinder',
        pattern: ['#B', 'A '],
        key: {
          A: 'minecraft:flint',
          B: 'overgeared:knappable_rock',
          '#': 'farmersdelight:straw'
        }
      },
      {
        id: 'shaped/chopper',
        output: 'horsepowered:chopper',
        pattern: ['#C#', '#A#', 'BBB'],
        key: {
          '#': '#c:fences/wooden',
          A: ['#c:plates/copper', '#c:plates/lead', '#c:plates/silver'],
          B: '#minecraft:logs',
          C: '#c:gears/wood'
        }
      },
      {
        id: 'shaped/animal_trap',
        output: 'horsepowered:animal_trap',
        pattern: ['#A#', 'A A', '#A#'],
        key: { '#': '#minecraft:planks', A: '#c:fences/wooden' }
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
