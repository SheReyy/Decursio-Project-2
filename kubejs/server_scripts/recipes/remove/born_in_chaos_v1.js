// priority: 100
// ============================================================================
// born_in_chaos_v1 — Recipe Removals
// ============================================================================

ServerEvents.recipes(e => {
    const REMOVE_IDS = [
        'born_in_chaos_v1:fire_dust_k_1',
        'born_in_chaos_v1:monster_skin_k',
    ]

    REMOVE_IDS.forEach(id => e.remove({ id: id }))
})
