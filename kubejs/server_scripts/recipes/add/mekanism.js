// ============================================================================
// mekanism — Recipes (Ported from KubeJS Studio)
// ============================================================================

ServerEvents.recipes(e => {
    const SHAPED_RECIPES = [
      {
        id: 'shaped/solar_neutron_activator',
        output: 'mekanism:solar_neutron_activator',
        pattern: ['#A#', 'BCB', 'DDD'],
        key: {
          '#': '#mekanism:alloys/reinforced',
          A: 'mekanism:hdpe_sheet',
          B: '#c:circuits/elite',
          C: 'mekanism:steel_casing',
          D: '#c:ingots/osmiridium'
        }
      },
      {
        id: 'shaped/enrichment_chamber',
        output: 'mekanism:enrichment_chamber',
        pattern: ['#A#', 'DCD', '#E#'],
        key: {
          '#': '#c:ingots/osmiridium',
          A: '#c:circuits/basic',
          C: 'mekanism:steel_casing',
          D: 'mekanism:electrolytic_core',
          E: 'techreborn:extractor'
        }
      },
      {
        id: 'shaped/gauge_dropper',
        output: 'mekanism:gauge_dropper',
        pattern: [' # ', 'A A', 'AAA'],
        key: { '#': '#c:rods/iron', A: '#c:glass_panes' }
      },
      {
        id: 'shaped/antiprotonic_nucleosynthesizer',
        output: 'mekanism:antiprotonic_nucleosynthesizer',
        pattern: ['#A#', 'BCB', '#A#'],
        key: {
          '#': 'mekanism:hdpe_sheet',
          A: '#c:circuits/ultimate',
          B: '#c:pellets/antimatter',
          C: 'mekanism:steel_casing'
        }
      },
      {
        id: 'shaped/basic_bin',
        output: 'mekanism:basic_bin',
        pattern: ['#A#', 'B B', '###'],
        key: {
          '#': '#c:plates/iron',
          A: '#c:circuits/basic',
          B: '#mekanism:alloys/basic'
        }
      },
      {
        id: 'shaped/electric_pump',
        output: 'mekanism:electric_pump',
        pattern: [' # ', 'ABA', 'CCC'],
        key: {
          '#': 'minecraft:bucket',
          A: '#mekanism:alloys/infused',
          B: 'mekanism:steel_casing',
          C: '#c:ingots/osmiridium'
        }
      },
      {
        id: 'shaped/logistical_sorter',
        output: 'mekanism:logistical_sorter',
        pattern: ['#A#', '#B#', '###'],
        key: {
          '#': '#c:ingots/osmiridium',
          A: 'minecraft:piston',
          B: '#c:circuits/basic'
        }
      },
      {
        id: 'shaped/basic_mechanical_pipe',
        output: Item.of('mekanism:basic_mechanical_pipe', 8),
        pattern: ['#A#'],
        key: { '#': '#c:ingots/steel', A: 'techreborn:rubber' }
      },
      {
        id: 'shaped/security_desk',
        output: 'mekanism:security_desk',
        pattern: ['#A#', 'BCB', '#D#'],
        key: {
          '#': '#c:ingots/osmiridium',
          A: '#c:glass_blocks/cheap',
          B: '#c:circuits/elite',
          C: 'mekanism:steel_casing',
          D: 'mekanism:network_reader'
        }
      },
      {
        id: 'shaped/mekasuit_helmet',
        output: 'mekanism:mekasuit_helmet',
        pattern: ['#A#', '#B#', 'CDC'],
        key: {
          '#': 'mekanism:hdpe_sheet',
          A: '#c:circuits/ultimate',
          B: 'techreborn:nano_helmet',
          C: '#c:pellets/polonium',
          D: 'mekanism:basic_induction_cell'
        }
      },
      {
        id: 'shaped/mekasuit_bodyarmor',
        output: 'mekanism:mekasuit_bodyarmor',
        pattern: ['#A#', '#B#', 'CDC'],
        key: {
          '#': 'mekanism:hdpe_sheet',
          A: '#c:circuits/ultimate',
          B: 'techreborn:nano_chestplate',
          C: '#c:pellets/polonium',
          D: 'mekanism:basic_induction_cell'
        }
      },
      {
        id: 'shaped/mekasuit_pants',
        output: 'mekanism:mekasuit_pants',
        pattern: ['#A#', '#B#', 'CDC'],
        key: {
          '#': 'mekanism:hdpe_sheet',
          A: '#c:circuits/ultimate',
          B: 'techreborn:nano_leggings',
          C: '#c:pellets/polonium',
          D: 'mekanism:basic_induction_cell'
        }
      },
      {
        id: 'shaped/mekasuit_boots',
        output: 'mekanism:mekasuit_boots',
        pattern: ['#A#', '#B#', 'CDC'],
        key: {
          '#': 'mekanism:hdpe_sheet',
          A: '#c:circuits/ultimate',
          B: 'techreborn:nano_boots',
          C: '#c:pellets/polonium',
          D: 'mekanism:basic_induction_cell'
        }
      },
      {
        id: 'shaped/qio_drive_base',
        output: 'mekanism:qio_drive_base',
        pattern: ['#A#', 'ABA', '#A#'],
        key: {
          '#': '#c:ingots/steel',
          A: 'mekanism:ultimate_control_circuit',
          B: '#c:ender_pearls'
        }
      },
      {
        id: 'shaped/steel_casing',
        output: 'mekanism:steel_casing',
        pattern: ['###', '#A#', '###'],
        key: { '#': '#c:ingots/osmiridium', A: 'enderio:dark_bimetal_gear' }
      },
      {
        id: 'shaped/metallurgic_infuser',
        output: 'mekanism:metallurgic_infuser',
        pattern: ['###', 'ABA', '#C#'],
        key: {
          '#': '#c:ingots/osmiridium',
          A: '#c:dusts/redstone',
          B: 'mekanism:steel_casing',
          C: 'techreborn:chemical_reactor'
        }
      },
      {
        id: 'shaped/osmium_compressor',
        output: 'mekanism:osmium_compressor',
        pattern: ['#A#', 'BCB', '#D#'],
        key: {
          '#': '#c:ingots/osmiridium',
          A: '#c:circuits/advanced',
          B: 'mekanism:basic_fluid_tank',
          C: 'mekanism:steel_casing',
          D: 'techreborn:compressor'
        }
      },
      {
        id: 'shaped/crusher',
        output: 'mekanism:crusher',
        pattern: ['#A#', 'BCB', '#D#'],
        key: {
          '#': '#c:ingots/osmiridium',
          A: '#c:circuits/basic',
          B: 'minecraft:piston',
          C: 'mekanism:steel_casing',
          D: 'techreborn:grinder'
        }
      },
      {
        id: 'shaped/electrolytic_separator',
        output: 'mekanism:electrolytic_separator',
        pattern: ['#A#', 'BCB', '#D#'],
        key: {
          '#': '#c:ingots/osmiridium',
          A: 'mekanism:advanced_control_circuit',
          B: 'mekanism:electrolytic_core',
          C: 'mekanism:steel_casing',
          D: 'techreborn:industrial_centrifuge'
        }
      },
      {
        id: 'shaped/chemical_crystallizer',
        output: 'mekanism:chemical_crystallizer',
        pattern: ['#A#', 'BCB', '#D#'],
        key: {
          '#': '#c:ingots/refined_obsidian',
          A: '#c:circuits/ultimate',
          B: '#c:gems/fluorite',
          C: 'mekanism:steel_casing',
          D: 'techreborn:chemical_reactor'
        }
      },
      {
        id: 'shaped/basic_chemical_tank',
        output: 'mekanism:basic_chemical_tank',
        pattern: ['#A#', 'A A', '#A#'],
        key: { '#': '#mekanism:alloys/basic', A: '#c:ingots/steel' }
      },
      {
        id: 'shaped/combiner',
        output: 'mekanism:combiner',
        pattern: ['#A#', 'BCB', '#D#'],
        key: {
          '#': '#c:ingots/osmiridium',
          A: '#c:circuits/elite',
          B: '#c:chests/wooden',
          C: 'mekanism:steel_casing',
          D: 'techreborn:assembly_machine'
        }
      },
      {
        id: 'shaped/energized_smelter',
        output: 'mekanism:energized_smelter',
        pattern: ['#A#', 'BCB', '#D#'],
        key: {
          '#': '#c:ingots/osmiridium',
          A: '#c:circuits/basic',
          B: '#c:chests/wooden',
          C: 'mekanism:steel_casing',
          D: 'techreborn:iron_furnace'
        }
      },
      {
        id: 'shaped/precision_sawmill',
        output: 'mekanism:precision_sawmill',
        pattern: ['#A#', 'BCB', '#A#'],
        key: {
          '#': '#c:ingots/osmiridium',
          A: '#c:circuits/advanced',
          B: 'immersiveengineering:sawblade',
          C: 'mekanism:steel_casing'
        }
      },
      {
        id: 'shaped/seismic_vibrator',
        output: 'mekanism:seismic_vibrator',
        pattern: ['#A#', '#B#', '#C#'],
        key: {
          '#': 'emendatusenigmatica:titanium_ingot',
          A: '#c:circuits/elite',
          B: 'mekanism:steel_casing',
          C: 'railcraft:charge_motor'
        }
      },
      {
        id: 'shaped/nutritional_liquifier',
        output: 'mekanism:nutritional_liquifier',
        pattern: ['#A#', 'BCB', 'DED'],
        key: {
          '#': '#c:ingots/osmiridium',
          A: '#c:circuits/basic',
          B: 'minecraft:bowl',
          C: 'mekanism:steel_casing',
          D: '#mekanism:colorable/glass',
          E: 'techreborn:grinder'
        }
      },
      {
        id: 'shaped/formulaic_assemblicator',
        output: 'mekanism:formulaic_assemblicator',
        pattern: ['#A#', 'BCB', '#D#'],
        key: {
          '#': '#c:ingots/osmiridium',
          A: '#c:circuits/basic',
          B: 'mekanism:crafting_formula',
          C: 'mekanism:steel_casing',
          D: 'techreborn:auto_crafting_table'
        }
      },
      {
        id: 'shaped/pigment_extractor',
        output: 'mekanism:pigment_extractor',
        pattern: ['#A#', 'BCD', '#E#'],
        key: {
          '#': '#c:ingots/osmiridium',
          A: '#c:circuits/basic',
          B: '#c:chests/wooden',
          C: 'mekanism:steel_casing',
          D: 'mekanism:basic_fluid_tank',
          E: 'techreborn:extractor'
        }
      },
      {
        id: 'shaped/pigment_mixer',
        output: 'mekanism:pigment_mixer',
        pattern: ['#A#', 'BCB', '#D#'],
        key: {
          '#': '#c:ingots/osmiridium',
          A: '#c:circuits/elite',
          B: 'mekanism:hdpe_rod',
          C: 'mekanism:steel_casing',
          D: 'techreborn:industrial_centrifuge'
        }
      },
      {
        id: 'shaped/painting_machine_2',
        output: 'mekanism:painting_machine',
        pattern: ['#A#', 'BCB', '#D#'],
        key: {
          '#': '#c:ingots/osmiridium',
          A: '#c:circuits/advanced',
          B: 'mekanism:dye_base',
          C: 'mekanism:steel_casing',
          D: 'techreborn:painting_tool'
        }
      },
      {
        id: 'shaped/oredictionificator',
        output: 'mekanism:oredictionificator',
        pattern: ['#A#', 'BCB', '###'],
        key: {
          '#': '#c:ingots/steel',
          A: '#c:circuits/basic',
          B: '#c:chests/wooden',
          C: 'mekanism:dictionary'
        }
      },
      {
        id: 'shaped/fuelwood_heater',
        output: 'mekanism:fuelwood_heater',
        pattern: ['#A#', 'BCB', 'DDD'],
        key: {
          '#': 'techreborn:cupronickel_heating_coil',
          A: '#c:circuits/basic',
          B: 'techreborn:iron_furnace',
          C: 'mekanism:steel_casing',
          D: '#c:ingots/steel'
        }
      },
      {
        id: 'shaped/modification_station',
        output: 'mekanism:modification_station',
        pattern: ['#A#', 'BCB', '#D#'],
        key: {
          '#': '#c:ingots/osmiridium',
          A: '#c:circuits/ultimate',
          B: '#c:pellets/polonium',
          C: 'mekanism:steel_casing',
          D: '#c:chests/wooden'
        }
      },
      {
        id: 'shaped/qio_dashboard',
        output: 'mekanism:qio_dashboard',
        pattern: ['#A#', 'ABA', '#C#'],
        key: {
          '#': '#c:ingots/lead',
          A: '#c:ender_pearls',
          B: 'techreborn:digital_display',
          C: 'mekanism:teleportation_core'
        }
      },
      {
        id: 'shaped/qio_exporter',
        output: 'mekanism:qio_exporter',
        pattern: [' # ', 'ABA', 'CDC'],
        key: {
          '#': 'mekanism:teleportation_core',
          A: '#c:ender_pearls',
          B: '#c:circuits/ultimate',
          C: '#c:ingots/osmiridium',
          D: 'minecraft:piston'
        }
      },
      {
        id: 'shaped/qio_importer',
        output: 'mekanism:qio_importer',
        pattern: [' # ', 'ABA', 'CDC'],
        key: {
          '#': 'mekanism:teleportation_core',
          A: '#c:ender_pearls',
          B: '#c:circuits/ultimate',
          C: '#c:ingots/osmiridium',
          D: 'minecraft:sticky_piston'
        }
      },
      {
        id: 'shaped/industrial_alarm',
        output: 'mekanism:industrial_alarm',
        pattern: ['#A#', 'BBB'],
        key: {
          '#': '#c:circuits/basic',
          A: 'minecraft:redstone_lamp',
          B: '#c:ingots/iron'
        }
      },
      {
        id: 'shaped/induction_casing',
        output: Item.of('mekanism:induction_casing', 4),
        pattern: [' # ', '#A#', ' # '],
        key: { '#': '#c:ingots/refined_iron', A: 'mekanism:energy_tablet' }
      },
      {
        id: 'shaped/configurator',
        output: 'mekanism:configurator',
        pattern: [' # ', ' A#', 'A  '],
        key: { '#': '#c:ingots/iron', A: '#c:ingots/osmiridium' }
      },
      {
        id: 'shaped/dosimeter',
        output: 'mekanism:dosimeter',
        pattern: ['###', '#A#', 'BBB'],
        key: {
          '#': '#c:ingots/bronze',
          A: '#c:dusts/redstone',
          B: '#c:ingots/lead'
        }
      },
      {
        id: 'shaped/geiger_counter',
        output: 'mekanism:geiger_counter',
        pattern: ['###', '#A#', ' # '],
        key: { '#': '#c:ingots/electrum', A: '#c:circuits/basic' }
      },
      {
        id: 'shaped/scuba_mask',
        output: 'mekanism:scuba_mask',
        pattern: ['#A#', 'BCB', 'A#A'],
        key: {
          '#': '#c:ingots/brass',
          A: '#c:ingots/steel',
          B: '#c:glass_blocks/cheap',
          C: '#c:circuits/basic'
        }
      },
      {
        id: 'shaped/cardboard_box',
        output: 'mekanism:cardboard_box',
        pattern: ['###', '#A#', '###'],
        key: { '#': 'natures_spirit:paper_panel', A: 'immersiveengineering:crate' }
      },
      {
        id: 'shaped/canteen',
        output: 'mekanism:canteen',
        pattern: [' # ', 'ABA', 'AAA'],
        key: {
          '#': '#c:ingots/tin',
          A: 'emendatusenigmatica:steel_ingot',
          B: 'minecraft:bowl'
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
            '#': { tag: 'mekanism:personal_storage' },
            C: { tag: 'c:circuits/ultimate' },
            G: { item: 'techreborn:digital_display' },
            I: { item: 'mekanism:hdpe_sheet' },
            T: { item: 'mekanism:teleportation_core' }
          },
          pattern: ['IGI', 'C#C', 'ITI'],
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
