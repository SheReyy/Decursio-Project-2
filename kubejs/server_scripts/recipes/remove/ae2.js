// priority: 100
// ============================================================================
// ae2 — Recipe Removals
// ============================================================================

ServerEvents.recipes(e => {
    const REMOVE_IDS = [
        'ae2:network/blocks/cell_workbench',
        'ae2:network/blocks/controller',
        'ae2:network/blocks/crystal_processing_charger',
        'ae2:network/blocks/crystal_processing_growth_accelerator',
        'ae2:network/blocks/energy_energy_acceptor',
        'ae2:network/blocks/energy_vibration_chamber',
        'ae2:network/blocks/inscribers',
        'ae2:network/blocks/interfaces_interface',
        'ae2:network/blocks/io_condenser',
        'ae2:network/blocks/pattern_providers_interface',
        'ae2:network/blocks/quantum_ring',
        'ae2:network/blocks/spatial_anchor',
        'ae2:network/blocks/spatial_io_port',
        'ae2:network/blocks/storage_chest',
        'ae2:network/blocks/storage_drive',
        'ae2:network/crafting/cpu_crafting_unit',
        'ae2:network/crafting/molecular_assembler',
        'ae2:network/crystal_resonance_generator',
        'ae2:network/wireless_access_point',
        'oritech:grinder/pearl_enderic',
        'oritech:pulverizer/pearl_enderic'
    ]

    REMOVE_IDS.forEach(id => e.remove({ id: id }))
})
