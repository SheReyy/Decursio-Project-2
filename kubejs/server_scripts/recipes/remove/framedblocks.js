// priority: 100
// ============================================================================
// framedblocks — Recipe Removals
// ============================================================================

ServerEvents.recipes(e => {
    const REMOVE_IDS = [
        'framedblocks:framed_chest',
    ]

    REMOVE_IDS.forEach(id => e.remove({ id: id }))
})
