// priority: 100
// ============================================================================
// justenoughcraftingtables — Recipe Removals
// ============================================================================

ServerEvents.recipes(e => {
    const REMOVE_IDS = [
        'craftingstation:crafting_station',
        'justenoughcraftingtables:crafting_station_from_slabs',
    ]

    REMOVE_IDS.forEach(id => e.remove({ id: id }))
})
