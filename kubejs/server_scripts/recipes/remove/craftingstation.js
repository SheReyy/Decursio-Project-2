// priority: 100
// ============================================================================
// craftingstation — Recipe Removals
// ============================================================================

ServerEvents.recipes(e => {
    const REMOVE_IDS = [
        'craftingstation:crafting_station_slab',
    ]

    REMOVE_IDS.forEach(id => e.remove({ id: id }))
})
