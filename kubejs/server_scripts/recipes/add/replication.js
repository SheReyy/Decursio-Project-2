// ============================================================================
// replication — Recipes (Ported from KubeJS Studio)
// ============================================================================

ServerEvents.recipes(e => {
    const SHAPED_RECIPES = [
      {
        id: 'shaped/chip_storage',
        output: 'replication:chip_storage',
        pattern: ['##A', 'BC#', 'BBB'],
        key: {
          '#': 'replicatemekanism:replica_alloy',
          A: 'replicatemekanism:replica_control_circuit',
          B: '#c:ingots/replica',
          C: '#c:chests/wooden'
        }
      },
      {
        id: 'shaped/replication_terminal',
        output: 'replication:replication_terminal',
        pattern: ['III', 'IPI', 'IDI'],
        key: {
          D: 'replicatemekanism:replica_control_circuit',
          I: 'replicatemekanism:replica_alloy',
          P: 'techreborn:digital_display'
        }
      }
    ]

    const CUSTOM_RECIPES = [
      {
        id: 'ae2_inscriber/memory_chip',
        json: {
          type: 'ae2:inscriber',
          ingredients: {
            bottom: { item: 'ae2:printed_silicon' },
            middle: { item: 'replicatemekanism:replica_control_circuit' },
            top: { item: 'ae2:printed_logic_processor' }
          },
          mode: 'press',
          result: { count: 1, id: 'replication:memory_chip' }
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
