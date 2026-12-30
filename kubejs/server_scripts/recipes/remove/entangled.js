// priority: 100
// ============================================================================
// entangled — Recipe Removals
// ============================================================================

ServerEvents.recipes(e => {
    const REMOVE_IDS = [
        'entangled:block',
        'entangled:item',
    ]

    REMOVE_IDS.forEach(id => e.remove({ id: id }))
})
