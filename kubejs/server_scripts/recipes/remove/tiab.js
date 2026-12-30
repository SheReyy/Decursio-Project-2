// priority: 100
// ============================================================================
// tiab — Recipe Removals
// ============================================================================

ServerEvents.recipes(e => {
    const REMOVE_IDS = [
        'tiab:time_in_a_bottle',
    ]

    REMOVE_IDS.forEach(id => e.remove({ id: id }))
})
