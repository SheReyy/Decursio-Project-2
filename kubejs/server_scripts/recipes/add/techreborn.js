// ============================================================================
// techreborn — Recipes (Ported from KubeJS Studio)
// ============================================================================

ServerEvents.recipes(e => {
    const SHAPED_RECIPES = [
      {
        id: 'shaped/resin_basin',
        output: 'techreborn:resin_basin',
        pattern: ['# #', '#A#', '#B#'],
        key: {
          '#': 'techreborn:rubber_planks',
          A: 'techreborn:treetap',
          B: 'techreborn:rubber_trapdoor'
        }
      },
      {
        id: 'shaped/iridium_neutron_reflector',
        output: 'techreborn:iridium_neutron_reflector',
        pattern: ['###', '#A#', '###'],
        key: {
          '#': 'techreborn:thick_neutron_reflector',
          A: 'techreborn:iridium_alloy_plate'
        }
      },
      {
        id: 'shaped/alloy_smelter_2',
        output: 'techreborn:alloy_smelter',
        pattern: ['#A#', 'BCB', 'ADA'],
        key: {
          '#': 'techreborn:electric_furnace',
          A: '#c:ingots/refined_iron',
          B: 'techreborn:cupronickel_heating_coil',
          C: 'techreborn:basic_machine_frame',
          D: 'techreborn:electronic_circuit'
        }
      },
      {
        id: 'shaped/advanced_solar_panel',
        output: 'techreborn:advanced_solar_panel',
        pattern: ['###', 'AAA', 'BCB'],
        key: {
          '#': '#enderio:fused_quartz',
          A: 'enderio:photovoltaic_plate',
          B: 'techreborn:electronic_circuit',
          C: 'techreborn:basic_solar_panel'
        }
      },
      {
        id: 'shaped/industrial_solar_panel',
        output: 'techreborn:industrial_solar_panel',
        pattern: ['###', 'AAA', 'BCB'],
        key: {
          '#': '#enderio:fused_quartz',
          A: 'enderio:photovoltaic_plate',
          B: 'techreborn:advanced_circuit',
          C: 'techreborn:advanced_solar_panel'
        }
      },
      {
        id: 'shaped/ultimate_solar_panel',
        output: 'techreborn:ultimate_solar_panel',
        pattern: ['###', 'AAA', 'BCB'],
        key: {
          '#': '#enderio:fused_quartz',
          A: 'enderio:photovoltaic_plate',
          B: 'techreborn:industrial_circuit',
          C: 'techreborn:industrial_solar_panel'
        }
      },
      {
        id: 'shaped/gas_turbine',
        output: 'techreborn:gas_turbine',
        pattern: ['#A#', 'BCB', '#A#'],
        key: {
          '#': '#c:plates/invar',
          A: 'techreborn:advanced_circuit',
          B: 'mekanismgenerators:turbine_blade',
          C: 'techreborn:reinforced_glass'
        },
        group: 'gas_turbine'
      },
      {
        id: 'shaped/gas_turbine_2',
        output: 'techreborn:gas_turbine',
        pattern: ['#A#', 'BCB', '#A#'],
        key: {
          '#': '#c:plates/aluminum',
          A: 'techreborn:advanced_circuit',
          B: 'mekanismgenerators:turbine_blade',
          C: 'techreborn:reinforced_glass'
        },
        group: 'gas_turbine'
      },
      {
        id: 'shaped/quantum_solar_panel',
        output: 'techreborn:quantum_solar_panel',
        pattern: ['###', 'AAA', 'BCB'],
        key: {
          '#': 'extendedae:assembler_matrix_glass',
          A: 'mekanism:pellet_antimatter',
          B: 'oritech:prometheum_ingot',
          C: 'techreborn:ultimate_solar_panel'
        }
      },
      {
        id: 'shaped/basic_solar_panel',
        output: 'techreborn:basic_solar_panel',
        pattern: ['###', 'AAA', 'BCB'],
        key: {
          '#': '#c:glass',
          A: '#c:dusts/coal',
          B: 'techreborn:electronic_circuit',
          C: 'techreborn:solid_fuel_generator'
        }
      },
      {
        id: 'shaped/quantum_chestplate',
        output: 'techreborn:quantum_chestplate',
        pattern: ['# #', 'ABA', 'CDC'],
        key: {
          '#': '#c:plates/tungstensteel',
          A: 'techreborn:superconductor',
          B: 'oritech:exo_jetpack',
          C: 'techreborn:data_storage_chip',
          D: 'techreborn:iridium_neutron_reflector'
        }
      },
      {
        id: 'shaped/chunk_loader',
        output: 'techreborn:chunk_loader',
        pattern: ['#AB', 'CDE', 'FGH'],
        key: {
          '#': '#c:plates/ruby',
          A: 'railcraft:personal_world_spike',
          B: '#c:plates/emerald',
          C: '#c:plates/lapis',
          D: 'techreborn:industrial_machine_frame',
          E: '#c:plates/redstone',
          F: '#c:plates/obsidian',
          G: '#c:plates/quartz',
          H: '#c:plates/coal'
        }
      },
      {
        id: 'shaped/ev_transformer',
        output: 'techreborn:ev_transformer',
        pattern: ['#', 'A', '#'],
        key: { '#': 'techreborn:glassfiber_cable', A: 'techreborn:hv_transformer' }
      },
      {
        id: 'shaped/creative_solar_panel',
        output: 'techreborn:creative_solar_panel',
        pattern: ['AAA', 'BBB', 'CDC'],
        key: {
          A: 'extendedae:assembler_matrix_glass',
          B: 'avaritia:enhancement_core',
          C: 'avaritia:infinity_ingot',
          D: 'techreborn:quantum_solar_panel'
        }
      }
    ]

    const CUSTOM_RECIPES = [
      {
        id: 'overgeared_forging/bronze_helmet',
        json: {
          type: 'overgeared:forging',
          category: 'ARMORS',
          hammering: 3,
          has_polishing: false,
          need_quenching: false,
          key: { '#': { item: 'overgeared:heated_bronze_ingot' } },
          pattern: ['###', '# #'],
          result: { id: 'techreborn:bronze_helmet', count: 1 },
          show_notification: false,
          tier: 'iron'
        }
      },
      {
        id: 'overgeared_forging/bronze_chestplate',
        json: {
          type: 'overgeared:forging',
          category: 'ARMORS',
          hammering: 5,
          has_polishing: false,
          need_quenching: false,
          key: { '#': { item: 'overgeared:heated_bronze_ingot' } },
          pattern: ['# #', '###', '###'],
          result: { id: 'techreborn:bronze_chestplate', count: 1 },
          show_notification: false,
          tier: 'iron'
        }
      },
      {
        id: 'overgeared_forging/bronze_leggings',
        json: {
          type: 'overgeared:forging',
          category: 'ARMORS',
          hammering: 4,
          has_polishing: false,
          need_quenching: false,
          key: { '#': { item: 'overgeared:heated_bronze_ingot' } },
          pattern: ['###', '# #', '# #'],
          result: { id: 'techreborn:bronze_leggings', count: 1 },
          show_notification: false,
          tier: 'iron'
        }
      },
      {
        id: 'overgeared_forging/bronze_boots',
        json: {
          type: 'overgeared:forging',
          category: 'ARMORS',
          hammering: 3,
          has_polishing: false,
          need_quenching: false,
          key: { '#': { item: 'overgeared:heated_bronze_ingot' } },
          pattern: ['# #', '# #'],
          result: { id: 'techreborn:bronze_boots', count: 1 },
          show_notification: false,
          tier: 'iron'
        }
      },
      {
        id: 'techreborn_grinder/sphalerite_dust',
        json: {
          type: 'techreborn:grinder',
          ingredients: [{ tag: 'c:ores/zinc' }],
          outputs: [{ count: 2, id: 'techreborn:sphalerite_dust' }],
          power: 2,
          time: 220
        }
      },
      {
        id: 'techreborn_industrial_grinder/sphalerite_dust',
        json: {
          type: 'techreborn:industrial_grinder',
          fluid: { amount: { value: 1000 }, fluid: 'techreborn:sodium_persulfate' },
          ingredients: [{ tag: 'c:ores/zinc' }],
          outputs: [
            { count: 5, id: 'techreborn:sphalerite_dust' },
            { count: 3, id: 'emendatusenigmatica:zinc_dust' },
            { count: 1, id: 'techreborn:yellow_garnet_dust' }
          ],
          power: 64,
          time: 100
        }
      },
      {
        id: 'techreborn_industrial_grinder/sphalerite_dust_2',
        json: {
          type: 'techreborn:industrial_grinder',
          fluid: { amount: { value: 1000 }, fluid: 'minecraft:water' },
          ingredients: [{ tag: 'c:ores/zinc' }],
          outputs: [
            { count: 5, id: 'techreborn:sphalerite_dust' },
            { count: 1, id: 'emendatusenigmatica:zinc_dust' },
            { count: 1, id: 'techreborn:yellow_garnet_small_dust' }
          ],
          power: 64,
          time: 100
        }
      },
      {
        id: 'techreborn_grinder/limestone_dust',
        json: {
          type: 'techreborn:grinder',
          ingredients: [{ tag: 'techreborn:limestone_dust_material' }],
          outputs: [{ count: 1, id: 'techreborn:limestone_dust' }],
          power: 2,
          time: 400
        }
      },
      {
        id: 'enderio_sag_milling/limestone_dust',
        json: {
          type: 'enderio:sag_milling',
          bonus: 'chance_only',
          energy: 2400,
          input: { tag: 'techreborn:limestone_dust_material' },
          outputs: [
            { item: { count: 1, id: 'techreborn:limestone_dust' } },
            { chance: 0.1, item: { count: 1, id: 'techreborn:limestone_dust' } }
          ]
        }
      },
      {
        id: 'immersiveengineering_crusher/limestone_dust',
        json: {
          type: 'immersiveengineering:crusher',
          energy: 2400,
          input: { tag: 'techreborn:limestone_dust_material' },
          result: { item: 'techreborn:limestone_dust' }
        }
      },
      {
        id: 'immersiveengineering_sawmill/rubber_planks',
        json: {
          type: 'immersiveengineering:sawmill',
          energy: 1600,
          input: { item: 'techreborn:rubber_log' },
          result: { id: 'techreborn:rubber_planks', count: 6 },
          secondaryOutputs: [{ tag: 'c:dusts/wood' }],
          stripped: { id: 'techreborn:rubber_log_stripped' },
          strippingSecondaries: [{ tag: 'c:dusts/wood' }]
        }
      },
      {
        id: 'immersiveengineering_sawmill/rubber_planks_2',
        json: {
          type: 'immersiveengineering:sawmill',
          energy: 800,
          input: { item: 'techreborn:rubber_log_stripped' },
          result: { id: 'techreborn:rubber_planks', count: 6 },
          secondaryOutputs: [{ tag: 'c:dusts/wood' }],
          strippingSecondaries: []
        }
      },
      {
        id: 'immersiveengineering_sawmill/rubber_planks_3',
        json: {
          type: 'immersiveengineering:sawmill',
          energy: 1600,
          input: { item: 'techreborn:rubber_wood' },
          result: { id: 'techreborn:rubber_planks', count: 6 },
          secondaryOutputs: [{ tag: 'c:dusts/wood' }],
          stripped: { id: 'techreborn:stripped_rubber_wood' },
          strippingSecondaries: [{ tag: 'c:dusts/wood' }]
        }
      },
      {
        id: 'immersiveengineering_sawmill/rubber_planks_4',
        json: {
          type: 'immersiveengineering:sawmill',
          energy: 800,
          input: { item: 'techreborn:stripped_rubber_wood' },
          result: { id: 'techreborn:rubber_planks', count: 6 },
          secondaryOutputs: [{ tag: 'c:dusts/wood' }],
          strippingSecondaries: []
        }
      },
      {
        id: 'techreborn_extractor/sap',
        json: {
          type: 'techreborn:extractor',
          ingredients: [{ item: 'techreborn:rubber_sapling' }],
          outputs: [{ count: 1, id: 'techreborn:sap' }],
          power: 10,
          time: 300
        }
      },
      {
        id: 'techreborn_extractor/sap_2',
        json: {
          type: 'techreborn:extractor',
          ingredients: [{ tag: 'techreborn:rubber_logs' }],
          outputs: [{ count: 1, id: 'techreborn:sap' }],
          power: 10,
          time: 300
        }
      },
      {
        id: 'techreborn_extractor/sap_3',
        json: {
          type: 'techreborn:extractor',
          ingredients: [{ item: 'minecraft:slime_ball' }],
          outputs: [{ count: 2, id: 'techreborn:sap' }],
          power: 10,
          time: 300
        }
      },
      {
        id: 'immersiveengineering_bottling_machine/raw_rubber',
        json: {
          type: 'immersiveengineering:bottling_machine',
          fluid: { amount: 250, fluid: 'immersiveengineering:vinegar' },
          input: { item: 'techreborn:sap' },
          results: [{ id: 'techreborn:raw_rubber' }]
        }
      },
      {
        id: 'techreborn_extractor/raw_rubber',
        json: {
          type: 'techreborn:extractor',
          ingredients: [{ item: 'techreborn:sap' }],
          outputs: [{ count: 3, id: 'techreborn:raw_rubber' }],
          power: 10,
          time: 300
        }
      },
      {
        id: 'techreborn_centrifuge/raw_rubber',
        json: {
          type: 'techreborn:centrifuge',
          ingredients: [{ count: 4, item: 'techreborn:sap' }],
          outputs: [{ count: 14, id: 'techreborn:raw_rubber' }],
          power: 5,
          time: 1300
        }
      },
      {
        id: 'immersiveengineering_alloy/rubber',
        json: {
          type: 'immersiveengineering:alloy',
          input0: { basePredicate: { item: 'techreborn:raw_rubber' }, count: 8 },
          input1: { basePredicate: { tag: 'c:dusts/sulfur' }, count: 1 },
          result: { basePredicate: { item: 'techreborn:rubber' }, count: 8 }
        }
      },
      {
        id: 'immersiveengineering_alloy/rubber_2',
        json: {
          type: 'immersiveengineering:alloy',
          input0: { basePredicate: { item: 'techreborn:raw_rubber' }, count: 2 },
          input1: { basePredicate: { tag: 'c:small_dusts/sulfur' }, count: 1 },
          result: { basePredicate: { item: 'techreborn:rubber' }, count: 2 }
        }
      },
      {
        id: 'immersiveengineering_arc_furnace/rubber',
        json: {
          type: 'immersiveengineering:arc_furnace',
          additives: [{ tag: 'c:dusts/sulfur' }],
          energy: 51200,
          input: { basePredicate: { item: 'techreborn:raw_rubber' }, count: 8 },
          results: [{ basePredicate: { item: 'techreborn:rubber' }, count: 8 }],
          time: 200
        }
      },
      {
        id: 'immersiveengineering_arc_furnace/rubber_2',
        json: {
          type: 'immersiveengineering:arc_furnace',
          additives: [{ basePredicate: { tag: 'c:small_dusts/sulfur' }, count: 1 }],
          energy: 12800,
          input: { basePredicate: { item: 'techreborn:raw_rubber' }, count: 2 },
          results: [{ basePredicate: { item: 'techreborn:rubber' }, count: 2 }],
          time: 200
        }
      },
      {
        id: 'techreborn_chemical_reactor/synthetic_redstone_crystal',
        json: {
          type: 'techreborn:chemical_reactor',
          ingredients: [
            { count: 32, tag: 'c:dusts/redstone' },
            { item: 'undergarden:regalium_crystal' }
          ],
          outputs: [{ count: 1, id: 'techreborn:synthetic_redstone_crystal' }],
          power: 50,
          time: 1200
        }
      },
      {
        id: 'techreborn_chemical_reactor/cell',
        json: {
          type: 'techreborn:chemical_reactor',
          ingredients: [
            {
              type: 'neoforge:components',
              items: 'techreborn:cell',
              components: { 'techreborn:fluid': 'oritech:still_oil' },
              strict: false
            },
            {
              type: 'neoforge:components',
              items: 'techreborn:cell',
              components: { 'techreborn:fluid': 'techreborn:nitrogen' },
              strict: false
            }
          ],
          outputs: [
            {
              components: { 'techreborn:fluid': 'techreborn:nitrofuel' },
              count: 2,
              id: 'techreborn:cell'
            }
          ],
          power: 30,
          time: 800
        }
      },
      {
        id: 'techreborn_distillation_tower/cell',
        json: {
          type: 'techreborn:distillation_tower',
          ingredients: [
            {
              type: 'neoforge:components',
              items: 'techreborn:cell',
              components: { 'techreborn:fluid': 'minecraft:empty' },
              strict: false,
              count: 16
            },
            {
              type: 'neoforge:components',
              items: 'techreborn:cell',
              components: { 'techreborn:fluid': 'oritech:still_oil' },
              strict: false,
              count: 16
            }
          ],
          outputs: [
            {
              components: { 'techreborn:fluid': 'oritech:still_naphtha' },
              count: 8,
              id: 'techreborn:cell'
            },
            {
              components: { 'techreborn:fluid': 'ad_astra:kerosene' },
              count: 8,
              id: 'techreborn:cell'
            },
            {
              components: { 'techreborn:fluid': 'oritech:still_heavy_oil' },
              count: 16,
              id: 'techreborn:cell'
            }
          ],
          power: 20,
          time: 400
        }
      },
      {
        id: 'techreborn_chemical_reactor/cell_2',
        json: {
          type: 'techreborn:chemical_reactor',
          ingredients: [
            {
              type: 'neoforge:components',
              items: 'techreborn:cell',
              components: { 'techreborn:fluid': 'techreborn:sulfur' },
              strict: false
            },
            {
              type: 'neoforge:components',
              items: 'techreborn:cell',
              components: { 'techreborn:fluid': 'minecraft:water' },
              strict: false
            }
          ],
          outputs: [
            {
              components: { 'techreborn:fluid': 'oritech:still_sulfuric_acid' },
              count: 2,
              id: 'techreborn:cell'
            }
          ],
          power: 30,
          time: 1200
        }
      },
      {
        id: 'techreborn_chemical_reactor/cell_3',
        json: {
          type: 'techreborn:chemical_reactor',
          ingredients: [
            {
              type: 'neoforge:components',
              items: 'techreborn:cell',
              components: { 'techreborn:fluid': 'techreborn:glyceryl' },
              strict: false
            },
            {
              type: 'neoforge:components',
              items: 'techreborn:cell',
              components: { 'techreborn:fluid': 'oritech:still_diesel' },
              strict: false
            }
          ],
          outputs: [
            {
              components: { 'techreborn:fluid': 'techreborn:nitro_diesel' },
              count: 2,
              id: 'techreborn:cell'
            }
          ],
          power: 30,
          time: 1000
        }
      },
      {
        id: 'mekanism_rotary/hydrogen',
        json: {
          type: 'mekanism:rotary',
          chemical_input: { amount: 1, chemical: 'mekanism:hydrogen' },
          chemical_output: { amount: 1, id: 'mekanism:hydrogen' },
          fluid_input: { amount: 1, tag: 'c:hydrogen' },
          fluid_output: { amount: 1, id: 'techreborn:hydrogen' }
        }
      },
      {
        id: 'techreborn_centrifuge/cell',
        json: {
          type: 'techreborn:centrifuge',
          ingredients: [
            {
              type: 'neoforge:components',
              items: 'techreborn:cell',
              components: { 'techreborn:fluid': 'techreborn:hydrogen' },
              strict: false,
              count: 4
            }
          ],
          outputs: [
            {
              components: { 'techreborn:fluid': 'mekanismgenerators:deuterium' },
              count: 1,
              id: 'techreborn:cell'
            },
            { count: 3, id: 'techreborn:cell' }
          ],
          power: 10,
          time: 4000
        }
      },
      {
        id: 'techreborn_centrifuge/cell_2',
        json: {
          type: 'techreborn:centrifuge',
          ingredients: [
            {
              type: 'neoforge:components',
              items: 'techreborn:cell',
              components: { 'techreborn:fluid': 'mekanismgenerators:deuterium' },
              strict: false,
              count: 4
            }
          ],
          outputs: [
            {
              components: { 'techreborn:fluid': 'mekanismgenerators:tritium' },
              count: 1,
              id: 'techreborn:cell'
            },
            { count: 3, id: 'techreborn:cell' }
          ],
          power: 10,
          time: 3000
        }
      },
      {
        id: 'techreborn_fusion_reactor/cell',
        json: {
          type: 'techreborn:fusion_reactor',
          ingredients: [
            {
              type: 'neoforge:components',
              items: 'techreborn:cell',
              components: { 'techreborn:fluid': 'mekanismgenerators:tritium' },
              strict: false
            },
            {
              type: 'neoforge:components',
              items: 'techreborn:cell',
              components: { 'techreborn:fluid': 'mekanismgenerators:deuterium' },
              strict: false
            }
          ],
          minSize: 1,
          outputs: [
            {
              components: { 'techreborn:fluid': 'techreborn:helium3' },
              count: 1,
              id: 'techreborn:cell'
            }
          ],
          power: 16384,
          startEnergy: 40000000,
          time: 2048
        }
      },
      {
        id: 'techreborn_fusion_reactor/cell_2',
        json: {
          type: 'techreborn:fusion_reactor',
          ingredients: [
            {
              type: 'neoforge:components',
              items: 'techreborn:cell',
              components: { 'techreborn:fluid': 'techreborn:helium3' },
              strict: false
            },
            {
              type: 'neoforge:components',
              items: 'techreborn:cell',
              components: { 'techreborn:fluid': 'mekanismgenerators:deuterium' },
              strict: false
            }
          ],
          minSize: 1,
          outputs: [
            {
              components: { 'techreborn:fluid': 'techreborn:heliumplasma' },
              count: 1,
              id: 'techreborn:cell'
            }
          ],
          power: 16384,
          startEnergy: 40000000,
          time: 2048
        }
      },
      {
        id: 'techreborn_industrial_electrolyzer/cell',
        json: {
          type: 'techreborn:industrial_electrolyzer',
          ingredients: [
            { count: 8, item: 'techreborn:clay_dust' },
            {
              count: 5,
              type: 'neoforge:components',
              items: 'techreborn:cell',
              components: { 'techreborn:fluid': 'minecraft:empty' },
              strict: false
            }
          ],
          outputs: [
            {
              components: { 'techreborn:fluid': 'mekanism:lithium' },
              count: 1,
              id: 'techreborn:cell'
            },
            {
              components: { 'techreborn:fluid': 'techreborn:silicon' },
              count: 2,
              id: 'techreborn:cell'
            },
            {
              components: { 'techreborn:fluid': 'mekanism:sodium' },
              count: 2,
              id: 'techreborn:cell'
            },
            { count: 2, id: 'emendatusenigmatica:aluminum_dust' }
          ],
          power: 50,
          time: 1100
        }
      },
      {
        id: 'techreborn_assembling_machine/lithium_ion_battery',
        json: {
          type: 'techreborn:assembling_machine',
          ingredients: [
            { count: 2, tag: 'c:plates/aluminum' },
            {
              type: 'neoforge:components',
              items: 'techreborn:cell',
              components: { 'techreborn:fluid': 'mekanism:lithium' },
              strict: false,
              count: 2
            }
          ],
          outputs: [{ count: 1, id: 'techreborn:lithium_ion_battery' }],
          power: 20,
          time: 200
        }
      },
      {
        id: 'techreborn_chemical_reactor/cell_4',
        json: {
          type: 'techreborn:chemical_reactor',
          ingredients: [
            {
              type: 'neoforge:components',
              items: 'techreborn:cell',
              components: { 'techreborn:fluid': 'techreborn:sulfur' },
              strict: false
            },
            {
              type: 'neoforge:components',
              items: 'techreborn:cell',
              components: { 'techreborn:fluid': 'mekanism:sodium' },
              strict: false
            }
          ],
          outputs: [
            {
              components: { 'techreborn:fluid': 'techreborn:sodium_sulfide' },
              count: 2,
              id: 'techreborn:cell'
            }
          ],
          power: 30,
          time: 800
        }
      },
      {
        id: 'techreborn_industrial_electrolyzer/cell_2',
        json: {
          type: 'techreborn:industrial_electrolyzer',
          ingredients: [
            { count: 23, item: 'techreborn:sodalite_dust' },
            {
              count: 8,
              type: 'neoforge:components',
              items: 'techreborn:cell',
              components: { 'techreborn:fluid': 'minecraft:empty' },
              strict: false
            }
          ],
          outputs: [
            {
              components: { 'techreborn:fluid': 'mekanism:sodium' },
              count: 4,
              id: 'techreborn:cell'
            },
            { count: 3, id: 'emendatusenigmatica:aluminum_dust' },
            {
              components: { 'techreborn:fluid': 'techreborn:silicon' },
              count: 3,
              id: 'techreborn:cell'
            },
            {
              components: { 'techreborn:fluid': 'mekanism:chlorine' },
              count: 1,
              id: 'techreborn:cell'
            }
          ],
          power: 60,
          time: 1340
        }
      },
      {
        id: 'techreborn_industrial_electrolyzer/cell_3',
        json: {
          type: 'techreborn:industrial_electrolyzer',
          ingredients: [
            {
              count: 5,
              type: 'neoforge:components',
              items: 'techreborn:cell',
              components: { 'techreborn:fluid': 'oritech:still_sulfuric_acid' },
              strict: false
            }
          ],
          outputs: [
            {
              components: { 'techreborn:fluid': 'techreborn:hydrogen' },
              count: 2,
              id: 'techreborn:cell'
            },
            {
              components: { 'techreborn:fluid': 'techreborn:sulfur' },
              count: 1,
              id: 'techreborn:cell'
            },
            {
              components: { 'techreborn:fluid': 'techreborn:compressed_air' },
              count: 2,
              id: 'techreborn:cell'
            }
          ],
          power: 100,
          time: 1400
        }
      },
      {
        id: 'techreborn_gas_generator/energy',
        json: {
          type: 'techreborn:gas_generator',
          fluid: 'techreborn:hydrogen',
          power: 240
        }
      },
      {
        id: 'techreborn_gas_generator/energy_2',
        json: {
          type: 'techreborn:gas_generator',
          fluid: 'techreborn:methane',
          power: 600
        }
      },
      {
        id: 'techreborn_gas_generator/energy_3',
        json: {
          type: 'techreborn:gas_generator',
          fluid: 'techreborn:nitro_carbon',
          power: 1200
        }
      },
      {
        id: 'techreborn_gas_generator/energy_4',
        json: {
          type: 'techreborn:gas_generator',
          fluid: 'embers:dwarven_gas',
          power: 500
        }
      },
      {
        id: 'techreborn_gas_generator/energy_5',
        json: {
          type: 'techreborn:gas_generator',
          fluid: 'mekanism:ethene',
          power: 900
        }
      },
      {
        id: 'techreborn_diesel_generator/energy',
        json: {
          type: 'techreborn:diesel_generator',
          fluid: 'oritech:still_diesel',
          power: 400
        }
      },
      {
        id: 'techreborn_diesel_generator/energy_2',
        json: {
          type: 'techreborn:diesel_generator',
          fluid: 'techreborn:nitro_diesel',
          power: 1200
        }
      },
      {
        id: 'techreborn_diesel_generator/energy_3',
        json: {
          type: 'techreborn:diesel_generator',
          fluid: 'techreborn:nitrofuel',
          power: 500
        }
      },
      {
        id: 'techreborn_diesel_generator/energy_4',
        json: {
          type: 'techreborn:diesel_generator',
          fluid: 'techreborn:nitrocoal_fuel',
          power: 700
        }
      },
      {
        id: 'techreborn_diesel_generator/energy_5',
        json: {
          type: 'techreborn:diesel_generator',
          fluid: 'immersiveengineering:biodiesel',
          power: 250
        }
      },
      {
        id: 'techreborn_diesel_generator/energy_6',
        json: {
          type: 'techreborn:diesel_generator',
          fluid: 'immersiveengineering:high_power_biodiesel',
          power: 650
        }
      },
      {
        id: 'techreborn_diesel_generator/energy_7',
        json: {
          type: 'techreborn:diesel_generator',
          fluid: 'oritech:still_biofuel',
          power: 300
        }
      },
      {
        id: 'techreborn_diesel_generator/energy_8',
        json: {
          type: 'techreborn:diesel_generator',
          fluid: 'enderio:fluid_rocket_fuel_still',
          power: 850
        }
      },
      {
        id: 'techreborn_diesel_generator/energy_9',
        json: {
          type: 'techreborn:diesel_generator',
          fluid: 'enderio:fluid_fire_water_still',
          power: 450
        }
      },
      {
        id: 'techreborn_diesel_generator/energy_10',
        json: {
          type: 'techreborn:diesel_generator',
          fluid: 'embers:dwarven_oil',
          power: 350
        }
      },
      {
        id: 'techreborn_industrial_electrolyzer/cell_4',
        json: {
          type: 'techreborn:industrial_electrolyzer',
          ingredients: [
            { count: 16, tag: 'c:dusts/ender_pearl' },
            {
              count: 16,
              type: 'neoforge:components',
              items: 'techreborn:cell',
              components: { 'techreborn:fluid': 'minecraft:empty' },
              strict: false
            }
          ],
          outputs: [
            {
              components: { 'techreborn:fluid': 'techreborn:nitrogen' },
              count: 5,
              id: 'techreborn:cell'
            },
            {
              components: { 'techreborn:fluid': 'techreborn:beryllium' },
              count: 1,
              id: 'techreborn:cell'
            },
            {
              components: { 'techreborn:fluid': 'techreborn:potassium' },
              count: 4,
              id: 'techreborn:cell'
            },
            {
              components: { 'techreborn:fluid': 'mekanism:chlorine' },
              count: 6,
              id: 'techreborn:cell'
            }
          ],
          power: 50,
          time: 1300
        }
      },
      {
        id: 'techreborn_vacuum_freezer/helium_coolant_cell_60k',
        json: {
          type: 'techreborn:vacuum_freezer',
          ingredients: [
            {
              type: 'neoforge:components',
              items: 'techreborn:cell',
              components: { 'techreborn:fluid': 'techreborn:helium' },
              strict: false
            }
          ],
          outputs: [{ count: 1, id: 'techreborn:helium_coolant_cell_60k' }],
          power: 60,
          time: 400
        }
      },
      {
        id: 'mekanism_reaction/cell',
        json: {
          type: 'mekanism:reaction',
          chemical_input: { amount: 1000, chemical: 'mekanism:hydrogen' },
          duration: 900,
          fluid_input: { amount: 1000, fluid: 'ad_astra:kerosene' },
          item_input: { count: 1, item: 'techreborn:cell' },
          item_output: {
            count: 1,
            id: 'techreborn:cell',
            components: { 'techreborn:fluid': 'ad_astra:desulfurized_kerosene' }
          }
        }
      },
      {
        id: 'mekanism_reaction/cell_2',
        json: {
          type: 'mekanism:reaction',
          chemical_input: { amount: 2000, chemical: 'mekanism:oxygen' },
          duration: 900,
          fluid_input: { amount: 1000, fluid: 'ad_astra:desulfurized_kerosene' },
          item_input: { count: 3, item: 'techreborn:cell' },
          item_output: {
            count: 3,
            id: 'techreborn:cell',
            components: { 'techreborn:fluid': 'ad_astra:fuel' }
          }
        }
      },
      {
        id: 'techreborn_distillation_tower/cell_2',
        json: {
          type: 'techreborn:distillation_tower',
          ingredients: [
            {
              type: 'neoforge:components',
              items: 'techreborn:cell',
              components: { 'techreborn:fluid': 'minecraft:empty' },
              strict: false,
              count: 16
            },
            {
              type: 'neoforge:components',
              items: 'techreborn:cell',
              components: { 'techreborn:fluid': 'oritech:still_heavy_oil' },
              strict: false,
              count: 16
            }
          ],
          outputs: [
            {
              components: { 'techreborn:fluid': 'oritech:still_diesel' },
              count: 16,
              id: 'techreborn:cell'
            },
            {
              components: { 'techreborn:fluid': 'oritech:still_sulfuric_acid' },
              count: 15,
              id: 'techreborn:cell'
            },
            {
              components: { 'techreborn:fluid': 'techreborn:glyceryl' },
              count: 1,
              id: 'techreborn:cell'
            }
          ],
          power: 20,
          time: 400
        }
      },
      {
        id: 'techreborn_centrifuge/cell_3',
        json: {
          type: 'techreborn:centrifuge',
          ingredients: [
            { count: 16, tag: 'minecraft:logs_that_burn' },
            {
              type: 'neoforge:components',
              items: 'techreborn:cell',
              components: { 'techreborn:fluid': 'minecraft:empty' },
              strict: false,
              count: 5
            }
          ],
          outputs: [
            {
              components: { 'techreborn:fluid': 'techreborn:methane' },
              count: 1,
              id: 'techreborn:cell'
            },
            {
              components: { 'techreborn:fluid': 'techreborn:carbon' },
              count: 4,
              id: 'techreborn:cell'
            }
          ],
          power: 5,
          time: 5000
        }
      },
      {
        id: 'techreborn_chemical_reactor/synthetic_redstone_crystal_2',
        json: {
          type: 'techreborn:chemical_reactor',
          ingredients: [
            { count: 16, tag: 'c:dusts/redstone' },
            { tag: 'c:gems/utherium' }
          ],
          outputs: [{ count: 1, id: 'techreborn:synthetic_redstone_crystal' }],
          power: 50,
          time: 600
        }
      },
      {
        id: 'techreborn_chemical_reactor/synthetic_redstone_crystal_3',
        json: {
          type: 'techreborn:chemical_reactor',
          ingredients: [
            { count: 4, tag: 'c:dusts/redstone' },
            { tag: 'c:gems/entro' }
          ],
          outputs: [{ count: 1, id: 'techreborn:synthetic_redstone_crystal' }],
          power: 50,
          time: 2400
        }
      },
      {
        id: 'mekanism_crushing/limestone_dust',
        json: {
          type: 'mekanism:crushing',
          input: { count: 1, tag: 'techreborn:limestone_dust_material' },
          output: { count: 1, id: 'techreborn:limestone_dust' }
        }
      },
      {
        id: 'overgeared_crafting_shapeless/bronze_pickaxe',
        json: {
          type: 'overgeared:crafting_shapeless',
          ingredients: [
            { tag: 'c:rods/wooden' },
            { item: 'overgeared:golden_pickaxe_head' }
          ],
          result: { id: 'techreborn:bronze_pickaxe', count: 1 }
        }
      },
      {
        id: 'overgeared_crafting_shapeless/bronze_axe',
        json: {
          type: 'overgeared:crafting_shapeless',
          ingredients: [
            { tag: 'c:rods/wooden' },
            { item: 'overgeared:golden_axe_head' }
          ],
          result: { id: 'techreborn:bronze_axe', count: 1 }
        }
      },
      {
        id: 'overgeared_crafting_shapeless/bronze_spade',
        json: {
          type: 'overgeared:crafting_shapeless',
          ingredients: [
            { tag: 'c:rods/wooden' },
            { item: 'overgeared:golden_shovel_head' }
          ],
          result: { id: 'techreborn:bronze_spade', count: 1 }
        }
      },
      {
        id: 'overgeared_crafting_shapeless/bronze_sword',
        json: {
          type: 'overgeared:crafting_shapeless',
          ingredients: [
            { tag: 'c:rods/wooden' },
            { item: 'overgeared:golden_sword_blade' }
          ],
          result: { id: 'techreborn:bronze_sword', count: 1 }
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
  CUSTOM_RECIPES.forEach(r => {
    e.custom(r.json).id(`decursio_companion:${r.id}`)
  })
})
