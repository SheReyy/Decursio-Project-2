// priority: 100
// ============================================================================
// undergarden — Recipe Removals
// ============================================================================

ServerEvents.recipes(e => {
    const REMOVE_IDS = [
        'undergarden:blast_depthrock_gold_ore',
        'undergarden:blast_depthrock_iron_ore',
        'undergarden:cloggrum_bucket',
        'undergarden:smelt_depthrock_gold_ore',
        'undergarden:smelt_depthrock_iron_ore',
    ]

    REMOVE_IDS.forEach(id => e.remove({ id: id }))
})
