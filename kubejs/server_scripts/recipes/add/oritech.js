// ============================================================================
// oritech — Recipes (Ported from KubeJS Studio)
// ============================================================================

ServerEvents.recipes(e => {
    const SHAPED_RECIPES = [
      {
        id: 'shaped/fuel_generator_block',
        output: 'oritech:fuel_generator_block',
        pattern: ['ABA', 'ACA', 'DDD'],
        key: {
          A: '#c:ingots/desh',
          B: 'oritech:flux_gate',
          C: 'techreborn:diesel_generator',
          D: 'oritech:carbon_plating_block'
        }
      },
      {
        id: 'shaped/steam_engine_block',
        output: 'oritech:steam_engine_block',
        pattern: ['AAA', 'ABA', 'CDC'],
        key: {
          A: '#c:ingots/electrum',
          B: 'oritech:magnetic_coil',
          C: '#c:ingots/desh',
          D: 'techreborn:solid_fuel_generator'
        }
      },
      {
        id: 'shaped/foundry_block',
        output: 'oritech:foundry_block',
        pattern: ['AAA', 'BCD', 'EFE'],
        key: {
          A: '#c:ingots/desh',
          B: '#c:circuits/ultimate',
          C: '#oritech:plating',
          D: 'mekanism:laser',
          E: '#c:ingots/electrum',
          F: 'oritech:motor'
        }
      },
      {
        id: 'shaped/machine_plating_block',
        output: Item.of('oritech:machine_plating_block', 2),
        pattern: ['ABA', 'BCB', 'ABA'],
        key: {
          A: '#c:ingots/constantan',
          B: '#c:plates/advanced_alloy',
          C: '#c:ingots/tungstensteel'
        }
      },
      {
        id: 'shaped/nickel_plating_block',
        output: Item.of('oritech:nickel_plating_block', 2),
        pattern: ['ABA', 'BCB', 'ABA'],
        key: {
          A: '#c:ingots/electrum',
          B: '#c:plates/advanced_alloy',
          C: 'emendatusenigmatica:tungstensteel_ingot'
        }
      },
      {
        id: 'shaped/iron_plating_block',
        output: Item.of('oritech:iron_plating_block', 2),
        pattern: ['ABA', 'BCB', 'ABA'],
        key: {
          A: '#c:ingots/invar',
          B: '#c:plates/advanced_alloy',
          C: '#c:ingots/tungstensteel'
        }
      },
      {
        id: 'shaped/jetpack',
        output: 'oritech:jetpack',
        pattern: ['ABA', 'ACA', 'D D'],
        key: {
          A: '#c:ingots/refined_iron',
          B: 'techreborn:advanced_circuit',
          C: 'techreborn:low_voltage_su',
          D: '#c:dusts/glowstone'
        }
      },
      {
        id: 'shaped/exo_boots',
        output: 'oritech:exo_boots',
        pattern: ['A A', 'B B'],
        key: { A: '#c:plates/carbon', B: 'techreborn:rubber' }
      },
      {
        id: 'shaped/assembler_block',
        output: 'oritech:assembler_block',
        pattern: ['AAA', 'BCB', 'DED'],
        key: {
          A: '#c:ingots/desh',
          B: 'techreborn:auto_crafting_table',
          C: '#c:ingots/adamant',
          D: 'oritech:motor',
          E: '#oritech:plating'
        }
      },
      {
        id: 'shaped/fragment_forge_block',
        output: 'oritech:fragment_forge_block',
        pattern: ['AAA', 'BCB', 'DED'],
        key: {
          A: '#c:ingots/desh',
          B: '#c:plates/plastic',
          C: 'oritech:flux_gate',
          D: 'oritech:motor',
          E: 'oritech:carbon_plating_block'
        }
      },
      {
        id: 'shaped/centrifuge_block',
        output: 'oritech:centrifuge_block',
        pattern: ['AAA', 'BCB', 'DED'],
        key: {
          A: '#c:ingots/desh',
          B: 'oritech:motor',
          C: '#oritech:plating',
          D: 'oritech:processing_unit',
          E: 'techreborn:industrial_centrifuge'
        }
      },
      {
        id: 'shaped/machine_core_1',
        output: 'oritech:machine_core_1',
        pattern: ['ABA', 'BCB', 'ABA'],
        key: {
          A: '#minecraft:planks',
          B: '#c:glass',
          C: 'mekanism:energy_tablet'
        }
      },
      {
        id: 'shaped/machine_core_2',
        output: 'oritech:machine_core_2',
        pattern: ['ABA', 'BCB', 'ABA'],
        key: {
          A: '#c:ingots/adamant',
          B: '#c:glass',
          C: 'mekanism:energy_tablet'
        }
      },
      {
        id: 'shaped/machine_core_3',
        output: 'oritech:machine_core_3',
        pattern: ['ABA', 'BCB', 'ABA'],
        key: {
          A: '#c:ingots/adamant',
          B: '#c:carbon_fibre',
          C: 'mekanism:energy_tablet'
        }
      },
      {
        id: 'shaped/machine_core_4',
        output: 'oritech:machine_core_4',
        pattern: ['ABA', 'BCB', 'ABA'],
        key: {
          A: '#c:ingots/adamant',
          B: 'oritech:enderic_compound',
          C: 'mekanism:energy_tablet'
        }
      },
      {
        id: 'shaped/machine_core_5',
        output: 'oritech:machine_core_5',
        pattern: ['ABA', 'BCB', 'ABA'],
        key: {
          A: '#c:ingots/adamant',
          B: 'oritech:advanced_computing_engine',
          C: 'mekanism:energy_tablet'
        }
      },
      {
        id: 'shaped/machine_core_6',
        output: 'oritech:machine_core_6',
        pattern: ['ABA', 'BCB', 'ABA'],
        key: {
          A: '#c:ingots/duratium',
          B: 'oritech:dubios_container',
          C: 'mekanism:energy_tablet'
        }
      },
      {
        id: 'shaped/metal_beam_block',
        output: Item.of('oritech:metal_beam_block', 6),
        pattern: ['ABA', 'ABA', 'CBC'],
        key: { A: '#c:ingots/steel', B: '#c:carbon_fibre', C: '#c:ingots/desh' }
      },
      {
        id: 'shaped/machine_core_7',
        output: 'oritech:machine_core_7',
        pattern: ['ABA', 'BCB', 'ABA'],
        key: {
          A: 'oritech:prometheum_ingot',
          B: 'oritech:superconductor',
          C: 'mekanism:energy_tablet'
        }
      },
      {
        id: 'shaped/small_tank_block',
        output: 'oritech:small_tank_block',
        pattern: ['AAA', 'BCB', 'AAA'],
        key: {
          A: '#c:ingots/desh',
          B: 'oritech:fluid_pipe',
          C: '#c:glass_blocks'
        }
      },
      {
        id: 'shaped/refinery_module_block',
        output: 'oritech:refinery_module_block',
        pattern: ['AAB', 'ACB', 'DED'],
        key: {
          A: '#c:glass',
          B: '#c:ingots/energite',
          C: 'oritech:metal_beam_block',
          D: '#c:silicon',
          E: 'oritech:small_tank_block'
        }
      },
      {
        id: 'shaped/laser_arm_block',
        output: 'oritech:laser_arm_block',
        pattern: ['ABA', 'CDC', 'EFE'],
        key: {
          A: '#c:carbon_fibre',
          B: 'oritech:enderic_lens',
          C: 'oritech:processing_unit',
          D: '#oritech:plating',
          E: '#c:ingots/desh',
          F: 'oritech:motor'
        }
      },
      {
        id: 'shaped/refinery_block',
        output: 'oritech:refinery_block',
        pattern: ['AAA', 'BCB', 'DDD'],
        key: {
          A: '#c:ingots/energite',
          B: 'oritech:motor',
          C: '#oritech:plating',
          D: 'oritech:refinery_module_block'
        }
      },
      {
        id: 'shaped/reactor_wall',
        output: Item.of('oritech:reactor_wall', 4),
        pattern: ['ABA', 'BCB', 'ABA'],
        key: { A: '#c:ingots/lead', B: '#oritech:plating', C: '#c:ingots/nickel' }
      },
      {
        id: 'shaped/augment_application_block',
        output: 'oritech:augment_application_block',
        pattern: ['ABA', 'CDC', 'CEC'],
        key: {
          A: 'oritech:processing_unit',
          B: 'oritech:advanced_computing_engine',
          C: '#c:ingots/desh',
          D: 'oritech:carbon_plating_block',
          E: 'oritech:flux_gate'
        }
      },
      {
        id: 'shaped/bio_generator_block',
        output: 'oritech:bio_generator_block',
        pattern: ['AAA', 'BCB', 'DED'],
        key: {
          A: '#c:ingots/electrum',
          B: '#c:ingots/desh',
          C: '#c:chests/wooden',
          D: 'oritech:magnetic_coil',
          E: 'techreborn:solid_fuel_generator'
        }
      },
      {
        id: 'shaped/lava_generator_block',
        output: 'oritech:lava_generator_block',
        pattern: ['AAA', 'BCB', 'DED'],
        key: {
          A: '#c:ingots/electrum',
          B: '#c:ingots/desh',
          C: 'oritech:small_tank_block',
          D: 'oritech:magnetic_coil',
          E: 'techreborn:solid_fuel_generator'
        }
      },
      {
        id: 'shaped/steam_boiler_addon',
        output: 'oritech:steam_boiler_addon',
        pattern: ['AAA', 'ABA', 'CDC'],
        key: {
          A: '#c:ingots/desh',
          B: 'oritech:fluid_pipe',
          C: '#c:ingots/adamant',
          D: 'ae2:silicon'
        }
      },
      {
        id: 'shaped/drone_port_block',
        output: 'oritech:drone_port_block',
        pattern: ['ABA', 'CDC', 'EEE'],
        key: {
          A: '#c:ingots/desh',
          B: 'ad_astra:launch_pad',
          C: 'oritech:advanced_computing_engine',
          D: 'oritech:superconductor',
          E: '#oritech:plating'
        }
      },
      {
        id: 'shaped/machine_extender',
        output: 'oritech:machine_extender',
        pattern: ['ABA', 'BCB', 'ABA'],
        key: {
          A: '#c:ingots/desh',
          B: 'oritech:machine_core_2',
          C: '#c:ingots/duratium'
        }
      },
      {
        id: 'shaped/particle_collector_block',
        output: 'oritech:particle_collector_block',
        pattern: ['AAA', 'BCB', 'DDD'],
        key: {
          A: 'oritech:superconductor',
          B: 'oritech:heisenberg_compensator',
          C: 'techreborn:quantum_solar_panel',
          D: 'oritech:carbon_plating_block'
        }
      },
      {
        id: 'shaped/unstable_container',
        output: 'oritech:unstable_container',
        pattern: ['ABA', 'CDC', 'ABA'],
        key: {
          A: '#c:ingots/duratium',
          B: 'oritech:super_ai_chip',
          C: 'oritech:flux_gate',
          D: 'oritech:large_storage_block'
        }
      },
      {
        id: 'shaped/transparent_item_pipe',
        output: Item.of('oritech:transparent_item_pipe', 6),
        pattern: ['AAA', 'BCB', 'AAA'],
        key: {
          A: '#c:ingots/adamant',
          B: '#c:glass_blocks',
          C: '#c:ingots/nickel'
        }
      },
      {
        id: 'shaped/item_pipe',
        output: Item.of('oritech:item_pipe', 6),
        pattern: ['AAA', 'BBB', 'AAA'],
        key: { A: '#c:ingots/adamant', B: '#c:ingots/nickel' }
      },
      {
        id: 'shaped/fluid_pipe_3',
        output: Item.of('oritech:fluid_pipe', 6),
        pattern: ['AAA', 'BBB', 'AAA'],
        key: { A: '#c:ingots/adamant', B: '#c:silicon' }
      },
      {
        id: 'shaped/exo_leggings',
        output: 'oritech:exo_leggings',
        pattern: ['AAA', 'B B', 'C C'],
        key: {
          A: '#c:plates/carbon',
          B: 'immersiveengineering:toolupgrade_skyhook_slope',
          C: 'techreborn:rubber'
        }
      },
      {
        id: 'shaped/exo_chestplate',
        output: 'oritech:exo_chestplate',
        pattern: ['A A', 'BCB', 'BDB'],
        key: {
          A: 'techreborn:rubber',
          B: '#c:plates/carbon',
          C: 'techreborn:lithium_ion_batpack',
          D: 'techreborn:energy_crystal'
        }
      },
      {
        id: 'shaped/exo_helmet',
        output: 'oritech:exo_helmet',
        pattern: ['AAA', 'B B'],
        key: { A: '#c:plates/carbon', B: 'astralsorcery:glass_lens' }
      },
      {
        id: 'shaped/exo_jetpack',
        output: 'oritech:exo_jetpack',
        pattern: ['ABA', 'CDC', 'AEA'],
        key: {
          A: '#c:plates/carbon',
          B: 'oritech:exo_chestplate',
          C: 'techreborn:energy_flow_chip',
          D: 'techreborn:lapotron_crystal',
          E: 'oritech:jetpack'
        }
      },
      {
        id: 'shaped/carbon_plating_block',
        output: Item.of('oritech:carbon_plating_block', 2),
        pattern: ['ABA', 'BCB', 'ABA'],
        key: {
          A: 'oritech:reinforced_carbon_sheet',
          B: '#c:plates/advanced_alloy',
          C: '#c:ingots/tungstensteel'
        }
      },
      {
        id: 'shaped/atomic_forge_block',
        output: 'oritech:atomic_forge_block',
        pattern: ['ABA', 'CDC', 'EEE'],
        key: {
          A: 'oritech:flux_gate',
          B: '#c:ingots/duratium',
          C: '#c:plates/plastic',
          D: 'oritech:enderic_compound',
          E: 'oritech:carbon_plating_block'
        }
      },
      {
        id: 'shaped/accelerator_controller',
        output: 'oritech:accelerator_controller',
        pattern: ['AAA', 'BCB', 'DED'],
        key: {
          A: '#c:ingots/duratium',
          B: 'oritech:flux_gate',
          C: 'techreborn:block_placer',
          D: 'oritech:accelerator_motor',
          E: 'oritech:carbon_plating_block'
        }
      },
      {
        id: 'shaped/accelerator_ring',
        output: 'oritech:accelerator_ring',
        pattern: [' A ', 'ABA', 'CDD'],
        key: {
          A: '#c:ingots/steel',
          B: 'oritech:enderic_lens',
          C: 'oritech:superconductor',
          D: 'oritech:industrial_glass_block'
        }
      },
      {
        id: 'shaped/enchantment_catalyst_block',
        output: 'oritech:enchantment_catalyst_block',
        pattern: ['AAA', 'BCB', 'DED'],
        key: {
          A: 'oritech:fluxite',
          B: '#c:ingots/adamant',
          C: 'oritech:super_ai_chip',
          D: 'oritech:carbon_plating_block',
          E: 'enderio:enchanter'
        }
      },
      {
        id: 'shaped/enchanter_block',
        output: 'oritech:enchanter_block',
        pattern: ['ABA', 'CDC', 'EFE'],
        key: {
          A: '#c:ingots/adamant',
          B: 'minecraft:book',
          C: '#c:ingots/energite',
          D: 'oritech:enchantment_catalyst_block',
          E: 'oritech:carbon_plating_block',
          F: '#c:ingots/duratium'
        }
      },
      {
        id: 'shaped/hand_drill',
        output: 'oritech:hand_drill',
        pattern: [' AB', 'ACA', 'DEE'],
        key: {
          A: 'oritech:enderic_compound',
          B: '#c:ingots/adamant',
          C: 'oritech:basic_battery',
          D: 'oritech:motor',
          E: '#c:ingots/steel'
        }
      },
      {
        id: 'shaped/reactor_controller',
        output: 'oritech:reactor_controller',
        pattern: ['AAA', 'BCB', 'ADA'],
        key: {
          A: 'oritech:reactor_wall',
          B: 'mekanism:ultimate_control_circuit',
          C: 'ae2:terminal',
          D: 'oritech:super_ai_chip'
        }
      },
      {
        id: 'shaped/reactor_energy_port',
        output: 'oritech:reactor_energy_port',
        pattern: ['ABA', 'ACA', 'ADA'],
        key: {
          A: 'oritech:reactor_wall',
          B: 'mekanismgenerators:fission_reactor_port',
          C: 'mekanismgenerators:electromagnetic_coil',
          D: 'oritech:energy_pipe'
        }
      },
      {
        id: 'shaped/reactor_redstone_port',
        output: 'oritech:reactor_redstone_port',
        pattern: ['ABA', 'ACA', 'ADA'],
        key: {
          A: 'oritech:reactor_wall',
          B: 'mekanismgenerators:fission_reactor_port',
          C: 'immersiveengineering:rs_engineering',
          D: 'integrateddynamics:cable'
        }
      },
      {
        id: 'shaped/destroyer_block',
        output: 'oritech:destroyer_block',
        pattern: ['ABA', 'ACA', 'DDD'],
        key: {
          A: 'oritech:motor',
          B: 'oritech:laser_arm_block',
          C: 'techreborn:block_breaker',
          D: 'oritech:carbon_plating_block'
        }
      },
      {
        id: 'shaped/placer_block',
        output: 'oritech:placer_block',
        pattern: ['AAA', 'BCB', 'DED'],
        key: {
          A: '#c:ingots/desh',
          B: 'oritech:processing_unit',
          C: 'techreborn:block_placer',
          D: 'oritech:motor',
          E: '#oritech:plating'
        }
      },
      {
        id: 'shaped/machine_frame_block',
        output: Item.of('oritech:machine_frame_block', 16),
        pattern: [' A ', 'BAB', ' A '],
        key: { A: 'minecraft:iron_bars', B: '#c:ingots/desh' }
      },
      {
        id: 'shaped/cooler_block',
        output: 'oritech:cooler_block',
        pattern: ['ABB', 'ACB', 'DED'],
        key: {
          A: '#c:glass',
          B: '#c:ingots/desh',
          C: 'techreborn:vacuum_freezer',
          D: '#oritech:plating',
          E: 'oritech:motor'
        }
      },
      {
        id: 'shaped/small_storage_block',
        output: 'oritech:small_storage_block',
        pattern: ['AAA', 'BCB', 'DDD'],
        key: {
          A: '#c:ingots/desh',
          B: '#c:silicon',
          C: 'oritech:magnetic_coil',
          D: 'oritech:basic_battery'
        }
      },
      {
        id: 'shaped/deep_drill_block',
        output: 'oritech:deep_drill_block',
        pattern: ['ABA', 'CDC', 'EEE'],
        key: {
          A: '#c:ingots/duratium',
          B: 'oritech:overcharged_crystal',
          C: 'oritech:motor',
          D: 'oritech:heisenberg_compensator',
          E: 'oritech:carbon_plating_block'
        }
      },
      {
        id: 'shaped/powered_furnace_block',
        output: 'oritech:powered_furnace_block',
        pattern: ['AAA', 'BCB', 'DED'],
        key: {
          A: '#c:ingots/desh',
          B: 'oritech:magnetic_coil',
          C: 'techreborn:iron_furnace',
          D: '#c:silicon',
          E: '#oritech:plating'
        }
      },
      {
        id: 'shaped/pump_block',
        output: 'oritech:pump_block',
        pattern: ['AAA', 'ABA', 'CDC'],
        key: {
          A: '#c:ingots/desh',
          B: 'oritech:motor',
          C: '#c:silicon',
          D: '#oritech:plating'
        }
      },
      {
        id: 'shaped/charger_block',
        output: 'oritech:charger_block',
        pattern: ['ABA', 'CDC', 'EEE'],
        key: {
          A: '#c:chests/wooden',
          B: 'mekanism:chargepad',
          C: 'oritech:energy_pipe',
          D: 'oritech:processing_unit',
          E: '#oritech:plating'
        }
      },
      {
        id: 'shaped/reactor_heat_pipe',
        output: 'oritech:reactor_heat_pipe',
        pattern: [' A ', 'ABA', ' A '],
        key: { A: '#c:ingots/brass', B: '#c:ingots/electrum' }
      },
      {
        id: 'shaped/reactor_condenser',
        output: 'oritech:reactor_condenser',
        pattern: ['AAA', 'BCB', 'BCB'],
        key: {
          A: 'oritech:reactor_wall',
          B: '#c:glass_blocks',
          C: 'mekanismgenerators:saturating_condenser'
        }
      },
      {
        id: 'shaped/energite_ingot',
        output: 'oritech:energite_ingot',
        pattern: ['AAA', 'AAA', 'AAA'],
        key: { A: '#c:nuggets/energite' }
      }
    ]

    const SHAPELESS_RECIPES = [
      {
        id: 'shapeless/biosteel_ingot',
        output: Item.of('oritech:biosteel_ingot', 9),
        ingredients: ['emendatusenigmatica:biosteel_block']
      }
    ]

    const CUSTOM_RECIPES = [
      {
        id: 'immersiveengineering_arc_furnace/biosteel_ingot',
        json: {
          type: 'immersiveengineering:arc_furnace',
          additives: [{ item: 'oritech:raw_biopolymer' }],
          energy: 51200,
          input: { tag: 'c:ingots/iron' },
          results: [{ item: 'oritech:biosteel_ingot' }],
          time: 100
        }
      },
      {
        id: 'mekanism_rotary/still_sulfuric_acid',
        json: {
          type: 'mekanism:rotary',
          chemical_input: { amount: 1, chemical: 'mekanism:sulfuric_acid' },
          chemical_output: { amount: 1, id: 'mekanism:sulfuric_acid' },
          fluid_input: { amount: 1, tag: 'c:sulfuric_acid' },
          fluid_output: { amount: 1, id: 'oritech:still_sulfuric_acid' }
        }
      },
      {
        id: 'oritech_fuel_generator/energy',
        json: {
          type: 'oritech:fuel_generator',
          fluidInput: { amount: 100, fluid: 'techreborn:nitro_diesel' },
          ingredients: [],
          results: [],
          time: 240
        }
      },
      {
        id: 'oritech_refinery/still_naphtha',
        json: {
          type: 'oritech:refinery',
          fluidInput: { fluid: '#c:oil' },
          fluidOutputs: [
            { amount: 250, fluid: 'oritech:still_naphtha' },
            { amount: 250, fluid: 'ad_astra:kerosene' },
            { amount: 500, fluid: 'oritech:still_heavy_oil' }
          ],
          ingredients: [],
          results: [],
          time: 80
        }
      },
      {
        id: 'oritech_assembler/processing_unit',
        json: {
          type: 'oritech:assembler',
          ingredients: [
            { tag: 'c:plates/plastic' },
            { item: 'ae2:logic_processor' },
            { item: 'ae2:calculation_processor' },
            { item: 'ae2:engineering_processor' }
          ],
          results: [{ count: 1, id: 'oritech:processing_unit' }],
          time: 96
        }
      },
      {
        id: 'oritech_refinery/still_diesel',
        json: {
          type: 'oritech:refinery',
          fluidInput: { fluid: 'oritech:still_heavy_oil' },
          fluidOutputs: [
            { amount: 600, fluid: 'oritech:still_diesel' },
            { amount: 300, fluid: 'oritech:still_naphtha' },
            { amount: 100, fluid: 'oritech:still_sulfuric_acid' }
          ],
          ingredients: [{ tag: 'minecraft:sand' }],
          results: [],
          time: 80
        }
      },
      {
        id: 'oritech_foundry/adamant_ingot',
        json: {
          type: 'oritech:foundry',
          ingredients: [
            { item: 'mekanism:pellet_plutonium' },
            { tag: 'c:ingots/nickel' }
          ],
          results: [{ count: 1, id: 'oritech:adamant_ingot' }],
          time: 80
        }
      },
      {
        id: 'oritech_assembler/flux_gate',
        json: {
          type: 'oritech:assembler',
          ingredients: [
            { item: 'oritech:processing_unit' },
            { item: 'oritech:fluxite' },
            { item: 'oritech:fluxite' },
            { tag: 'c:ingots/duratium' }
          ],
          results: [{ count: 1, id: 'oritech:flux_gate' }],
          time: 144
        }
      },
      {
        id: 'oritech_assembler/super_ai_chip',
        json: {
          type: 'oritech:assembler',
          ingredients: [
            { item: 'oritech:advanced_computing_engine' },
            { item: 'oritech:advanced_computing_engine' },
            { item: 'oritech:unholy_intelligence' },
            { item: 'replication:memory_chip' }
          ],
          results: [{ count: 1, id: 'oritech:super_ai_chip' }],
          time: 96
        }
      },
      {
        id: 'oritech_grinder/biomass',
        json: {
          type: 'oritech:grinder',
          ingredients: [{ tag: 'oritech:recyclable/biomass' }],
          results: [{ count: 1, id: 'oritech:biomass' }],
          time: 120
        }
      },
      {
        id: 'oritech_grinder/copper_dust',
        json: {
          type: 'oritech:grinder',
          ingredients: [{ tag: 'oritech:recyclable/copper_dust' }],
          results: [{ count: 1, id: 'oritech:copper_dust' }],
          time: 120
        }
      },
      {
        id: 'oritech_grinder/gold_dust',
        json: {
          type: 'oritech:grinder',
          ingredients: [{ tag: 'oritech:recyclable/gold_dust' }],
          results: [{ count: 1, id: 'oritech:gold_dust' }],
          time: 120
        }
      },
      {
        id: 'oritech_grinder/quartz_dust',
        json: {
          type: 'oritech:grinder',
          ingredients: [{ tag: 'oritech:recyclable/quartz_dust_2' }],
          results: [{ count: 2, id: 'oritech:quartz_dust' }],
          time: 120
        }
      },
      {
        id: 'oritech_grinder/quartz_dust_2',
        json: {
          type: 'oritech:grinder',
          ingredients: [{ tag: 'oritech:recyclable/quartz_dust_4' }],
          results: [{ count: 4, id: 'oritech:quartz_dust' }],
          time: 120
        }
      },
      {
        id: 'oritech_grinder/small_copper_dust',
        json: {
          type: 'oritech:grinder',
          ingredients: [{ tag: 'oritech:recyclable/small_copper_dust' }],
          results: [{ count: 1, id: 'oritech:small_copper_dust' }],
          time: 120
        }
      },
      {
        id: 'oritech_grinder/small_gold_dust',
        json: {
          type: 'oritech:grinder',
          ingredients: [{ tag: 'oritech:recyclable/small_gold_dust' }],
          results: [{ count: 1, id: 'oritech:small_gold_dust' }],
          time: 120
        }
      },
      {
        id: 'oritech_grinder/small_iron_dust',
        json: {
          type: 'oritech:grinder',
          ingredients: [{ tag: 'oritech:recyclable/small_iron_dust' }],
          results: [{ count: 1, id: 'oritech:small_iron_dust' }],
          time: 120
        }
      },
      {
        id: 'oritech_assembler/plutonium_pellet',
        json: {
          type: 'oritech:assembler',
          ingredients: [
            { tag: 'c:dusts/plutonium' },
            { tag: 'c:dusts/plutonium' },
            { item: 'mekanism:pellet_plutonium' },
            { tag: 'c:ingots/nickel' }
          ],
          results: [{ count: 2, id: 'oritech:plutonium_pellet' }],
          time: 96
        }
      },
      {
        id: 'oritech_assembler/plutonium_pellet_2',
        json: {
          type: 'oritech:assembler',
          ingredients: [
            { tag: 'c:dusts/plutonium' },
            { tag: 'c:dusts/plutonium' },
            { item: 'mekanism:pellet_plutonium' },
            { tag: 'c:ingots/adamant' }
          ],
          results: [{ count: 3, id: 'oritech:plutonium_pellet' }],
          time: 96
        }
      },
      {
        id: 'oritech_assembler/plutonium_pellet_3',
        json: {
          type: 'oritech:assembler',
          ingredients: [
            { tag: 'c:dusts/plutonium' },
            { tag: 'c:dusts/plutonium' },
            { item: 'mekanism:pellet_plutonium' },
            { tag: 'c:ingots/duratium' }
          ],
          results: [{ count: 4, id: 'oritech:plutonium_pellet' }],
          time: 96
        }
      },
      {
        id: 'oritech_atomic_forge/duratium_ingot',
        json: {
          type: 'oritech:atomic_forge',
          ingredients: [
            { tag: 'c:ingots/ostrum' },
            { item: 'oritech:reinforced_carbon_sheet' },
            { item: 'oritech:reinforced_carbon_sheet' }
          ],
          results: [{ count: 1, id: 'oritech:duratium_ingot' }],
          time: 200
        }
      },
      {
        id: 'oritech_atomic_forge/duratium_ingot_2',
        json: {
          type: 'oritech:atomic_forge',
          ingredients: [
            { tag: 'c:ingots/calorite' },
            { item: 'oritech:reinforced_carbon_sheet' },
            { item: 'oritech:reinforced_carbon_sheet' }
          ],
          results: [{ count: 2, id: 'oritech:duratium_ingot' }],
          time: 200
        }
      },
      {
        id: 'techreborn_compressor/packed_wheat',
        json: {
          type: 'techreborn:compressor',
          ingredients: [{ item: 'minecraft:hay_block' }],
          outputs: [{ count: 1, id: 'oritech:packed_wheat' }],
          power: 10,
          time: 200
        }
      },
      {
        id: 'enderio_alloy_smelting/energite_ingot',
        json: {
          type: 'enderio:alloy_smelting',
          energy: 3200,
          experience: 0.3,
          inputs: [
            { count: 1, tag: 'c:ingots/platinum' },
            { count: 1, item: 'oritech:fluxite' }
          ],
          output: { count: 1, id: 'oritech:energite_ingot' }
        }
      },
      {
        id: 'immersiveengineering_arc_furnace/energite_ingot',
        json: {
          type: 'immersiveengineering:arc_furnace',
          additives: [{ item: 'oritech:fluxite' }],
          energy: 51200,
          input: { tag: 'c:ingots/platinum' },
          results: [{ item: 'oritech:energite_ingot' }],
          time: 100
        }
      },
      {
        id: 'oritech_foundry/energite_ingot',
        json: {
          type: 'oritech:foundry',
          ingredients: [{ tag: 'c:ingots/platinum' }, { item: 'oritech:fluxite' }],
          results: [{ count: 1, id: 'oritech:energite_ingot' }],
          time: 80
        }
      },
      {
        id: 'oritech_atomic_forge/prometheum_ingot',
        json: {
          type: 'oritech:atomic_forge',
          ingredients: [
            { tag: 'c:ingots/draconium' },
            { item: 'oritech:overcharged_crystal' },
            { item: 'oritech:overcharged_crystal' }
          ],
          results: [{ count: 1, id: 'oritech:prometheum_ingot' }],
          time: 480
        }
      },
      {
        id: 'oritech_centrifuge/carbon_fibre_strands',
        json: {
          type: 'oritech:centrifuge',
          ingredients: [{ item: 'techreborn:carbon_fiber' }],
          results: [{ count: 1, id: 'oritech:carbon_fibre_strands' }],
          time: 50
        }
      },
      {
        id: 'oritech_centrifuge/carbon_fibre_strands_2',
        json: {
          type: 'oritech:centrifuge',
          ingredients: [{ tag: 'c:dusts/hop_graphite' }],
          results: [{ count: 8, id: 'oritech:carbon_fibre_strands' }],
          time: 100
        }
      },
      {
        id: 'shaped/reactor_fuel_port',
        json: {
          type: 'minecraft:crafting_shaped',
          category: 'misc',
          pattern: ['ABA', 'ACA', 'ADA'],
          key: {
            A: { item: 'oritech:reactor_wall' },
            B: { item: 'mekanismgenerators:fission_reactor_port' },
            C: { item: 'mekanismgenerators:fission_fuel_assembly' },
            D: [
              { item: 'oritech:item_pipe' },
              { item: 'oritech:transparent_item_pipe' }
            ]
          },
          result: { id: 'oritech:reactor_fuel_port', count: 1 }
        }
      },
      {
        id: 'shaped/reactor_absorber_port',
        json: {
          type: 'minecraft:crafting_shaped',
          category: 'misc',
          pattern: ['ABA', 'ACA', 'ADA'],
          key: {
            A: { item: 'oritech:reactor_wall' },
            B: { item: 'mekanismgenerators:fission_reactor_port' },
            C: { item: 'mekanismgenerators:saturating_condenser' },
            D: [
              { item: 'oritech:item_pipe' },
              { item: 'oritech:transparent_item_pipe' }
            ]
          },
          result: { id: 'oritech:reactor_absorber_port', count: 1 }
        }
      }
    ]

  SHAPED_RECIPES.forEach(r => {
    let rec = e
      .shaped(r.output, r.pattern, r.key)
      .id(`decursio_companion:${r.id}`)
    if (r.group) rec.group(r.group)
        if (r.mods) r.mods.forEach(mod => {
            let m = mod[0], a = mod[1]
            if (m == 'keepIngredient') rec.keepIngredient(a[0])
            else if (m == 'damageIngredient') a.length > 1 ? rec.damageIngredient(a[0], a[1]) : rec.damageIngredient(a[0])
            else if (m == 'replaceIngredient') rec.replaceIngredient(a[0], a[1])
            else if (m == 'modifyResult') rec.modifyResult(a[0])
            else if (m == 'xp') rec.xp(a[0])
            else if (m == 'cookingTime') rec.cookingTime(a[0])
        })
  })
  SHAPELESS_RECIPES.forEach(r => {
    let rec = e
      .shapeless(r.output, r.ingredients)
      .id(`decursio_companion:${r.id}`)
    if (r.group) rec.group(r.group)
        if (r.mods) r.mods.forEach(mod => {
            let m = mod[0], a = mod[1]
            if (m == 'keepIngredient') rec.keepIngredient(a[0])
            else if (m == 'damageIngredient') a.length > 1 ? rec.damageIngredient(a[0], a[1]) : rec.damageIngredient(a[0])
            else if (m == 'replaceIngredient') rec.replaceIngredient(a[0], a[1])
            else if (m == 'modifyResult') rec.modifyResult(a[0])
            else if (m == 'xp') rec.xp(a[0])
            else if (m == 'cookingTime') rec.cookingTime(a[0])
        })
  })
  CUSTOM_RECIPES.forEach(r => {
    e.custom(r.json).id(`decursio_companion:${r.id}`)
  })
})
