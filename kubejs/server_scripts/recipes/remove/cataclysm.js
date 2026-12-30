// priority: 100
// ============================================================================
// cataclysm — Recipe Removals
// ============================================================================

ServerEvents.recipes(e => {
    const REMOVE_IDS = [
        'cataclysm:purpur_wall',
    ]

    REMOVE_IDS.forEach(id => e.remove({ id: id }))
})
