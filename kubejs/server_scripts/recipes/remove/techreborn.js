// priority: 100
// ============================================================================
// techreborn — Recipe Removals
// ============================================================================

ServerEvents.recipes(e => {
    const REMOVE_FILTERS = [
        {"type":"techreborn:semi_fluid_generator","not":{"mod":"decursio_companion"}},
    ]

    const REMOVE_REGEX_IDS = [
        /^techreborn:crafting_table\/armor\/(peridot|quantum|ruby|sapphire|silver|steel)_chestplate$/,
        /^techreborn:crafting_table\/armor\/(peridot|ruby|sapphire|silver|steel)_boots$/,
        /^techreborn:crafting_table\/armor\/(peridot|ruby|sapphire|silver|steel)_helmet$/,
        /^techreborn:crafting_table\/armor\/(peridot|ruby|sapphire|silver|steel)_leggings$/,
        /^techreborn:crafting_table\/ingot\/(aluminum|brass|bronze|chrome|electrum|lead|nickel|silver|steel|tungstensteel)_ingot_from_nugget$/,
        /^techreborn:crafting_table\/solar_panel\/(advanced|basic|industrial|quantum|ultimate)_solar_panel$/,
        /^techreborn:crafting_table\/solar_panel\/(advanced|industrial|ultimate)_solar_panel_alt$/,
        /^techreborn:crafting_table\/storage_block\/(aluminum|brass|bronze|electrum|lead|nickel|silver|steel|tin)_storage_block$/,
        /^techreborn:grinder\/(galena|pyrite|sodalite|sphalerite)_dust$/,
        /^techreborn:industrial_grinder\/(peridot|ruby|sapphire)_dust_from_axe_with_mercury$/,
        /^techreborn:industrial_grinder\/(peridot|ruby|sapphire)_dust_from_boots_with_mercury$/,
        /^techreborn:industrial_grinder\/(peridot|ruby|sapphire)_dust_from_boots_with_water$/,
        /^techreborn:industrial_grinder\/(peridot|ruby|sapphire)_dust_from_chestplate_with_mercury$/,
        /^techreborn:industrial_grinder\/(peridot|ruby|sapphire)_dust_from_chestplate_with_water$/,
        /^techreborn:industrial_grinder\/(peridot|ruby|sapphire)_dust_from_helmet_with_mercury$/,
        /^techreborn:industrial_grinder\/(peridot|ruby|sapphire)_dust_from_helmet_with_water$/,
        /^techreborn:industrial_grinder\/(peridot|ruby|sapphire)_dust_from_hoe_with_mercury$/,
        /^techreborn:industrial_grinder\/(peridot|ruby|sapphire)_dust_from_leggings_with_mercury$/,
        /^techreborn:industrial_grinder\/(peridot|ruby|sapphire)_dust_from_leggings_with_water$/,
        /^techreborn:industrial_grinder\/(peridot|ruby|sapphire)_dust_from_pickaxe_with_mercury$/,
        /^techreborn:industrial_grinder\/(peridot|ruby|sapphire)_dust_from_sword_with_mercury$/,
    ]

    const REMOVE_IDS = [
        'mekanism:rotary/hydrogen',
        'techreborn:assembling_machine/lithium_ion_battery',
        'techreborn:blast_furnace/refined_iron_ingot_from_pyrite_ore',
        'techreborn:blast_furnace/silver_ingot_from_boots',
        'techreborn:blast_furnace/silver_ingot_from_chestplate',
        'techreborn:blast_furnace/silver_ingot_from_helmet',
        'techreborn:blast_furnace/silver_ingot_from_leggings',
        'techreborn:blasting/platinum_ingot_from_c_ores/sheldonite',
        'techreborn:blasting/refined_iron_ingot_from_iron_ingot',
        'techreborn:centrifuge/carbon_methane_from_log',
        'techreborn:centrifuge/deuterium_cell',
        'techreborn:centrifuge/hydrogen_cell',
        'techreborn:centrifuge/sap',
        'techreborn:chemical_reactor/nitro_diesel',
        'techreborn:chemical_reactor/nitrofuel',
        'techreborn:chemical_reactor/nitrogen_dioxide',
        'techreborn:chemical_reactor/sodium_sulfide',
        'techreborn:chemical_reactor/sulfuric_acid',
        'techreborn:chemical_reactor/synthetic_redstone_crystal',
        'techreborn:compressor/compressed_plantball',
        'techreborn:compressor/compressed_plantball_2',
        'techreborn:compressor/compressed_plantball_from_melon',
        'techreborn:crafting_table/ingot/refined_iron_ingot_from_nugget',
        'techreborn:crafting_table/machine/alloy_smelter',
        'techreborn:crafting_table/machine/chunk_loader',
        'techreborn:crafting_table/machine/ev_transformer',
        'techreborn:crafting_table/machine/gas_turbine',
        'techreborn:crafting_table/machine/gas_turbine_alt',
        'techreborn:crafting_table/machine/iron_alloy_furnace',
        'techreborn:crafting_table/machine/resin_basin',
        'techreborn:crafting_table/machine/semi_fluid_generator',
        'techreborn:crafting_table/machine/semi_fluid_generator_alt',
        'techreborn:crafting_table/machine/thermal_generator',
        'techreborn:crafting_table/machine/water_mill',
        'techreborn:crafting_table/machine/wind_mill',
        'techreborn:crafting_table/machine/wind_mill_alt',
        'techreborn:crafting_table/parts/helium_coolant_cell_60k',
        'techreborn:crafting_table/parts/iridium_neutron_reflector',
        'techreborn:crafting_table/storage_block/raw_raw_lead_storage_block',
        'techreborn:crafting_table/storage_block/raw_raw_silver_storage_block',
        'techreborn:crafting_table/storage_block/raw_raw_tin_storage_block',
        'techreborn:crafting_table/tool/omni_tool',
        'techreborn:crafting_table/uu_matter/ore/deepslate_iridium_ore',
        'techreborn:crafting_table/uu_matter/ore/iridium_ore',
        'techreborn:diesel_generator/diesel',
        'techreborn:diesel_generator/nitro_diesel',
        'techreborn:diesel_generator/nitrocoal_fuel',
        'techreborn:diesel_generator/nitrofuel',
        'techreborn:distillation_tower/cell',
        'techreborn:extractor/rubber_from_log',
        'techreborn:extractor/rubber_from_rubber_sapling',
        'techreborn:extractor/rubber_from_sap',
        'techreborn:extractor/rubber_from_slime_ball',
        'techreborn:fusion_reactor/cell',
        'techreborn:fusion_reactor/cell_2',
        'techreborn:fusion_reactor/iridium_ore',
        'techreborn:gas_generator/hydrogen',
        'techreborn:gas_generator/methane',
        'techreborn:grinder/certus_quartz_dust',
        'techreborn:grinder/certus_quartz_dust_2',
        'techreborn:industrial_electrolyzer/cell',
        'techreborn:industrial_electrolyzer/cell_16',
        'techreborn:industrial_electrolyzer/cell_18',
        'techreborn:industrial_electrolyzer/cell_6',
        'techreborn:industrial_electrolyzer/cell_9',
        'techreborn:industrial_grinder/certus_quartz_crystal_from_certus_quartz_ore_with_water',
        'techreborn:industrial_grinder/galena_dust_from_galena_ore_with_mercury',
        'techreborn:industrial_grinder/galena_dust_from_galena_ore_with_water',
        'techreborn:industrial_grinder/platinum_dust_from_sheldonite_ore_with_mercury',
        'techreborn:industrial_grinder/platinum_dust_from_sheldonite_ore_with_water',
        'techreborn:industrial_grinder/pyrite_dust_from_pyrite_ore_with_water',
        'techreborn:industrial_grinder/raw_iridium_from_iridium_ore_with_mercury',
        'techreborn:industrial_grinder/raw_iridium_from_iridium_ore_with_sodium_persulfate',
        'techreborn:industrial_grinder/raw_iridium_from_iridium_ore_with_water',
        'techreborn:industrial_grinder/sodalite_dust_from_sodalite_ore_with_water',
        'techreborn:industrial_grinder/sphalerite_dust_from_sphalerite_ore_with_sodium_persulfate',
        'techreborn:industrial_grinder/sphalerite_dust_from_sphalerite_ore_with_water',
        'techreborn:semi_fluid_generator/biofuel',
        'techreborn:smelting/platinum_ingot_from_c_ores/sheldonite',
        'techreborn:smelting/refined_iron_ingot_from_iron_ingot',
        'techreborn:smelting/rubber',
        'techreborn:solid_canning_machine/cell',
        'techreborn:solid_canning_machine/helium_coolant_cell_60k',
    ]

    REMOVE_FILTERS.forEach(f => e.remove(f))
    REMOVE_REGEX_IDS.forEach(rx => e.remove({ id: rx }))
    REMOVE_IDS.forEach(id => e.remove({ id: id }))
})

// ============================================================================
// Existing hand-written removals (preserved)
// ============================================================================
ServerEvents.recipes(e => {
    e.remove({
        mod: 'techreborn', output: /techreborn:.*_storage_block_.*/, not: [
            { id: 'techreborn:iridium_reinforced_stone_storage_block_stairs' },
            { id: 'techreborn:iridium_reinforced_stone_storage_block_slab' },
            { id: 'techreborn:iridium_reinforced_stone_storage_block_wall' }
        ]
    })
})
