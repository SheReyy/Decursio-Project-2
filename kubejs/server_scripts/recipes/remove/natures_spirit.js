// priority: 100
// ============================================================================
// natures_spirit — Recipe Removals
// ============================================================================

ServerEvents.recipes(e => {
    const REMOVE_IDS = [
        'natures_spirit:charcoal_from_coconuts',
        'natures_spirit:cheese_arrow',
        'natures_spirit:pizza',
    ]

    REMOVE_IDS.forEach(id => e.remove({ id: id }))
})
