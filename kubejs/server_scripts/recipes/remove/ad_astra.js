// priority: 100
// ============================================================================
// ad_astra — Recipe Removals
// ============================================================================

ServerEvents.recipes(e => {
    const REMOVE_FILTERS = [
        { type: 'ad_astra:cryo_freezing', not: { mod: 'decursio_companion' } },
        { type: 'ad_astra:compressing', not: { mod: 'decursio_companion' } }
    ]

    const REMOVE_REGEX_IDS = [
        /^ad_astra:(calorite|desh|ostrum)_engine$/,
        /^ad_astra:(calorite|desh|ostrum|steel)_ingot$/
    ]

    const REMOVE_IDS = [
        'ad_astra:alloying/steel_ingot_from_alloying_iron_ingot_and_barrier',
        'ad_astra:blasting/cheese_from_blasting_moon_cheese_ore',
        'ad_astra:blasting/copper_ingot_from_blasting_glacio_copper_ore',
        'ad_astra:cryo_freezer',
        'ad_astra:etrionic_capacitor',
        'ad_astra:gas_tank',
        'ad_astra:gravity_normalizer',
        'ad_astra:jet_suit',
        'ad_astra:jet_suit_boots',
        'ad_astra:jet_suit_helmet',
        'ad_astra:jet_suit_pants',
        'ad_astra:large_gas_tank',
        'ad_astra:nasa_workbench',
        'ad_astra:netherite_space_boots',
        'ad_astra:netherite_space_helmet',
        'ad_astra:netherite_space_pants',
        'ad_astra:netherite_space_suit',
        'ad_astra:oxygen_distributor',
        'ad_astra:oxygen_loading/oxygen_from_oxygen_loading_oxygen',
        'ad_astra:oxygen_loading/oxygen_from_oxygen_loading_water',
        'ad_astra:refining/fuel_from_refining_oil',
        'ad_astra:smelting/cheese_from_smelting_moon_cheese_ore',
        'ad_astra:smelting/copper_ingot_from_smelting_glacio_copper_ore',
        'ad_astra:space_boots',
        'ad_astra:space_helmet',
        'ad_astra:space_pants',
        'ad_astra:space_suit',
        'ad_astra:steel_block',
        'ad_astra:steel_rod',
        'natures_delight:cooking/cheese',
        'natures_delight:cooking/cheese_from_milk_bottles'
    ]

    REMOVE_FILTERS.forEach(f => e.remove(f))
    REMOVE_REGEX_IDS.forEach(rx => e.remove({ id: rx }))
    REMOVE_IDS.forEach(id => e.remove({ id: id }))
})

// ============================================================================
// Existing hand-written removals (preserved)
// ============================================================================
ServerEvents.recipes(e => {
    e.remove([
        { mod: 'ad_astra', output: 'ad_astra:energizer' },
        { mod: 'ad_astra', output: 'ad_astra:steel_cable' },
        { mod: 'ad_astra', output: 'ad_astra:desh_cable' },
        { mod: 'ad_astra', output: 'ad_astra:desh_fluid_pipe' },
        { mod: 'ad_astra', output: 'ad_astra:ostrum_fluid_pipe' },
        { mod: 'ad_astra', output: 'ad_astra:cable_duct' },
        { mod: 'ad_astra', output: 'ad_astra:fluid_pipe_duct' },
        { mod: 'ad_astra', output: 'ad_astra:coal_generator' },
        { mod: 'ad_astra', output: 'ad_astra:compressor' },
        { mod: 'ad_astra', output: 'ad_astra:etrionic_blast_furnace' },
        { mod: 'ad_astra', output: 'ad_astra:fuel_refinery' },
        { mod: 'ad_astra', output: 'ad_astra:oxygen_loader' },
        { mod: 'ad_astra', output: 'ad_astra:solar_panel' },
        { mod: 'ad_astra', output: 'ad_astra:water_pump' }
    ])
})
