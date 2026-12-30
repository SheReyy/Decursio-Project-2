// ============================================================================
// thaumaturge — Recipes (Ported from KubeJS Studio)
// ============================================================================

ServerEvents.recipes(e => {
    const SHAPED_RECIPES = [
      {
        id: 'shaped/stone_arcane_brick',
        output: Item.of('thaumaturge:stone_arcane_brick', 10),
        pattern: ['#A#', 'A#A', '#A#'],
        key: { '#': 'thaumaturge:stone_arcane', A: 'firstworks:mortar' }
      },
      {
        id: 'shaped/amber_brick',
        output: Item.of('thaumaturge:amber_brick', 10),
        pattern: ['#A#', 'A#A', '#A#'],
        key: { '#': '#c:storage_blocks/amber', A: 'firstworks:mortar' }
      }
    ]

    const SHAPELESS_RECIPES = [
      {
        id: 'shapeless/thaumonomicon',
        output: 'thaumaturge:thaumonomicon',
        ingredients: [
          'thaumaturge:thaumonomicon',
          'thaumaturge:salis_mundus',
          'thaumaturge:scribing_tools'
        ],
        mods: [
          ['keepIngredient', ['thaumaturge:thaumonomicon']],
          ['damageIngredient', ['thaumaturge:scribing_tools', 1]]
        ]
      }
    ]

    const CUSTOM_RECIPES = [
      {
        id: 'thaumaturge_dust_trigger_simple/crucible',
        json: {
          type: 'thaumaturge:dust_trigger_simple',
          research: { entry: 'thaumaturge:unlock_alchemy', stage: 0 },
          result: { count: 1, id: 'thaumaturge:crucible' },
          target: 'witchery:cauldron'
        }
      },
      {
        id: 'goety_ritual/thaumonomicon',
        json: {
          type: 'goety:ritual',
          ritual_type: 'goety:craft',
          activation_item: { item: 'goety:forbidden_scroll' },
          craftType: 'magic',
          soulCost: 50,
          duration: 80,
          ingredients: [
            {
              type: 'neoforge:components',
              items: 'thaumaturge:essentia_crystal',
              components: {
                'thaumaturge:crystal_aspect': { aspect: 'thaumaturge:aer' }
              }
            },
            {
              type: 'neoforge:components',
              items: 'thaumaturge:essentia_crystal',
              components: {
                'thaumaturge:crystal_aspect': { aspect: 'thaumaturge:terra' }
              }
            },
            {
              type: 'neoforge:components',
              items: 'thaumaturge:essentia_crystal',
              components: {
                'thaumaturge:crystal_aspect': { aspect: 'thaumaturge:ignis' }
              }
            },
            {
              type: 'neoforge:components',
              items: 'thaumaturge:essentia_crystal',
              components: {
                'thaumaturge:crystal_aspect': { aspect: 'thaumaturge:aqua' }
              }
            },
            {
              type: 'neoforge:components',
              items: 'thaumaturge:essentia_crystal',
              components: {
                'thaumaturge:crystal_aspect': { aspect: 'thaumaturge:ordo' }
              }
            },
            {
              type: 'neoforge:components',
              items: 'thaumaturge:essentia_crystal',
              components: {
                'thaumaturge:crystal_aspect': { aspect: 'thaumaturge:perditio' }
              }
            },
            { item: 'minecraft:book' },
            { item: 'thaumaturge:scribing_tools' }
          ],
          result: { id: 'thaumaturge:thaumonomicon' }
        }
      },
      {
        id: 'goety_ritual/essentia_crystal',
        json: {
          type: 'goety:ritual',
          ritual_type: 'goety:craft',
          activation_item: { item: 'goety:ashen_unguent' },
          craftType: 'magic',
          soulCost: 50,
          duration: 80,
          ingredients: [
            { tag: 'c:nuggets/quartz' },
            { item: 'embers:silver_aspectus' },
            { tag: 'c:nuggets/quartz' },
            { item: 'embers:silver_aspectus' }
          ],
          result: {
            id: 'thaumaturge:essentia_crystal',
            count: 2,
            components: {
              'thaumaturge:crystal_aspect': { aspect: 'thaumaturge:perditio' }
            }
          }
        }
      },
      {
        id: 'goety_ritual/essentia_crystal_2',
        json: {
          type: 'goety:ritual',
          ritual_type: 'goety:craft',
          activation_item: { item: 'goety:flying_ointment' },
          craftType: 'sky',
          soulCost: 50,
          duration: 80,
          ingredients: [
            { tag: 'c:nuggets/quartz' },
            { item: 'embers:copper_aspectus' },
            { tag: 'c:nuggets/quartz' },
            { item: 'embers:copper_aspectus' }
          ],
          result: {
            id: 'thaumaturge:essentia_crystal',
            count: 2,
            components: {
              'thaumaturge:crystal_aspect': { aspect: 'thaumaturge:aer' }
            }
          }
        }
      },
      {
        id: 'goety_ritual/essentia_crystal_3',
        json: {
          type: 'goety:ritual',
          ritual_type: 'goety:craft',
          activation_item: { item: 'goety:aging_cream' },
          craftType: 'geoturgy',
          soulCost: 50,
          duration: 80,
          ingredients: [
            { tag: 'c:nuggets/quartz' },
            { item: 'embers:dawnstone_aspectus' },
            { tag: 'c:nuggets/quartz' },
            { item: 'embers:dawnstone_aspectus' }
          ],
          result: {
            id: 'thaumaturge:essentia_crystal',
            count: 2,
            components: {
              'thaumaturge:crystal_aspect': { aspect: 'thaumaturge:terra' }
            }
          }
        }
      },
      {
        id: 'goety_ritual/essentia_crystal_4',
        json: {
          type: 'goety:ritual',
          ritual_type: 'goety:craft',
          activation_item: { item: 'goety:ember_balm' },
          craftType: 'forge',
          soulCost: 50,
          duration: 80,
          ingredients: [
            { tag: 'c:nuggets/quartz' },
            { item: 'embers:tin_aspectus' },
            { tag: 'c:nuggets/quartz' },
            { item: 'embers:tin_aspectus' }
          ],
          result: {
            id: 'thaumaturge:essentia_crystal',
            count: 2,
            components: {
              'thaumaturge:crystal_aspect': { aspect: 'thaumaturge:ignis' }
            }
          }
        }
      },
      {
        id: 'goety_ritual/essentia_crystal_5',
        json: {
          type: 'goety:ritual',
          ritual_type: 'goety:craft',
          activation_item: { item: 'goety:resilience_lotion' },
          craftType: 'deep',
          soulCost: 50,
          duration: 80,
          ingredients: [
            { tag: 'c:nuggets/quartz' },
            { item: 'embers:iron_aspectus' },
            { tag: 'c:nuggets/quartz' },
            { item: 'embers:iron_aspectus' }
          ],
          result: {
            id: 'thaumaturge:essentia_crystal',
            count: 2,
            components: {
              'thaumaturge:crystal_aspect': { aspect: 'thaumaturge:aqua' }
            }
          }
        }
      },
      {
        id: 'goety_ritual/essentia_crystal_6',
        json: {
          type: 'goety:ritual',
          ritual_type: 'goety:craft',
          activation_item: { item: 'goety:concord_paste' },
          craftType: 'magic',
          soulCost: 50,
          duration: 80,
          ingredients: [
            { tag: 'c:nuggets/quartz' },
            { item: 'embers:lead_aspectus' },
            { tag: 'c:nuggets/quartz' },
            { item: 'embers:lead_aspectus' }
          ],
          result: {
            id: 'thaumaturge:essentia_crystal',
            count: 2,
            components: {
              'thaumaturge:crystal_aspect': { aspect: 'thaumaturge:ordo' }
            }
          }
        }
      },
      {
        id: 'thaumaturge_infusion/eldritch_eye',
        json: {
          type: 'thaumaturge:infusion',
          aspects: [
            { amount: 64, aspect: 'thaumaturge:alienis' },
            { amount: 16, aspect: 'thaumaturge:vacuos' },
            { amount: 16, aspect: 'thaumaturge:tenebrae' },
            { amount: 16, aspect: 'thaumaturge:motus' }
          ],
          catalyst: { item: 'minecraft:ender_eye' },
          components: [
            { item: 'thaumaturge:void_seed' },
            { item: 'embers:eldritch_insignia' },
            { tag: 'c:ingots/gold' },
            { item: 'embers:eldritch_insignia' }
          ],
          instability: 5,
          research: { entry: 'thaumaturge:oculus' },
          result: { count: 1, id: 'thaumaturge:eldritch_eye' }
        }
      },
      {
        id: 'thaumaturge_crucible/everfull_urn',
        json: {
          type: 'thaumaturge:crucible',
          aspects: [
            { amount: 30, aspect: 'thaumaturge:aqua' },
            { amount: 10, aspect: 'thaumaturge:fabrico' },
            { amount: 10, aspect: 'thaumaturge:terra' }
          ],
          catalyst: { item: 'railcraft:water_tank_siding' },
          research: { entry: 'thaumaturge:everfull_urn' },
          result: { count: 1, id: 'thaumaturge:everfull_urn' }
        }
      },
      {
        id: 'immersiveengineering_sawmill/plank_greatwood',
        json: {
          type: 'immersiveengineering:sawmill',
          energy: 1600,
          input: { item: 'thaumaturge:greatwood' },
          result: { id: 'thaumaturge:plank_greatwood', count: 6 },
          secondaryOutputs: [{ tag: 'c:dusts/wood' }],
          stripped: { id: 'thaumaturge:stripped_greatwood' },
          strippingSecondaries: [{ tag: 'c:dusts/wood' }]
        }
      },
      {
        id: 'immersiveengineering_sawmill/plank_greatwood_2',
        json: {
          type: 'immersiveengineering:sawmill',
          energy: 800,
          input: { item: 'thaumaturge:stripped_greatwood' },
          result: { id: 'thaumaturge:plank_greatwood', count: 6 },
          secondaryOutputs: [{ tag: 'c:dusts/wood' }],
          strippingSecondaries: []
        }
      },
      {
        id: 'immersiveengineering_sawmill/plank_silverwood',
        json: {
          type: 'immersiveengineering:sawmill',
          energy: 1600,
          input: { item: 'thaumaturge:silverwood' },
          result: { id: 'thaumaturge:plank_silverwood', count: 6 },
          secondaryOutputs: [{ tag: 'c:dusts/wood' }],
          stripped: { id: 'thaumaturge:stripped_silverwood' },
          strippingSecondaries: [{ tag: 'c:dusts/wood' }]
        }
      },
      {
        id: 'immersiveengineering_sawmill/plank_silverwood_2',
        json: {
          type: 'immersiveengineering:sawmill',
          energy: 800,
          input: { item: 'thaumaturge:stripped_silverwood' },
          result: { id: 'thaumaturge:plank_silverwood', count: 6 },
          secondaryOutputs: [{ tag: 'c:dusts/wood' }],
          strippingSecondaries: []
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
