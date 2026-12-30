// priority: 100
// ============================================================================
// eternal_starlight — Recipe Removals
// ============================================================================

ServerEvents.recipes(e => {
    const REMOVE_FILTERS = [
        {"type":"eternal_starlight:drying","not":{"mod":"decursio_companion"}},
    ]

    const REMOVE_REGEX_IDS = [
        /^eternal_starlight:(black|blue|brown|cyan|gray|green|lime|magenta|orange|pink|purple|red|white|yellow)_bed$/,
    ]

    const REMOVE_IDS = [
        'eternal_starlight:blast_furnace_from_cinder_brick',
        'eternal_starlight:light_blue_bed',
        'eternal_starlight:light_gray_bed',
        'eternal_starlight:shears_from_deepsilver_ingot',
        'eternal_starlight:shield_from_deepsilver_ingot',
    ]

    REMOVE_FILTERS.forEach(f => e.remove(f))
    REMOVE_REGEX_IDS.forEach(rx => e.remove({ id: rx }))
    REMOVE_IDS.forEach(id => e.remove({ id: id }))
})
