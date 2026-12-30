// priority: 100
// ============================================================================
// integrateddynamics — Recipe Removals
// ============================================================================

ServerEvents.recipes(e => {
    const REMOVE_FILTERS = [
        {"type":"integrateddynamics:squeezer","not":{"mod":"decursio_companion"}},
        {"type":"integrateddynamics:drying_basin","not":{"mod":"decursio_companion"}},
        {"type":"integrateddynamics:mechanical_drying_basin","not":{"mod":"decursio_companion"}},
    ]

    const REMOVE_IDS = [
        'integrateddynamics:crafting/coal_generator',
        'integrateddynamics:crafting/drying_basin',
        'integrateddynamics:crafting/energy_battery',
        'integrateddynamics:crafting/mechanical_drying_basin',
        'integrateddynamics:crafting/mechanical_squeezer',
        'integrateddynamics:crafting/squeezer',
        'integrateddynamics:mechanical_squeezer/convenience/minecraft_lava',
        'integrateddynamics:mechanical_squeezer/convenience/minecraft_lava_magma_cream',
        'integrateddynamics:mechanical_squeezer/convenience/minecraft_lava_netherrack',
    ]

    REMOVE_FILTERS.forEach(f => e.remove(f))
    REMOVE_IDS.forEach(id => e.remove({ id: id }))
})

// ============================================================================
// Existing hand-written removals (preserved)
// ============================================================================
ServerEvents.recipes(e => {
    e.remove({ id: /integrateddynamics:drying_basin\/convenience\/.*/ })
    e.remove({ id: /integrateddynamics:mechanical_drying_basin\/convenience\/.*/ })
    e.remove({
        id: /integrateddynamics:squeezer\/ore\/.*/, not: [
            { id: 'integrateddynamics:squeezer/ore/flint' },
            { id: 'integrateddynamics:squeezer/ore/cobbblestone' },
            { id: 'integrateddynamics:squeezer/ore/cracked_stone_bricks' },
            { id: 'integrateddynamics:squeezer/ore/gravel' },
            { id: 'integrateddynamics:squeezer/ore/gravel_nether' },
            { id: 'integrateddynamics:squeezer/ore/magma_cream' },
            { id: 'integrateddynamics:squeezer/ore/red_sand' },
            { id: 'integrateddynamics:squeezer/ore/sand' },
        ]
    })
    e.remove({
        id: /integrateddynamics:mechanical_squeezer\/ore\/.*/, not: [
            { id: 'integrateddynamics:mechanical_squeezer/ore/flint' },
            { id: 'integrateddynamics:mechanical_squeezer/ore/cobbblestone' },
            { id: 'integrateddynamics:mechanical_squeezer/ore/cracked_stone_bricks' },
            { id: 'integrateddynamics:mechanical_squeezer/ore/gravel' },
            { id: 'integrateddynamics:mechanical_squeezer/ore/gravel_nether' },
            { id: 'integrateddynamics:mechanical_squeezer/ore/magma_cream' },
            { id: 'integrateddynamics:mechanical_squeezer/ore/red_sand' },
            { id: 'integrateddynamics:mechanical_squeezer/ore/sand' },
        ]
    })
})
