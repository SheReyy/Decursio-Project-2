// priority: 100
// ============================================================================
// launchers_and_arrows — Recipe Removals
// ============================================================================

ServerEvents.recipes(e => {
    const REMOVE_IDS = [
        'launchers_and_arrows:long_bow',
    ]

    REMOVE_IDS.forEach(id => e.remove({ id: id }))
})
