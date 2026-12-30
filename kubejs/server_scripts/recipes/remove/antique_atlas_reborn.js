// priority: 100
// ============================================================================
// antique_atlas_reborn — Recipe Removals
// ============================================================================

ServerEvents.recipes(e => {
    const REMOVE_IDS = [
        'antique_atlas_reborn:empty_atlas',
    ]

    REMOVE_IDS.forEach(id => e.remove({ id: id }))
})
