// priority: 100
// ============================================================================
// legendary_monsters — Recipe Removals
// ============================================================================

ServerEvents.recipes(e => {
    const REMOVE_IDS = [
        'legendary_monsters:iron_ingot_knights_sword_half',
    ]

    REMOVE_IDS.forEach(id => e.remove({ id: id }))
})
