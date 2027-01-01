// priority: 100
// ============================================================================
// launchers_and_arrows — Recipe Removals
// ============================================================================

ServerEvents.recipes(e => {
    const REMOVE_IDS = [
        'launchers_and_arrows:long_bow',
        'launchers_and_arrows:multishot_bow',
        'launchers_and_arrows:rapid_bow',
        'launchers_and_arrows:slingshot'
    ]

    REMOVE_IDS.forEach(id => e.remove({ id: id }))
})
