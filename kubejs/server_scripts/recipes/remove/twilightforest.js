// priority: 100
// ============================================================================
// twilightforest — Recipe Removals
// ============================================================================

ServerEvents.recipes(e => {
    const REMOVE_FILTERS = [
        {"type":"twilightforest:drying","not":{"mod":"decursio_companion"}},
    ]

    const REMOVE_REGEX_IDS = [
        /^twilightforest:wood\/(acacia|bamboo|birch|canopy|cherry|crimson|dark|jungle|mangrove|mining|oak|sorting|spruce|time|transformation|vangrove|warped)_drying_rack$/,
        /^twilightforest:wood\/(canopy|dark|mangrove|mining|sorting|time|transformation)_chest2$/,
        /^twilightforest:wood\/(canopy|dark|mangrove|mining|sorting|time|transformation)_trapped_chest$/,
    ]

    const REMOVE_IDS = [
        'twilightforest:copper_ingot_to_nuggets',
        'twilightforest:copper_nuggets_to_ingot',
        'twilightforest:wood/dark_oak_drying_rack',
        'twilightforest:wood/twilight_oak_chest2',
        'twilightforest:wood/twilight_oak_drying_rack',
        'twilightforest:wood/twilight_oak_trapped_chest',
    ]

    REMOVE_FILTERS.forEach(f => e.remove(f))
    REMOVE_REGEX_IDS.forEach(rx => e.remove({ id: rx }))
    REMOVE_IDS.forEach(id => e.remove({ id: id }))
})
