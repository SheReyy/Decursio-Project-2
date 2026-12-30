// priority: 100
// ============================================================================
// inkbound — Recipe Removals
// ============================================================================

ServerEvents.recipes(e => {
    const REMOVE_IDS = [
        'inkbound:homeward_seal',
        'inkbound:ink_bottle',
        'inkbound:ink_bottle_bucket',
    ]

    REMOVE_IDS.forEach(id => e.remove({ id: id }))
})
