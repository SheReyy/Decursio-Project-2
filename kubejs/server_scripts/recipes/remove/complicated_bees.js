// priority: 100
// ============================================================================
// Complicated Bees — Recipe Removals
// ============================================================================

ServerEvents.recipes(e => {
    const REMOVE_IDS = [
        'complicated_bees:furnace_generator',
        'complicated_bees:honey_generator',
        'complicated_bees:centrifuge'
    ]

    REMOVE_IDS.forEach(id => e.remove({ id: id }))
})
