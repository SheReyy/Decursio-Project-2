// priority: 100
// ============================================================================
// pneumaticcraft — Recipe Removals
// ============================================================================

ServerEvents.recipes(e => {
    const REMOVE_IDS = [
        'pneumaticcraft:copper_ingot_from_nugget',
    ]

    REMOVE_IDS.forEach(id => e.remove({ id: id }))
})
