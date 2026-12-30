// priority: 100
// ============================================================================
// prettypipes — Recipe Removals
// ============================================================================

ServerEvents.recipes(e => {
    const REMOVE_IDS = [
        'prettypipes:crafting_terminal',
        'prettypipes:pipe',
        'prettypipes:pressurizer',
    ]

    REMOVE_IDS.forEach(id => e.remove({ id: id }))
})
