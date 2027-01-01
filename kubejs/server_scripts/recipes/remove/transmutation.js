// priority: 100
// ============================================================================
// transmutation — Recipe Removals
// ============================================================================

ServerEvents.recipes(e => {
    const REMOVE_IDS = [
        'transmutation:netherquartz_dust',
        'transmutation:blazing_dust',
        'transmutation:charcoal_from_charcoal_ingot',
        'transmutation:charcoal_ingot',
        'transmutation:coal_from_coal_ingot',
        'transmutation:coal_ingot',
        'transmutation:grinding/blaze_powder',
        'transmutation:grinding/netherrack_dust',
        'transmutation:grinding/quartz_dust',
        'transmutation:grinding/quartz_dust_from_quartz_block',
        'transmutation:mortar_and_pestle',
        'transmutation:philosophers_stone',
        'transmutation:transmutation/coal_ingot_to_copper',
        'transmutation:transmutation_table',
    ]

    REMOVE_IDS.forEach(id => e.remove({ id: id }))
})
