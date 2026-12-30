// priority: 100
// ============================================================================
// astikorcartsredux — Recipe Removals
// ============================================================================

ServerEvents.recipes(e => {
    const REMOVE_REGEX_IDS = [
        /^astikorcartsredux:(acacia|bamboo|birch|cherry|crimson|jungle|mangrove|oak|spruce|warped)_reaper$/,
    ]

    const REMOVE_IDS = [
        'astikorcartsredux:cherry_seed_drill',
        'astikorcartsredux:dark_oak_reaper',
        'astikorcartsredux:wheel',
    ]

    REMOVE_REGEX_IDS.forEach(rx => e.remove({ id: rx }))
    REMOVE_IDS.forEach(id => e.remove({ id: id }))
})
