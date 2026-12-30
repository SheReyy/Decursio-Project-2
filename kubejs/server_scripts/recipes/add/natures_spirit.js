// ============================================================================
// natures_spirit — Recipes (Ported from KubeJS Studio)
// ============================================================================

ServerEvents.recipes(e => {
    const SHAPED_RECIPES = [
      {
        id: 'shaped/cheese_arrow',
        output: Item.of('natures_spirit:cheese_arrow', 4),
        pattern: [' # ', '#A#', ' # '],
        key: { '#': 'minecraft:arrow', A: 'ad_astra:cheese' }
      },
      {
        id: 'shaped/travertine_bricks',
        output: Item.of('natures_spirit:travertine_bricks', 10),
        pattern: ['#A#', 'A#A', '#A#'],
        key: { '#': 'natures_spirit:polished_travertine', A: 'firstworks:mortar' }
      },
      {
        id: 'shaped/chert_bricks',
        output: Item.of('natures_spirit:chert_bricks', 10),
        pattern: ['#A#', 'A#A', '#A#'],
        key: { '#': 'natures_spirit:polished_chert', A: 'firstworks:mortar' }
      },
      {
        id: 'shaped/kaolin_bricks',
        output: Item.of('natures_spirit:kaolin_bricks', 10),
        pattern: ['#A#', 'A#A', '#A#'],
        key: { '#': 'natures_spirit:kaolin', A: 'firstworks:mortar' }
      },
      {
        id: 'shaped/white_kaolin_bricks',
        output: Item.of('natures_spirit:white_kaolin_bricks', 10),
        pattern: ['#A#', 'A#A', '#A#'],
        key: { '#': 'natures_spirit:white_kaolin', A: 'firstworks:mortar' }
      },
      {
        id: 'shaped/light_gray_kaolin_bricks',
        output: Item.of('natures_spirit:light_gray_kaolin_bricks', 10),
        pattern: ['#A#', 'A#A', '#A#'],
        key: { '#': 'natures_spirit:light_gray_kaolin', A: 'firstworks:mortar' }
      },
      {
        id: 'shaped/gray_kaolin_bricks',
        output: Item.of('natures_spirit:gray_kaolin_bricks', 10),
        pattern: ['#A#', 'A#A', '#A#'],
        key: { '#': 'natures_spirit:gray_kaolin', A: 'firstworks:mortar' }
      },
      {
        id: 'shaped/black_kaolin_bricks',
        output: Item.of('natures_spirit:black_kaolin_bricks', 10),
        pattern: ['#A#', 'A#A', '#A#'],
        key: { '#': 'natures_spirit:black_kaolin', A: 'firstworks:mortar' }
      },
      {
        id: 'shaped/brown_kaolin_bricks',
        output: Item.of('natures_spirit:brown_kaolin_bricks', 10),
        pattern: ['#A#', 'A#A', '#A#'],
        key: { '#': 'natures_spirit:brown_kaolin', A: 'firstworks:mortar' }
      },
      {
        id: 'shaped/red_kaolin_bricks',
        output: Item.of('natures_spirit:red_kaolin_bricks', 10),
        pattern: ['#A#', 'A#A', '#A#'],
        key: { '#': 'natures_spirit:red_kaolin', A: 'firstworks:mortar' }
      },
      {
        id: 'shaped/orange_kaolin_bricks',
        output: Item.of('natures_spirit:orange_kaolin_bricks', 10),
        pattern: ['#A#', 'A#A', '#A#'],
        key: { '#': 'natures_spirit:orange_kaolin', A: 'firstworks:mortar' }
      },
      {
        id: 'shaped/yellow_kaolin_bricks',
        output: Item.of('natures_spirit:yellow_kaolin_bricks', 10),
        pattern: ['#A#', 'A#A', '#A#'],
        key: { '#': 'natures_spirit:yellow_kaolin', A: 'firstworks:mortar' }
      },
      {
        id: 'shaped/lime_kaolin_bricks',
        output: Item.of('natures_spirit:lime_kaolin_bricks', 10),
        pattern: ['#A#', 'A#A', '#A#'],
        key: { '#': 'natures_spirit:lime_kaolin', A: 'firstworks:mortar' }
      },
      {
        id: 'shaped/green_kaolin_bricks',
        output: Item.of('natures_spirit:green_kaolin_bricks', 10),
        pattern: ['#A#', 'A#A', '#A#'],
        key: { '#': 'natures_spirit:green_kaolin', A: 'firstworks:mortar' }
      },
      {
        id: 'shaped/cyan_kaolin_bricks',
        output: Item.of('natures_spirit:cyan_kaolin_bricks', 10),
        pattern: ['#A#', 'A#A', '#A#'],
        key: { '#': 'natures_spirit:cyan_kaolin', A: 'firstworks:mortar' }
      },
      {
        id: 'shaped/light_blue_kaolin_bricks',
        output: Item.of('natures_spirit:light_blue_kaolin_bricks', 10),
        pattern: ['#A#', 'A#A', '#A#'],
        key: { '#': 'natures_spirit:light_blue_kaolin', A: 'firstworks:mortar' }
      },
      {
        id: 'shaped/blue_kaolin_bricks',
        output: Item.of('natures_spirit:blue_kaolin_bricks', 10),
        pattern: ['#A#', 'A#A', '#A#'],
        key: { '#': 'natures_spirit:blue_kaolin', A: 'firstworks:mortar' }
      },
      {
        id: 'shaped/purple_kaolin_bricks',
        output: Item.of('natures_spirit:purple_kaolin_bricks', 10),
        pattern: ['#A#', 'A#A', '#A#'],
        key: { '#': 'natures_spirit:purple_kaolin', A: 'firstworks:mortar' }
      },
      {
        id: 'shaped/magenta_kaolin_bricks',
        output: Item.of('natures_spirit:magenta_kaolin_bricks', 10),
        pattern: ['#A#', 'A#A', '#A#'],
        key: { '#': 'natures_spirit:magenta_kaolin', A: 'firstworks:mortar' }
      },
      {
        id: 'shaped/pink_kaolin_bricks',
        output: Item.of('natures_spirit:pink_kaolin_bricks', 10),
        pattern: ['#A#', 'A#A', '#A#'],
        key: { '#': 'natures_spirit:pink_kaolin', A: 'firstworks:mortar' }
      }
    ]

    const SHAPELESS_RECIPES = [
      {
        id: 'shapeless/whole_pizza',
        output: 'natures_spirit:whole_pizza',
        ingredients: [
          'culturaldelights:cheese_wedge',
          'farmersdelight:tomato_sauce',
          'farmersdelight:pie_crust'
        ]
      },
      {
        id: 'shapeless/whole_pizza_2',
        output: 'natures_spirit:whole_pizza',
        ingredients: ['#c:doughs', 'farmersdelight:tomato_sauce', 'culturaldelights:cheese_wedge']
      }
    ]

    const CUSTOM_RECIPES = [
      {
        id: 'embers_stamping/chalk_powder',
        json: {
          type: 'embers:stamping',
          input: { item: 'witchery:gypsum' },
          output: { count: 16, id: 'natures_spirit:chalk_powder' },
          stamp: { item: 'embers:flat_stamp' }
        }
      },
      {
        id: 'immersiveengineering_sawmill/aspen_planks',
        json: {
          type: 'immersiveengineering:sawmill',
          energy: 1600,
          input: { item: 'natures_spirit:aspen_log' },
          result: { id: 'natures_spirit:aspen_planks', count: 6 },
          secondaryOutputs: [{ tag: 'c:dusts/wood' }],
          stripped: { id: 'natures_spirit:stripped_aspen_log' },
          strippingSecondaries: [{ tag: 'c:dusts/wood' }]
        }
      },
      {
        id: 'immersiveengineering_sawmill/aspen_planks_2',
        json: {
          type: 'immersiveengineering:sawmill',
          energy: 1600,
          input: { item: 'natures_spirit:aspen_wood' },
          result: { id: 'natures_spirit:aspen_planks', count: 6 },
          secondaryOutputs: [{ tag: 'c:dusts/wood' }],
          stripped: { id: 'natures_spirit:stripped_aspen_wood' },
          strippingSecondaries: [{ tag: 'c:dusts/wood' }]
        }
      },
      {
        id: 'immersiveengineering_sawmill/aspen_planks_3',
        json: {
          type: 'immersiveengineering:sawmill',
          energy: 800,
          input: [
            { item: 'natures_spirit:stripped_aspen_log' },
            { item: 'natures_spirit:stripped_aspen_wood' }
          ],
          result: { id: 'natures_spirit:aspen_planks', count: 6 },
          secondaryOutputs: [{ tag: 'c:dusts/wood' }],
          strippingSecondaries: []
        }
      },
      {
        id: 'immersiveengineering_sawmill/cedar_planks',
        json: {
          type: 'immersiveengineering:sawmill',
          energy: 1600,
          input: { item: 'natures_spirit:cedar_log' },
          result: { id: 'natures_spirit:cedar_planks', count: 6 },
          secondaryOutputs: [{ tag: 'c:dusts/wood' }],
          stripped: { id: 'natures_spirit:stripped_cedar_log' },
          strippingSecondaries: [{ tag: 'c:dusts/wood' }]
        }
      },
      {
        id: 'immersiveengineering_sawmill/cedar_planks_2',
        json: {
          type: 'immersiveengineering:sawmill',
          energy: 1600,
          input: { item: 'natures_spirit:cedar_wood' },
          result: { id: 'natures_spirit:cedar_planks', count: 6 },
          secondaryOutputs: [{ tag: 'c:dusts/wood' }],
          stripped: { id: 'natures_spirit:stripped_cedar_wood' },
          strippingSecondaries: [{ tag: 'c:dusts/wood' }]
        }
      },
      {
        id: 'immersiveengineering_sawmill/cedar_planks_3',
        json: {
          type: 'immersiveengineering:sawmill',
          energy: 800,
          input: [
            { item: 'natures_spirit:stripped_cedar_log' },
            { item: 'natures_spirit:stripped_cedar_wood' }
          ],
          result: { id: 'natures_spirit:cedar_planks', count: 6 },
          secondaryOutputs: [{ tag: 'c:dusts/wood' }],
          strippingSecondaries: []
        }
      },
      {
        id: 'immersiveengineering_sawmill/coconut_planks',
        json: {
          type: 'immersiveengineering:sawmill',
          energy: 1600,
          input: { item: 'natures_spirit:coconut_log' },
          result: { id: 'natures_spirit:coconut_planks', count: 6 },
          secondaryOutputs: [{ tag: 'c:dusts/wood' }],
          stripped: { id: 'natures_spirit:stripped_coconut_log' },
          strippingSecondaries: [{ tag: 'c:dusts/wood' }]
        }
      },
      {
        id: 'immersiveengineering_sawmill/coconut_planks_2',
        json: {
          type: 'immersiveengineering:sawmill',
          energy: 1600,
          input: { item: 'natures_spirit:coconut_wood' },
          result: { id: 'natures_spirit:coconut_planks', count: 6 },
          secondaryOutputs: [{ tag: 'c:dusts/wood' }],
          stripped: { id: 'natures_spirit:stripped_coconut_wood' },
          strippingSecondaries: [{ tag: 'c:dusts/wood' }]
        }
      },
      {
        id: 'immersiveengineering_sawmill/coconut_planks_3',
        json: {
          type: 'immersiveengineering:sawmill',
          energy: 800,
          input: [
            { item: 'natures_spirit:stripped_coconut_log' },
            { item: 'natures_spirit:stripped_coconut_wood' }
          ],
          result: { id: 'natures_spirit:coconut_planks', count: 6 },
          secondaryOutputs: [{ tag: 'c:dusts/wood' }],
          strippingSecondaries: []
        }
      },
      {
        id: 'immersiveengineering_sawmill/cypress_planks',
        json: {
          type: 'immersiveengineering:sawmill',
          energy: 1600,
          input: { item: 'natures_spirit:cypress_log' },
          result: { id: 'natures_spirit:cypress_planks', count: 6 },
          secondaryOutputs: [{ tag: 'c:dusts/wood' }],
          stripped: { id: 'natures_spirit:stripped_cypress_log' },
          strippingSecondaries: [{ tag: 'c:dusts/wood' }]
        }
      },
      {
        id: 'immersiveengineering_sawmill/cypress_planks_2',
        json: {
          type: 'immersiveengineering:sawmill',
          energy: 1600,
          input: { item: 'natures_spirit:cypress_wood' },
          result: { id: 'natures_spirit:cypress_planks', count: 6 },
          secondaryOutputs: [{ tag: 'c:dusts/wood' }],
          stripped: { id: 'natures_spirit:stripped_cypress_wood' },
          strippingSecondaries: [{ tag: 'c:dusts/wood' }]
        }
      },
      {
        id: 'immersiveengineering_sawmill/cypress_planks_3',
        json: {
          type: 'immersiveengineering:sawmill',
          energy: 800,
          input: [
            { item: 'natures_spirit:stripped_cypress_log' },
            { item: 'natures_spirit:stripped_cypress_wood' }
          ],
          result: { id: 'natures_spirit:cypress_planks', count: 6 },
          secondaryOutputs: [{ tag: 'c:dusts/wood' }],
          strippingSecondaries: []
        }
      },
      {
        id: 'immersiveengineering_sawmill/fir_planks',
        json: {
          type: 'immersiveengineering:sawmill',
          energy: 1600,
          input: { item: 'natures_spirit:fir_log' },
          result: { id: 'natures_spirit:fir_planks', count: 6 },
          secondaryOutputs: [{ tag: 'c:dusts/wood' }],
          stripped: { id: 'natures_spirit:stripped_fir_log' },
          strippingSecondaries: [{ tag: 'c:dusts/wood' }]
        }
      },
      {
        id: 'immersiveengineering_sawmill/fir_planks_2',
        json: {
          type: 'immersiveengineering:sawmill',
          energy: 1600,
          input: { item: 'natures_spirit:fir_wood' },
          result: { id: 'natures_spirit:fir_planks', count: 6 },
          secondaryOutputs: [{ tag: 'c:dusts/wood' }],
          stripped: { id: 'natures_spirit:stripped_fir_wood' },
          strippingSecondaries: [{ tag: 'c:dusts/wood' }]
        }
      },
      {
        id: 'immersiveengineering_sawmill/fir_planks_3',
        json: {
          type: 'immersiveengineering:sawmill',
          energy: 800,
          input: [
            { item: 'natures_spirit:stripped_fir_log' },
            { item: 'natures_spirit:stripped_fir_wood' }
          ],
          result: { id: 'natures_spirit:fir_planks', count: 6 },
          secondaryOutputs: [{ tag: 'c:dusts/wood' }],
          strippingSecondaries: []
        }
      },
      {
        id: 'immersiveengineering_sawmill/ghaf_planks',
        json: {
          type: 'immersiveengineering:sawmill',
          energy: 1600,
          input: { item: 'natures_spirit:ghaf_log' },
          result: { id: 'natures_spirit:ghaf_planks', count: 6 },
          secondaryOutputs: [{ tag: 'c:dusts/wood' }],
          stripped: { id: 'natures_spirit:stripped_ghaf_log' },
          strippingSecondaries: [{ tag: 'c:dusts/wood' }]
        }
      },
      {
        id: 'immersiveengineering_sawmill/ghaf_planks_2',
        json: {
          type: 'immersiveengineering:sawmill',
          energy: 1600,
          input: { item: 'natures_spirit:ghaf_wood' },
          result: { id: 'natures_spirit:ghaf_planks', count: 6 },
          secondaryOutputs: [{ tag: 'c:dusts/wood' }],
          stripped: { id: 'natures_spirit:stripped_ghaf_wood' },
          strippingSecondaries: [{ tag: 'c:dusts/wood' }]
        }
      },
      {
        id: 'immersiveengineering_sawmill/ghaf_planks_3',
        json: {
          type: 'immersiveengineering:sawmill',
          energy: 800,
          input: [
            { item: 'natures_spirit:stripped_ghaf_log' },
            { item: 'natures_spirit:stripped_ghaf_wood' }
          ],
          result: { id: 'natures_spirit:ghaf_planks', count: 6 },
          secondaryOutputs: [{ tag: 'c:dusts/wood' }],
          strippingSecondaries: []
        }
      },
      {
        id: 'immersiveengineering_sawmill/larch_planks',
        json: {
          type: 'immersiveengineering:sawmill',
          energy: 1600,
          input: { item: 'natures_spirit:larch_log' },
          result: { id: 'natures_spirit:larch_planks', count: 6 },
          secondaryOutputs: [{ tag: 'c:dusts/wood' }],
          stripped: { id: 'natures_spirit:stripped_larch_log' },
          strippingSecondaries: [{ tag: 'c:dusts/wood' }]
        }
      },
      {
        id: 'immersiveengineering_sawmill/larch_planks_2',
        json: {
          type: 'immersiveengineering:sawmill',
          energy: 1600,
          input: { item: 'natures_spirit:larch_wood' },
          result: { id: 'natures_spirit:larch_planks', count: 6 },
          secondaryOutputs: [{ tag: 'c:dusts/wood' }],
          stripped: { id: 'natures_spirit:stripped_larch_wood' },
          strippingSecondaries: [{ tag: 'c:dusts/wood' }]
        }
      },
      {
        id: 'immersiveengineering_sawmill/larch_planks_3',
        json: {
          type: 'immersiveengineering:sawmill',
          energy: 800,
          input: [
            { item: 'natures_spirit:stripped_larch_log' },
            { item: 'natures_spirit:stripped_larch_wood' }
          ],
          result: { id: 'natures_spirit:larch_planks', count: 6 },
          secondaryOutputs: [{ tag: 'c:dusts/wood' }],
          strippingSecondaries: []
        }
      },
      {
        id: 'immersiveengineering_sawmill/mahogany_planks',
        json: {
          type: 'immersiveengineering:sawmill',
          energy: 1600,
          input: { item: 'natures_spirit:mahogany_log' },
          result: { id: 'natures_spirit:mahogany_planks', count: 6 },
          secondaryOutputs: [{ tag: 'c:dusts/wood' }],
          stripped: { id: 'natures_spirit:stripped_mahogany_log' },
          strippingSecondaries: [{ tag: 'c:dusts/wood' }]
        }
      },
      {
        id: 'immersiveengineering_sawmill/mahogany_planks_2',
        json: {
          type: 'immersiveengineering:sawmill',
          energy: 1600,
          input: { item: 'natures_spirit:mahogany_wood' },
          result: { id: 'natures_spirit:mahogany_planks', count: 6 },
          secondaryOutputs: [{ tag: 'c:dusts/wood' }],
          stripped: { id: 'natures_spirit:stripped_mahogany_wood' },
          strippingSecondaries: [{ tag: 'c:dusts/wood' }]
        }
      },
      {
        id: 'immersiveengineering_sawmill/mahogany_planks_3',
        json: {
          type: 'immersiveengineering:sawmill',
          energy: 800,
          input: [
            { item: 'natures_spirit:stripped_mahogany_log' },
            { item: 'natures_spirit:stripped_mahogany_wood' }
          ],
          result: { id: 'natures_spirit:mahogany_planks', count: 6 },
          secondaryOutputs: [{ tag: 'c:dusts/wood' }],
          strippingSecondaries: []
        }
      },
      {
        id: 'immersiveengineering_sawmill/maple_planks',
        json: {
          type: 'immersiveengineering:sawmill',
          energy: 1600,
          input: { item: 'natures_spirit:maple_log' },
          result: { id: 'natures_spirit:maple_planks', count: 6 },
          secondaryOutputs: [{ tag: 'c:dusts/wood' }],
          stripped: { id: 'natures_spirit:stripped_maple_log' },
          strippingSecondaries: [{ tag: 'c:dusts/wood' }]
        }
      },
      {
        id: 'immersiveengineering_sawmill/maple_planks_2',
        json: {
          type: 'immersiveengineering:sawmill',
          energy: 1600,
          input: { item: 'natures_spirit:maple_wood' },
          result: { id: 'natures_spirit:maple_planks', count: 6 },
          secondaryOutputs: [{ tag: 'c:dusts/wood' }],
          stripped: { id: 'natures_spirit:stripped_maple_wood' },
          strippingSecondaries: [{ tag: 'c:dusts/wood' }]
        }
      },
      {
        id: 'immersiveengineering_sawmill/maple_planks_3',
        json: {
          type: 'immersiveengineering:sawmill',
          energy: 800,
          input: [
            { item: 'natures_spirit:stripped_maple_log' },
            { item: 'natures_spirit:stripped_maple_wood' }
          ],
          result: { id: 'natures_spirit:maple_planks', count: 6 },
          secondaryOutputs: [{ tag: 'c:dusts/wood' }],
          strippingSecondaries: []
        }
      },
      {
        id: 'immersiveengineering_sawmill/olive_planks',
        json: {
          type: 'immersiveengineering:sawmill',
          energy: 1600,
          input: { item: 'natures_spirit:olive_log' },
          result: { id: 'natures_spirit:olive_planks', count: 6 },
          secondaryOutputs: [{ tag: 'c:dusts/wood' }],
          stripped: { id: 'natures_spirit:stripped_olive_log' },
          strippingSecondaries: [{ tag: 'c:dusts/wood' }]
        }
      },
      {
        id: 'immersiveengineering_sawmill/olive_planks_2',
        json: {
          type: 'immersiveengineering:sawmill',
          energy: 1600,
          input: { item: 'natures_spirit:olive_wood' },
          result: { id: 'natures_spirit:olive_planks', count: 6 },
          secondaryOutputs: [{ tag: 'c:dusts/wood' }],
          stripped: { id: 'natures_spirit:stripped_olive_wood' },
          strippingSecondaries: [{ tag: 'c:dusts/wood' }]
        }
      },
      {
        id: 'immersiveengineering_sawmill/olive_planks_3',
        json: {
          type: 'immersiveengineering:sawmill',
          energy: 800,
          input: [
            { item: 'natures_spirit:stripped_olive_log' },
            { item: 'natures_spirit:stripped_olive_wood' }
          ],
          result: { id: 'natures_spirit:olive_planks', count: 6 },
          secondaryOutputs: [{ tag: 'c:dusts/wood' }],
          strippingSecondaries: []
        }
      },
      {
        id: 'immersiveengineering_sawmill/palo_verde_planks',
        json: {
          type: 'immersiveengineering:sawmill',
          energy: 1600,
          input: { item: 'natures_spirit:palo_verde_log' },
          result: { id: 'natures_spirit:palo_verde_planks', count: 6 },
          secondaryOutputs: [{ tag: 'c:dusts/wood' }],
          stripped: { id: 'natures_spirit:stripped_palo_verde_log' },
          strippingSecondaries: [{ tag: 'c:dusts/wood' }]
        }
      },
      {
        id: 'immersiveengineering_sawmill/palo_verde_planks_2',
        json: {
          type: 'immersiveengineering:sawmill',
          energy: 1600,
          input: { item: 'natures_spirit:palo_verde_wood' },
          result: { id: 'natures_spirit:palo_verde_planks', count: 6 },
          secondaryOutputs: [{ tag: 'c:dusts/wood' }],
          stripped: { id: 'natures_spirit:stripped_palo_verde_wood' },
          strippingSecondaries: [{ tag: 'c:dusts/wood' }]
        }
      },
      {
        id: 'immersiveengineering_sawmill/palo_verde_planks_3',
        json: {
          type: 'immersiveengineering:sawmill',
          energy: 800,
          input: [
            { item: 'natures_spirit:stripped_palo_verde_log' },
            { item: 'natures_spirit:stripped_palo_verde_wood' }
          ],
          result: { id: 'natures_spirit:palo_verde_planks', count: 6 },
          secondaryOutputs: [{ tag: 'c:dusts/wood' }],
          strippingSecondaries: []
        }
      },
      {
        id: 'immersiveengineering_sawmill/redwood_planks',
        json: {
          type: 'immersiveengineering:sawmill',
          energy: 1600,
          input: { item: 'natures_spirit:redwood_log' },
          result: { id: 'natures_spirit:redwood_planks', count: 6 },
          secondaryOutputs: [{ tag: 'c:dusts/wood' }],
          stripped: { id: 'natures_spirit:stripped_redwood_log' },
          strippingSecondaries: [{ tag: 'c:dusts/wood' }]
        }
      },
      {
        id: 'immersiveengineering_sawmill/redwood_planks_2',
        json: {
          type: 'immersiveengineering:sawmill',
          energy: 1600,
          input: { item: 'natures_spirit:redwood_wood' },
          result: { id: 'natures_spirit:redwood_planks', count: 6 },
          secondaryOutputs: [{ tag: 'c:dusts/wood' }],
          stripped: { id: 'natures_spirit:stripped_redwood_wood' },
          strippingSecondaries: [{ tag: 'c:dusts/wood' }]
        }
      },
      {
        id: 'immersiveengineering_sawmill/redwood_planks_3',
        json: {
          type: 'immersiveengineering:sawmill',
          energy: 800,
          input: [
            { item: 'natures_spirit:stripped_redwood_log' },
            { item: 'natures_spirit:stripped_redwood_wood' }
          ],
          result: { id: 'natures_spirit:redwood_planks', count: 6 },
          secondaryOutputs: [{ tag: 'c:dusts/wood' }],
          strippingSecondaries: []
        }
      },
      {
        id: 'immersiveengineering_sawmill/saxaul_planks',
        json: {
          type: 'immersiveengineering:sawmill',
          energy: 1600,
          input: { item: 'natures_spirit:saxaul_log' },
          result: { id: 'natures_spirit:saxaul_planks', count: 6 },
          secondaryOutputs: [{ tag: 'c:dusts/wood' }],
          stripped: { id: 'natures_spirit:stripped_saxaul_log' },
          strippingSecondaries: [{ tag: 'c:dusts/wood' }]
        }
      },
      {
        id: 'immersiveengineering_sawmill/saxaul_planks_2',
        json: {
          type: 'immersiveengineering:sawmill',
          energy: 1600,
          input: { item: 'natures_spirit:saxaul_wood' },
          result: { id: 'natures_spirit:saxaul_planks', count: 6 },
          secondaryOutputs: [{ tag: 'c:dusts/wood' }],
          stripped: { id: 'natures_spirit:stripped_saxaul_wood' },
          strippingSecondaries: [{ tag: 'c:dusts/wood' }]
        }
      },
      {
        id: 'immersiveengineering_sawmill/saxaul_planks_3',
        json: {
          type: 'immersiveengineering:sawmill',
          energy: 800,
          input: [
            { item: 'natures_spirit:stripped_saxaul_log' },
            { item: 'natures_spirit:stripped_saxaul_wood' }
          ],
          result: { id: 'natures_spirit:saxaul_planks', count: 6 },
          secondaryOutputs: [{ tag: 'c:dusts/wood' }],
          strippingSecondaries: []
        }
      },
      {
        id: 'immersiveengineering_sawmill/sugi_planks',
        json: {
          type: 'immersiveengineering:sawmill',
          energy: 1600,
          input: { item: 'natures_spirit:sugi_log' },
          result: { id: 'natures_spirit:sugi_planks', count: 6 },
          secondaryOutputs: [{ tag: 'c:dusts/wood' }],
          stripped: { id: 'natures_spirit:stripped_sugi_log' },
          strippingSecondaries: [{ tag: 'c:dusts/wood' }]
        }
      },
      {
        id: 'immersiveengineering_sawmill/sugi_planks_2',
        json: {
          type: 'immersiveengineering:sawmill',
          energy: 1600,
          input: { item: 'natures_spirit:sugi_wood' },
          result: { id: 'natures_spirit:sugi_planks', count: 6 },
          secondaryOutputs: [{ tag: 'c:dusts/wood' }],
          stripped: { id: 'natures_spirit:stripped_sugi_wood' },
          strippingSecondaries: [{ tag: 'c:dusts/wood' }]
        }
      },
      {
        id: 'immersiveengineering_sawmill/sugi_planks_3',
        json: {
          type: 'immersiveengineering:sawmill',
          energy: 800,
          input: [
            { item: 'natures_spirit:stripped_sugi_log' },
            { item: 'natures_spirit:stripped_sugi_wood' }
          ],
          result: { id: 'natures_spirit:sugi_planks', count: 6 },
          secondaryOutputs: [{ tag: 'c:dusts/wood' }],
          strippingSecondaries: []
        }
      },
      {
        id: 'immersiveengineering_sawmill/willow_planks',
        json: {
          type: 'immersiveengineering:sawmill',
          energy: 1600,
          input: { item: 'natures_spirit:willow_log' },
          result: { id: 'natures_spirit:willow_planks', count: 6 },
          secondaryOutputs: [{ tag: 'c:dusts/wood' }],
          stripped: { id: 'natures_spirit:stripped_willow_log' },
          strippingSecondaries: [{ tag: 'c:dusts/wood' }]
        }
      },
      {
        id: 'immersiveengineering_sawmill/willow_planks_2',
        json: {
          type: 'immersiveengineering:sawmill',
          energy: 1600,
          input: { item: 'natures_spirit:willow_wood' },
          result: { id: 'natures_spirit:willow_planks', count: 6 },
          secondaryOutputs: [{ tag: 'c:dusts/wood' }],
          stripped: { id: 'natures_spirit:stripped_willow_wood' },
          strippingSecondaries: [{ tag: 'c:dusts/wood' }]
        }
      },
      {
        id: 'immersiveengineering_sawmill/willow_planks_3',
        json: {
          type: 'immersiveengineering:sawmill',
          energy: 800,
          input: [
            { item: 'natures_spirit:stripped_willow_log' },
            { item: 'natures_spirit:stripped_willow_wood' }
          ],
          result: { id: 'natures_spirit:willow_planks', count: 6 },
          secondaryOutputs: [{ tag: 'c:dusts/wood' }],
          strippingSecondaries: []
        }
      },
      {
        id: 'immersiveengineering_sawmill/wisteria_planks',
        json: {
          type: 'immersiveengineering:sawmill',
          energy: 1600,
          input: { item: 'natures_spirit:wisteria_log' },
          result: { id: 'natures_spirit:wisteria_planks', count: 6 },
          secondaryOutputs: [{ tag: 'c:dusts/wood' }],
          stripped: { id: 'natures_spirit:stripped_wisteria_log' },
          strippingSecondaries: [{ tag: 'c:dusts/wood' }]
        }
      },
      {
        id: 'immersiveengineering_sawmill/wisteria_planks_2',
        json: {
          type: 'immersiveengineering:sawmill',
          energy: 1600,
          input: { item: 'natures_spirit:wisteria_wood' },
          result: { id: 'natures_spirit:wisteria_planks', count: 6 },
          secondaryOutputs: [{ tag: 'c:dusts/wood' }],
          stripped: { id: 'natures_spirit:stripped_wisteria_wood' },
          strippingSecondaries: [{ tag: 'c:dusts/wood' }]
        }
      },
      {
        id: 'immersiveengineering_sawmill/wisteria_planks_3',
        json: {
          type: 'immersiveengineering:sawmill',
          energy: 800,
          input: [
            { item: 'natures_spirit:stripped_wisteria_log' },
            { item: 'natures_spirit:stripped_wisteria_wood' }
          ],
          result: { id: 'natures_spirit:wisteria_planks', count: 6 },
          secondaryOutputs: [{ tag: 'c:dusts/wood' }],
          strippingSecondaries: []
        }
      },
      {
        id: 'immersiveengineering_sawmill/joshua_planks',
        json: {
          type: 'immersiveengineering:sawmill',
          energy: 1600,
          input: { item: 'natures_spirit:joshua_log' },
          result: { id: 'natures_spirit:joshua_planks', count: 6 },
          secondaryOutputs: [{ tag: 'c:dusts/wood' }],
          stripped: { id: 'natures_spirit:stripped_joshua_log' },
          strippingSecondaries: [{ tag: 'c:dusts/wood' }]
        }
      },
      {
        id: 'immersiveengineering_sawmill/joshua_planks_2',
        json: {
          type: 'immersiveengineering:sawmill',
          energy: 800,
          input: { item: 'natures_spirit:stripped_joshua_log' },
          result: { id: 'natures_spirit:joshua_planks', count: 6 },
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

// ============================================================================
// Existing hand-written recipes (preserved)
// ============================================================================
ServerEvents.recipes(e => {
  let recipes = [
    {
      id: 'natures_spirit_aspen_planks_from_natures_spirit_aspen_logs',
      ingredient: { tag: 'natures_spirit:aspen_logs' },
      result: 'natures_spirit:aspen_planks'
    },
    {
      id: 'natures_spirit_cedar_planks_from_natures_spirit_cedar_logs',
      ingredient: { tag: 'natures_spirit:cedar_logs' },
      result: 'natures_spirit:cedar_planks'
    },
    {
      id: 'natures_spirit_coconut_planks_from_natures_spirit_coconut_logs',
      ingredient: { tag: 'natures_spirit:coconut_logs' },
      result: 'natures_spirit:coconut_planks'
    },
    {
      id: 'natures_spirit_cypress_planks_from_natures_spirit_cypress_logs',
      ingredient: { tag: 'natures_spirit:cypress_logs' },
      result: 'natures_spirit:cypress_planks'
    },
    {
      id: 'natures_spirit_fir_planks_from_natures_spirit_fir_logs',
      ingredient: { tag: 'natures_spirit:fir_logs' },
      result: 'natures_spirit:fir_planks'
    },
    {
      id: 'natures_spirit_ghaf_planks_from_natures_spirit_ghaf_logs',
      ingredient: { tag: 'natures_spirit:ghaf_logs' },
      result: 'natures_spirit:ghaf_planks'
    },
    {
      id: 'natures_spirit_joshua_planks_from_natures_spirit_joshua_bundle',
      ingredient: { item: 'natures_spirit:joshua_bundle' },
      result: 'natures_spirit:joshua_planks'
    },
    {
      id: 'natures_spirit_joshua_planks_from_natures_spirit_stripped_joshua_bundle',
      ingredient: { item: 'natures_spirit:stripped_joshua_bundle' },
      result: 'natures_spirit:joshua_planks'
    },
    {
      id: 'natures_spirit_joshua_planks_from_natures_spirit_joshua_logs',
      ingredient: { tag: 'natures_spirit:joshua_logs' },
      result: 'natures_spirit:joshua_planks'
    },
    {
      id: 'natures_spirit_larch_planks_from_natures_spirit_larch_logs',
      ingredient: { tag: 'natures_spirit:larch_logs' },
      result: 'natures_spirit:larch_planks'
    },
    {
      id: 'natures_spirit_mahogany_planks_from_natures_spirit_mahogany_logs',
      ingredient: { tag: 'natures_spirit:mahogany_logs' },
      result: 'natures_spirit:mahogany_planks'
    },
    {
      id: 'natures_spirit_maple_planks_from_natures_spirit_maple_logs',
      ingredient: { tag: 'natures_spirit:maple_logs' },
      result: 'natures_spirit:maple_planks'
    },
    {
      id: 'natures_spirit_olive_planks_from_natures_spirit_olive_logs',
      ingredient: { tag: 'natures_spirit:olive_logs' },
      result: 'natures_spirit:olive_planks'
    },
    {
      id: 'natures_spirit_palo_verde_planks_from_natures_spirit_palo_verde_logs',
      ingredient: { tag: 'natures_spirit:palo_verde_logs' },
      result: 'natures_spirit:palo_verde_planks'
    },
    {
      id: 'natures_spirit_redwood_planks_from_natures_spirit_redwood_logs',
      ingredient: { tag: 'natures_spirit:redwood_logs' },
      result: 'natures_spirit:redwood_planks'
    },
    {
      id: 'natures_spirit_saxaul_planks_from_natures_spirit_saxaul_logs',
      ingredient: { tag: 'natures_spirit:saxaul_logs' },
      result: 'natures_spirit:saxaul_planks'
    },
    {
      id: 'natures_spirit_sugi_planks_from_natures_spirit_sugi_logs',
      ingredient: { tag: 'natures_spirit:sugi_logs' },
      result: 'natures_spirit:sugi_planks'
    },
    {
      id: 'natures_spirit_willow_planks_from_natures_spirit_willow_logs',
      ingredient: { tag: 'natures_spirit:willow_logs' },
      result: 'natures_spirit:willow_planks'
    },
    {
      id: 'natures_spirit_wisteria_planks_from_natures_spirit_wisteria_logs',
      ingredient: { tag: 'natures_spirit:wisteria_logs' },
      result: 'natures_spirit:wisteria_planks'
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
      id: 'natures_spirit_aspen_slab_from_natures_spirit_aspen_planks',
      plank: 'natures_spirit:aspen_planks',
      slab: 'natures_spirit:aspen_slab'
    },
    {
      id: 'natures_spirit_cedar_slab_from_natures_spirit_cedar_planks',
      plank: 'natures_spirit:cedar_planks',
      slab: 'natures_spirit:cedar_slab'
    },
    {
      id: 'natures_spirit_coconut_slab_from_natures_spirit_coconut_planks',
      plank: 'natures_spirit:coconut_planks',
      slab: 'natures_spirit:coconut_slab'
    },
    {
      id: 'natures_spirit_cypress_slab_from_natures_spirit_cypress_planks',
      plank: 'natures_spirit:cypress_planks',
      slab: 'natures_spirit:cypress_slab'
    },
    {
      id: 'natures_spirit_fir_slab_from_natures_spirit_fir_planks',
      plank: 'natures_spirit:fir_planks',
      slab: 'natures_spirit:fir_slab'
    },
    {
      id: 'natures_spirit_ghaf_slab_from_natures_spirit_ghaf_planks',
      plank: 'natures_spirit:ghaf_planks',
      slab: 'natures_spirit:ghaf_slab'
    },
    {
      id: 'natures_spirit_joshua_slab_from_natures_spirit_joshua_planks',
      plank: 'natures_spirit:joshua_planks',
      slab: 'natures_spirit:joshua_slab'
    },
    {
      id: 'natures_spirit_larch_slab_from_natures_spirit_larch_planks',
      plank: 'natures_spirit:larch_planks',
      slab: 'natures_spirit:larch_slab'
    },
    {
      id: 'natures_spirit_mahogany_slab_from_natures_spirit_mahogany_planks',
      plank: 'natures_spirit:mahogany_planks',
      slab: 'natures_spirit:mahogany_slab'
    },
    {
      id: 'natures_spirit_maple_slab_from_natures_spirit_maple_planks',
      plank: 'natures_spirit:maple_planks',
      slab: 'natures_spirit:maple_slab'
    },
    {
      id: 'natures_spirit_olive_slab_from_natures_spirit_olive_planks',
      plank: 'natures_spirit:olive_planks',
      slab: 'natures_spirit:olive_slab'
    },
    {
      id: 'natures_spirit_palo_verde_slab_from_natures_spirit_palo_verde_planks',
      plank: 'natures_spirit:palo_verde_planks',
      slab: 'natures_spirit:palo_verde_slab'
    },
    {
      id: 'natures_spirit_redwood_slab_from_natures_spirit_redwood_planks',
      plank: 'natures_spirit:redwood_planks',
      slab: 'natures_spirit:redwood_slab'
    },
    {
      id: 'natures_spirit_saxaul_slab_from_natures_spirit_saxaul_planks',
      plank: 'natures_spirit:saxaul_planks',
      slab: 'natures_spirit:saxaul_slab'
    },
    {
      id: 'natures_spirit_sugi_slab_from_natures_spirit_sugi_planks',
      plank: 'natures_spirit:sugi_planks',
      slab: 'natures_spirit:sugi_slab'
    },
    {
      id: 'natures_spirit_willow_slab_from_natures_spirit_willow_planks',
      plank: 'natures_spirit:willow_planks',
      slab: 'natures_spirit:willow_slab'
    },
    {
      id: 'natures_spirit_wisteria_slab_from_natures_spirit_wisteria_planks',
      plank: 'natures_spirit:wisteria_planks',
      slab: 'natures_spirit:wisteria_slab'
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
