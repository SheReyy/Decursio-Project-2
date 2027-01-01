// ============================================================================
// mekanism — Recipes (Ported from KubeJS Studio)
// ============================================================================

ServerEvents.recipes(e => {
    const SHAPED_RECIPES = [
      {
        id: 'shaped/solar_neutron_activator',
        output: 'mekanism:solar_neutron_activator',
        pattern: ['ABA', 'CDC', 'EEE'],
        key: {
          A: '#mekanism:alloys/reinforced',
          B: 'mekanism:hdpe_sheet',
          C: '#c:circuits/elite',
          D: 'mekanism:steel_casing',
          E: '#c:ingots/osmiridium'
        }
      },
      {
        id: 'shaped/enrichment_chamber',
        output: 'mekanism:enrichment_chamber',
        pattern: ['BAB', 'DCD', 'BEB'],
        key: {
          B: '#c:ingots/osmiridium',
          A: '#c:circuits/basic',
          C: 'mekanism:steel_casing',
          D: 'mekanism:electrolytic_core',
          E: 'techreborn:extractor'
        }
      },
      {
        id: 'shaped/gauge_dropper',
        output: 'mekanism:gauge_dropper',
        pattern: [' A ', 'B B', 'BBB'],
        key: { A: '#c:rods/iron', B: '#c:glass_panes' }
      },
      {
        id: 'shaped/antiprotonic_nucleosynthesizer',
        output: 'mekanism:antiprotonic_nucleosynthesizer',
        pattern: ['ABA', 'CDC', 'ABA'],
        key: {
          A: 'mekanism:hdpe_sheet',
          B: '#c:circuits/ultimate',
          C: '#c:pellets/antimatter',
          D: 'mekanism:steel_casing'
        }
      },
      {
        id: 'shaped/basic_bin',
        output: 'mekanism:basic_bin',
        pattern: ['ABA', 'C C', 'AAA'],
        key: {
          A: '#c:plates/iron',
          B: '#c:circuits/basic',
          C: '#mekanism:alloys/basic'
        }
      },
      {
        id: 'shaped/electric_pump',
        output: 'mekanism:electric_pump',
        pattern: [' A ', 'BCB', 'DDD'],
        key: {
          A: 'minecraft:bucket',
          B: '#mekanism:alloys/infused',
          C: 'mekanism:steel_casing',
          D: '#c:ingots/osmiridium'
        }
      },
      {
        id: 'shaped/logistical_sorter',
        output: 'mekanism:logistical_sorter',
        pattern: ['ABA', 'ACA', 'AAA'],
        key: {
          A: '#c:ingots/osmiridium',
          B: 'minecraft:piston',
          C: '#c:circuits/basic'
        }
      },
      {
        id: 'shaped/basic_mechanical_pipe',
        output: Item.of('mekanism:basic_mechanical_pipe', 8),
        pattern: ['ABA'],
        key: { A: '#c:ingots/steel', B: 'techreborn:rubber' }
      },
      {
        id: 'shaped/security_desk',
        output: 'mekanism:security_desk',
        pattern: ['ABA', 'CDC', 'AEA'],
        key: {
          A: '#c:ingots/osmiridium',
          B: '#c:glass_blocks/cheap',
          C: '#c:circuits/elite',
          D: 'mekanism:steel_casing',
          E: 'mekanism:network_reader'
        }
      },
      {
        id: 'shaped/mekasuit_helmet',
        output: 'mekanism:mekasuit_helmet',
        pattern: ['ABA', 'ACA', 'DED'],
        key: {
          A: 'mekanism:hdpe_sheet',
          B: '#c:circuits/ultimate',
          C: 'techreborn:nano_helmet',
          D: '#c:pellets/polonium',
          E: 'mekanism:basic_induction_cell'
        }
      },
      {
        id: 'shaped/mekasuit_bodyarmor',
        output: 'mekanism:mekasuit_bodyarmor',
        pattern: ['ABA', 'ACA', 'DED'],
        key: {
          A: 'mekanism:hdpe_sheet',
          B: '#c:circuits/ultimate',
          C: 'techreborn:nano_chestplate',
          D: '#c:pellets/polonium',
          E: 'mekanism:basic_induction_cell'
        }
      },
      {
        id: 'shaped/mekasuit_pants',
        output: 'mekanism:mekasuit_pants',
        pattern: ['ABA', 'ACA', 'DED'],
        key: {
          A: 'mekanism:hdpe_sheet',
          B: '#c:circuits/ultimate',
          C: 'techreborn:nano_leggings',
          D: '#c:pellets/polonium',
          E: 'mekanism:basic_induction_cell'
        }
      },
      {
        id: 'shaped/mekasuit_boots',
        output: 'mekanism:mekasuit_boots',
        pattern: ['ABA', 'ACA', 'DED'],
        key: {
          A: 'mekanism:hdpe_sheet',
          B: '#c:circuits/ultimate',
          C: 'techreborn:nano_boots',
          D: '#c:pellets/polonium',
          E: 'mekanism:basic_induction_cell'
        }
      },
      {
        id: 'shaped/qio_drive_base',
        output: 'mekanism:qio_drive_base',
        pattern: ['ABA', 'BCB', 'ABA'],
        key: {
          A: '#c:ingots/steel',
          B: 'mekanism:ultimate_control_circuit',
          C: '#c:ender_pearls'
        }
      },
      {
        id: 'shaped/steel_casing',
        output: 'mekanism:steel_casing',
        pattern: ['AAA', 'ABA', 'AAA'],
        key: { A: '#c:ingots/osmiridium', B: 'enderio:dark_bimetal_gear' }
      },
      {
        id: 'shaped/metallurgic_infuser',
        output: 'mekanism:metallurgic_infuser',
        pattern: ['AAA', 'BCB', 'ADA'],
        key: {
          A: '#c:ingots/osmiridium',
          B: '#c:dusts/redstone',
          C: 'mekanism:steel_casing',
          D: 'techreborn:chemical_reactor'
        }
      },
      {
        id: 'shaped/osmium_compressor',
        output: 'mekanism:osmium_compressor',
        pattern: ['ABA', 'CDC', 'AEA'],
        key: {
          A: '#c:ingots/osmiridium',
          B: '#c:circuits/advanced',
          C: 'mekanism:basic_fluid_tank',
          D: 'mekanism:steel_casing',
          E: 'techreborn:compressor'
        }
      },
      {
        id: 'shaped/crusher',
        output: 'mekanism:crusher',
        pattern: ['ABA', 'CDC', 'AEA'],
        key: {
          A: '#c:ingots/osmiridium',
          B: '#c:circuits/basic',
          C: 'minecraft:piston',
          D: 'mekanism:steel_casing',
          E: 'techreborn:grinder'
        }
      },
      {
        id: 'shaped/electrolytic_separator',
        output: 'mekanism:electrolytic_separator',
        pattern: ['ABA', 'CDC', 'AEA'],
        key: {
          A: '#c:ingots/osmiridium',
          B: 'mekanism:advanced_control_circuit',
          C: 'mekanism:electrolytic_core',
          D: 'mekanism:steel_casing',
          E: 'techreborn:industrial_centrifuge'
        }
      },
      {
        id: 'shaped/chemical_crystallizer',
        output: 'mekanism:chemical_crystallizer',
        pattern: ['ABA', 'CDC', 'AEA'],
        key: {
          A: '#c:ingots/refined_obsidian',
          B: '#c:circuits/ultimate',
          C: '#c:gems/fluorite',
          D: 'mekanism:steel_casing',
          E: 'techreborn:chemical_reactor'
        }
      },
      {
        id: 'shaped/basic_chemical_tank',
        output: 'mekanism:basic_chemical_tank',
        pattern: ['ABA', 'B B', 'ABA'],
        key: { A: '#mekanism:alloys/basic', B: '#c:ingots/steel' }
      },
      {
        id: 'shaped/combiner',
        output: 'mekanism:combiner',
        pattern: ['ABA', 'CDC', 'AEA'],
        key: {
          A: '#c:ingots/osmiridium',
          B: '#c:circuits/elite',
          C: '#c:chests/wooden',
          D: 'mekanism:steel_casing',
          E: 'techreborn:assembly_machine'
        }
      },
      {
        id: 'shaped/energized_smelter',
        output: 'mekanism:energized_smelter',
        pattern: ['ABA', 'CDC', 'AEA'],
        key: {
          A: '#c:ingots/osmiridium',
          B: '#c:circuits/basic',
          C: '#c:chests/wooden',
          D: 'mekanism:steel_casing',
          E: 'techreborn:iron_furnace'
        }
      },
      {
        id: 'shaped/precision_sawmill',
        output: 'mekanism:precision_sawmill',
        pattern: ['ABA', 'CDC', 'ABA'],
        key: {
          A: '#c:ingots/osmiridium',
          B: '#c:circuits/advanced',
          C: 'immersiveengineering:sawblade',
          D: 'mekanism:steel_casing'
        }
      },
      {
        id: 'shaped/seismic_vibrator',
        output: 'mekanism:seismic_vibrator',
        pattern: ['ABA', 'ACA', 'ADA'],
        key: {
          A: 'emendatusenigmatica:titanium_ingot',
          B: '#c:circuits/elite',
          C: 'mekanism:steel_casing',
          D: 'railcraft:charge_motor'
        }
      },
      {
        id: 'shaped/nutritional_liquifier',
        output: 'mekanism:nutritional_liquifier',
        pattern: ['ABA', 'CDC', 'EFE'],
        key: {
          A: '#c:ingots/osmiridium',
          B: '#c:circuits/basic',
          C: 'minecraft:bowl',
          D: 'mekanism:steel_casing',
          E: '#mekanism:colorable/glass',
          F: 'techreborn:grinder'
        }
      },
      {
        id: 'shaped/formulaic_assemblicator',
        output: 'mekanism:formulaic_assemblicator',
        pattern: ['ABA', 'CDC', 'AEA'],
        key: {
          A: '#c:ingots/osmiridium',
          B: '#c:circuits/basic',
          C: 'mekanism:crafting_formula',
          D: 'mekanism:steel_casing',
          E: 'techreborn:auto_crafting_table'
        }
      },
      {
        id: 'shaped/pigment_extractor',
        output: 'mekanism:pigment_extractor',
        pattern: ['ABA', 'CDE', 'AFA'],
        key: {
          A: '#c:ingots/osmiridium',
          B: '#c:circuits/basic',
          C: '#c:chests/wooden',
          D: 'mekanism:steel_casing',
          E: 'mekanism:basic_fluid_tank',
          F: 'techreborn:extractor'
        }
      },
      {
        id: 'shaped/pigment_mixer',
        output: 'mekanism:pigment_mixer',
        pattern: ['ABA', 'CDC', 'AEA'],
        key: {
          A: '#c:ingots/osmiridium',
          B: '#c:circuits/elite',
          C: 'mekanism:hdpe_rod',
          D: 'mekanism:steel_casing',
          E: 'techreborn:industrial_centrifuge'
        }
      },
      {
        id: 'shaped/painting_machine_2',
        output: 'mekanism:painting_machine',
        pattern: ['ABA', 'CDC', 'AEA'],
        key: {
          A: '#c:ingots/osmiridium',
          B: '#c:circuits/advanced',
          C: 'mekanism:dye_base',
          D: 'mekanism:steel_casing',
          E: 'techreborn:painting_tool'
        }
      },
      {
        id: 'shaped/oredictionificator',
        output: 'mekanism:oredictionificator',
        pattern: ['ABA', 'CDC', 'AAA'],
        key: {
          A: '#c:ingots/steel',
          B: '#c:circuits/basic',
          C: '#c:chests/wooden',
          D: 'mekanism:dictionary'
        }
      },
      {
        id: 'shaped/fuelwood_heater',
        output: 'mekanism:fuelwood_heater',
        pattern: ['ABA', 'CDC', 'EEE'],
        key: {
          A: 'techreborn:cupronickel_heating_coil',
          B: '#c:circuits/basic',
          C: 'techreborn:iron_furnace',
          D: 'mekanism:steel_casing',
          E: '#c:ingots/steel'
        }
      },
      {
        id: 'shaped/modification_station',
        output: 'mekanism:modification_station',
        pattern: ['ABA', 'CDC', 'AEA'],
        key: {
          A: '#c:ingots/osmiridium',
          B: '#c:circuits/ultimate',
          C: '#c:pellets/polonium',
          D: 'mekanism:steel_casing',
          E: '#c:chests/wooden'
        }
      },
      {
        id: 'shaped/qio_dashboard',
        output: 'mekanism:qio_dashboard',
        pattern: ['ABA', 'BCB', 'ADA'],
        key: {
          A: '#c:ingots/lead',
          B: '#c:ender_pearls',
          C: 'techreborn:digital_display',
          D: 'mekanism:teleportation_core'
        }
      },
      {
        id: 'shaped/qio_exporter',
        output: 'mekanism:qio_exporter',
        pattern: [' A ', 'BCB', 'DED'],
        key: {
          A: 'mekanism:teleportation_core',
          B: '#c:ender_pearls',
          C: '#c:circuits/ultimate',
          D: '#c:ingots/osmiridium',
          E: 'minecraft:piston'
        }
      },
      {
        id: 'shaped/qio_importer',
        output: 'mekanism:qio_importer',
        pattern: [' A ', 'BCB', 'DED'],
        key: {
          A: 'mekanism:teleportation_core',
          B: '#c:ender_pearls',
          C: '#c:circuits/ultimate',
          D: '#c:ingots/osmiridium',
          E: 'minecraft:sticky_piston'
        }
      },
      {
        id: 'shaped/industrial_alarm',
        output: 'mekanism:industrial_alarm',
        pattern: ['ABA', 'CCC'],
        key: {
          A: '#c:circuits/basic',
          B: 'minecraft:redstone_lamp',
          C: '#c:ingots/iron'
        }
      },
      {
        id: 'shaped/induction_casing',
        output: Item.of('mekanism:induction_casing', 4),
        pattern: [' A ', 'ABA', ' A '],
        key: { A: '#c:ingots/refined_iron', B: 'mekanism:energy_tablet' }
      },
      {
        id: 'shaped/configurator',
        output: 'mekanism:configurator',
        pattern: [' A ', ' BA', 'B  '],
        key: { A: '#c:ingots/iron', B: '#c:ingots/osmiridium' }
      },
      {
        id: 'shaped/dosimeter',
        output: 'mekanism:dosimeter',
        pattern: ['AAA', 'ABA', 'CCC'],
        key: {
          A: '#c:ingots/bronze',
          B: '#c:dusts/redstone',
          C: '#c:ingots/lead'
        }
      },
      {
        id: 'shaped/geiger_counter',
        output: 'mekanism:geiger_counter',
        pattern: ['AAA', 'ABA', ' A '],
        key: { A: '#c:ingots/electrum', B: '#c:circuits/basic' }
      },
      {
        id: 'shaped/scuba_mask',
        output: 'mekanism:scuba_mask',
        pattern: ['ABA', 'CDC', 'BAB'],
        key: {
          A: '#c:ingots/brass',
          B: '#c:ingots/steel',
          C: '#c:glass_blocks/cheap',
          D: '#c:circuits/basic'
        }
      },
      {
        id: 'shaped/cardboard_box',
        output: 'mekanism:cardboard_box',
        pattern: ['AAA', 'ABA', 'AAA'],
        key: { A: 'natures_spirit:paper_panel', B: 'immersiveengineering:crate' }
      },
      {
        id: 'shaped/canteen',
        output: 'mekanism:canteen',
        pattern: [' A ', 'BCB', 'BBB'],
        key: {
          A: '#c:ingots/tin',
          B: 'emendatusenigmatica:steel_ingot',
          C: 'minecraft:bowl'
        }
      }
    ]

    const SHAPELESS_RECIPES = [
      {
        id: 'shapeless/block_salt',
        output: Item.of('mekanism:block_salt', 9),
        ingredients: ['emendatusenigmatica:salt_block']
      }
    ]

    const CUSTOM_RECIPES = [
      {
        id: 'mekanism_metallurgic_infusing/basic_control_circuit',
        json: {
          type: 'mekanism:metallurgic_infusing',
          chemical_input: { amount: 20, tag: 'mekanism:redstone' },
          item_input: { count: 1, tag: 'c:ingots/energetic_alloy' },
          output: { count: 1, id: 'mekanism:basic_control_circuit' },
          per_tick_usage: false
        }
      },
      {
        id: 'mekanism_mek_data/atomic_disassembler',
        json: {
          type: 'mekanism:mek_data',
          category: 'equipment',
          key: {
            P: { item: 'mekanism:pellet_polonium' },
            A: { item: 'mekanism:energy_tablet' },
            B: { item: 'mekanism:hdpe_stick' }
          },
          pattern: ['PAP', 'PB ', ' B '],
          result: { count: 1, id: 'mekanism:atomic_disassembler' }
        }
      },
      {
        id: 'mekanism_mek_data/isotopic_centrifuge',
        json: {
          type: 'mekanism:mek_data',
          category: 'misc',
          key: {
            C: { tag: 'c:circuits/ultimate' },
            I: { tag: 'c:ingots/refined_obsidian' },
            A: { tag: 'c:ingots/osmiridium' },
            B: { item: 'techreborn:industrial_centrifuge' },
            T: { item: 'mekanism:basic_chemical_tank' }
          },
          pattern: ['ICI', 'IBI', 'ATA'],
          result: { count: 1, id: 'mekanism:isotopic_centrifuge' }
        }
      },
      {
        id: 'mekanism_mek_data/advanced_chemical_tank',
        json: {
          type: 'mekanism:mek_data',
          category: 'misc',
          key: {
            A: { tag: 'mekanism:alloys/infused' },
            O: { tag: 'c:ingots/steel' },
            P: { item: 'mekanism:basic_chemical_tank' }
          },
          pattern: ['AOA', 'OPO', 'AOA'],
          result: { count: 1, id: 'mekanism:advanced_chemical_tank' }
        }
      },
      {
        id: 'mekanism_mek_data/elite_chemical_tank',
        json: {
          type: 'mekanism:mek_data',
          category: 'misc',
          key: {
            A: { tag: 'mekanism:alloys/reinforced' },
            O: { tag: 'c:ingots/steel' },
            P: { item: 'mekanism:advanced_chemical_tank' }
          },
          pattern: ['AOA', 'OPO', 'AOA'],
          result: { count: 1, id: 'mekanism:elite_chemical_tank' }
        }
      },
      {
        id: 'mekanism_mek_data/ultimate_chemical_tank',
        json: {
          type: 'mekanism:mek_data',
          category: 'misc',
          key: {
            A: { tag: 'mekanism:alloys/atomic' },
            O: { tag: 'c:ingots/steel' },
            P: { item: 'mekanism:elite_chemical_tank' }
          },
          pattern: ['AOA', 'OPO', 'AOA'],
          result: { count: 1, id: 'mekanism:ultimate_chemical_tank' }
        }
      },
      {
        id: 'mekanism_mek_data/advanced_energy_cube',
        json: {
          type: 'mekanism:mek_data',
          category: 'misc',
          key: {
            A: { tag: 'mekanism:alloys/infused' },
            E: { item: 'mekanism:energy_tablet' },
            I: { tag: 'c:ingots/steel' },
            P: { item: 'mekanism:basic_energy_cube' }
          },
          pattern: ['AEA', 'IPI', 'AEA'],
          result: { count: 1, id: 'mekanism:advanced_energy_cube' }
        }
      },
      {
        id: 'mekanism_mek_data/elite_energy_cube',
        json: {
          type: 'mekanism:mek_data',
          category: 'misc',
          key: {
            A: { tag: 'mekanism:alloys/reinforced' },
            E: { item: 'mekanism:energy_tablet' },
            I: { tag: 'c:ingots/constantan' },
            P: { item: 'mekanism:advanced_energy_cube' }
          },
          pattern: ['AEA', 'IPI', 'AEA'],
          result: { count: 1, id: 'mekanism:elite_energy_cube' }
        }
      },
      {
        id: 'mekanism_mek_data/ultimate_energy_cube',
        json: {
          type: 'mekanism:mek_data',
          category: 'misc',
          key: {
            A: { tag: 'mekanism:alloys/atomic' },
            E: { item: 'mekanism:energy_tablet' },
            I: { tag: 'c:ingots/electrum' },
            P: { item: 'mekanism:elite_energy_cube' }
          },
          pattern: ['AEA', 'IPI', 'AEA'],
          result: { count: 1, id: 'mekanism:ultimate_energy_cube' }
        }
      },
      {
        id: 'mekanism_mek_data/chemical_oxidizer',
        json: {
          type: 'mekanism:mek_data',
          category: 'misc',
          key: {
            B: { item: 'mekanism:dynamic_tank' },
            A: { tag: 'c:ingots/osmiridium' },
            C: { tag: 'c:circuits/advanced' },
            P: { tag: 'mekanism:personal_storage' },
            T: { item: 'mekanism:basic_chemical_tank' },
            D: { item: 'mekanism:steel_casing' }
          },
          pattern: ['ACA', 'PDT', 'BCB'],
          result: { count: 1, id: 'mekanism:chemical_oxidizer' }
        }
      },
      {
        id: 'mekanism_mek_data/chemical_infuser',
        json: {
          type: 'mekanism:mek_data',
          category: 'misc',
          key: {
            A: { tag: 'c:ingots/osmiridium' },
            C: { tag: 'c:circuits/advanced' },
            T: { item: 'mekanism:basic_chemical_tank' },
            X: { item: 'mekanism:steel_casing' },
            Y: { item: 'mekanism:gauge_dropper' }
          },
          pattern: ['ACA', 'TXT', 'AYA'],
          result: { count: 1, id: 'mekanism:chemical_infuser' }
        }
      },
      {
        id: 'mekanism_mek_data/advanced_bin',
        json: {
          type: 'mekanism:mek_data',
          category: 'misc',
          key: {
            A: { tag: 'mekanism:alloys/infused' },
            C: { tag: 'c:circuits/advanced' },
            P: { item: 'mekanism:basic_bin' },
            _: { tag: 'c:plates/iron' }
          },
          pattern: ['_C_', 'APA', '___'],
          result: { count: 1, id: 'mekanism:advanced_bin' }
        }
      },
      {
        id: 'mekanism_mek_data/elite_bin',
        json: {
          type: 'mekanism:mek_data',
          category: 'misc',
          key: {
            A: { tag: 'mekanism:alloys/reinforced' },
            C: { tag: 'c:circuits/elite' },
            P: { item: 'mekanism:advanced_bin' },
            _: { tag: 'c:plates/iron' }
          },
          pattern: ['_C_', 'APA', '___'],
          result: { count: 1, id: 'mekanism:elite_bin' }
        }
      },
      {
        id: 'mekanism_mek_data/ultimate_bin',
        json: {
          type: 'mekanism:mek_data',
          category: 'misc',
          key: {
            A: { tag: 'mekanism:alloys/atomic' },
            C: { tag: 'c:circuits/ultimate' },
            P: { item: 'mekanism:elite_bin' },
            _: { tag: 'c:plates/iron' }
          },
          pattern: ['_C_', 'APA', '___'],
          result: { count: 1, id: 'mekanism:ultimate_bin' }
        }
      },
      {
        id: 'mekanism_mek_data/digital_miner',
        json: {
          type: 'mekanism:mek_data',
          category: 'misc',
          key: {
            A: { tag: 'mekanism:alloys/atomic' },
            C: { tag: 'c:circuits/ultimate' },
            R: { item: 'mekanism:robit' },
            S: { item: 'mekanism:logistical_sorter' },
            T: { item: 'mekanism:teleportation_core' },
            X: { item: 'mekanism:steel_casing' }
          },
          pattern: ['ACA', 'SXS', 'TRT'],
          result: { count: 1, id: 'mekanism:digital_miner' }
        }
      },
      {
        id: 'mekanism_mek_data/purification_chamber',
        json: {
          type: 'mekanism:mek_data',
          category: 'misc',
          key: {
            A: { item: 'mekanism:electrolytic_core' },
            C: { tag: 'c:circuits/advanced' },
            O: { tag: 'c:ingots/osmiridium' },
            X: { item: 'mekanism:steel_casing' },
            P: { item: 'mekanism:enrichment_chamber' }
          },
          pattern: ['OCO', 'AXA', 'OPO'],
          result: { count: 1, id: 'mekanism:purification_chamber' }
        }
      },
      {
        id: 'mekanism_mek_data/rotary_condensentrator',
        json: {
          type: 'mekanism:mek_data',
          category: 'misc',
          key: {
            F: { item: 'mekanism:basic_fluid_tank' },
            C: { tag: 'c:circuits/basic' },
            E: { item: 'mekanism:energy_tablet' },
            O: { tag: 'c:ingots/osmiridium' },
            T: { item: 'mekanism:basic_chemical_tank' },
            X: { item: 'mekanism:steel_casing' }
          },
          pattern: ['OCO', 'TXF', 'OEO'],
          result: { count: 1, id: 'mekanism:rotary_condensentrator' }
        }
      },
      {
        id: 'mekanism_mek_data/chemical_injection_chamber',
        json: {
          type: 'mekanism:mek_data',
          category: 'misc',
          key: {
            P: { item: 'mekanism:purification_chamber' },
            A: { tag: 'c:ingots/osmiridium' },
            C: { tag: 'c:circuits/elite' },
            I: { item: 'mekanism:gauge_dropper' },
            X: { item: 'mekanism:steel_casing' }
          },
          pattern: ['ACA', 'IXI', 'APA'],
          result: { count: 1, id: 'mekanism:chemical_injection_chamber' }
        }
      },
      {
        id: 'mekanism_mek_data/chemical_dissolution_chamber',
        json: {
          type: 'mekanism:mek_data',
          category: 'misc',
          key: {
            T: { tag: 'c:circuits/ultimate' },
            I: { tag: 'c:ingots/refined_obsidian' },
            C: { item: 'mekanism:basic_chemical_tank' },
            X: { item: 'mekanism:steel_casing' },
            Y: { item: 'techreborn:drain' }
          },
          pattern: ['ITI', 'CXC', 'IYI'],
          result: { count: 1, id: 'mekanism:chemical_dissolution_chamber' }
        }
      },
      {
        id: 'mekanism_mek_data/chemical_washer',
        json: {
          type: 'mekanism:mek_data',
          category: 'misc',
          key: {
            C: { item: 'mekanism:basic_fluid_tank' },
            B: { tag: 'c:circuits/ultimate' },
            I: { tag: 'c:ingots/refined_obsidian' },
            T: { item: 'mekanism:basic_chemical_tank' },
            X: { item: 'mekanism:steel_casing' },
            Y: { item: 'techreborn:industrial_centrifuge' }
          },
          pattern: ['IBI', 'CXT', 'IYI'],
          result: { count: 1, id: 'mekanism:chemical_washer' }
        }
      },
      {
        id: 'mekanism_mek_data/fluidic_plenisher',
        json: {
          type: 'mekanism:mek_data',
          category: 'misc',
          key: {
            C: { tag: 'c:circuits/basic' },
            D: { item: 'techreborn:drain' },
            I: { tag: 'c:ingots/iron' },
            P: { item: 'mekanism:electric_pump' }
          },
          pattern: ['IDI', 'IPI', 'ICI'],
          result: { count: 1, id: 'mekanism:fluidic_plenisher' }
        }
      },
      {
        id: 'mekanism_mek_data/resistive_heater',
        json: {
          type: 'mekanism:mek_data',
          category: 'misc',
          key: {
            E: { item: 'mekanism:energy_tablet' },
            I: { item: 'techreborn:cupronickel_heating_coil' },
            O: { tag: 'c:ingots/osmiridium' },
            R: { tag: 'c:dusts/redstone' },
            X: { item: 'mekanism:steel_casing' }
          },
          pattern: ['III', 'RXR', 'OEO'],
          result: { count: 1, id: 'mekanism:resistive_heater' }
        }
      },
      {
        id: 'mekanism_mek_data/qio_drive_array',
        json: {
          type: 'mekanism:mek_data',
          category: 'misc',
          key: {
            A: { tag: 'mekanism:personal_storage' },
            C: { tag: 'c:circuits/ultimate' },
            G: { item: 'techreborn:digital_display' },
            I: { item: 'mekanism:hdpe_sheet' },
            T: { item: 'mekanism:teleportation_core' }
          },
          pattern: ['IGI', 'CAC', 'ITI'],
          result: { count: 1, id: 'mekanism:qio_drive_array' }
        }
      },
      {
        id: 'mekanism_mek_data/scuba_tank',
        json: {
          type: 'mekanism:mek_data',
          category: 'equipment',
          key: {
            A: { tag: 'mekanism:alloys/infused' },
            C: { tag: 'c:circuits/basic' },
            S: { tag: 'c:ingots/brass' },
            T: { item: 'mekanism:basic_chemical_tank' }
          },
          pattern: ['SCS', 'STS', 'SAS'],
          result: { count: 1, id: 'mekanism:scuba_tank' }
        }
      },
      {
        id: 'mekanism_mek_data/jetpack',
        json: {
          type: 'mekanism:mek_data',
          category: 'misc',
          key: {
            C: { tag: 'c:circuits/basic' },
            A: { tag: 'c:alloys/advanced' },
            S: { tag: 'c:ingots/steel' },
            T: { item: 'mekanism:basic_chemical_tank' }
          },
          pattern: ['SCS', 'ATA', 'AAA'],
          result: { count: 1, id: 'mekanism:jetpack' }
        }
      },
      {
        id: 'mekanism_mek_data/flamethrower',
        json: {
          type: 'mekanism:mek_data',
          category: 'equipment',
          key: {
            O: { tag: 'c:ingots/osmiridium' },
            C: { tag: 'c:circuits/advanced' },
            A: { tag: 'c:alloys/advanced' },
            S: { item: 'minecraft:flint_and_steel' },
            T: { item: 'mekanism:basic_chemical_tank' }
          },
          pattern: [' AO', 'ATS', 'OC '],
          result: { count: 1, id: 'mekanism:flamethrower' }
        }
      },
      {
        id: 'mekanism_mek_data/electric_bow',
        json: {
          type: 'mekanism:mek_data',
          category: 'equipment',
          key: {
            S: { tag: 'c:strings' },
            T: { tag: 'c:ingots/titanium' },
            E: { item: 'mekanism:energy_tablet' }
          },
          pattern: [' TS', 'TES', ' TS'],
          result: { count: 1, id: 'mekanism:electric_bow' }
        }
      },
      {
        id: 'mekanism_mek_data/robit',
        json: {
          type: 'mekanism:mek_data',
          category: 'misc',
          key: {
            A: { tag: 'c:circuits/ultimate' },
            E: { item: 'mekanism:energy_tablet' },
            I: { tag: 'c:plates/steel' },
            P: { tag: 'mekanism:personal_storage' },
            T: { tag: 'c:ingots/titanium' }
          },
          pattern: ['TTT', 'EAE', 'IPI'],
          result: { count: 1, id: 'mekanism:robit' }
        }
      },
      {
        id: 'mekanism_reaction/pellet_plutonium',
        json: {
          type: 'mekanism:reaction',
          chemical_input: { amount: 250, chemical: 'mekanism:plutonium' },
          chemical_output: { amount: 1000, id: 'mekanism:spent_nuclear_waste' },
          duration: 100,
          fluid_input: { amount: 1000, tag: 'minecraft:water' },
          item_input: { count: 1, tag: 'c:dusts/fluorite' },
          item_output: { count: 1, id: 'mekanism:pellet_plutonium' }
        }
      },
      {
        id: 'mekanism_reaction/pellet_antimatter',
        json: {
          type: 'mekanism:reaction',
          chemical_input: { amount: 500, chemical: 'mekanism:antimatter' },
          chemical_output: { amount: 100, id: 'mekanism:nuclear_waste' },
          duration: 100,
          fluid_input: { amount: 200, fluid: 'mekanism:uranium_hexafluoride' },
          item_input: { count: 1, item: 'techreborn:uu_matter' },
          item_output: { count: 1, id: 'mekanism:pellet_antimatter' }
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
