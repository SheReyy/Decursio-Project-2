// ============================================================================
// draconicevolution — Recipes (Ported from KubeJS Studio)
// ============================================================================

ServerEvents.recipes(e => {
    const SHAPED_RECIPES = [
      {
        id: 'shaped/celestial_manipulator',
        output: 'draconicevolution:celestial_manipulator',
        pattern: ['#A#', 'BCB', 'DED'],
        key: {
          '#': 'techreborn:ultimate_solar_panel',
          A: 'minecraft:clock',
          B: '#c:ingots/draconium',
          C: 'minecraft:dragon_egg',
          D: '#c:ingots/iridium',
          E: 'draconicevolution:wyvern_core'
        }
      }
    ]

    const CUSTOM_RECIPES = [
      {
        id: 'oritech_particle_collision/draconium_nugget',
        json: {
          type: 'oritech:particle_collision',
          ingredients: [
            { tag: 'c:dusts/draconium' },
            { item: 'avaritia:neutron_nugget' }
          ],
          results: [{ count: 9, id: 'draconicevolution:draconium_nugget' }],
          time: 1000
        }
      },
      {
        id: 'extendedae_crystal_assembler/draconium_core',
        json: {
          type: 'extendedae:crystal_assembler',
          input_items: [
            { amount: 16, ingredient: { tag: 'c:ingots/draconium' } },
            { amount: 8, ingredient: { tag: 'c:ingots/prometheum' } },
            { amount: 2, ingredient: { item: 'oritech:super_ai_chip' } },
            { amount: 4, ingredient: { item: 'ae2:annihilation_core' } },
            { amount: 4, ingredient: { item: 'ae2:formation_core' } },
            { amount: 8, ingredient: { tag: 'c:circuits/ultimate' } }
          ],
          output: { count: 1, id: 'draconicevolution:draconium_core' }
        }
      },
      {
        id: 'extendedae_crystal_assembler/basic_crafting_injector',
        json: {
          type: 'extendedae:crystal_assembler',
          input_items: [
            { amount: 8, ingredient: { tag: 'c:storage_blocks/iron' } },
            { amount: 2, ingredient: { item: 'avaritia:diamond_lattice' } },
            { amount: 1, ingredient: { item: 'draconicevolution:draconium_core' } },
            { amount: 8, ingredient: { item: 'oritech:carbon_fibre_strands' } }
          ],
          output: { count: 1, id: 'draconicevolution:basic_crafting_injector' }
        }
      },
      {
        id: 'extendedae_crystal_assembler/crafting_core',
        json: {
          type: 'extendedae:crystal_assembler',
          input_items: [
            { amount: 8, ingredient: { tag: 'c:storage_blocks/energite' } },
            {
              amount: 1,
              ingredient: { item: 'mekanismgenerators:fusion_reactor_controller' }
            },
            { amount: 1, ingredient: { item: 'draconicevolution:draconium_core' } },
            { amount: 8, ingredient: { item: 'avaritia:diamond_lattice' } },
            { amount: 12, ingredient: { item: 'oritech:carbon_fibre_strands' } }
          ],
          output: { count: 1, id: 'draconicevolution:crafting_core' }
        }
      },
      {
        id: 'extendedae_crystal_assembler/wyvern_core',
        json: {
          type: 'extendedae:crystal_assembler',
          input_items: [
            { amount: 4, ingredient: { item: 'draconicevolution:draconium_core' } },
            { amount: 1, ingredient: { item: 'minecraft:nether_star' } },
            { amount: 16, ingredient: { tag: 'c:ingots/draconium' } },
            { amount: 8, ingredient: { tag: 'c:ingots/prometheum' } },
            { amount: 2, ingredient: { item: 'oritech:super_ai_chip' } },
            { amount: 4, ingredient: { item: 'ae2:annihilation_core' } },
            { amount: 4, ingredient: { item: 'ae2:formation_core' } },
            { amount: 8, ingredient: { tag: 'c:circuits/ultimate' } }
          ],
          output: { count: 1, id: 'draconicevolution:wyvern_core' }
        }
      },
      {
        id: 'extendedae_crystal_assembler/awakened_core',
        json: {
          type: 'extendedae:crystal_assembler',
          input_items: [
            { amount: 4, ingredient: { item: 'draconicevolution:wyvern_core' } },
            { amount: 1, ingredient: { item: 'minecraft:nether_star' } },
            { amount: 4, ingredient: { tag: 'c:ingots/draconium_awakened' } },
            { amount: 8, ingredient: { tag: 'c:ingots/prometheum' } },
            { amount: 2, ingredient: { item: 'oritech:super_ai_chip' } },
            { amount: 4, ingredient: { item: 'ae2:annihilation_core' } },
            { amount: 4, ingredient: { item: 'ae2:formation_core' } },
            { amount: 8, ingredient: { tag: 'c:circuits/ultimate' } }
          ],
          output: { count: 1, id: 'draconicevolution:awakened_core' }
        }
      },
      {
        id: 'extendedae_crystal_assembler/chaotic_core',
        json: {
          type: 'extendedae:crystal_assembler',
          input_items: [
            { amount: 4, ingredient: { item: 'draconicevolution:awakened_core' } },
            { amount: 1, ingredient: { item: 'minecraft:nether_star' } },
            { amount: 4, ingredient: { tag: 'c:ingots/draconium_awakened' } },
            {
              amount: 4,
              ingredient: { item: 'draconicevolution:large_chaos_frag' }
            },
            { amount: 8, ingredient: { tag: 'c:ingots/prometheum' } },
            { amount: 2, ingredient: { item: 'oritech:super_ai_chip' } },
            { amount: 4, ingredient: { item: 'ae2:annihilation_core' } },
            { amount: 4, ingredient: { item: 'ae2:formation_core' } },
            { amount: 8, ingredient: { tag: 'c:circuits/ultimate' } }
          ],
          output: { count: 1, id: 'draconicevolution:chaotic_core' }
        }
      },
      {
        id: 'draconicevolution_fusion_crafting/wyvern_energy_core',
        json: {
          type: 'draconicevolution:fusion_crafting',
          catalyst: { item: 'oritech:super_ai_chip' },
          ingredients: [
            {
              consume: true,
              ingredient: { item: 'draconicevolution:draconium_core' }
            },
            {
              consume: true,
              ingredient: { item: 'draconicevolution:draconium_core' }
            },
            {
              consume: true,
              ingredient: { item: 'mekanism:ultimate_induction_cell' }
            },
            {
              consume: true,
              ingredient: { item: 'mekanism:ultimate_induction_cell' }
            },
            { consume: true, ingredient: { tag: 'c:ingots/draconium' } },
            { consume: true, ingredient: { tag: 'c:ingots/draconium' } },
            { consume: true, ingredient: { tag: 'c:ingots/draconium' } },
            { consume: true, ingredient: { tag: 'c:ingots/draconium' } },
            {
              consume: true,
              ingredient: { item: 'mekanism:ultimate_induction_cell' }
            },
            {
              consume: true,
              ingredient: { item: 'mekanism:ultimate_induction_cell' }
            },
            {
              consume: true,
              ingredient: { item: 'draconicevolution:draconium_core' }
            },
            {
              consume: true,
              ingredient: { item: 'draconicevolution:draconium_core' }
            }
          ],
          result: { count: 1, id: 'draconicevolution:wyvern_energy_core' },
          techLevel: 'wyvern',
          totalEnergy: 1000000
        }
      },
      {
        id: 'draconicevolution_fusion_crafting/draconic_energy_core',
        json: {
          type: 'draconicevolution:fusion_crafting',
          catalyst: { item: 'oritech:super_ai_chip' },
          ingredients: [
            {
              consume: true,
              ingredient: { item: 'draconicevolution:wyvern_core' }
            },
            {
              consume: true,
              ingredient: { item: 'draconicevolution:wyvern_core' }
            },
            {
              consume: true,
              ingredient: { item: 'draconicevolution:wyvern_energy_core' }
            },
            {
              consume: true,
              ingredient: { item: 'draconicevolution:wyvern_energy_core' }
            },
            { consume: true, ingredient: { tag: 'c:ingots/draconium_awakened' } },
            { consume: true, ingredient: { tag: 'c:ingots/draconium_awakened' } },
            { consume: true, ingredient: { tag: 'c:ingots/draconium_awakened' } },
            { consume: true, ingredient: { tag: 'c:ingots/draconium_awakened' } },
            {
              consume: true,
              ingredient: { item: 'draconicevolution:wyvern_energy_core' }
            },
            {
              consume: true,
              ingredient: { item: 'draconicevolution:wyvern_energy_core' }
            },
            {
              consume: true,
              ingredient: { item: 'draconicevolution:wyvern_core' }
            },
            { consume: true, ingredient: { item: 'draconicevolution:wyvern_core' } }
          ],
          result: { count: 1, id: 'draconicevolution:draconic_energy_core' },
          techLevel: 'wyvern',
          totalEnergy: 1000000
        }
      },
      {
        id: 'draconicevolution_fusion_crafting/chaotic_energy_core',
        json: {
          type: 'draconicevolution:fusion_crafting',
          catalyst: { item: 'oritech:super_ai_chip' },
          ingredients: [
            {
              consume: true,
              ingredient: { item: 'draconicevolution:awakened_core' }
            },
            {
              consume: true,
              ingredient: { item: 'draconicevolution:awakened_core' }
            },
            {
              consume: true,
              ingredient: { item: 'draconicevolution:draconic_energy_core' }
            },
            {
              consume: true,
              ingredient: { item: 'draconicevolution:draconic_energy_core' }
            },
            {
              consume: true,
              ingredient: { item: 'draconicevolution:small_chaos_frag' }
            },
            {
              consume: true,
              ingredient: { item: 'draconicevolution:small_chaos_frag' }
            },
            {
              consume: true,
              ingredient: { item: 'draconicevolution:small_chaos_frag' }
            },
            {
              consume: true,
              ingredient: { item: 'draconicevolution:small_chaos_frag' }
            },
            {
              consume: true,
              ingredient: { item: 'draconicevolution:draconic_energy_core' }
            },
            {
              consume: true,
              ingredient: { item: 'draconicevolution:draconic_energy_core' }
            },
            {
              consume: true,
              ingredient: { item: 'draconicevolution:awakened_core' }
            },
            {
              consume: true,
              ingredient: { item: 'draconicevolution:awakened_core' }
            }
          ],
          result: { count: 1, id: 'draconicevolution:chaotic_energy_core' },
          techLevel: 'draconic',
          totalEnergy: 1000000
        }
      },
      {
        id: 'draconicevolution_fusion_crafting/draconic_sword',
        json: {
          type: 'draconicevolution:fusion_crafting',
          catalyst: { item: 'draconicevolution:wyvern_sword' },
          ingredients: [
            {
              consume: true,
              ingredient: { item: 'draconicevolution:wyvern_relay_crystal' }
            },
            {
              consume: true,
              ingredient: { item: 'draconicevolution:wyvern_core' }
            },
            {
              consume: true,
              ingredient: { item: 'draconicevolution:wyvern_relay_crystal' }
            },
            { consume: true, ingredient: { tag: 'c:ingots/draconium_awakened' } },
            { consume: true, ingredient: { tag: 'c:ingots/draconium_awakened' } },
            {
              consume: true,
              ingredient: { item: 'draconicevolution:wyvern_relay_crystal' }
            },
            {
              consume: true,
              ingredient: { item: 'draconicevolution:draconic_energy_core' }
            },
            {
              consume: true,
              ingredient: { item: 'draconicevolution:wyvern_relay_crystal' }
            }
          ],
          result: { count: 1, id: 'draconicevolution:draconic_sword' },
          techLevel: 'draconic',
          totalEnergy: 32000000
        }
      },
      {
        id: 'draconicevolution_fusion_crafting/draconic_pickaxe',
        json: {
          type: 'draconicevolution:fusion_crafting',
          catalyst: { item: 'draconicevolution:wyvern_pickaxe' },
          ingredients: [
            {
              consume: true,
              ingredient: { item: 'draconicevolution:wyvern_relay_crystal' }
            },
            {
              consume: true,
              ingredient: { item: 'draconicevolution:wyvern_core' }
            },
            {
              consume: true,
              ingredient: { item: 'draconicevolution:wyvern_relay_crystal' }
            },
            { consume: true, ingredient: { tag: 'c:ingots/draconium_awakened' } },
            { consume: true, ingredient: { tag: 'c:ingots/draconium_awakened' } },
            {
              consume: true,
              ingredient: { item: 'draconicevolution:wyvern_relay_crystal' }
            },
            {
              consume: true,
              ingredient: { item: 'draconicevolution:draconic_energy_core' }
            },
            {
              consume: true,
              ingredient: { item: 'draconicevolution:wyvern_relay_crystal' }
            }
          ],
          result: { count: 1, id: 'draconicevolution:draconic_pickaxe' },
          techLevel: 'draconic',
          totalEnergy: 32000000
        }
      },
      {
        id: 'draconicevolution_fusion_crafting/draconic_axe',
        json: {
          type: 'draconicevolution:fusion_crafting',
          catalyst: { item: 'draconicevolution:wyvern_axe' },
          ingredients: [
            {
              consume: true,
              ingredient: { item: 'draconicevolution:wyvern_relay_crystal' }
            },
            {
              consume: true,
              ingredient: { item: 'draconicevolution:wyvern_core' }
            },
            {
              consume: true,
              ingredient: { item: 'draconicevolution:wyvern_relay_crystal' }
            },
            { consume: true, ingredient: { tag: 'c:ingots/draconium_awakened' } },
            { consume: true, ingredient: { tag: 'c:ingots/draconium_awakened' } },
            {
              consume: true,
              ingredient: { item: 'draconicevolution:wyvern_relay_crystal' }
            },
            {
              consume: true,
              ingredient: { item: 'draconicevolution:draconic_energy_core' }
            },
            {
              consume: true,
              ingredient: { item: 'draconicevolution:wyvern_relay_crystal' }
            }
          ],
          result: { count: 1, id: 'draconicevolution:draconic_axe' },
          techLevel: 'draconic',
          totalEnergy: 32000000
        }
      },
      {
        id: 'draconicevolution_fusion_crafting/draconic_shovel',
        json: {
          type: 'draconicevolution:fusion_crafting',
          catalyst: { item: 'draconicevolution:wyvern_shovel' },
          ingredients: [
            {
              consume: true,
              ingredient: { item: 'draconicevolution:wyvern_relay_crystal' }
            },
            {
              consume: true,
              ingredient: { item: 'draconicevolution:wyvern_core' }
            },
            {
              consume: true,
              ingredient: { item: 'draconicevolution:wyvern_relay_crystal' }
            },
            { consume: true, ingredient: { tag: 'c:ingots/draconium_awakened' } },
            { consume: true, ingredient: { tag: 'c:ingots/draconium_awakened' } },
            {
              consume: true,
              ingredient: { item: 'draconicevolution:wyvern_relay_crystal' }
            },
            {
              consume: true,
              ingredient: { item: 'draconicevolution:draconic_energy_core' }
            },
            {
              consume: true,
              ingredient: { item: 'draconicevolution:wyvern_relay_crystal' }
            }
          ],
          result: { count: 1, id: 'draconicevolution:draconic_shovel' },
          techLevel: 'draconic',
          totalEnergy: 32000000
        }
      },
      {
        id: 'draconicevolution_fusion_crafting/draconic_hoe',
        json: {
          type: 'draconicevolution:fusion_crafting',
          catalyst: { item: 'draconicevolution:wyvern_hoe' },
          ingredients: [
            {
              consume: true,
              ingredient: { item: 'draconicevolution:wyvern_relay_crystal' }
            },
            {
              consume: true,
              ingredient: { item: 'draconicevolution:wyvern_core' }
            },
            {
              consume: true,
              ingredient: { item: 'draconicevolution:wyvern_relay_crystal' }
            },
            { consume: true, ingredient: { tag: 'c:ingots/draconium_awakened' } },
            { consume: true, ingredient: { tag: 'c:ingots/draconium_awakened' } },
            {
              consume: true,
              ingredient: { item: 'draconicevolution:wyvern_relay_crystal' }
            },
            {
              consume: true,
              ingredient: { item: 'draconicevolution:draconic_energy_core' }
            },
            {
              consume: true,
              ingredient: { item: 'draconicevolution:wyvern_relay_crystal' }
            }
          ],
          result: { count: 1, id: 'draconicevolution:draconic_hoe' },
          techLevel: 'draconic',
          totalEnergy: 32000000
        }
      },
      {
        id: 'draconicevolution_fusion_crafting/draconic_bow',
        json: {
          type: 'draconicevolution:fusion_crafting',
          catalyst: { item: 'draconicevolution:wyvern_bow' },
          ingredients: [
            {
              consume: true,
              ingredient: { item: 'draconicevolution:wyvern_relay_crystal' }
            },
            {
              consume: true,
              ingredient: { item: 'draconicevolution:wyvern_core' }
            },
            {
              consume: true,
              ingredient: { item: 'draconicevolution:wyvern_relay_crystal' }
            },
            { consume: true, ingredient: { tag: 'c:ingots/draconium_awakened' } },
            { consume: true, ingredient: { tag: 'c:ingots/draconium_awakened' } },
            {
              consume: true,
              ingredient: { item: 'draconicevolution:wyvern_relay_crystal' }
            },
            {
              consume: true,
              ingredient: { item: 'draconicevolution:draconic_energy_core' }
            },
            {
              consume: true,
              ingredient: { item: 'draconicevolution:wyvern_relay_crystal' }
            }
          ],
          result: { count: 1, id: 'draconicevolution:draconic_bow' },
          techLevel: 'draconic',
          totalEnergy: 32000000
        }
      },
      {
        id: 'draconicevolution_fusion_crafting/chaotic_sword',
        json: {
          type: 'draconicevolution:fusion_crafting',
          catalyst: { item: 'draconicevolution:draconic_sword' },
          ingredients: [
            {
              consume: true,
              ingredient: { item: 'draconicevolution:draconic_relay_crystal' }
            },
            {
              consume: true,
              ingredient: { item: 'draconicevolution:chaotic_core' }
            },
            {
              consume: true,
              ingredient: { item: 'draconicevolution:draconic_relay_crystal' }
            },
            { consume: true, ingredient: { tag: 'c:ingots/draconium_awakened' } },
            { consume: true, ingredient: { tag: 'c:ingots/draconium_awakened' } },
            {
              consume: true,
              ingredient: { item: 'draconicevolution:draconic_relay_crystal' }
            },
            {
              consume: true,
              ingredient: { item: 'draconicevolution:chaotic_energy_core' }
            },
            {
              consume: true,
              ingredient: { item: 'draconicevolution:draconic_relay_crystal' }
            }
          ],
          result: { count: 1, id: 'draconicevolution:chaotic_sword' },
          techLevel: 'chaotic',
          totalEnergy: 128000000
        }
      },
      {
        id: 'draconicevolution_fusion_crafting/chaotic_pickaxe',
        json: {
          type: 'draconicevolution:fusion_crafting',
          catalyst: { item: 'draconicevolution:draconic_pickaxe' },
          ingredients: [
            {
              consume: true,
              ingredient: { item: 'draconicevolution:draconic_relay_crystal' }
            },
            {
              consume: true,
              ingredient: { item: 'draconicevolution:chaotic_core' }
            },
            {
              consume: true,
              ingredient: { item: 'draconicevolution:draconic_relay_crystal' }
            },
            { consume: true, ingredient: { tag: 'c:ingots/draconium_awakened' } },
            { consume: true, ingredient: { tag: 'c:ingots/draconium_awakened' } },
            {
              consume: true,
              ingredient: { item: 'draconicevolution:draconic_relay_crystal' }
            },
            {
              consume: true,
              ingredient: { item: 'draconicevolution:chaotic_energy_core' }
            },
            {
              consume: true,
              ingredient: { item: 'draconicevolution:draconic_relay_crystal' }
            }
          ],
          result: { count: 1, id: 'draconicevolution:chaotic_pickaxe' },
          techLevel: 'chaotic',
          totalEnergy: 128000000
        }
      },
      {
        id: 'draconicevolution_fusion_crafting/chaotic_axe',
        json: {
          type: 'draconicevolution:fusion_crafting',
          catalyst: { item: 'draconicevolution:draconic_axe' },
          ingredients: [
            {
              consume: true,
              ingredient: { item: 'draconicevolution:draconic_relay_crystal' }
            },
            {
              consume: true,
              ingredient: { item: 'draconicevolution:chaotic_core' }
            },
            {
              consume: true,
              ingredient: { item: 'draconicevolution:draconic_relay_crystal' }
            },
            { consume: true, ingredient: { tag: 'c:ingots/draconium_awakened' } },
            { consume: true, ingredient: { tag: 'c:ingots/draconium_awakened' } },
            {
              consume: true,
              ingredient: { item: 'draconicevolution:draconic_relay_crystal' }
            },
            {
              consume: true,
              ingredient: { item: 'draconicevolution:chaotic_energy_core' }
            },
            {
              consume: true,
              ingredient: { item: 'draconicevolution:draconic_relay_crystal' }
            }
          ],
          result: { count: 1, id: 'draconicevolution:chaotic_axe' },
          techLevel: 'chaotic',
          totalEnergy: 128000000
        }
      },
      {
        id: 'draconicevolution_fusion_crafting/chaotic_shovel',
        json: {
          type: 'draconicevolution:fusion_crafting',
          catalyst: { item: 'draconicevolution:draconic_shovel' },
          ingredients: [
            {
              consume: true,
              ingredient: { item: 'draconicevolution:draconic_relay_crystal' }
            },
            {
              consume: true,
              ingredient: { item: 'draconicevolution:chaotic_core' }
            },
            {
              consume: true,
              ingredient: { item: 'draconicevolution:draconic_relay_crystal' }
            },
            { consume: true, ingredient: { tag: 'c:ingots/draconium_awakened' } },
            { consume: true, ingredient: { tag: 'c:ingots/draconium_awakened' } },
            {
              consume: true,
              ingredient: { item: 'draconicevolution:draconic_relay_crystal' }
            },
            {
              consume: true,
              ingredient: { item: 'draconicevolution:chaotic_energy_core' }
            },
            {
              consume: true,
              ingredient: { item: 'draconicevolution:draconic_relay_crystal' }
            }
          ],
          result: { count: 1, id: 'draconicevolution:chaotic_shovel' },
          techLevel: 'chaotic',
          totalEnergy: 128000000
        }
      },
      {
        id: 'draconicevolution_fusion_crafting/chaotic_hoe',
        json: {
          type: 'draconicevolution:fusion_crafting',
          catalyst: { item: 'draconicevolution:draconic_hoe' },
          ingredients: [
            {
              consume: true,
              ingredient: { item: 'draconicevolution:draconic_relay_crystal' }
            },
            {
              consume: true,
              ingredient: { item: 'draconicevolution:chaotic_core' }
            },
            {
              consume: true,
              ingredient: { item: 'draconicevolution:draconic_relay_crystal' }
            },
            { consume: true, ingredient: { tag: 'c:ingots/draconium_awakened' } },
            { consume: true, ingredient: { tag: 'c:ingots/draconium_awakened' } },
            {
              consume: true,
              ingredient: { item: 'draconicevolution:draconic_relay_crystal' }
            },
            {
              consume: true,
              ingredient: { item: 'draconicevolution:chaotic_energy_core' }
            },
            {
              consume: true,
              ingredient: { item: 'draconicevolution:draconic_relay_crystal' }
            }
          ],
          result: { count: 1, id: 'draconicevolution:chaotic_hoe' },
          techLevel: 'chaotic',
          totalEnergy: 128000000
        }
      },
      {
        id: 'draconicevolution_fusion_crafting/chaotic_bow',
        json: {
          type: 'draconicevolution:fusion_crafting',
          catalyst: { item: 'draconicevolution:draconic_bow' },
          ingredients: [
            {
              consume: true,
              ingredient: { item: 'draconicevolution:draconic_relay_crystal' }
            },
            {
              consume: true,
              ingredient: { item: 'draconicevolution:chaotic_core' }
            },
            {
              consume: true,
              ingredient: { item: 'draconicevolution:draconic_relay_crystal' }
            },
            { consume: true, ingredient: { tag: 'c:ingots/draconium_awakened' } },
            { consume: true, ingredient: { tag: 'c:ingots/draconium_awakened' } },
            {
              consume: true,
              ingredient: { item: 'draconicevolution:draconic_relay_crystal' }
            },
            {
              consume: true,
              ingredient: { item: 'draconicevolution:chaotic_energy_core' }
            },
            {
              consume: true,
              ingredient: { item: 'draconicevolution:draconic_relay_crystal' }
            }
          ],
          result: { count: 1, id: 'draconicevolution:chaotic_bow' },
          techLevel: 'chaotic',
          totalEnergy: 128000000
        }
      },
      {
        id: 'draconicevolution_fusion_crafting/wyvern_crafting_injector',
        json: {
          type: 'draconicevolution:fusion_crafting',
          catalyst: { item: 'draconicevolution:basic_crafting_injector' },
          ingredients: [
            {
              consume: true,
              ingredient: { item: 'draconicevolution:wyvern_core' }
            },
            {
              consume: true,
              ingredient: { item: 'draconicevolution:draconium_core' }
            },
            { consume: true, ingredient: { item: 'oritech:carbon_fibre_strands' } },
            { consume: true, ingredient: { item: 'oritech:carbon_fibre_strands' } },
            { consume: true, ingredient: { item: 'avaritia:diamond_lattice' } },
            { consume: true, ingredient: { item: 'avaritia:diamond_lattice' } },
            { consume: true, ingredient: { item: 'oritech:carbon_fibre_strands' } },
            { consume: true, ingredient: { item: 'oritech:carbon_fibre_strands' } },
            { consume: true, ingredient: { tag: 'c:storage_blocks/draconium' } },
            { consume: true, ingredient: { tag: 'c:storage_blocks/draconium' } }
          ],
          result: { count: 1, id: 'draconicevolution:wyvern_crafting_injector' },
          techLevel: 'draconium',
          totalEnergy: 32000
        }
      },
      {
        id: 'draconicevolution_fusion_crafting/awakened_crafting_injector',
        json: {
          type: 'draconicevolution:fusion_crafting',
          catalyst: { item: 'draconicevolution:wyvern_crafting_injector' },
          ingredients: [
            {
              consume: true,
              ingredient: { item: 'draconicevolution:awakened_core' }
            },
            {
              consume: true,
              ingredient: { item: 'draconicevolution:wyvern_core' }
            },
            { consume: true, ingredient: { item: 'oritech:carbon_fibre_strands' } },
            { consume: true, ingredient: { item: 'oritech:carbon_fibre_strands' } },
            { consume: true, ingredient: { item: 'avaritia:diamond_lattice' } },
            { consume: true, ingredient: { item: 'avaritia:diamond_lattice' } },
            { consume: true, ingredient: { item: 'oritech:carbon_fibre_strands' } },
            { consume: true, ingredient: { item: 'oritech:carbon_fibre_strands' } },
            {
              consume: true,
              ingredient: { tag: 'c:storage_blocks/draconium_awakened' }
            },
            {
              consume: true,
              ingredient: { tag: 'c:storage_blocks/draconium_awakened' }
            }
          ],
          result: { count: 1, id: 'draconicevolution:awakened_crafting_injector' },
          techLevel: 'wyvern',
          totalEnergy: 256000
        }
      },
      {
        id: 'draconicevolution_fusion_crafting/chaotic_crafting_injector',
        json: {
          type: 'draconicevolution:fusion_crafting',
          catalyst: { item: 'draconicevolution:awakened_crafting_injector' },
          ingredients: [
            {
              consume: true,
              ingredient: { item: 'draconicevolution:chaotic_core' }
            },
            {
              consume: true,
              ingredient: { item: 'draconicevolution:awakened_core' }
            },
            { consume: true, ingredient: { item: 'oritech:carbon_fibre_strands' } },
            { consume: true, ingredient: { item: 'oritech:carbon_fibre_strands' } },
            { consume: true, ingredient: { item: 'avaritia:diamond_lattice' } },
            { consume: true, ingredient: { item: 'avaritia:diamond_lattice' } },
            { consume: true, ingredient: { item: 'oritech:carbon_fibre_strands' } },
            { consume: true, ingredient: { item: 'oritech:carbon_fibre_strands' } },
            {
              consume: true,
              ingredient: { item: 'draconicevolution:large_chaos_frag' }
            },
            {
              consume: true,
              ingredient: { item: 'draconicevolution:large_chaos_frag' }
            }
          ],
          result: { count: 1, id: 'draconicevolution:chaotic_crafting_injector' },
          techLevel: 'draconic',
          totalEnergy: 8000000
        }
      },
      {
        id: 'extendedae_crystal_assembler/module_core',
        json: {
          type: 'extendedae:crystal_assembler',
          input_items: [
            {
              amount: 1,
              ingredient: { item: 'rep_ae2_bridge:matter_cell_housing' }
            },
            {
              amount: 4,
              ingredient: { item: 'techreborn:synthetic_redstone_crystal' }
            },
            { amount: 32, ingredient: { tag: 'c:nuggets/draconium' } },
            { amount: 8, ingredient: { item: 'extendedae:concurrent_processor' } },
            { amount: 2, ingredient: { item: 'mekanism:ultimate_control_circuit' } }
          ],
          output: { count: 1, id: 'draconicevolution:module_core' }
        }
      },
      {
        id: 'extendedae_crystal_assembler/disenchanter',
        json: {
          type: 'extendedae:crystal_assembler',
          input_items: [
            { amount: 16, ingredient: { tag: 'c:bookshelves' } },
            { amount: 1, ingredient: { item: 'minecraft:enchanting_table' } },
            { amount: 1, ingredient: { item: 'draconicevolution:draconium_core' } },
            { amount: 4, ingredient: { tag: 'c:storage_blocks/energite' } },
            { amount: 4, ingredient: { tag: 'c:ingots/draconium_awakened' } }
          ],
          output: { count: 1, id: 'draconicevolution:disenchanter' }
        }
      },
      {
        id: 'extendedae_crystal_assembler/dislocation_inhibitor',
        json: {
          type: 'extendedae:crystal_assembler',
          input_items: [
            { amount: 16, ingredient: { tag: 'c:ingots/dark_steel' } },
            { amount: 8, ingredient: { item: 'minecraft:iron_bars' } },
            { amount: 1, ingredient: { item: 'draconicevolution:magnet' } }
          ],
          output: { count: 1, id: 'draconicevolution:dislocation_inhibitor' }
        }
      },
      {
        id: 'extendedae_crystal_assembler/dislocator_receptacle',
        json: {
          type: 'extendedae:crystal_assembler',
          input_items: [
            { amount: 1, ingredient: { item: 'draconicevolution:draconium_core' } },
            {
              amount: 1,
              ingredient: { item: 'draconicevolution:infused_obsidian' }
            },
            { amount: 16, ingredient: { tag: 'c:ingots/dark_steel' } }
          ],
          output: { count: 1, id: 'draconicevolution:dislocator_receptacle' }
        }
      },
      {
        id: 'extendedae_crystal_assembler/basic_relay_crystal',
        json: {
          type: 'extendedae:crystal_assembler',
          input_items: [
            { amount: 1, ingredient: { item: 'draconicevolution:draconium_core' } },
            { amount: 4, ingredient: { tag: 'c:gems/diamond' } },
            {
              amount: 4,
              ingredient: { item: 'techreborn:synthetic_redstone_crystal' }
            }
          ],
          output: { count: 4, id: 'draconicevolution:basic_relay_crystal' }
        }
      },
      {
        id: 'extendedae_crystal_assembler/wyvern_relay_crystal',
        json: {
          type: 'extendedae:crystal_assembler',
          input_items: [
            { amount: 4, ingredient: { item: 'draconicevolution:wyvern_core' } },
            {
              amount: 4,
              ingredient: { item: 'draconicevolution:basic_relay_crystal' }
            },
            {
              amount: 4,
              ingredient: { item: 'techreborn:synthetic_redstone_crystal' }
            }
          ],
          output: { count: 4, id: 'draconicevolution:wyvern_relay_crystal' }
        }
      },
      {
        id: 'extendedae_crystal_assembler/draconic_relay_crystal',
        json: {
          type: 'extendedae:crystal_assembler',
          input_items: [
            { amount: 4, ingredient: { item: 'draconicevolution:awakened_core' } },
            {
              amount: 4,
              ingredient: { item: 'draconicevolution:wyvern_relay_crystal' }
            },
            {
              amount: 4,
              ingredient: { item: 'techreborn:synthetic_redstone_crystal' }
            }
          ],
          output: { count: 4, id: 'draconicevolution:draconic_relay_crystal' }
        }
      },
      {
        id: 'extendedae_crystal_assembler/energy_core',
        json: {
          type: 'extendedae:crystal_assembler',
          input_items: [
            {
              amount: 2,
              ingredient: { item: 'draconicevolution:wyvern_energy_core' }
            },
            { amount: 1, ingredient: { item: 'draconicevolution:wyvern_core' } },
            { amount: 16, ingredient: { tag: 'c:ingots/draconium_awakened' } }
          ],
          output: { count: 1, id: 'draconicevolution:energy_core' }
        }
      },
      {
        id: 'extendedae_crystal_assembler/particle_generator',
        json: {
          type: 'extendedae:crystal_assembler',
          input_items: [
            { amount: 1, ingredient: { item: 'draconicevolution:draconium_core' } },
            { amount: 16, ingredient: { item: 'oritech:accelerator_ring' } },
            { amount: 4, ingredient: { item: 'oritech:overcharged_crystal' } },
            { amount: 16, ingredient: { item: 'minecraft:blaze_rod' } }
          ],
          output: { count: 1, id: 'draconicevolution:particle_generator' }
        }
      },
      {
        id: 'extendedae_crystal_assembler/energy_pylon',
        json: {
          type: 'extendedae:crystal_assembler',
          input_items: [
            { amount: 1, ingredient: { item: 'oritech:reactor_energy_port' } },
            { amount: 1, ingredient: { item: 'draconicevolution:draconium_core' } },
            { amount: 8, ingredient: { tag: 'c:ingots/draconium' } },
            {
              amount: 1,
              ingredient: { item: 'draconicevolution:draconic_relay_crystal' }
            }
          ],
          output: { count: 1, id: 'draconicevolution:energy_pylon' }
        }
      },
      {
        id: 'extendedae_crystal_assembler/energy_transfuser',
        json: {
          type: 'extendedae:crystal_assembler',
          input_items: [
            { amount: 1, ingredient: { item: 'oritech:charger_block' } },
            { amount: 3, ingredient: { item: 'draconicevolution:draconium_core' } },
            { amount: 8, ingredient: { tag: 'c:ingots/draconium' } },
            {
              amount: 1,
              ingredient: { item: 'draconicevolution:energy_core_stabilizer' }
            },
            { amount: 8, ingredient: { tag: 'c:ingots/dark_steel' } }
          ],
          output: { count: 1, id: 'draconicevolution:energy_transfuser' }
        }
      },
      {
        id: 'extendedae_crystal_assembler/energy_core_stabilizer',
        json: {
          type: 'extendedae:crystal_assembler',
          input_items: [
            {
              amount: 1,
              ingredient: { item: 'draconicevolution:particle_generator' }
            },
            {
              amount: 4,
              ingredient: { item: 'draconicevolution:basic_relay_crystal' }
            },
            {
              amount: 8,
              ingredient: { item: 'thaumaturge:node_stabilizer_advanced' }
            },
            { amount: 8, ingredient: { tag: 'c:ingots/energite' } }
          ],
          output: { count: 1, id: 'draconicevolution:energy_core_stabilizer' }
        }
      },
      {
        id: 'extendedae_crystal_assembler/grinder',
        json: {
          type: 'extendedae:crystal_assembler',
          input_items: [
            { amount: 1, ingredient: { item: 'minecraft:diamond_sword' } },
            { amount: 1, ingredient: { item: 'minecraft:diamond_sword' } },
            { amount: 8, ingredient: { tag: 'c:ingots/dark_steel' } },
            { amount: 1, ingredient: { tag: 'minecraft:skulls' } },
            { amount: 4, ingredient: { tag: 'c:ingots/draconium' } },
            {
              amount: 1,
              ingredient: { item: 'draconicevolution:wyvern_energy_core' }
            }
          ],
          output: { count: 1, id: 'draconicevolution:grinder' }
        }
      },
      {
        id: 'extendedae_crystal_assembler/reactor_prt_rotor_full',
        json: {
          type: 'extendedae:crystal_assembler',
          input_items: [
            {
              amount: 4,
              ingredient: { item: 'draconicevolution:reactor_prt_out_rotor' }
            },
            {
              amount: 4,
              ingredient: { item: 'draconicevolution:reactor_prt_in_rotor' }
            },
            { amount: 1, ingredient: { item: 'draconicevolution:wyvern_core' } },
            { amount: 8, ingredient: { tag: 'c:ingots/draconium' } }
          ],
          output: { count: 1, id: 'draconicevolution:reactor_prt_rotor_full' }
        }
      },
      {
        id: 'extendedae_crystal_assembler/reactor_prt_focus_ring',
        json: {
          type: 'extendedae:crystal_assembler',
          input_items: [
            { amount: 2, ingredient: { item: 'draconicevolution:wyvern_core' } },
            {
              amount: 9,
              ingredient: { item: 'immersiveengineering:reinforced_window' }
            },
            { amount: 4, ingredient: { tag: 'c:ingots/draconium_awakened' } },
            { amount: 2, ingredient: { item: 'avaritia:diamond_lattice' } }
          ],
          output: { count: 1, id: 'draconicevolution:reactor_prt_focus_ring' }
        }
      },
      {
        id: 'extendedae_crystal_assembler/reactor_prt_stab_frame',
        json: {
          type: 'extendedae:crystal_assembler',
          input_items: [
            { amount: 4, ingredient: { tag: 'c:storage_blocks/draconium' } },
            { amount: 1, ingredient: { item: 'draconicevolution:wyvern_core' } },
            { amount: 1, ingredient: { tag: 'c:ingots/draconium_awakened' } },
            { amount: 16, ingredient: { item: 'oritech:carbon_fibre_strands' } }
          ],
          output: { count: 1, id: 'draconicevolution:reactor_prt_stab_frame' }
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
