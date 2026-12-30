// priority: 100
// ============================================================================
// totemic — Recipe Removals
// ============================================================================

ServerEvents.recipes(e => {
    const REMOVE_IDS = [
        'totemic:flute',
        'totemic:iron_bells',
        'totemic:medicine_bag',
        'totemic:tipi_from_wool',
        'totemic:totem_torch',
        'totemic:totem_whittling_knife',
    ]

    REMOVE_IDS.forEach(id => e.remove({ id: id }))
})
