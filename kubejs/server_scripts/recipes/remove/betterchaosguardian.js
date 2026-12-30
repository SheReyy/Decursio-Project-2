// priority: 100
// ============================================================================
// betterchaosguardian — Recipe Removals
// ============================================================================

ServerEvents.recipes(e => {
    const REMOVE_IDS = [
        'betterchaosguardian:chaos_seal',
        'betterchaosguardian:cracked_heart',
        'betterchaosguardian:guardian_eye',
        'betterchaosguardian:summoning_shard',
    ]

    REMOVE_IDS.forEach(id => e.remove({ id: id }))
})
