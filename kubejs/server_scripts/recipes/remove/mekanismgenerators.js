// priority: 100
// ============================================================================
// mekanismgenerators — Recipe Removals
// ============================================================================

ServerEvents.recipes(e => {
    const REMOVE_IDS = [
        'mekanismgenerators:generator/advanced_solar',
        'mekanismgenerators:generator/bio',
        'mekanismgenerators:generator/gas_burning',
        'mekanismgenerators:generator/heat',
        'mekanismgenerators:generator/solar',
        'mekanismgenerators:generator/wind',
        'mekanismgenerators:solar_panel',
        'mekanismgenerators:turbine/blade',
    ]

    REMOVE_IDS.forEach(id => e.remove({ id: id }))
})
