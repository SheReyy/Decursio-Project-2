// priority: 100
// ============================================================================
// explorerscompass — Recipe Removals
// ============================================================================

ServerEvents.recipes(e => {
    const REMOVE_IDS = [
        'explorerscompass:explorers_compass',
    ]

    REMOVE_IDS.forEach(id => e.remove({ id: id }))
})
