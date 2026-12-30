// priority: 100
// ============================================================================
// naturescompass — Recipe Removals
// ============================================================================

ServerEvents.recipes(e => {
    const REMOVE_IDS = [
        'naturescompass:natures_compass',
    ]

    REMOVE_IDS.forEach(id => e.remove({ id: id }))
})
