// priority: 100
// ============================================================================
// naturalist — Recipe Removals
// ============================================================================

ServerEvents.recipes(e => {
    const REMOVE_IDS = [
        'naturalist:leather_from_smelting_hide',
        'naturalist:pumpkin_pie',
    ]

    REMOVE_IDS.forEach(id => e.remove({ id: id }))
})
