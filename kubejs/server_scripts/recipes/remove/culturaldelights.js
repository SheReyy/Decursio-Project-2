// priority: 100
// ============================================================================
// culturaldelights — Recipe Removals
// ============================================================================

ServerEvents.recipes(e => {
    const REMOVE_IDS = [
        'culturaldelights:corn_dough',
        'culturaldelights:cheese_block',
        'culturaldelights:salt',
        'culturaldelights:salt_block'
    ]

    REMOVE_IDS.forEach(id => e.remove({ id: id }))
})
