// priority: 100
// ============================================================================
// yo_hooks — Recipe Removals
// ============================================================================

ServerEvents.recipes(e => {
    const REMOVE_IDS = [
        'yo_hooks:copper_grappling_hook',
        'yo_hooks:copper_hook_head',
        'yo_hooks:gold_hook_head',
    ]

    REMOVE_IDS.forEach(id => e.remove({ id: id }))
})
