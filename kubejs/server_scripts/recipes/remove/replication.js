// priority: 100
// ============================================================================
// replication — Recipe Removals
// ============================================================================

ServerEvents.recipes(e => {
    const REMOVE_IDS = [
        'replication:chip_storage',
        'replication:disintegrator',
        'replication:identification_chamber',
        'replication:memory_chip',
        'replication:replication_terminal',
        'replication:replicator',
    ]

    REMOVE_IDS.forEach(id => e.remove({ id: id }))
})
