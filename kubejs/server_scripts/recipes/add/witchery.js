// ============================================================================
// witchery — Recipes (Ported from KubeJS Studio)
// ============================================================================

ServerEvents.recipes(e => {
    const SHAPED_RECIPES = [
      {
        id: 'shaped/coffin',
        output: 'witchery:coffin',
        pattern: ['###', 'ABA', 'AAA'],
        key: {
          '#': '#minecraft:wooden_slabs',
          A: '#minecraft:logs',
          B: 'witchery:blood_stained_wool'
        }
      },
      {
        id: 'shaped/cane_sword',
        output: 'witchery:cane_sword',
        pattern: [' #A', '#B#', 'C# '],
        key: {
          '#': 'witchery:woven_cruor',
          A: '#c:ingots/gold',
          B: 'minecraft:iron_sword',
          C: 'minecraft:glass_bottle'
        }
      },
      {
        id: 'shaped/iron_witches_oven_fume_extension',
        output: 'witchery:iron_witches_oven_fume_extension',
        pattern: ['#A#', '#B#', 'CDC'],
        key: {
          '#': 'minecraft:iron_bars',
          A: 'minecraft:lava_bucket',
          B: 'minecraft:glowstone',
          C: '#c:storage_blocks/iron',
          D: 'minecraft:iron_trapdoor'
        }
      },
      {
        id: 'shaped/bear_trap',
        output: 'witchery:bear_trap',
        pattern: ['#A#', 'BBB'],
        key: {
          '#': 'witchery:wolfsbane',
          A: 'minecraft:shears',
          B: '#c:ingots/iron'
        }
      }
    ]

    const CUSTOM_RECIPES = [
      {
        id: 'firstworks_workshop_processing/clay_jar',
        json: {
          type: 'firstworks:workshop_processing',
          result: { id: 'witchery:clay_jar', count: 2 },
          ingredient: { item: 'minecraft:clay_ball' },
          station: 'pottery_wheel',
          input_count: 1,
          work: 40
        }
      },
      {
        id: 'mazusfurnaces_kiln/jar',
        json: {
          type: 'mazusfurnaces:kiln',
          category: 'misc',
          ingredient: { item: 'witchery:clay_jar' },
          result: { id: 'witchery:jar' },
          experience: 0.3,
          cookingtime: 100,
          min_temperature: 600
        }
      },
      {
        id: 'embers_alchemy/belladonna_seeds',
        json: {
          type: 'embers:alchemy',
          aspects: [
            { tag: 'embers:aspectus/iron' },
            { tag: 'embers:aspectus/lead' }
          ],
          inputs: [
            { item: 'minecraft:lily_of_the_valley' },
            { item: 'minecraft:purple_dye' },
            { item: 'minecraft:fermented_spider_eye' }
          ],
          output: { id: 'witchery:belladonna_seeds' },
          tablet: { item: 'minecraft:wheat_seeds' }
        }
      },
      {
        id: 'embers_alchemy/mandrake_seeds',
        json: {
          type: 'embers:alchemy',
          aspects: [
            { tag: 'embers:aspectus/dawnstone' },
            { tag: 'embers:aspectus/lead' }
          ],
          inputs: [
            { item: 'witchery:belladonna_flower' },
            { item: 'minecraft:brown_dye' },
            { item: 'minecraft:packed_mud' }
          ],
          output: { id: 'witchery:mandrake_seeds' },
          tablet: { item: 'minecraft:poisonous_potato' }
        }
      },
      {
        id: 'embers_alchemy/snowbell_seeds',
        json: {
          type: 'embers:alchemy',
          aspects: [
            { tag: 'embers:aspectus/iron' },
            { tag: 'embers:aspectus/silver' },
            { tag: 'embers:aspectus/lead' }
          ],
          inputs: [
            { item: 'minecraft:snowball' },
            { item: 'minecraft:white_dye' },
            { item: 'totemic:iron_bells' }
          ],
          output: { id: 'witchery:snowbell_seeds' },
          tablet: { item: 'farmersdelight:rice' }
        }
      },
      {
        id: 'embers_alchemy/water_artichoke_seeds',
        json: {
          type: 'embers:alchemy',
          aspects: [
            { tag: 'embers:aspectus/silver' },
            { tag: 'embers:aspectus/copper' }
          ],
          inputs: [
            { item: 'minecraft:lily_pad' },
            { item: 'minecraft:cyan_dye' },
            { item: 'minecraft:seagrass' }
          ],
          output: { id: 'witchery:water_artichoke_seeds' },
          tablet: { item: 'minecraft:kelp' }
        }
      },
      {
        id: 'embers_alchemy/wolfsbane_seeds',
        json: {
          type: 'embers:alchemy',
          aspects: [
            { item: 'embers:iron_aspectus' },
            { tag: 'embers:aspectus/silver' }
          ],
          inputs: [
            { tag: 'c:nuggets/silver' },
            { item: 'minecraft:yellow_dye' },
            { tag: 'c:gems/moonstone' }
          ],
          output: { id: 'witchery:wolfsbane_seeds' },
          tablet: { item: 'farmersdelight:rice_panicle' }
        }
      },
      {
        id: 'embers_alchemy/garlic',
        json: {
          type: 'embers:alchemy',
          aspects: [
            { item: 'embers:iron_aspectus' },
            { tag: 'embers:aspectus/silver' },
            { tag: 'embers:aspectus/lead' }
          ],
          inputs: [
            { item: 'minecraft:allium' },
            { item: 'minecraft:fermented_spider_eye' },
            { item: 'embers:ember_grit' }
          ],
          output: { id: 'witchery:garlic' },
          tablet: { item: 'farmersdelight:onion' }
        }
      },
      {
        id: 'witchery_cauldron_crafting/golden_ritual_chalk',
        json: {
          type: 'witchery:cauldron_crafting',
          altarPower: 500,
          inputItems: [
            {
              color: -10210766,
              itemStack: { count: 1, id: 'witchery:mandrake_root' },
              order: 0
            },
            {
              color: -206,
              itemStack: { count: 1, id: 'emendatusenigmatica:gold_nugget' },
              order: 1
            },
            {
              color: -1,
              itemStack: { count: 1, id: 'witchery:ritual_chalk' },
              order: 2
            }
          ],
          outputItems: [{ count: 1, id: 'witchery:golden_ritual_chalk' }]
        }
      },
      {
        id: 'witchery_ritual/ritual_effect',
        json: {
          type: 'witchery:ritual',
          altar_power: 2000,
          block_mapping: {
            G: 'witchery:golden_ritual_chalk',
            S: 'witchery:ritual_chalk'
          },
          pattern: [
            '__SSS__',
            '_S___S_',
            'S_____S',
            'S__G__S',
            'S_____S',
            '_S___S_',
            '__SSS__'
          ],
          ritual_events: [
            {
              type: 'witchery:consume_items',
              items: [
                { item: { item: 'witchery:rowan_sapling' } },
                { item: { item: 'witchery:alder_sapling' } },
                { item: { item: 'witchery:hawthorn_sapling' } },
                { item: { item: 'witchery:biome_note' } },
                { item: { item: 'minecraft:compass' } }
              ]
            },
            {
              type: 'witchery:summon_item',
              delay: 40,
              items: [{ count: 1, id: 'naturescompass:naturescompass' }]
            }
          ]
        }
      },
      {
        id: 'witchery_brazier_summoning/ritual_effect',
        json: {
          type: 'witchery:brazier_summoning',
          altarPower: 500,
          inputItems: [
            { count: 1, id: 'witchery:wormwood' },
            { count: 1, id: 'witchery:refined_evil' },
            { count: 1, id: 'witchery:spectral_dust' }
          ],
          outputEntities: ['goety:wraith']
        }
      },
      {
        id: 'witchery_ritual/ritual_effect_2',
        json: {
          type: 'witchery:ritual',
          altar_power: 10000,
          block_mapping: {
            G: 'witchery:golden_ritual_chalk',
            M: 'witchery:otherwhere_chalk',
            S: 'witchery:ritual_chalk'
          },
          celestial_conditions: ['night'],
          pattern: [
            '___MMMMM___',
            '__M_____M__',
            '_M__SSS__M_',
            'M__S___S__M',
            'M_S_____S_M',
            'M_S__G__S_M',
            'M_S_____S_M',
            'M__S___S__M',
            '_M__SSS__M_',
            '__M_____M__',
            '___MMMMM___'
          ],
          require_cat: true,
          ritual_events: [
            {
              type: 'witchery:consume_items',
              items: [
                { item: { item: 'witchery:poppet' } },
                { item: { item: 'witchery:mutating_sprig' } },
                { item: { item: 'minecraft:lapis_lazuli' } },
                { item: { item: 'goety:ectoplasm' } }
              ]
            },
            {
              type: 'witchery:particle_sphere_inward',
              particle: { type: 'minecraft:dust', color: [0.75, 0.9, 1], scale: 1 },
              time: 120
            },
            {
              type: 'witchery:play_sound',
              pitch: 0.5,
              sound: 'minecraft:block.enchantment_table.use'
            },
            {
              type: 'witchery:summon_item',
              items: [{ count: 1, id: 'goety:totem_of_roots' }]
            }
          ]
        }
      },
      {
        id: 'witchery_ritual/ritual_effect_3',
        json: {
          type: 'witchery:ritual',
          altar_power: 6000,
          block_mapping: {
            G: 'witchery:golden_ritual_chalk',
            L: 'witchery:infernal_chalk'
          },
          pattern: [
            '_____LLLLL_____',
            '___LL_____LL___',
            '__L_________L__',
            '_L___________L_',
            '_L___________L_',
            'L_____________L',
            'L_____________L',
            'L______G______L',
            'L_____________L',
            'L_____________L',
            '_L___________L_',
            '_L___________L_',
            '__L_________L__',
            '___LL_____LL___',
            '_____LLLLL_____'
          ],
          ritual_events: [
            {
              type: 'witchery:consume_items',
              items: [
                { item: { item: 'minecraft:glass_pane' } },
                { item: { item: 'minecraft:glass_pane' } },
                { item: { item: 'witchery:whiff_of_magic' } },
                { item: { item: 'witchery:brew_of_the_depths' } },
                { item: { item: 'witchery:bear_trap' } },
                { item: { item: 'minecraft:paper' } }
              ]
            },
            { type: 'witchery:consume_sacrifice', entities: ['witchery:demon'] },
            {
              type: 'witchery:pair_mirrors',
              delay: 20,
              items: [{ count: 1, id: 'witchery:mirror' }]
            },
            {
              type: 'witchery:run_command',
              command: 'witchery hunter increaseChance {owner} 5',
              delay: 20
            }
          ]
        }
      },
      {
        id: 'witchery_cauldron_brewing/infernal_animus',
        json: {
          type: 'witchery:cauldron_brewing',
          altarPower: 4000,
          dimensionKey: [''],
          inputItems: [
            {
              color: -52686,
              itemStack: { count: 1, id: 'witchery:redstone_soup' },
              order: 0
            },
            {
              color: -1989326,
              itemStack: {
                components: {
                  'minecraft:potion_contents': {
                    potion: 'minecraft:strong_harming'
                  }
                },
                count: 1,
                id: 'minecraft:potion'
              },
              order: 1
            },
            {
              color: -52716,
              itemStack: { count: 1, id: 'witchery:demon_heart' },
              order: 2
            },
            {
              color: -6580726,
              itemStack: { count: 1, id: 'minecraft:fermented_spider_eye' },
              order: 3
            },
            {
              color: -39926,
              itemStack: { count: 1, id: 'witchery:refined_evil' },
              order: 4
            },
            {
              color: -52726,
              itemStack: { count: 1, id: 'minecraft:blaze_rod' },
              order: 5
            }
          ],
          outputItem: { count: 1, id: 'witchery:infernal_animus' }
        }
      },
      {
        id: 'witchery_cauldron_crafting/mutandis_extremis',
        json: {
          type: 'witchery:cauldron_crafting',
          altarPower: 500,
          inputItems: [
            {
              color: -6580686,
              itemStack: { count: 1, id: 'witchery:spanish_moss' },
              order: 0
            },
            {
              color: -52686,
              itemStack: { count: 1, id: 'thaumaturge:vishroom' },
              order: 1
            },
            {
              color: -52686,
              itemStack: { count: 1, id: 'undergarden:ink_mushroom' },
              order: 2
            },
            {
              color: -52686,
              itemStack: { count: 1, id: 'minecraft:red_mushroom' },
              order: 3
            },
            {
              color: -52686,
              itemStack: { count: 1, id: 'undergarden:puff_mushroom' },
              order: 4
            }
          ],
          outputItems: [{ count: 5, id: 'witchery:mutandis_extremis' }]
        }
      },
      {
        id: 'witchery_cauldron_crafting/infernal_chalk',
        json: {
          type: 'witchery:cauldron_crafting',
          altarPower: 500,
          inputItems: [
            {
              color: -52686,
              itemStack: { count: 1, id: 'witchery:foul_fume' },
              order: 0
            },
            {
              color: -3291126,
              itemStack: { count: 1, id: 'minecraft:blaze_powder' },
              order: 1
            },
            {
              color: -3618616,
              itemStack: { count: 1, id: 'witchery:ritual_chalk' },
              order: 2
            }
          ],
          outputItems: [{ count: 1, id: 'witchery:infernal_chalk' }]
        }
      },
      {
        id: 'witchery_distilling/foul_fume',
        json: {
          type: 'witchery:distilling',
          altar_power: 5,
          cooking_time: 100,
          inputs: [
            { item: 'witchery:phantom_vapor' },
            { item: 'embers:eldritch_insignia' }
          ],
          jar_consumption: 1,
          outputs: [
            { count: 1, id: 'witchery:foul_fume' },
            { count: 1, id: 'witchery:refined_evil' }
          ]
        }
      },
      {
        id: 'witchery_ritual/ritual_effect_4',
        json: {
          type: 'witchery:ritual',
          altar_power: 1000,
          block_mapping: {
            G: 'witchery:golden_ritual_chalk',
            R: 'witchery:infernal_chalk',
            L: 'witchery:ritual_chalk'
          },
          pattern: [
            '____LLLLL____',
            '__LL__R__LL__',
            '_L____R____L_',
            '_L___R_R___L_',
            'L_RRRRRRRRR_L',
            'L__RR___RR__L',
            'L___RRGRR___L',
            'L___R_R_R___L',
            'L__R_RRR_R__L',
            '_L_RR___RR_L_',
            '_L_R_____R_L_',
            '__LL_____LL__',
            '____LLLLL____'
          ],
          ritual_events: [
            {
              type: 'witchery:consume_items',
              items: [
                { item: { item: 'witchery:golden_thread' } },
                { item: { item: 'witchery:demons_blood' } },
                { item: { item: 'undergarden:utherium_crystal' } },
                { item: { item: 'witchery:brew_of_frost' } },
                { item: { item: 'minecraft:ender_pearl' } }
              ]
            },
            {
              type: 'witchery:summon_item',
              delay: 40,
              items: [{ count: 1, id: 'decursio_companion:nether_demonic_pass' }]
            },
            {
              type: 'witchery:run_command',
              command: 'witchery hunter increaseChance {owner} 4',
              delay: 20
            }
          ]
        }
      },
      {
        id: 'witchery_ritual/ritual_effect_5',
        json: {
          type: 'witchery:ritual',
          altar_power: 1000,
          block_mapping: {
            G: 'witchery:golden_ritual_chalk',
            R: 'witchery:infernal_chalk',
            L: 'witchery:ritual_chalk'
          },
          pattern: [
            '____LLLLL____',
            '__LL_____LL__',
            '_L______R__L_',
            '_LRRR__RR__L_',
            'L__R_RRRR___L',
            'L___R_R_RR__L',
            'L___RRG_R_RRL',
            'L___R_R_RR__L',
            'L__R_RRRR___L',
            '_LRRR__RR__L_',
            '_L______R__L_',
            '__LL_____LL__',
            '____LLLLL____'
          ],
          ritual_events: [
            {
              type: 'witchery:consume_items',
              items: [
                { item: { item: 'witchery:golden_thread' } },
                { item: { item: 'witchery:demons_blood' } },
                { item: { item: 'undergarden:utherium_crystal' } },
                { item: { item: 'witchery:brew_of_frost' } },
                { item: { item: 'minecraft:ender_pearl' } }
              ]
            },
            {
              type: 'witchery:summon_item',
              delay: 40,
              items: [{ count: 1, id: 'decursio_companion:nether_demonic_pass' }]
            },
            {
              type: 'witchery:run_command',
              command: 'witchery hunter increaseChance {owner} 4',
              delay: 20
            }
          ]
        }
      },
      {
        id: 'witchery_ritual/ritual_effect_6',
        json: {
          type: 'witchery:ritual',
          altar_power: 1000,
          block_mapping: {
            G: 'witchery:golden_ritual_chalk',
            R: 'witchery:infernal_chalk',
            L: 'witchery:ritual_chalk'
          },
          pattern: [
            '____LLLLL____',
            '__LL_____LL__',
            '_L_R_____R_L_',
            '_L_RR___RR_L_',
            'L__R_RRR_R__L',
            'L___R_R_R___L',
            'L___RRGRR___L',
            'L__RR___RR__L',
            'L_RRRRRRRRR_L',
            '_L___R_R___L_',
            '_L____R____L_',
            '__LL__R__LL__',
            '____LLLLL____'
          ],
          ritual_events: [
            {
              type: 'witchery:consume_items',
              items: [
                { item: { item: 'witchery:golden_thread' } },
                { item: { item: 'witchery:demons_blood' } },
                { item: { item: 'undergarden:utherium_crystal' } },
                { item: { item: 'witchery:brew_of_frost' } },
                { item: { item: 'minecraft:ender_pearl' } }
              ]
            },
            {
              type: 'witchery:summon_item',
              delay: 40,
              items: [{ count: 1, id: 'decursio_companion:nether_demonic_pass' }]
            },
            {
              type: 'witchery:run_command',
              command: 'witchery hunter increaseChance {owner} 4',
              delay: 20
            }
          ]
        }
      },
      {
        id: 'witchery_ritual/ritual_effect_7',
        json: {
          type: 'witchery:ritual',
          altar_power: 1000,
          block_mapping: {
            G: 'witchery:golden_ritual_chalk',
            R: 'witchery:infernal_chalk',
            L: 'witchery:ritual_chalk'
          },
          pattern: [
            '____LLLLL____',
            '__LL_____LL__',
            '_L__R______L_',
            '_L__RR__RRRL_',
            'L___RRRR_R__L',
            'L__RR_R_R___L',
            'LRR_R_GRR___L',
            'L__RR_R_R___L',
            'L___RRRR_R__L',
            '_L__RR__RRRL_',
            '_L__R______L_',
            '__LL_____LL__',
            '____LLLLL____'
          ],
          ritual_events: [
            {
              type: 'witchery:consume_items',
              items: [
                { item: { item: 'witchery:golden_thread' } },
                { item: { item: 'witchery:demons_blood' } },
                { item: { item: 'undergarden:utherium_crystal' } },
                { item: { item: 'witchery:brew_of_frost' } },
                { item: { item: 'minecraft:ender_pearl' } }
              ]
            },
            {
              type: 'witchery:summon_item',
              delay: 40,
              items: [{ count: 1, id: 'decursio_companion:nether_demonic_pass' }]
            },
            {
              type: 'witchery:run_command',
              command: 'witchery hunter increaseChance {owner} 4',
              delay: 20
            }
          ]
        }
      },
      {
        id: 'witchery_spinning_wheel/golden_thread',
        json: {
          type: 'witchery:spinning_wheel',
          altar_power: 5,
          cooking_time: 100,
          input_items: [
            { count: 1, id: 'minecraft:hay_block' },
            { count: 1, id: 'witchery:whiff_of_magic' },
            { count: 1, id: 'emendatusenigmatica:dawnstone_ingot' }
          ],
          output_item: { count: 1, id: 'witchery:golden_thread' }
        }
      },
      {
        id: 'witchery_cauldron_crafting/mutating_sprig',
        json: {
          type: 'witchery:cauldron_crafting',
          altarPower: 500,
          inputItems: [
            {
              color: -51406,
              itemStack: { count: 1, id: 'witchery:whiff_of_magic' },
              order: 0
            },
            {
              color: -39935,
              itemStack: { count: 1, id: 'witchery:ent_twig' },
              order: 1
            },
            {
              color: -65279,
              itemStack: { count: 1, id: 'witchery:mutandis_extremis' },
              order: 2
            }
          ],
          outputItems: [{ count: 1, id: 'witchery:mutating_sprig' }]
        }
      },
      {
        id: 'witchery_ritual/ritual_effect_8',
        json: {
          type: 'witchery:ritual',
          altar_power: 3000,
          block_mapping: {
            G: 'witchery:golden_ritual_chalk',
            M: 'witchery:ritual_chalk',
            S: 'witchery:ritual_chalk'
          },
          celestial_conditions: ['full_moon'],
          pattern: [
            '___MMMMM___',
            '__M_____M__',
            '_M__SSS__M_',
            'M__S___S__M',
            'M_S_____S_M',
            'M_S__G__S_M',
            'M_S_____S_M',
            'M__S___S__M',
            '_M__SSS__M_',
            '__M_____M__',
            '___MMMMM___'
          ],
          ritual_events: [
            {
              type: 'witchery:consume_items',
              items: [
                {
                  item: [
                    { item: 'witchery:flying_ointment' },
                    { item: 'goety:flying_ointment' }
                  ]
                },
                { item: { item: 'witchery:broom' } }
              ]
            },
            {
              type: 'witchery:particle_sphere_inward',
              particle: { type: 'minecraft:dust', color: [1, 0.9, 0.5], scale: 1 },
              time: 120
            },
            {
              type: 'witchery:play_sound',
              pitch: 0.5,
              sound: 'minecraft:block.enchantment_table.use'
            },
            {
              type: 'witchery:summon_item',
              items: [
                {
                  components: { 'witchery:has_ointment': true },
                  count: 1,
                  id: 'witchery:broom'
                }
              ]
            }
          ]
        }
      },
      {
        id: 'witchery_cauldron_infusion/ritual_effect',
        json: {
          type: 'witchery:cauldron_infusion',
          altar_power: 2500,
          brew_input: { count: 1, id: 'goety:flying_ointment' },
          enchantment: 'minecraft:feather_falling',
          enchantment_level: 4,
          infusion_item: { tag: 'minecraft:enchantable/foot_armor' }
        }
      },
      {
        id: 'immersiveengineering_sawmill/alder_planks',
        json: {
          type: 'immersiveengineering:sawmill',
          energy: 1600,
          input: { item: 'witchery:alder_log' },
          result: { id: 'witchery:alder_planks', count: 6 },
          secondaryOutputs: [{ tag: 'c:dusts/wood' }],
          stripped: { id: 'witchery:stripped_alder_log' },
          strippingSecondaries: [{ tag: 'c:dusts/wood' }]
        }
      },
      {
        id: 'immersiveengineering_sawmill/alder_planks_2',
        json: {
          type: 'immersiveengineering:sawmill',
          energy: 1600,
          input: { item: 'witchery:alder_wood' },
          result: { id: 'witchery:alder_planks', count: 6 },
          secondaryOutputs: [{ tag: 'c:dusts/wood' }],
          stripped: { id: 'witchery:stripped_alder_wood' },
          strippingSecondaries: [{ tag: 'c:dusts/wood' }]
        }
      },
      {
        id: 'immersiveengineering_sawmill/alder_planks_3',
        json: {
          type: 'immersiveengineering:sawmill',
          energy: 800,
          input: [
            { item: 'witchery:stripped_alder_log' },
            { item: 'witchery:stripped_alder_wood' }
          ],
          result: { id: 'witchery:alder_planks', count: 6 },
          secondaryOutputs: [{ tag: 'c:dusts/wood' }],
          strippingSecondaries: []
        }
      },
      {
        id: 'immersiveengineering_sawmill/hawthorn_planks',
        json: {
          type: 'immersiveengineering:sawmill',
          energy: 1600,
          input: { item: 'witchery:hawthorn_log' },
          result: { id: 'witchery:hawthorn_planks', count: 6 },
          secondaryOutputs: [{ tag: 'c:dusts/wood' }],
          stripped: { id: 'witchery:stripped_hawthorn_log' },
          strippingSecondaries: [{ tag: 'c:dusts/wood' }]
        }
      },
      {
        id: 'immersiveengineering_sawmill/hawthorn_planks_2',
        json: {
          type: 'immersiveengineering:sawmill',
          energy: 1600,
          input: { item: 'witchery:hawthorn_wood' },
          result: { id: 'witchery:hawthorn_planks', count: 6 },
          secondaryOutputs: [{ tag: 'c:dusts/wood' }],
          stripped: { id: 'witchery:stripped_hawthorn_wood' },
          strippingSecondaries: [{ tag: 'c:dusts/wood' }]
        }
      },
      {
        id: 'immersiveengineering_sawmill/hawthorn_planks_3',
        json: {
          type: 'immersiveengineering:sawmill',
          energy: 800,
          input: [
            { item: 'witchery:stripped_hawthorn_log' },
            { item: 'witchery:stripped_hawthorn_wood' }
          ],
          result: { id: 'witchery:hawthorn_planks', count: 6 },
          secondaryOutputs: [{ tag: 'c:dusts/wood' }],
          strippingSecondaries: []
        }
      },
      {
        id: 'immersiveengineering_sawmill/rowan_planks',
        json: {
          type: 'immersiveengineering:sawmill',
          energy: 1600,
          input: { item: 'witchery:rowan_log' },
          result: { id: 'witchery:rowan_planks', count: 6 },
          secondaryOutputs: [{ tag: 'c:dusts/wood' }],
          stripped: { id: 'witchery:stripped_rowan_log' },
          strippingSecondaries: [{ tag: 'c:dusts/wood' }]
        }
      },
      {
        id: 'immersiveengineering_sawmill/rowan_planks_2',
        json: {
          type: 'immersiveengineering:sawmill',
          energy: 1600,
          input: { item: 'witchery:rowan_wood' },
          result: { id: 'witchery:rowan_planks', count: 6 },
          secondaryOutputs: [{ tag: 'c:dusts/wood' }],
          stripped: { id: 'witchery:stripped_rowan_wood' },
          strippingSecondaries: [{ tag: 'c:dusts/wood' }]
        }
      },
      {
        id: 'immersiveengineering_sawmill/rowan_planks_3',
        json: {
          type: 'immersiveengineering:sawmill',
          energy: 800,
          input: [
            { item: 'witchery:stripped_rowan_log' },
            { item: 'witchery:stripped_rowan_wood' }
          ],
          result: { id: 'witchery:rowan_planks', count: 6 },
          secondaryOutputs: [{ tag: 'c:dusts/wood' }],
          strippingSecondaries: []
        }
      }
    ]

  SHAPED_RECIPES.forEach(r => {
    let rec = e.shaped(r.output, r.pattern, r.key).id(`decursio_companion:${r.id}`)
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

// ============================================================================
// Existing hand-written recipes (preserved)
// ============================================================================
ServerEvents.recipes(e => {
  let recipes = [
    {
      id: 'witchery_alder_planks_from_witchery_alder_logs',
      ingredient: { tag: 'witchery:alder_logs' },
      result: 'witchery:alder_planks'
    },
    {
      id: 'witchery_hawthorn_planks_from_witchery_hawthorn_logs',
      ingredient: { tag: 'witchery:hawthorn_logs' },
      result: 'witchery:hawthorn_planks'
    },
    {
      id: 'witchery_rowan_planks_from_witchery_rowan_logs',
      ingredient: { tag: 'witchery:rowan_logs' },
      result: 'witchery:rowan_planks'
    }
  ]

  recipes.forEach(recipe => {
    e.custom({
      type: 'ytech:chopping',
      ingredient: recipe.ingredient,
      tool: { tag: 'minecraft:axes' },
      hitCount: 8,
      result: { id: recipe.result, count: 2 }
    }).id('decursio_companion:chopping/' + recipe.id)
  })

  recipes.forEach(recipe => {
    e.custom({
      type: 'horsepowered:chopping',
      ingredient: recipe.ingredient,
      result: { id: recipe.result, count: 2 },
      time: 1,
      tier: 'horse_only'
    }).id('decursio_companion:horsepowered/chopping/' + recipe.id)
  })
})

ServerEvents.recipes(e => {
  let slabs = [
    {
      id: 'witchery_alder_slab_from_witchery_alder_planks',
      plank: 'witchery:alder_planks',
      slab: 'witchery:alder_slab'
    },
    {
      id: 'witchery_hawthorn_slab_from_witchery_hawthorn_planks',
      plank: 'witchery:hawthorn_planks',
      slab: 'witchery:hawthorn_slab'
    },
    {
      id: 'witchery_rowan_slab_from_witchery_rowan_planks',
      plank: 'witchery:rowan_planks',
      slab: 'witchery:rowan_slab'
    }
  ]

  slabs.forEach(recipe => {
    e.custom({
      type: 'ytech:chopping',
      ingredient: { item: recipe.plank },
      tool: { tag: 'minecraft:axes' },
      hitCount: 8,
      result: { id: recipe.slab, count: 2 }
    }).id('decursio_companion:chopping/' + recipe.id)
  })
})
