// ============================================================================
// oritech — Recipes (Ported from KubeJS Studio)
// ============================================================================

ServerEvents.recipes(e => {
    const SHAPED_RECIPES = [
      {
        id: 'shaped/fuel_generator_block',
        output: 'oritech:fuel_generator_block',
        pattern: ['#A#', '#B#', 'CCC'],
        key: {
          '#': '#c:ingots/desh',
          A: 'oritech:flux_gate',
          B: 'techreborn:diesel_generator',
          C: 'oritech:carbon_plating_block'
        }
      },
      {
        id: 'shaped/steam_engine_block',
        output: 'oritech:steam_engine_block',
        pattern: ['###', '#A#', 'BCB'],
        key: {
          '#': '#c:ingots/electrum',
          A: 'oritech:magnetic_coil',
          B: '#c:ingots/desh',
          C: 'techreborn:solid_fuel_generator'
        }
      },
      {
        id: 'shaped/foundry_block',
        output: 'oritech:foundry_block',
        pattern: ['###', 'ABC', 'DED'],
        key: {
          '#': '#c:ingots/desh',
          A: '#c:circuits/ultimate',
          B: '#oritech:plating',
          C: 'mekanism:laser',
          D: '#c:ingots/electrum',
          E: 'oritech:motor'
        }
      },
      {
        id: 'shaped/machine_plating_block',
        output: Item.of('oritech:machine_plating_block', 2),
        pattern: ['#A#', 'ABA', '#A#'],
        key: {
          '#': '#c:ingots/constantan',
          A: '#c:plates/advanced_alloy',
          B: '#c:ingots/tungstensteel'
        }
      },
      {
        id: 'shaped/nickel_plating_block',
        output: Item.of('oritech:nickel_plating_block', 2),
        pattern: ['#A#', 'ABA', '#A#'],
        key: {
          '#': '#c:ingots/electrum',
          A: '#c:plates/advanced_alloy',
          B: 'emendatusenigmatica:tungstensteel_ingot'
        }
      },
      {
        id: 'shaped/iron_plating_block',
        output: Item.of('oritech:iron_plating_block', 2),
        pattern: ['#A#', 'ABA', '#A#'],
        key: {
          '#': '#c:ingots/invar',
          A: '#c:plates/advanced_alloy',
          B: '#c:ingots/tungstensteel'
        }
      },
      {
        id: 'shaped/jetpack',
        output: 'oritech:jetpack',
        pattern: ['#A#', '#B#', 'C C'],
        key: {
          '#': '#c:ingots/refined_iron',
          A: 'techreborn:advanced_circuit',
          B: 'techreborn:low_voltage_su',
          C: '#c:dusts/glowstone'
        }
      },
      {
        id: 'shaped/exo_boots',
        output: 'oritech:exo_boots',
        pattern: ['# #', 'A A'],
        key: { '#': '#c:plates/carbon', A: 'techreborn:rubber' }
      },
      {
        id: 'shaped/assembler_block',
        output: 'oritech:assembler_block',
        pattern: ['###', 'ABA', 'CDC'],
        key: {
          '#': '#c:ingots/desh',
          A: 'techreborn:auto_crafting_table',
          B: '#c:ingots/adamant',
          C: 'oritech:motor',
          D: '#oritech:plating'
        }
      },
      {
        id: 'shaped/fragment_forge_block',
        output: 'oritech:fragment_forge_block',
        pattern: ['###', 'ABA', 'CDC'],
        key: {
          '#': '#c:ingots/desh',
          A: '#c:plates/plastic',
          B: 'oritech:flux_gate',
          C: 'oritech:motor',
          D: 'oritech:carbon_plating_block'
        }
      },
      {
        id: 'shaped/centrifuge_block',
        output: 'oritech:centrifuge_block',
        pattern: ['###', 'ABA', 'CDC'],
        key: {
          '#': '#c:ingots/desh',
          A: 'oritech:motor',
          B: '#oritech:plating',
          C: 'oritech:processing_unit',
          D: 'techreborn:industrial_centrifuge'
        }
      },
      {
        id: 'shaped/machine_core_1',
        output: 'oritech:machine_core_1',
        pattern: ['#A#', 'ABA', '#A#'],
        key: {
          '#': '#minecraft:planks',
          A: '#c:glass',
          B: 'mekanism:energy_tablet'
        }
      },
      {
        id: 'shaped/machine_core_2',
        output: 'oritech:machine_core_2',
        pattern: ['#A#', 'ABA', '#A#'],
        key: {
          '#': '#c:ingots/adamant',
          A: '#c:glass',
          B: 'mekanism:energy_tablet'
        }
      },
      {
        id: 'shaped/machine_core_3',
        output: 'oritech:machine_core_3',
        pattern: ['#A#', 'ABA', '#A#'],
        key: {
          '#': '#c:ingots/adamant',
          A: '#c:carbon_fibre',
          B: 'mekanism:energy_tablet'
        }
      },
      {
        id: 'shaped/machine_core_4',
        output: 'oritech:machine_core_4',
        pattern: ['#A#', 'ABA', '#A#'],
        key: {
          '#': '#c:ingots/adamant',
          A: 'oritech:enderic_compound',
          B: 'mekanism:energy_tablet'
        }
      },
      {
        id: 'shaped/machine_core_5',
        output: 'oritech:machine_core_5',
        pattern: ['#A#', 'ABA', '#A#'],
        key: {
          '#': '#c:ingots/adamant',
          A: 'oritech:advanced_computing_engine',
          B: 'mekanism:energy_tablet'
        }
      },
      {
        id: 'shaped/machine_core_6',
        output: 'oritech:machine_core_6',
        pattern: ['#A#', 'ABA', '#A#'],
        key: {
          '#': '#c:ingots/duratium',
          A: 'oritech:dubios_container',
          B: 'mekanism:energy_tablet'
        }
      },
      {
        id: 'shaped/metal_beam_block',
        output: Item.of('oritech:metal_beam_block', 6),
        pattern: ['#A#', '#A#', 'BAB'],
        key: { '#': '#c:ingots/steel', A: '#c:carbon_fibre', B: '#c:ingots/desh' }
      },
      {
        id: 'shaped/machine_core_7',
        output: 'oritech:machine_core_7',
        pattern: ['#A#', 'ABA', '#A#'],
        key: {
          '#': 'oritech:prometheum_ingot',
          A: 'oritech:superconductor',
          B: 'mekanism:energy_tablet'
        }
      },
      {
        id: 'shaped/small_tank_block',
        output: 'oritech:small_tank_block',
        pattern: ['###', 'ABA', '###'],
        key: {
          '#': '#c:ingots/desh',
          A: 'oritech:fluid_pipe',
          B: '#c:glass_blocks'
        }
      },
      {
        id: 'shaped/refinery_module_block',
        output: 'oritech:refinery_module_block',
        pattern: ['##A', '#BA', 'CDC'],
        key: {
          '#': '#c:glass',
          A: '#c:ingots/energite',
          B: 'oritech:metal_beam_block',
          C: '#c:silicon',
          D: 'oritech:small_tank_block'
        }
      },
      {
        id: 'shaped/laser_arm_block',
        output: 'oritech:laser_arm_block',
        pattern: ['#A#', 'BCB', 'DED'],
        key: {
          '#': '#c:carbon_fibre',
          A: 'oritech:enderic_lens',
          B: 'oritech:processing_unit',
          C: '#oritech:plating',
          D: '#c:ingots/desh',
          E: 'oritech:motor'
        }
      },
      {
        id: 'shaped/refinery_block',
        output: 'oritech:refinery_block',
        pattern: ['###', 'ABA', 'CCC'],
        key: {
          '#': '#c:ingots/energite',
          A: 'oritech:motor',
          B: '#oritech:plating',
          C: 'oritech:refinery_module_block'
        }
      },
      {
        id: 'shaped/reactor_wall',
        output: Item.of('oritech:reactor_wall', 4),
        pattern: ['#A#', 'ABA', '#A#'],
        key: { '#': '#c:ingots/lead', A: '#oritech:plating', B: '#c:ingots/nickel' }
      },
      {
        id: 'shaped/augment_application_block',
        output: 'oritech:augment_application_block',
        pattern: ['#A#', 'BCB', 'BDB'],
        key: {
          '#': 'oritech:processing_unit',
          A: 'oritech:advanced_computing_engine',
          B: '#c:ingots/desh',
          C: 'oritech:carbon_plating_block',
          D: 'oritech:flux_gate'
        }
      },
      {
        id: 'shaped/bio_generator_block',
        output: 'oritech:bio_generator_block',
        pattern: ['###', 'ABA', 'CDC'],
        key: {
          '#': '#c:ingots/electrum',
          A: '#c:ingots/desh',
          B: '#c:chests/wooden',
          C: 'oritech:magnetic_coil',
          D: 'techreborn:solid_fuel_generator'
        }
      },
      {
        id: 'shaped/lava_generator_block',
        output: 'oritech:lava_generator_block',
        pattern: ['###', 'ABA', 'CDC'],
        key: {
          '#': '#c:ingots/electrum',
          A: '#c:ingots/desh',
          B: 'oritech:small_tank_block',
          C: 'oritech:magnetic_coil',
          D: 'techreborn:solid_fuel_generator'
        }
      },
      {
        id: 'shaped/steam_boiler_addon',
        output: 'oritech:steam_boiler_addon',
        pattern: ['###', '#A#', 'BCB'],
        key: {
          '#': '#c:ingots/desh',
          A: 'oritech:fluid_pipe',
          B: '#c:ingots/adamant',
          C: 'ae2:silicon'
        }
      },
      {
        id: 'shaped/drone_port_block',
        output: 'oritech:drone_port_block',
        pattern: ['#A#', 'BCB', 'DDD'],
        key: {
          '#': '#c:ingots/desh',
          A: 'ad_astra:launch_pad',
          B: 'oritech:advanced_computing_engine',
          C: 'oritech:superconductor',
          D: '#oritech:plating'
        }
      },
      {
        id: 'shaped/machine_extender',
        output: 'oritech:machine_extender',
        pattern: ['#A#', 'ABA', '#A#'],
        key: {
          '#': '#c:ingots/desh',
          A: 'oritech:machine_core_2',
          B: '#c:ingots/duratium'
        }
      },
      {
        id: 'shaped/particle_collector_block',
        output: 'oritech:particle_collector_block',
        pattern: ['###', 'ABA', 'CCC'],
        key: {
          '#': 'oritech:superconductor',
          A: 'oritech:heisenberg_compensator',
          B: 'techreborn:quantum_solar_panel',
          C: 'oritech:carbon_plating_block'
        }
      },
      {
        id: 'shaped/unstable_container',
        output: 'oritech:unstable_container',
        pattern: ['#A#', 'BCB', '#A#'],
        key: {
          '#': '#c:ingots/duratium',
          A: 'oritech:super_ai_chip',
          B: 'oritech:flux_gate',
          C: 'oritech:large_storage_block'
        }
      },
      {
        id: 'shaped/transparent_item_pipe',
        output: Item.of('oritech:transparent_item_pipe', 6),
        pattern: ['###', 'ABA', '###'],
        key: {
          '#': '#c:ingots/adamant',
          A: '#c:glass_blocks',
          B: '#c:ingots/nickel'
        }
      },
      {
        id: 'shaped/item_pipe',
        output: Item.of('oritech:item_pipe', 6),
        pattern: ['###', 'AAA', '###'],
        key: { '#': '#c:ingots/adamant', A: '#c:ingots/nickel' }
      },
      {
        id: 'shaped/fluid_pipe_3',
        output: Item.of('oritech:fluid_pipe', 6),
        pattern: ['###', 'AAA', '###'],
        key: { '#': '#c:ingots/adamant', A: '#c:silicon' }
      },
      {
        id: 'shaped/exo_leggings',
        output: 'oritech:exo_leggings',
        pattern: ['###', 'A A', 'B B'],
        key: {
          '#': '#c:plates/carbon',
          A: 'immersiveengineering:toolupgrade_skyhook_slope',
          B: 'techreborn:rubber'
        }
      },
      {
        id: 'shaped/exo_chestplate',
        output: 'oritech:exo_chestplate',
        pattern: ['# #', 'ABA', 'ACA'],
        key: {
          '#': 'techreborn:rubber',
          A: '#c:plates/carbon',
          B: 'techreborn:lithium_ion_batpack',
          C: 'techreborn:energy_crystal'
        }
      },
      {
        id: 'shaped/exo_helmet',
        output: 'oritech:exo_helmet',
        pattern: ['###', 'A A'],
        key: { '#': '#c:plates/carbon', A: 'astralsorcery:glass_lens' }
      },
      {
        id: 'shaped/exo_jetpack',
        output: 'oritech:exo_jetpack',
        pattern: ['#A#', 'BCB', '#D#'],
        key: {
          '#': '#c:plates/carbon',
          A: 'oritech:exo_chestplate',
          B: 'techreborn:energy_flow_chip',
          C: 'techreborn:lapotron_crystal',
          D: 'oritech:jetpack'
        }
      },
      {
        id: 'shaped/carbon_plating_block',
        output: Item.of('oritech:carbon_plating_block', 2),
        pattern: ['#A#', 'ABA', '#A#'],
        key: {
          '#': 'oritech:reinforced_carbon_sheet',
          A: '#c:plates/advanced_alloy',
          B: '#c:ingots/tungstensteel'
        }
      },
      {
        id: 'shaped/atomic_forge_block',
        output: 'oritech:atomic_forge_block',
        pattern: ['#A#', 'BCB', 'DDD'],
        key: {
          '#': 'oritech:flux_gate',
          A: '#c:ingots/duratium',
          B: '#c:plates/plastic',
          C: 'oritech:enderic_compound',
          D: 'oritech:carbon_plating_block'
        }
      },
      {
        id: 'shaped/accelerator_controller',
        output: 'oritech:accelerator_controller',
        pattern: ['###', 'ABA', 'CDC'],
        key: {
          '#': '#c:ingots/duratium',
          A: 'oritech:flux_gate',
          B: 'techreborn:block_placer',
          C: 'oritech:accelerator_motor',
          D: 'oritech:carbon_plating_block'
        }
      },
      {
        id: 'shaped/accelerator_ring',
        output: 'oritech:accelerator_ring',
        pattern: [' # ', '#A#', 'BCC'],
        key: {
          '#': '#c:ingots/steel',
          A: 'oritech:enderic_lens',
          B: 'oritech:superconductor',
          C: 'oritech:industrial_glass_block'
        }
      },
      {
        id: 'shaped/enchantment_catalyst_block',
        output: 'oritech:enchantment_catalyst_block',
        pattern: ['###', 'ABA', 'CDC'],
        key: {
          '#': 'oritech:fluxite',
          A: '#c:ingots/adamant',
          B: 'oritech:super_ai_chip',
          C: 'oritech:carbon_plating_block',
          D: 'enderio:enchanter'
        }
      },
      {
        id: 'shaped/enchanter_block',
        output: 'oritech:enchanter_block',
        pattern: ['#A#', 'BCB', 'DED'],
        key: {
          '#': '#c:ingots/adamant',
          A: 'minecraft:book',
          B: '#c:ingots/energite',
          C: 'oritech:enchantment_catalyst_block',
          D: 'oritech:carbon_plating_block',
          E: '#c:ingots/duratium'
        }
      },
      {
        id: 'shaped/hand_drill',
        output: 'oritech:hand_drill',
        pattern: [' #A', '#B#', 'CDD'],
        key: {
          '#': 'oritech:enderic_compound',
          A: '#c:ingots/adamant',
          B: 'oritech:basic_battery',
          C: 'oritech:motor',
          D: '#c:ingots/steel'
        }
      },
      {
        id: 'shaped/reactor_controller',
        output: 'oritech:reactor_controller',
        pattern: ['###', 'ABA', '#C#'],
        key: {
          '#': 'oritech:reactor_wall',
          A: 'mekanism:ultimate_control_circuit',
          B: 'ae2:terminal',
          C: 'oritech:super_ai_chip'
        }
      },
      {
        id: 'shaped/reactor_energy_port',
        output: 'oritech:reactor_energy_port',
        pattern: ['#A#', '#B#', '#C#'],
        key: {
          '#': 'oritech:reactor_wall',
          A: 'mekanismgenerators:fission_reactor_port',
          B: 'mekanismgenerators:electromagnetic_coil',
          C: 'oritech:energy_pipe'
        }
      },
      {
        id: 'shaped/reactor_redstone_port',
        output: 'oritech:reactor_redstone_port',
        pattern: ['#A#', '#B#', '#C#'],
        key: {
          '#': 'oritech:reactor_wall',
          A: 'mekanismgenerators:fission_reactor_port',
          B: 'immersiveengineering:rs_engineering',
          C: 'integrateddynamics:cable'
        }
      },
      {
        id: 'shaped/destroyer_block',
        output: 'oritech:destroyer_block',
        pattern: ['#A#', '#B#', 'CCC'],
        key: {
          '#': 'oritech:motor',
          A: 'oritech:laser_arm_block',
          B: 'techreborn:block_breaker',
          C: 'oritech:carbon_plating_block'
        }
      },
      {
        id: 'shaped/placer_block',
        output: 'oritech:placer_block',
        pattern: ['###', 'ABA', 'CDC'],
        key: {
          '#': '#c:ingots/desh',
          A: 'oritech:processing_unit',
          B: 'techreborn:block_placer',
          C: 'oritech:motor',
          D: '#oritech:plating'
        }
      },
      {
        id: 'shaped/machine_frame_block',
        output: Item.of('oritech:machine_frame_block', 16),
        pattern: [' # ', 'A#A', ' # '],
        key: { '#': 'minecraft:iron_bars', A: '#c:ingots/desh' }
      },
      {
        id: 'shaped/cooler_block',
        output: 'oritech:cooler_block',
        pattern: ['#AA', '#BA', 'CDC'],
        key: {
          '#': '#c:glass',
          A: '#c:ingots/desh',
          B: 'techreborn:vacuum_freezer',
          C: '#oritech:plating',
          D: 'oritech:motor'
        }
      },
      {
        id: 'shaped/small_storage_block',
        output: 'oritech:small_storage_block',
        pattern: ['###', 'ABA', 'CCC'],
        key: {
          '#': '#c:ingots/desh',
          A: '#c:silicon',
          B: 'oritech:magnetic_coil',
          C: 'oritech:basic_battery'
        }
      },
      {
        id: 'shaped/deep_drill_block',
        output: 'oritech:deep_drill_block',
        pattern: ['#A#', 'BCB', 'DDD'],
        key: {
          '#': '#c:ingots/duratium',
          A: 'oritech:overcharged_crystal',
          B: 'oritech:motor',
          C: 'oritech:heisenberg_compensator',
          D: 'oritech:carbon_plating_block'
        }
      },
      {
        id: 'shaped/powered_furnace_block',
        output: 'oritech:powered_furnace_block',
        pattern: ['###', 'ABA', 'CDC'],
        key: {
          '#': '#c:ingots/desh',
          A: 'oritech:magnetic_coil',
          B: 'techreborn:iron_furnace',
          C: '#c:silicon',
          D: '#oritech:plating'
        }
      },
      {
        id: 'shaped/pump_block',
        output: 'oritech:pump_block',
        pattern: ['###', '#A#', 'BCB'],
        key: {
          '#': '#c:ingots/desh',
          A: 'oritech:motor',
          B: '#c:silicon',
          C: '#oritech:plating'
        }
      },
      {
        id: 'shaped/charger_block',
        output: 'oritech:charger_block',
        pattern: ['#A#', 'BCB', 'DDD'],
        key: {
          '#': '#c:chests/wooden',
          A: 'mekanism:chargepad',
          B: 'oritech:energy_pipe',
          C: 'oritech:processing_unit',
          D: '#oritech:plating'
        }
      },
      {
        id: 'shaped/reactor_heat_pipe',
        output: 'oritech:reactor_heat_pipe',
        pattern: [' # ', '#A#', ' # '],
        key: { '#': '#c:ingots/brass', A: '#c:ingots/electrum' }
      },
      {
        id: 'shaped/reactor_condenser',
        output: 'oritech:reactor_condenser',
        pattern: ['###', 'ABA', 'ABA'],
        key: {
          '#': 'oritech:reactor_wall',
          A: '#c:glass_blocks',
          B: 'mekanismgenerators:saturating_condenser'
        }
      },
      {
        id: 'shaped/energite_ingot',
        output: 'oritech:energite_ingot',
        pattern: ['###', '###', '###'],
        key: { '#': '#c:nuggets/energite' }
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
          pattern: ['#A#', '#B#', '#C#'],
          key: {
            '#': { item: 'oritech:reactor_wall' },
            A: { item: 'mekanismgenerators:fission_reactor_port' },
            B: { item: 'mekanismgenerators:fission_fuel_assembly' },
            C: [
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
          pattern: ['#A#', '#B#', '#C#'],
          key: {
            '#': { item: 'oritech:reactor_wall' },
            A: { item: 'mekanismgenerators:fission_reactor_port' },
            B: { item: 'mekanismgenerators:saturating_condenser' },
            C: [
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
