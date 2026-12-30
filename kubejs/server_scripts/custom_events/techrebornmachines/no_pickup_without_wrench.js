// Tech Reborn does not have IC2's classic feature of dropping a machine frame when picking up without a wrench
// This script solves the problem
// When the machines are mined with anything, they will drop their respective machine block
// Remove this file if you wanna restore the default behavior (machines can pe picked up with anything)
const TECHREBORN_MACHINE_DROPS = {
    'techreborn:basic_machine_frame': [
        'techreborn:alloy_smelter',
        'techreborn:compressor',
        'techreborn:extractor',
        'techreborn:grinder',
        'techreborn:rolling_machine',
        'techreborn:solid_canning_machine',
        'techreborn:solid_fuel_generator',
        'techreborn:wire_mill',
        'techreborn:chemical_reactor',
        'techreborn:recycler',
        'techreborn:vacuum_freezer',
        'techreborn:basic_solar_panel',
        'techreborn:advanced_solar_panel',
        'techreborn:industrial_solar_panel',
        'techreborn:diesel_generator',
        'techreborn:plasma_generator',
        'techreborn:gas_turbine',
        'techreborn:dragon_egg_syphon'
    ],
    'techreborn:advanced_machine_frame': [
        'techreborn:assembly_machine',
        'techreborn:fishing_station',
        'techreborn:greenhouse_controller',
        'techreborn:implosion_compressor',
        'techreborn:industrial_blast_furnace',
        'techreborn:industrial_centrifuge',
        'techreborn:industrial_electrolyzer',
        'techreborn:industrial_grinder',
        'techreborn:industrial_sawmill',
        'techreborn:ultimate_solar_panel',
        'techreborn:quantum_solar_panel'
    ],
    'techreborn:industrial_machine_frame': [
        'techreborn:chunk_loader',
        'techreborn:distillation_tower',
        'techreborn:fluid_replicator',
        'techreborn:matter_fabricator',
    ],
    'techreborn:advanced_machine_casing': [
        'techreborn:lightning_rod',
        'techreborn:fusion_control_computer'
    ]
}

LootJS.lootTables(e => {
    Object.keys(TECHREBORN_MACHINE_DROPS).forEach(dropId => {
        TECHREBORN_MACHINE_DROPS[dropId].forEach(machineId => {
            e.getBlockTable(machineId).clear().createPool(pool => {
                pool.addEntry(dropId)
            })
        })
    })
})