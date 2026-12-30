// ============================================================================
// replicatemekanism — Recipes (Ported from KubeJS Studio)
// ============================================================================

ServerEvents.recipes(e => {
    const SHAPED_RECIPES = [
      {
        id: 'shaped/imaginator',
        output: 'replicatemekanism:imaginator',
        pattern: ['#A#', 'BCB', '#D#'],
        key: {
          '#': 'replicatemekanism:replica_alloy',
          A: 'replicatemekanism:replica_control_circuit',
          B: '#c:ingots/refined_glowstone',
          C: 'mekanism:steel_casing',
          D: 'ae2:inscriber'
        }
      },
      {
        id: 'shaped/collapser',
        output: 'replicatemekanism:collapser',
        pattern: ['#A#', 'BCB', '#D#'],
        key: {
          '#': 'replicatemekanism:replica_alloy',
          A: 'replicatemekanism:replica_control_circuit',
          B: '#c:ingots/refined_glowstone',
          C: 'mekanism:steel_casing',
          D: 'mekanism:laser'
        }
      },
      {
        id: 'shaped/forensic_chamber',
        output: 'replicatemekanism:forensic_chamber',
        pattern: ['#A#', 'BCB', '#D#'],
        key: {
          '#': 'replicatemekanism:replica_alloy',
          A: 'replicatemekanism:replica_control_circuit',
          B: '#c:ingots/refined_glowstone',
          C: 'mekanism:steel_casing',
          D: 'mekanism:oredictionificator'
        }
      }
    ]

    const CUSTOM_RECIPES = [
      {
        id: 'ae2_inscriber/replica_control_circuit',
        json: {
          type: 'ae2:inscriber',
          ingredients: {
            bottom: { item: 'replicatemekanism:replica_alloy' },
            middle: { item: 'minecraft:redstone' },
            top: { item: 'replicatemekanism:replica_incomplete_control_circuit' }
          },
          mode: 'press',
          result: { count: 1, id: 'replicatemekanism:replica_control_circuit' }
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
  CUSTOM_RECIPES.forEach(r => {
    e.custom(r.json).id(`decursio_companion:${r.id}`)
  })
})
