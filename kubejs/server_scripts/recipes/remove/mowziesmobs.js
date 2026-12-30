// priority: 100
// ============================================================================
// mowziesmobs — Recipe Removals
// ============================================================================

ServerEvents.recipes(e => {
    const REMOVE_IDS = [
        'mowziesmobs:charcoal',
        'mowziesmobs:thatch_block',
    ]

    REMOVE_IDS.forEach(id => e.remove({ id: id }))
})
