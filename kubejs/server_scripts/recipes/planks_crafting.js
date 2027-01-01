ServerEvents.recipes(e => {
  var OLD_YTECH_REMOVALS = [
    'ytech:acacia_planks_from_chopping',
    'ytech:birch_planks_from_chopping',
    'ytech:cherry_planks_from_chopping',
    'ytech:crimson_planks_from_chopping',
    'ytech:dark_oak_planks_from_chopping',
    'ytech:jungle_planks_from_chopping',
    'ytech:mangrove_planks_from_chopping',
    'ytech:oak_planks_from_chopping',
    'ytech:spruce_planks_from_chopping',
    'ytech:warped_planks_from_chopping'
  ]
  OLD_YTECH_REMOVALS.forEach(id => e.remove({ id: id }))

  var CHOPPING_WOODS = [
    {
      id: 'ad_astra_aeronos_planks_from_ad_astra_aeronos_caps',
      ingredient: { tag: 'ad_astra:aeronos_caps' },
      result: 'ad_astra:aeronos_planks'
    },
    {
      id: 'ad_astra_glacian_planks_from_ad_astra_glacian_logs',
      ingredient: { tag: 'ad_astra:glacian_logs' },
      result: 'ad_astra:glacian_planks'
    },
    {
      id: 'ad_astra_strophar_planks_from_ad_astra_strophar_caps',
      ingredient: { tag: 'ad_astra:strophar_caps' },
      result: 'ad_astra:strophar_planks'
    },
    {
      id: 'astralsorcery_infused_wood_planks_from_astralsorcery_infused_wood',
      ingredient: { item: 'astralsorcery:infused_wood' },
      result: 'astralsorcery:infused_wood_planks'
    },
    {
      id: 'cataclysm_chorus_planks_from_cataclysm_chorus_stem',
      ingredient: { item: 'cataclysm:chorus_stem' },
      result: 'cataclysm:chorus_planks'
    },
    {
      id: 'eternal_starlight_banyin_planks_from_eternal_starlight_banyin_logs',
      ingredient: { tag: 'eternal_starlight:banyin_logs' },
      result: 'eternal_starlight:banyin_planks'
    },
    {
      id: 'eternal_starlight_cradlewood_planks_from_eternal_starlight_cradlewood_logs',
      ingredient: { tag: 'eternal_starlight:cradlewood_logs' },
      result: 'eternal_starlight:cradlewood_planks'
    },
    {
      id: 'eternal_starlight_jinglestem_planks_from_eternal_starlight_jinglestem_logs',
      ingredient: { tag: 'eternal_starlight:jinglestem_logs' },
      result: 'eternal_starlight:jinglestem_planks'
    },
    {
      id: 'eternal_starlight_lunar_planks_from_eternal_starlight_lunar_logs',
      ingredient: { tag: 'eternal_starlight:lunar_logs' },
      result: 'eternal_starlight:lunar_planks'
    },
    {
      id: 'eternal_starlight_northland_planks_from_eternal_starlight_northland_logs',
      ingredient: { tag: 'eternal_starlight:northland_logs' },
      result: 'eternal_starlight:northland_planks'
    },
    {
      id: 'eternal_starlight_scarlet_planks_from_eternal_starlight_scarlet_logs',
      ingredient: { tag: 'eternal_starlight:scarlet_logs' },
      result: 'eternal_starlight:scarlet_planks'
    },
    {
      id: 'eternal_starlight_torreya_planks_from_eternal_starlight_torreya_logs',
      ingredient: { tag: 'eternal_starlight:torreya_logs' },
      result: 'eternal_starlight:torreya_planks'
    },
    {
      id: 'goety_chorus_planks_from_goety_chorus_logs',
      ingredient: { tag: 'goety:chorus_logs' },
      result: 'goety:chorus_planks'
    },
    {
      id: 'goety_corrupt_chorus_planks_from_goety_corrupt_chorus_logs',
      ingredient: { tag: 'goety:corrupt_chorus_logs' },
      result: 'goety:corrupt_chorus_planks'
    },
    {
      id: 'goety_haunted_planks_from_goety_haunted_logs',
      ingredient: { tag: 'goety:haunted_logs' },
      result: 'goety:haunted_planks'
    },
    {
      id: 'goety_pine_planks_from_goety_pine_logs',
      ingredient: { tag: 'goety:pine_logs' },
      result: 'goety:pine_planks'
    },
    {
      id: 'goety_rotten_planks_from_goety_rotten_logs',
      ingredient: { tag: 'goety:rotten_logs' },
      result: 'goety:rotten_planks'
    },
    {
      id: 'goety_steep_planks_from_goety_steep_wood',
      ingredient: { item: 'goety:steep_wood' },
      result: 'goety:steep_planks'
    },
    {
      id: 'goety_windswept_planks_from_goety_windswept_logs',
      ingredient: { tag: 'goety:windswept_logs' },
      result: 'goety:windswept_planks'
    },
    {
      id: 'goety_windswept_planks_from_goety_marsh_logs',
      ingredient: { tag: 'goety:marsh_logs' },
      result: 'goety:marsh_planks'
    },
    {
      id: 'integrateddynamics_menril_planks_from_integrateddynamics_menril_logs',
      ingredient: { tag: 'integrateddynamics:menril_logs' },
      result: 'integrateddynamics:menril_planks'
    },
    {
      id: 'minecraft_acacia_planks_from_minecraft_acacia_logs',
      ingredient: { tag: 'minecraft:acacia_logs' },
      result: 'minecraft:acacia_planks'
    },
    {
      id: 'minecraft_bamboo_planks_from_minecraft_bamboo_blocks',
      ingredient: { tag: 'minecraft:bamboo_blocks' },
      result: 'minecraft:bamboo_planks'
    },
    {
      id: 'minecraft_birch_planks_from_minecraft_birch_logs',
      ingredient: { tag: 'minecraft:birch_logs' },
      result: 'minecraft:birch_planks'
    },
    {
      id: 'minecraft_cherry_planks_from_minecraft_cherry_logs',
      ingredient: { tag: 'minecraft:cherry_logs' },
      result: 'minecraft:cherry_planks'
    },
    {
      id: 'minecraft_crimson_planks_from_minecraft_crimson_stems',
      ingredient: { tag: 'minecraft:crimson_stems' },
      result: 'minecraft:crimson_planks'
    },
    {
      id: 'minecraft_dark_oak_planks_from_minecraft_dark_oak_logs',
      ingredient: { tag: 'minecraft:dark_oak_logs' },
      result: 'minecraft:dark_oak_planks'
    },
    {
      id: 'minecraft_jungle_planks_from_mowziesmobs_clawed_log',
      ingredient: { item: 'mowziesmobs:clawed_log' },
      result: 'minecraft:jungle_planks'
    },
    {
      id: 'minecraft_jungle_planks_from_minecraft_jungle_logs',
      ingredient: { tag: 'minecraft:jungle_logs' },
      result: 'minecraft:jungle_planks'
    },
    {
      id: 'minecraft_mangrove_planks_from_minecraft_mangrove_logs',
      ingredient: { tag: 'minecraft:mangrove_logs' },
      result: 'minecraft:mangrove_planks'
    },
    {
      id: 'minecraft_oak_planks_from_minecraft_oak_logs',
      ingredient: { tag: 'minecraft:oak_logs' },
      result: 'minecraft:oak_planks'
    },
    {
      id: 'minecraft_spruce_planks_from_minecraft_spruce_logs',
      ingredient: { tag: 'minecraft:spruce_logs' },
      result: 'minecraft:spruce_planks'
    },
    {
      id: 'minecraft_warped_planks_from_minecraft_warped_stems',
      ingredient: { tag: 'minecraft:warped_stems' },
      result: 'minecraft:warped_planks'
    },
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
    },
    {
      id: 'totemic_cedar_planks_from_totemic_cedar_logs',
      ingredient: { tag: 'totemic:cedar_logs' },
      result: 'totemic:cedar_planks'
    },
    {
      id: 'twilightforest_canopy_planks_from_twilightforest_canopy_logs',
      ingredient: { tag: 'twilightforest:canopy_logs' },
      result: 'twilightforest:canopy_planks'
    },
    {
      id: 'twilightforest_dark_planks_from_twilightforest_darkwood_logs',
      ingredient: { tag: 'twilightforest:darkwood_logs' },
      result: 'twilightforest:dark_planks'
    },
    {
      id: 'twilightforest_mangrove_planks_from_twilightforest_mangrove_logs',
      ingredient: { tag: 'twilightforest:mangrove_logs' },
      result: 'twilightforest:mangrove_planks'
    },
    {
      id: 'twilightforest_mining_planks_from_twilightforest_mining_logs',
      ingredient: { tag: 'twilightforest:mining_logs' },
      result: 'twilightforest:mining_planks'
    },
    {
      id: 'twilightforest_sorting_planks_from_twilightforest_sortwood_logs',
      ingredient: { tag: 'twilightforest:sortwood_logs' },
      result: 'twilightforest:sorting_planks'
    },
    {
      id: 'twilightforest_time_planks_from_twilightforest_timewood_logs',
      ingredient: { tag: 'twilightforest:timewood_logs' },
      result: 'twilightforest:time_planks'
    },
    {
      id: 'twilightforest_transformation_planks_from_twilightforest_transwood_logs',
      ingredient: { tag: 'twilightforest:transwood_logs' },
      result: 'twilightforest:transformation_planks'
    },
    {
      id: 'twilightforest_twilight_oak_planks_from_twilightforest_twilight_oak_logs',
      ingredient: { tag: 'twilightforest:twilight_oak_logs' },
      result: 'twilightforest:twilight_oak_planks'
    },
    {
      id: 'undergarden_ancient_root_planks_from_undergarden_ancient_root',
      ingredient: { item: 'undergarden:ancient_root' },
      result: 'undergarden:ancient_root_planks'
    },
    {
      id: 'undergarden_grongle_planks_from_undergarden_grongle_logs',
      ingredient: { tag: 'undergarden:grongle_logs' },
      result: 'undergarden:grongle_planks'
    },
    {
      id: 'undergarden_smogstem_planks_from_undergarden_smogstem_logs',
      ingredient: { tag: 'undergarden:smogstem_logs' },
      result: 'undergarden:smogstem_planks'
    },
    {
      id: 'undergarden_wigglewood_planks_from_undergarden_wigglewood_logs',
      ingredient: { tag: 'undergarden:wigglewood_logs' },
      result: 'undergarden:wigglewood_planks'
    },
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

  CHOPPING_WOODS.forEach(w => {
    e.remove({ type: 'horsepowered:chopping', output: w.result })
    e.custom({
      type: 'ytech:chopping',
      ingredient: w.ingredient,
      tool: { tag: 'minecraft:axes' },
      hitCount: 8,
      result: { id: w.result, count: 2 }
    }).id('decursio_companion:chopping/' + w.id)

    e.custom({
      type: 'horsepowered:chopping',
      ingredient: w.ingredient,
      result: { id: w.result, count: 2 },
      time: 4,
      tier: 'horse_only'
    }).id('decursio_companion:horsepowered/chopping/' + w.id)
  })

  var SAWMILL_IE = [
    {
      id: 'immersiveengineering_sawmill/aeronos_planks',
      json: {
        type: 'immersiveengineering:sawmill',
        energy: 800,
        input: { item: 'ad_astra:aeronos_stem' },
        result: { id: 'ad_astra:aeronos_planks', count: 6 },
        secondaryOutputs: [{ tag: 'c:dusts/wood' }],
        strippingSecondaries: []
      }
    },
    {
      id: 'immersiveengineering_sawmill/strophar_planks',
      json: {
        type: 'immersiveengineering:sawmill',
        energy: 800,
        input: { item: 'ad_astra:strophar_stem' },
        result: { id: 'ad_astra:strophar_planks', count: 6 },
        secondaryOutputs: [{ tag: 'c:dusts/wood' }],
        strippingSecondaries: []
      }
    },
    {
      id: 'immersiveengineering_sawmill/glacian_planks',
      json: {
        type: 'immersiveengineering:sawmill',
        energy: 1600,
        input: { item: 'ad_astra:glacian_log' },
        result: { id: 'ad_astra:glacian_planks', count: 6 },
        secondaryOutputs: [{ tag: 'c:dusts/wood' }],
        stripped: { id: 'ad_astra:stripped_glacian_log' },
        strippingSecondaries: [{ tag: 'c:dusts/wood' }]
      }
    },
    {
      id: 'immersiveengineering_sawmill/glacian_planks_2',
      json: {
        type: 'immersiveengineering:sawmill',
        energy: 800,
        input: { item: 'ad_astra:stripped_glacian_log' },
        result: { id: 'ad_astra:glacian_planks', count: 6 },
        secondaryOutputs: [{ tag: 'c:dusts/wood' }],
        strippingSecondaries: []
      }
    },
    {
      id: 'immersiveengineering_sawmill/infused_wood_planks',
      json: {
        type: 'immersiveengineering:sawmill',
        energy: 800,
        input: { item: 'astralsorcery:infused_wood' },
        result: { id: 'astralsorcery:infused_wood_planks', count: 6 },
        secondaryOutputs: [{ tag: 'c:dusts/wood' }],
        strippingSecondaries: []
      }
    },
    {
      id: 'immersiveengineering_sawmill/chorus_planks',
      json: {
        type: 'immersiveengineering:sawmill',
        energy: 800,
        input: { item: 'cataclysm:chorus_stem' },
        result: { id: 'cataclysm:chorus_planks', count: 6 },
        secondaryOutputs: [{ tag: 'c:dusts/wood' }],
        strippingSecondaries: []
      }
    },
    {
      id: 'immersiveengineering_sawmill/banyin_planks',
      json: {
        type: 'immersiveengineering:sawmill',
        energy: 1600,
        input: { item: 'eternal_starlight:banyin_log' },
        result: { id: 'eternal_starlight:banyin_planks', count: 6 },
        secondaryOutputs: [{ tag: 'c:dusts/wood' }],
        stripped: { id: 'eternal_starlight:stripped_banyin_log' },
        strippingSecondaries: [{ tag: 'c:dusts/wood' }]
      }
    },
    {
      id: 'immersiveengineering_sawmill/banyin_planks_2',
      json: {
        type: 'immersiveengineering:sawmill',
        energy: 1600,
        input: { item: 'eternal_starlight:banyin_wood' },
        result: { id: 'eternal_starlight:banyin_planks', count: 6 },
        secondaryOutputs: [{ tag: 'c:dusts/wood' }],
        stripped: { id: 'eternal_starlight:stripped_banyin_wood' },
        strippingSecondaries: [{ tag: 'c:dusts/wood' }]
      }
    },
    {
      id: 'immersiveengineering_sawmill/banyin_planks_3',
      json: {
        type: 'immersiveengineering:sawmill',
        energy: 800,
        input: [
          { item: 'eternal_starlight:stripped_banyin_log' },
          { item: 'eternal_starlight:stripped_banyin_wood' }
        ],
        result: { id: 'eternal_starlight:banyin_planks', count: 6 },
        secondaryOutputs: [{ tag: 'c:dusts/wood' }],
        strippingSecondaries: []
      }
    },
    {
      id: 'immersiveengineering_sawmill/cradlewood_planks',
      json: {
        type: 'immersiveengineering:sawmill',
        energy: 1600,
        input: { item: 'eternal_starlight:cradlewood_log' },
        result: { id: 'eternal_starlight:cradlewood_planks', count: 6 },
        secondaryOutputs: [{ tag: 'c:dusts/wood' }],
        stripped: { id: 'eternal_starlight:stripped_cradlewood_log' },
        strippingSecondaries: [{ tag: 'c:dusts/wood' }]
      }
    },
    {
      id: 'immersiveengineering_sawmill/cradlewood_planks_2',
      json: {
        type: 'immersiveengineering:sawmill',
        energy: 1600,
        input: { item: 'eternal_starlight:cradlewood_wood' },
        result: { id: 'eternal_starlight:cradlewood_planks', count: 6 },
        secondaryOutputs: [{ tag: 'c:dusts/wood' }],
        stripped: { id: 'eternal_starlight:stripped_cradlewood_wood' },
        strippingSecondaries: [{ tag: 'c:dusts/wood' }]
      }
    },
    {
      id: 'immersiveengineering_sawmill/cradlewood_planks_3',
      json: {
        type: 'immersiveengineering:sawmill',
        energy: 800,
        input: [
          { item: 'eternal_starlight:stripped_cradlewood_log' },
          { item: 'eternal_starlight:stripped_cradlewood_wood' }
        ],
        result: { id: 'eternal_starlight:cradlewood_planks', count: 6 },
        secondaryOutputs: [{ tag: 'c:dusts/wood' }],
        strippingSecondaries: []
      }
    },
    {
      id: 'immersiveengineering_sawmill/jinglestem_planks',
      json: {
        type: 'immersiveengineering:sawmill',
        energy: 1600,
        input: { item: 'eternal_starlight:jinglestem_log' },
        result: { id: 'eternal_starlight:jinglestem_planks', count: 6 },
        secondaryOutputs: [{ tag: 'c:dusts/wood' }],
        stripped: { id: 'eternal_starlight:stripped_jinglestem_log' },
        strippingSecondaries: [{ tag: 'c:dusts/wood' }]
      }
    },
    {
      id: 'immersiveengineering_sawmill/jinglestem_planks_2',
      json: {
        type: 'immersiveengineering:sawmill',
        energy: 1600,
        input: { item: 'eternal_starlight:jinglestem_wood' },
        result: { id: 'eternal_starlight:jinglestem_planks', count: 6 },
        secondaryOutputs: [{ tag: 'c:dusts/wood' }],
        stripped: { id: 'eternal_starlight:stripped_jinglestem_wood' },
        strippingSecondaries: [{ tag: 'c:dusts/wood' }]
      }
    },
    {
      id: 'immersiveengineering_sawmill/jinglestem_planks_3',
      json: {
        type: 'immersiveengineering:sawmill',
        energy: 800,
        input: [
          { item: 'eternal_starlight:stripped_jinglestem_log' },
          { item: 'eternal_starlight:stripped_jinglestem_wood' }
        ],
        result: { id: 'eternal_starlight:jinglestem_planks', count: 6 },
        secondaryOutputs: [{ tag: 'c:dusts/wood' }],
        strippingSecondaries: []
      }
    },
    {
      id: 'immersiveengineering_sawmill/lunar_planks',
      json: {
        type: 'immersiveengineering:sawmill',
        energy: 1600,
        input: { item: 'eternal_starlight:lunar_log' },
        result: { id: 'eternal_starlight:lunar_planks', count: 6 },
        secondaryOutputs: [{ tag: 'c:dusts/wood' }],
        stripped: { id: 'eternal_starlight:stripped_lunar_log' },
        strippingSecondaries: [{ tag: 'c:dusts/wood' }]
      }
    },
    {
      id: 'immersiveengineering_sawmill/lunar_planks_2',
      json: {
        type: 'immersiveengineering:sawmill',
        energy: 1600,
        input: { item: 'eternal_starlight:lunar_wood' },
        result: { id: 'eternal_starlight:lunar_planks', count: 6 },
        secondaryOutputs: [{ tag: 'c:dusts/wood' }],
        stripped: { id: 'eternal_starlight:stripped_lunar_wood' },
        strippingSecondaries: [{ tag: 'c:dusts/wood' }]
      }
    },
    {
      id: 'immersiveengineering_sawmill/lunar_planks_3',
      json: {
        type: 'immersiveengineering:sawmill',
        energy: 800,
        input: [
          { item: 'eternal_starlight:stripped_lunar_log' },
          { item: 'eternal_starlight:stripped_lunar_wood' }
        ],
        result: { id: 'eternal_starlight:lunar_planks', count: 6 },
        secondaryOutputs: [{ tag: 'c:dusts/wood' }],
        strippingSecondaries: []
      }
    },
    {
      id: 'immersiveengineering_sawmill/northland_planks',
      json: {
        type: 'immersiveengineering:sawmill',
        energy: 1600,
        input: { item: 'eternal_starlight:northland_log' },
        result: { id: 'eternal_starlight:northland_planks', count: 6 },
        secondaryOutputs: [{ tag: 'c:dusts/wood' }],
        stripped: { id: 'eternal_starlight:stripped_northland_log' },
        strippingSecondaries: [{ tag: 'c:dusts/wood' }]
      }
    },
    {
      id: 'immersiveengineering_sawmill/northland_planks_2',
      json: {
        type: 'immersiveengineering:sawmill',
        energy: 1600,
        input: { item: 'eternal_starlight:northland_wood' },
        result: { id: 'eternal_starlight:northland_planks', count: 6 },
        secondaryOutputs: [{ tag: 'c:dusts/wood' }],
        stripped: { id: 'eternal_starlight:stripped_northland_wood' },
        strippingSecondaries: [{ tag: 'c:dusts/wood' }]
      }
    },
    {
      id: 'immersiveengineering_sawmill/northland_planks_3',
      json: {
        type: 'immersiveengineering:sawmill',
        energy: 800,
        input: [
          { item: 'eternal_starlight:stripped_northland_log' },
          { item: 'eternal_starlight:stripped_northland_wood' }
        ],
        result: { id: 'eternal_starlight:northland_planks', count: 6 },
        secondaryOutputs: [{ tag: 'c:dusts/wood' }],
        strippingSecondaries: []
      }
    },
    {
      id: 'immersiveengineering_sawmill/scarlet_planks',
      json: {
        type: 'immersiveengineering:sawmill',
        energy: 1600,
        input: { item: 'eternal_starlight:scarlet_log' },
        result: { id: 'eternal_starlight:scarlet_planks', count: 6 },
        secondaryOutputs: [{ tag: 'c:dusts/wood' }],
        stripped: { id: 'eternal_starlight:stripped_scarlet_log' },
        strippingSecondaries: [{ tag: 'c:dusts/wood' }]
      }
    },
    {
      id: 'immersiveengineering_sawmill/scarlet_planks_2',
      json: {
        type: 'immersiveengineering:sawmill',
        energy: 1600,
        input: { item: 'eternal_starlight:scarlet_wood' },
        result: { id: 'eternal_starlight:scarlet_planks', count: 6 },
        secondaryOutputs: [{ tag: 'c:dusts/wood' }],
        stripped: { id: 'eternal_starlight:stripped_scarlet_wood' },
        strippingSecondaries: [{ tag: 'c:dusts/wood' }]
      }
    },
    {
      id: 'immersiveengineering_sawmill/scarlet_planks_3',
      json: {
        type: 'immersiveengineering:sawmill',
        energy: 800,
        input: [
          { item: 'eternal_starlight:stripped_scarlet_log' },
          { item: 'eternal_starlight:stripped_scarlet_wood' }
        ],
        result: { id: 'eternal_starlight:scarlet_planks', count: 6 },
        secondaryOutputs: [{ tag: 'c:dusts/wood' }],
        strippingSecondaries: []
      }
    },
    {
      id: 'immersiveengineering_sawmill/torreya_planks',
      json: {
        type: 'immersiveengineering:sawmill',
        energy: 1600,
        input: { item: 'eternal_starlight:torreya_log' },
        result: { id: 'eternal_starlight:torreya_planks', count: 6 },
        secondaryOutputs: [{ tag: 'c:dusts/wood' }],
        stripped: { id: 'eternal_starlight:stripped_torreya_log' },
        strippingSecondaries: [{ tag: 'c:dusts/wood' }]
      }
    },
    {
      id: 'immersiveengineering_sawmill/torreya_planks_2',
      json: {
        type: 'immersiveengineering:sawmill',
        energy: 1600,
        input: { item: 'eternal_starlight:torreya_wood' },
        result: { id: 'eternal_starlight:torreya_planks', count: 6 },
        secondaryOutputs: [{ tag: 'c:dusts/wood' }],
        stripped: { id: 'eternal_starlight:stripped_torreya_wood' },
        strippingSecondaries: [{ tag: 'c:dusts/wood' }]
      }
    },
    {
      id: 'immersiveengineering_sawmill/torreya_planks_3',
      json: {
        type: 'immersiveengineering:sawmill',
        energy: 800,
        input: [
          { item: 'eternal_starlight:stripped_torreya_log' },
          { item: 'eternal_starlight:stripped_torreya_wood' }
        ],
        result: { id: 'eternal_starlight:torreya_planks', count: 6 },
        secondaryOutputs: [{ tag: 'c:dusts/wood' }],
        strippingSecondaries: []
      }
    },
    {
      id: 'immersiveengineering_sawmill/lunar_planks_4',
      json: {
        type: 'immersiveengineering:sawmill',
        energy: 800,
        input: { item: 'eternal_starlight:dead_lunar_log' },
        result: { id: 'eternal_starlight:lunar_planks', count: 6 },
        secondaryOutputs: [{ tag: 'c:dusts/wood' }],
        strippingSecondaries: []
      }
    },
    {
      id: 'immersiveengineering_sawmill/lunar_planks_5',
      json: {
        type: 'immersiveengineering:sawmill',
        energy: 800,
        input: { item: 'eternal_starlight:blue_crystallized_lunar_log' },
        result: { id: 'eternal_starlight:lunar_planks', count: 6 },
        secondaryOutputs: [{ tag: 'c:dusts/wood' }],
        strippingSecondaries: []
      }
    },
    {
      id: 'immersiveengineering_sawmill/lunar_planks_6',
      json: {
        type: 'immersiveengineering:sawmill',
        energy: 800,
        input: { item: 'eternal_starlight:red_crystallized_lunar_log' },
        result: { id: 'eternal_starlight:lunar_planks', count: 6 },
        secondaryOutputs: [{ tag: 'c:dusts/wood' }],
        strippingSecondaries: []
      }
    },
    {
      id: 'immersiveengineering_sawmill/haunted_planks',
      json: {
        type: 'immersiveengineering:sawmill',
        energy: 1600,
        input: { item: 'goety:haunted_log' },
        result: { id: 'goety:haunted_planks', count: 6 },
        secondaryOutputs: [{ tag: 'c:dusts/wood' }],
        stripped: { id: 'goety:stripped_haunted_log' },
        strippingSecondaries: [{ tag: 'c:dusts/wood' }]
      }
    },
    {
      id: 'immersiveengineering_sawmill/haunted_planks_2',
      json: {
        type: 'immersiveengineering:sawmill',
        energy: 1600,
        input: { item: 'goety:haunted_wood' },
        result: { id: 'goety:haunted_planks', count: 6 },
        secondaryOutputs: [{ tag: 'c:dusts/wood' }],
        stripped: { id: 'goety:stripped_haunted_wood' },
        strippingSecondaries: [{ tag: 'c:dusts/wood' }]
      }
    },
    {
      id: 'immersiveengineering_sawmill/haunted_planks_3',
      json: {
        type: 'immersiveengineering:sawmill',
        energy: 800,
        input: [
          { item: 'goety:stripped_haunted_log' },
          { item: 'goety:stripped_haunted_wood' }
        ],
        result: { id: 'goety:haunted_planks', count: 6 },
        secondaryOutputs: [{ tag: 'c:dusts/wood' }],
        strippingSecondaries: []
      }
    },
    {
      id: 'immersiveengineering_sawmill/marsh_planks',
      json: {
        type: 'immersiveengineering:sawmill',
        energy: 1600,
        input: { item: 'goety:marsh_log' },
        result: { id: 'goety:marsh_planks', count: 6 },
        secondaryOutputs: [{ tag: 'c:dusts/wood' }],
        stripped: { id: 'goety:stripped_marsh_log' },
        strippingSecondaries: [{ tag: 'c:dusts/wood' }]
      }
    },
    {
      id: 'immersiveengineering_sawmill/marsh_planks_2',
      json: {
        type: 'immersiveengineering:sawmill',
        energy: 1600,
        input: { item: 'goety:marsh_wood' },
        result: { id: 'goety:marsh_planks', count: 6 },
        secondaryOutputs: [{ tag: 'c:dusts/wood' }],
        stripped: { id: 'goety:stripped_marsh_wood' },
        strippingSecondaries: [{ tag: 'c:dusts/wood' }]
      }
    },
    {
      id: 'immersiveengineering_sawmill/marsh_planks_3',
      json: {
        type: 'immersiveengineering:sawmill',
        energy: 800,
        input: [
          { item: 'goety:stripped_marsh_log' },
          { item: 'goety:stripped_marsh_wood' }
        ],
        result: { id: 'goety:marsh_planks', count: 6 },
        secondaryOutputs: [{ tag: 'c:dusts/wood' }],
        strippingSecondaries: []
      }
    },
    {
      id: 'immersiveengineering_sawmill/pine_planks',
      json: {
        type: 'immersiveengineering:sawmill',
        energy: 1600,
        input: { item: 'goety:pine_log' },
        result: { id: 'goety:pine_planks', count: 6 },
        secondaryOutputs: [{ tag: 'c:dusts/wood' }],
        stripped: { id: 'goety:stripped_pine_log' },
        strippingSecondaries: [{ tag: 'c:dusts/wood' }]
      }
    },
    {
      id: 'immersiveengineering_sawmill/pine_planks_2',
      json: {
        type: 'immersiveengineering:sawmill',
        energy: 1600,
        input: { item: 'goety:pine_wood' },
        result: { id: 'goety:pine_planks', count: 6 },
        secondaryOutputs: [{ tag: 'c:dusts/wood' }],
        stripped: { id: 'goety:stripped_pine_wood' },
        strippingSecondaries: [{ tag: 'c:dusts/wood' }]
      }
    },
    {
      id: 'immersiveengineering_sawmill/pine_planks_3',
      json: {
        type: 'immersiveengineering:sawmill',
        energy: 800,
        input: [
          { item: 'goety:stripped_pine_log' },
          { item: 'goety:stripped_pine_wood' }
        ],
        result: { id: 'goety:pine_planks', count: 6 },
        secondaryOutputs: [{ tag: 'c:dusts/wood' }],
        strippingSecondaries: []
      }
    },
    {
      id: 'immersiveengineering_sawmill/rotten_planks',
      json: {
        type: 'immersiveengineering:sawmill',
        energy: 1600,
        input: { item: 'goety:rotten_log' },
        result: { id: 'goety:rotten_planks', count: 6 },
        secondaryOutputs: [{ tag: 'c:dusts/wood' }],
        stripped: { id: 'goety:stripped_rotten_log' },
        strippingSecondaries: [{ tag: 'c:dusts/wood' }]
      }
    },
    {
      id: 'immersiveengineering_sawmill/rotten_planks_2',
      json: {
        type: 'immersiveengineering:sawmill',
        energy: 1600,
        input: { item: 'goety:rotten_wood' },
        result: { id: 'goety:rotten_planks', count: 6 },
        secondaryOutputs: [{ tag: 'c:dusts/wood' }],
        stripped: { id: 'goety:stripped_rotten_wood' },
        strippingSecondaries: [{ tag: 'c:dusts/wood' }]
      }
    },
    {
      id: 'immersiveengineering_sawmill/rotten_planks_3',
      json: {
        type: 'immersiveengineering:sawmill',
        energy: 800,
        input: [
          { item: 'goety:stripped_rotten_log' },
          { item: 'goety:stripped_rotten_wood' }
        ],
        result: { id: 'goety:rotten_planks', count: 6 },
        secondaryOutputs: [{ tag: 'c:dusts/wood' }],
        strippingSecondaries: []
      }
    },
    {
      id: 'immersiveengineering_sawmill/windswept_planks',
      json: {
        type: 'immersiveengineering:sawmill',
        energy: 1600,
        input: { item: 'goety:windswept_log' },
        result: { id: 'goety:windswept_planks', count: 6 },
        secondaryOutputs: [{ tag: 'c:dusts/wood' }],
        stripped: { id: 'goety:stripped_windswept_log' },
        strippingSecondaries: [{ tag: 'c:dusts/wood' }]
      }
    },
    {
      id: 'immersiveengineering_sawmill/windswept_planks_2',
      json: {
        type: 'immersiveengineering:sawmill',
        energy: 1600,
        input: { item: 'goety:windswept_wood' },
        result: { id: 'goety:windswept_planks', count: 6 },
        secondaryOutputs: [{ tag: 'c:dusts/wood' }],
        stripped: { id: 'goety:stripped_windswept_wood' },
        strippingSecondaries: [{ tag: 'c:dusts/wood' }]
      }
    },
    {
      id: 'immersiveengineering_sawmill/windswept_planks_3',
      json: {
        type: 'immersiveengineering:sawmill',
        energy: 800,
        input: [
          { item: 'goety:stripped_windswept_log' },
          { item: 'goety:stripped_windswept_wood' }
        ],
        result: { id: 'goety:windswept_planks', count: 6 },
        secondaryOutputs: [{ tag: 'c:dusts/wood' }],
        strippingSecondaries: []
      }
    },
    {
      id: 'immersiveengineering_sawmill/chorus_planks_2',
      json: {
        type: 'immersiveengineering:sawmill',
        energy: 800,
        input: { item: 'goety:chorus_log' },
        result: { id: 'goety:chorus_planks', count: 6 },
        secondaryOutputs: [{ tag: 'c:dusts/wood' }],
        strippingSecondaries: []
      }
    },
    {
      id: 'immersiveengineering_sawmill/chorus_planks_3',
      json: {
        type: 'immersiveengineering:sawmill',
        energy: 800,
        input: { item: 'goety:chorus_wood' },
        result: { id: 'goety:chorus_planks', count: 6 },
        secondaryOutputs: [{ tag: 'c:dusts/wood' }],
        strippingSecondaries: []
      }
    },
    {
      id: 'immersiveengineering_sawmill/corrupt_chorus_planks',
      json: {
        type: 'immersiveengineering:sawmill',
        energy: 800,
        input: { item: 'goety:corrupt_chorus_log' },
        result: { id: 'goety:corrupt_chorus_planks', count: 6 },
        secondaryOutputs: [{ tag: 'c:dusts/wood' }],
        strippingSecondaries: []
      }
    },
    {
      id: 'immersiveengineering_sawmill/corrupt_chorus_planks_2',
      json: {
        type: 'immersiveengineering:sawmill',
        energy: 800,
        input: { item: 'goety:corrupt_chorus_wood' },
        result: { id: 'goety:corrupt_chorus_planks', count: 6 },
        secondaryOutputs: [{ tag: 'c:dusts/wood' }],
        strippingSecondaries: []
      }
    },
    {
      id: 'immersiveengineering_sawmill/steep_planks',
      json: {
        type: 'immersiveengineering:sawmill',
        energy: 800,
        input: { item: 'goety:steep_wood' },
        result: { id: 'goety:steep_planks', count: 6 },
        secondaryOutputs: [{ tag: 'c:dusts/wood' }],
        strippingSecondaries: []
      }
    },
    {
      id: 'immersiveengineering_sawmill/menril_planks',
      json: {
        type: 'immersiveengineering:sawmill',
        energy: 1600,
        input: { item: 'integrateddynamics:menril_log' },
        result: { id: 'integrateddynamics:menril_planks', count: 6 },
        secondaryOutputs: [{ tag: 'c:dusts/wood' }],
        stripped: { id: 'integrateddynamics:menril_log_stripped' },
        strippingSecondaries: [{ tag: 'c:dusts/wood' }]
      }
    },
    {
      id: 'immersiveengineering_sawmill/menril_planks_2',
      json: {
        type: 'immersiveengineering:sawmill',
        energy: 1600,
        input: { item: 'integrateddynamics:menril_log_filled' },
        result: { id: 'integrateddynamics:menril_planks', count: 6 },
        secondaryOutputs: [{ tag: 'c:dusts/wood' }],
        stripped: { id: 'integrateddynamics:menril_log_stripped' },
        strippingSecondaries: [{ tag: 'c:dusts/wood' }]
      }
    },
    {
      id: 'immersiveengineering_sawmill/menril_planks_3',
      json: {
        type: 'immersiveengineering:sawmill',
        energy: 1600,
        input: { item: 'integrateddynamics:menril_wood' },
        result: { id: 'integrateddynamics:menril_planks', count: 6 },
        secondaryOutputs: [{ tag: 'c:dusts/wood' }],
        stripped: { id: 'integrateddynamics:menril_wood_stripped' },
        strippingSecondaries: [{ tag: 'c:dusts/wood' }]
      }
    },
    {
      id: 'immersiveengineering_sawmill/menril_planks_4',
      json: {
        type: 'immersiveengineering:sawmill',
        energy: 800,
        input: [
          { item: 'integrateddynamics:menril_log_stripped' },
          { item: 'integrateddynamics:menril_wood_stripped' }
        ],
        result: { id: 'integrateddynamics:menril_planks', count: 6 },
        secondaryOutputs: [{ tag: 'c:dusts/wood' }],
        strippingSecondaries: []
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
      id: 'immersiveengineering_sawmill/cedar_planks_4',
      json: {
        type: 'immersiveengineering:sawmill',
        energy: 1600,
        input: { item: 'totemic:cedar_log' },
        result: { id: 'totemic:cedar_planks', count: 6 },
        secondaryOutputs: [{ tag: 'c:dusts/wood' }],
        stripped: { id: 'totemic:stripped_cedar_log' },
        strippingSecondaries: [{ tag: 'c:dusts/wood' }]
      }
    },
    {
      id: 'immersiveengineering_sawmill/cedar_planks_5',
      json: {
        type: 'immersiveengineering:sawmill',
        energy: 1600,
        input: { item: 'totemic:cedar_wood' },
        result: { id: 'totemic:cedar_planks', count: 6 },
        secondaryOutputs: [{ tag: 'c:dusts/wood' }],
        stripped: { id: 'totemic:stripped_cedar_wood' },
        strippingSecondaries: [{ tag: 'c:dusts/wood' }]
      }
    },
    {
      id: 'immersiveengineering_sawmill/cedar_planks_6',
      json: {
        type: 'immersiveengineering:sawmill',
        energy: 800,
        input: [
          { item: 'totemic:stripped_cedar_log' },
          { item: 'totemic:stripped_cedar_wood' }
        ],
        result: { id: 'totemic:cedar_planks', count: 6 },
        secondaryOutputs: [{ tag: 'c:dusts/wood' }],
        strippingSecondaries: []
      }
    },
    {
      id: 'immersiveengineering_sawmill/canopy_planks',
      json: {
        type: 'immersiveengineering:sawmill',
        energy: 1600,
        input: { item: 'twilightforest:canopy_log' },
        result: { id: 'twilightforest:canopy_planks', count: 6 },
        secondaryOutputs: [{ tag: 'c:dusts/wood' }],
        stripped: { id: 'twilightforest:stripped_canopy_log' },
        strippingSecondaries: [{ tag: 'c:dusts/wood' }]
      }
    },
    {
      id: 'immersiveengineering_sawmill/canopy_planks_2',
      json: {
        type: 'immersiveengineering:sawmill',
        energy: 1600,
        input: { item: 'twilightforest:canopy_wood' },
        result: { id: 'twilightforest:canopy_planks', count: 6 },
        secondaryOutputs: [{ tag: 'c:dusts/wood' }],
        stripped: { id: 'twilightforest:stripped_canopy_wood' },
        strippingSecondaries: [{ tag: 'c:dusts/wood' }]
      }
    },
    {
      id: 'immersiveengineering_sawmill/canopy_planks_3',
      json: {
        type: 'immersiveengineering:sawmill',
        energy: 800,
        input: [
          { item: 'twilightforest:stripped_canopy_log' },
          { item: 'twilightforest:stripped_canopy_wood' }
        ],
        result: { id: 'twilightforest:canopy_planks', count: 6 },
        secondaryOutputs: [{ tag: 'c:dusts/wood' }],
        strippingSecondaries: []
      }
    },
    {
      id: 'immersiveengineering_sawmill/dark_planks',
      json: {
        type: 'immersiveengineering:sawmill',
        energy: 1600,
        input: { item: 'twilightforest:dark_log' },
        result: { id: 'twilightforest:dark_planks', count: 6 },
        secondaryOutputs: [{ tag: 'c:dusts/wood' }],
        stripped: { id: 'twilightforest:stripped_dark_log' },
        strippingSecondaries: [{ tag: 'c:dusts/wood' }]
      }
    },
    {
      id: 'immersiveengineering_sawmill/dark_planks_2',
      json: {
        type: 'immersiveengineering:sawmill',
        energy: 1600,
        input: { item: 'twilightforest:dark_wood' },
        result: { id: 'twilightforest:dark_planks', count: 6 },
        secondaryOutputs: [{ tag: 'c:dusts/wood' }],
        stripped: { id: 'twilightforest:stripped_dark_wood' },
        strippingSecondaries: [{ tag: 'c:dusts/wood' }]
      }
    },
    {
      id: 'immersiveengineering_sawmill/dark_planks_3',
      json: {
        type: 'immersiveengineering:sawmill',
        energy: 800,
        input: [
          { item: 'twilightforest:stripped_dark_log' },
          { item: 'twilightforest:stripped_dark_wood' }
        ],
        result: { id: 'twilightforest:dark_planks', count: 6 },
        secondaryOutputs: [{ tag: 'c:dusts/wood' }],
        strippingSecondaries: []
      }
    },
    {
      id: 'immersiveengineering_sawmill/mangrove_planks',
      json: {
        type: 'immersiveengineering:sawmill',
        energy: 1600,
        input: { item: 'twilightforest:mangrove_log' },
        result: { id: 'twilightforest:mangrove_planks', count: 6 },
        secondaryOutputs: [{ tag: 'c:dusts/wood' }],
        stripped: { id: 'twilightforest:stripped_mangrove_log' },
        strippingSecondaries: [{ tag: 'c:dusts/wood' }]
      }
    },
    {
      id: 'immersiveengineering_sawmill/mangrove_planks_2',
      json: {
        type: 'immersiveengineering:sawmill',
        energy: 1600,
        input: { item: 'twilightforest:mangrove_wood' },
        result: { id: 'twilightforest:mangrove_planks', count: 6 },
        secondaryOutputs: [{ tag: 'c:dusts/wood' }],
        stripped: { id: 'twilightforest:stripped_mangrove_wood' },
        strippingSecondaries: [{ tag: 'c:dusts/wood' }]
      }
    },
    {
      id: 'immersiveengineering_sawmill/mangrove_planks_3',
      json: {
        type: 'immersiveengineering:sawmill',
        energy: 800,
        input: [
          { item: 'twilightforest:stripped_mangrove_log' },
          { item: 'twilightforest:stripped_mangrove_wood' }
        ],
        result: { id: 'twilightforest:mangrove_planks', count: 6 },
        secondaryOutputs: [{ tag: 'c:dusts/wood' }],
        strippingSecondaries: []
      }
    },
    {
      id: 'immersiveengineering_sawmill/mining_planks',
      json: {
        type: 'immersiveengineering:sawmill',
        energy: 1600,
        input: { item: 'twilightforest:mining_log' },
        result: { id: 'twilightforest:mining_planks', count: 6 },
        secondaryOutputs: [{ tag: 'c:dusts/wood' }],
        stripped: { id: 'twilightforest:stripped_mining_log' },
        strippingSecondaries: [{ tag: 'c:dusts/wood' }]
      }
    },
    {
      id: 'immersiveengineering_sawmill/mining_planks_2',
      json: {
        type: 'immersiveengineering:sawmill',
        energy: 1600,
        input: { item: 'twilightforest:mining_wood' },
        result: { id: 'twilightforest:mining_planks', count: 6 },
        secondaryOutputs: [{ tag: 'c:dusts/wood' }],
        stripped: { id: 'twilightforest:stripped_mining_wood' },
        strippingSecondaries: [{ tag: 'c:dusts/wood' }]
      }
    },
    {
      id: 'immersiveengineering_sawmill/mining_planks_3',
      json: {
        type: 'immersiveengineering:sawmill',
        energy: 800,
        input: [
          { item: 'twilightforest:stripped_mining_log' },
          { item: 'twilightforest:stripped_mining_wood' }
        ],
        result: { id: 'twilightforest:mining_planks', count: 6 },
        secondaryOutputs: [{ tag: 'c:dusts/wood' }],
        strippingSecondaries: []
      }
    },
    {
      id: 'immersiveengineering_sawmill/sorting_planks',
      json: {
        type: 'immersiveengineering:sawmill',
        energy: 1600,
        input: { item: 'twilightforest:sorting_log' },
        result: { id: 'twilightforest:sorting_planks', count: 6 },
        secondaryOutputs: [{ tag: 'c:dusts/wood' }],
        stripped: { id: 'twilightforest:stripped_sorting_log' },
        strippingSecondaries: [{ tag: 'c:dusts/wood' }]
      }
    },
    {
      id: 'immersiveengineering_sawmill/sorting_planks_2',
      json: {
        type: 'immersiveengineering:sawmill',
        energy: 1600,
        input: { item: 'twilightforest:sorting_wood' },
        result: { id: 'twilightforest:sorting_planks', count: 6 },
        secondaryOutputs: [{ tag: 'c:dusts/wood' }],
        stripped: { id: 'twilightforest:stripped_sorting_wood' },
        strippingSecondaries: [{ tag: 'c:dusts/wood' }]
      }
    },
    {
      id: 'immersiveengineering_sawmill/sorting_planks_3',
      json: {
        type: 'immersiveengineering:sawmill',
        energy: 800,
        input: [
          { item: 'twilightforest:stripped_sorting_log' },
          { item: 'twilightforest:stripped_sorting_wood' }
        ],
        result: { id: 'twilightforest:sorting_planks', count: 6 },
        secondaryOutputs: [{ tag: 'c:dusts/wood' }],
        strippingSecondaries: []
      }
    },
    {
      id: 'immersiveengineering_sawmill/time_planks',
      json: {
        type: 'immersiveengineering:sawmill',
        energy: 1600,
        input: { item: 'twilightforest:time_log' },
        result: { id: 'twilightforest:time_planks', count: 6 },
        secondaryOutputs: [{ tag: 'c:dusts/wood' }],
        stripped: { id: 'twilightforest:stripped_time_log' },
        strippingSecondaries: [{ tag: 'c:dusts/wood' }]
      }
    },
    {
      id: 'immersiveengineering_sawmill/time_planks_2',
      json: {
        type: 'immersiveengineering:sawmill',
        energy: 1600,
        input: { item: 'twilightforest:time_wood' },
        result: { id: 'twilightforest:time_planks', count: 6 },
        secondaryOutputs: [{ tag: 'c:dusts/wood' }],
        stripped: { id: 'twilightforest:stripped_time_wood' },
        strippingSecondaries: [{ tag: 'c:dusts/wood' }]
      }
    },
    {
      id: 'immersiveengineering_sawmill/time_planks_3',
      json: {
        type: 'immersiveengineering:sawmill',
        energy: 800,
        input: [
          { item: 'twilightforest:stripped_time_log' },
          { item: 'twilightforest:stripped_time_wood' }
        ],
        result: { id: 'twilightforest:time_planks', count: 6 },
        secondaryOutputs: [{ tag: 'c:dusts/wood' }],
        strippingSecondaries: []
      }
    },
    {
      id: 'immersiveengineering_sawmill/transformation_planks',
      json: {
        type: 'immersiveengineering:sawmill',
        energy: 1600,
        input: { item: 'twilightforest:transformation_log' },
        result: { id: 'twilightforest:transformation_planks', count: 6 },
        secondaryOutputs: [{ tag: 'c:dusts/wood' }],
        stripped: { id: 'twilightforest:stripped_transformation_log' },
        strippingSecondaries: [{ tag: 'c:dusts/wood' }]
      }
    },
    {
      id: 'immersiveengineering_sawmill/transformation_planks_2',
      json: {
        type: 'immersiveengineering:sawmill',
        energy: 1600,
        input: { item: 'twilightforest:transformation_wood' },
        result: { id: 'twilightforest:transformation_planks', count: 6 },
        secondaryOutputs: [{ tag: 'c:dusts/wood' }],
        stripped: { id: 'twilightforest:stripped_transformation_wood' },
        strippingSecondaries: [{ tag: 'c:dusts/wood' }]
      }
    },
    {
      id: 'immersiveengineering_sawmill/transformation_planks_3',
      json: {
        type: 'immersiveengineering:sawmill',
        energy: 800,
        input: [
          { item: 'twilightforest:stripped_transformation_log' },
          { item: 'twilightforest:stripped_transformation_wood' }
        ],
        result: { id: 'twilightforest:transformation_planks', count: 6 },
        secondaryOutputs: [{ tag: 'c:dusts/wood' }],
        strippingSecondaries: []
      }
    },
    {
      id: 'immersiveengineering_sawmill/twilight_oak_planks',
      json: {
        type: 'immersiveengineering:sawmill',
        energy: 1600,
        input: { item: 'twilightforest:twilight_oak_log' },
        result: { id: 'twilightforest:twilight_oak_planks', count: 6 },
        secondaryOutputs: [{ tag: 'c:dusts/wood' }],
        stripped: { id: 'twilightforest:stripped_twilight_oak_log' },
        strippingSecondaries: [{ tag: 'c:dusts/wood' }]
      }
    },
    {
      id: 'immersiveengineering_sawmill/twilight_oak_planks_2',
      json: {
        type: 'immersiveengineering:sawmill',
        energy: 1600,
        input: { item: 'twilightforest:twilight_oak_wood' },
        result: { id: 'twilightforest:twilight_oak_planks', count: 6 },
        secondaryOutputs: [{ tag: 'c:dusts/wood' }],
        stripped: { id: 'twilightforest:stripped_twilight_oak_wood' },
        strippingSecondaries: [{ tag: 'c:dusts/wood' }]
      }
    },
    {
      id: 'immersiveengineering_sawmill/twilight_oak_planks_3',
      json: {
        type: 'immersiveengineering:sawmill',
        energy: 800,
        input: [
          { item: 'twilightforest:stripped_twilight_oak_log' },
          { item: 'twilightforest:stripped_twilight_oak_wood' }
        ],
        result: { id: 'twilightforest:twilight_oak_planks', count: 6 },
        secondaryOutputs: [{ tag: 'c:dusts/wood' }],
        strippingSecondaries: []
      }
    },
    {
      id: 'immersiveengineering_sawmill/grongle_planks',
      json: {
        type: 'immersiveengineering:sawmill',
        energy: 1600,
        input: { item: 'undergarden:grongle_log' },
        result: { id: 'undergarden:grongle_planks', count: 6 },
        secondaryOutputs: [{ tag: 'c:dusts/wood' }],
        stripped: { id: 'undergarden:stripped_grongle_log' },
        strippingSecondaries: [{ tag: 'c:dusts/wood' }]
      }
    },
    {
      id: 'immersiveengineering_sawmill/grongle_planks_2',
      json: {
        type: 'immersiveengineering:sawmill',
        energy: 1600,
        input: { item: 'undergarden:grongle_wood' },
        result: { id: 'undergarden:grongle_planks', count: 6 },
        secondaryOutputs: [{ tag: 'c:dusts/wood' }],
        stripped: { id: 'undergarden:stripped_grongle_wood' },
        strippingSecondaries: [{ tag: 'c:dusts/wood' }]
      }
    },
    {
      id: 'immersiveengineering_sawmill/grongle_planks_3',
      json: {
        type: 'immersiveengineering:sawmill',
        energy: 800,
        input: [
          { item: 'undergarden:stripped_grongle_log' },
          { item: 'undergarden:stripped_grongle_wood' }
        ],
        result: { id: 'undergarden:grongle_planks', count: 6 },
        secondaryOutputs: [{ tag: 'c:dusts/wood' }],
        strippingSecondaries: []
      }
    },
    {
      id: 'immersiveengineering_sawmill/smogstem_planks',
      json: {
        type: 'immersiveengineering:sawmill',
        energy: 1600,
        input: { item: 'undergarden:smogstem_log' },
        result: { id: 'undergarden:smogstem_planks', count: 6 },
        secondaryOutputs: [{ tag: 'c:dusts/wood' }],
        stripped: { id: 'undergarden:stripped_smogstem_log' },
        strippingSecondaries: [{ tag: 'c:dusts/wood' }]
      }
    },
    {
      id: 'immersiveengineering_sawmill/smogstem_planks_2',
      json: {
        type: 'immersiveengineering:sawmill',
        energy: 1600,
        input: { item: 'undergarden:smogstem_wood' },
        result: { id: 'undergarden:smogstem_planks', count: 6 },
        secondaryOutputs: [{ tag: 'c:dusts/wood' }],
        stripped: { id: 'undergarden:stripped_smogstem_wood' },
        strippingSecondaries: [{ tag: 'c:dusts/wood' }]
      }
    },
    {
      id: 'immersiveengineering_sawmill/smogstem_planks_3',
      json: {
        type: 'immersiveengineering:sawmill',
        energy: 800,
        input: [
          { item: 'undergarden:stripped_smogstem_log' },
          { item: 'undergarden:stripped_smogstem_wood' }
        ],
        result: { id: 'undergarden:smogstem_planks', count: 6 },
        secondaryOutputs: [{ tag: 'c:dusts/wood' }],
        strippingSecondaries: []
      }
    },
    {
      id: 'immersiveengineering_sawmill/wigglewood_planks',
      json: {
        type: 'immersiveengineering:sawmill',
        energy: 1600,
        input: { item: 'undergarden:wigglewood_log' },
        result: { id: 'undergarden:wigglewood_planks', count: 6 },
        secondaryOutputs: [{ tag: 'c:dusts/wood' }],
        stripped: { id: 'undergarden:stripped_wigglewood_log' },
        strippingSecondaries: [{ tag: 'c:dusts/wood' }]
      }
    },
    {
      id: 'immersiveengineering_sawmill/wigglewood_planks_2',
      json: {
        type: 'immersiveengineering:sawmill',
        energy: 1600,
        input: { item: 'undergarden:wigglewood_wood' },
        result: { id: 'undergarden:wigglewood_planks', count: 6 },
        secondaryOutputs: [{ tag: 'c:dusts/wood' }],
        stripped: { id: 'undergarden:stripped_wigglewood_wood' },
        strippingSecondaries: [{ tag: 'c:dusts/wood' }]
      }
    },
    {
      id: 'immersiveengineering_sawmill/wigglewood_planks_3',
      json: {
        type: 'immersiveengineering:sawmill',
        energy: 800,
        input: [
          { item: 'undergarden:stripped_wigglewood_log' },
          { item: 'undergarden:stripped_wigglewood_wood' }
        ],
        result: { id: 'undergarden:wigglewood_planks', count: 6 },
        secondaryOutputs: [{ tag: 'c:dusts/wood' }],
        strippingSecondaries: []
      }
    },
    {
      id: 'immersiveengineering_sawmill/ancient_root_planks',
      json: {
        type: 'immersiveengineering:sawmill',
        energy: 800,
        input: { item: 'undergarden:ancient_root' },
        result: { id: 'undergarden:ancient_root_planks', count: 6 },
        secondaryOutputs: [{ tag: 'c:dusts/wood' }],
        strippingSecondaries: []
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

  SAWMILL_IE.forEach(r => {
    e.custom(r.json).id('decursio_companion:' + r.id)
  })

  var SAWMILL_WOODS = [
    {
      input: 'ad_astra:aeronos_stem',
      output: 'ad_astra:aeronos_planks',
      tr: true,
      mek: true
    },
    {
      input: 'ad_astra:strophar_stem',
      output: 'ad_astra:strophar_planks',
      tr: true,
      mek: true
    },
    {
      input: 'ad_astra:glacian_log',
      output: 'ad_astra:glacian_planks',
      tr: true,
      mek: true
    },
    {
      input: 'ad_astra:stripped_glacian_log',
      output: 'ad_astra:glacian_planks',
      tr: true,
      mek: true
    },
    {
      input: 'astralsorcery:infused_wood',
      output: 'astralsorcery:infused_wood_planks',
      tr: true,
      mek: true
    },
    {
      input: 'cataclysm:chorus_stem',
      output: 'cataclysm:chorus_planks',
      tr: true,
      mek: true
    },
    {
      input: 'eternal_starlight:banyin_log',
      output: 'eternal_starlight:banyin_planks',
      tr: true,
      mek: true
    },
    {
      input: 'eternal_starlight:banyin_wood',
      output: 'eternal_starlight:banyin_planks',
      tr: true,
      mek: true
    },
    {
      input: 'eternal_starlight:stripped_banyin_log',
      output: 'eternal_starlight:banyin_planks',
      tr: true,
      mek: true
    },
    {
      input: 'eternal_starlight:stripped_banyin_wood',
      output: 'eternal_starlight:banyin_planks',
      tr: true,
      mek: true
    },
    {
      input: 'eternal_starlight:cradlewood_log',
      output: 'eternal_starlight:cradlewood_planks',
      tr: true,
      mek: true
    },
    {
      input: 'eternal_starlight:cradlewood_wood',
      output: 'eternal_starlight:cradlewood_planks',
      tr: true,
      mek: true
    },
    {
      input: 'eternal_starlight:stripped_cradlewood_log',
      output: 'eternal_starlight:cradlewood_planks',
      tr: true,
      mek: true
    },
    {
      input: 'eternal_starlight:stripped_cradlewood_wood',
      output: 'eternal_starlight:cradlewood_planks',
      tr: true,
      mek: true
    },
    {
      input: 'eternal_starlight:jinglestem_log',
      output: 'eternal_starlight:jinglestem_planks',
      tr: true,
      mek: true
    },
    {
      input: 'eternal_starlight:jinglestem_wood',
      output: 'eternal_starlight:jinglestem_planks',
      tr: true,
      mek: true
    },
    {
      input: 'eternal_starlight:stripped_jinglestem_log',
      output: 'eternal_starlight:jinglestem_planks',
      tr: true,
      mek: true
    },
    {
      input: 'eternal_starlight:stripped_jinglestem_wood',
      output: 'eternal_starlight:jinglestem_planks',
      tr: true,
      mek: true
    },
    {
      input: 'eternal_starlight:lunar_log',
      output: 'eternal_starlight:lunar_planks',
      tr: true,
      mek: true
    },
    {
      input: 'eternal_starlight:lunar_wood',
      output: 'eternal_starlight:lunar_planks',
      tr: true,
      mek: true
    },
    {
      input: 'eternal_starlight:stripped_lunar_log',
      output: 'eternal_starlight:lunar_planks',
      tr: true,
      mek: true
    },
    {
      input: 'eternal_starlight:stripped_lunar_wood',
      output: 'eternal_starlight:lunar_planks',
      tr: true,
      mek: true
    },
    {
      input: 'eternal_starlight:northland_log',
      output: 'eternal_starlight:northland_planks',
      tr: true,
      mek: true
    },
    {
      input: 'eternal_starlight:northland_wood',
      output: 'eternal_starlight:northland_planks',
      tr: true,
      mek: true
    },
    {
      input: 'eternal_starlight:stripped_northland_log',
      output: 'eternal_starlight:northland_planks',
      tr: true,
      mek: true
    },
    {
      input: 'eternal_starlight:stripped_northland_wood',
      output: 'eternal_starlight:northland_planks',
      tr: true,
      mek: true
    },
    {
      input: 'eternal_starlight:scarlet_log',
      output: 'eternal_starlight:scarlet_planks',
      tr: true,
      mek: true
    },
    {
      input: 'eternal_starlight:scarlet_wood',
      output: 'eternal_starlight:scarlet_planks',
      tr: true,
      mek: true
    },
    {
      input: 'eternal_starlight:stripped_scarlet_log',
      output: 'eternal_starlight:scarlet_planks',
      tr: true,
      mek: true
    },
    {
      input: 'eternal_starlight:stripped_scarlet_wood',
      output: 'eternal_starlight:scarlet_planks',
      tr: true,
      mek: true
    },
    {
      input: 'eternal_starlight:torreya_log',
      output: 'eternal_starlight:torreya_planks',
      tr: true,
      mek: true
    },
    {
      input: 'eternal_starlight:torreya_wood',
      output: 'eternal_starlight:torreya_planks',
      tr: true,
      mek: true
    },
    {
      input: 'eternal_starlight:stripped_torreya_log',
      output: 'eternal_starlight:torreya_planks',
      tr: true,
      mek: true
    },
    {
      input: 'eternal_starlight:stripped_torreya_wood',
      output: 'eternal_starlight:torreya_planks',
      tr: true,
      mek: true
    },
    {
      input: 'eternal_starlight:dead_lunar_log',
      output: 'eternal_starlight:lunar_planks',
      tr: true,
      mek: true
    },
    {
      input: 'eternal_starlight:blue_crystallized_lunar_log',
      output: 'eternal_starlight:lunar_planks',
      tr: true,
      mek: true
    },
    {
      input: 'eternal_starlight:red_crystallized_lunar_log',
      output: 'eternal_starlight:lunar_planks',
      tr: true,
      mek: true
    },
    {
      input: 'goety:haunted_log',
      output: 'goety:haunted_planks',
      tr: true,
      mek: true
    },
    {
      input: 'goety:haunted_wood',
      output: 'goety:haunted_planks',
      tr: true,
      mek: true
    },
    {
      input: 'goety:stripped_haunted_log',
      output: 'goety:haunted_planks',
      tr: true,
      mek: true
    },
    {
      input: 'goety:stripped_haunted_wood',
      output: 'goety:haunted_planks',
      tr: true,
      mek: true
    },
    {
      input: 'goety:marsh_log',
      output: 'goety:marsh_planks',
      tr: true,
      mek: true
    },
    {
      input: 'goety:marsh_wood',
      output: 'goety:marsh_planks',
      tr: true,
      mek: true
    },
    {
      input: 'goety:stripped_marsh_log',
      output: 'goety:marsh_planks',
      tr: true,
      mek: true
    },
    {
      input: 'goety:stripped_marsh_wood',
      output: 'goety:marsh_planks',
      tr: true,
      mek: true
    },
    {
      input: 'goety:pine_log',
      output: 'goety:pine_planks',
      tr: true,
      mek: true
    },
    {
      input: 'goety:pine_wood',
      output: 'goety:pine_planks',
      tr: true,
      mek: true
    },
    {
      input: 'goety:stripped_pine_log',
      output: 'goety:pine_planks',
      tr: true,
      mek: true
    },
    {
      input: 'goety:stripped_pine_wood',
      output: 'goety:pine_planks',
      tr: true,
      mek: true
    },
    {
      input: 'goety:rotten_log',
      output: 'goety:rotten_planks',
      tr: true,
      mek: true
    },
    {
      input: 'goety:rotten_wood',
      output: 'goety:rotten_planks',
      tr: true,
      mek: true
    },
    {
      input: 'goety:stripped_rotten_log',
      output: 'goety:rotten_planks',
      tr: true,
      mek: true
    },
    {
      input: 'goety:stripped_rotten_wood',
      output: 'goety:rotten_planks',
      tr: true,
      mek: true
    },
    {
      input: 'goety:windswept_log',
      output: 'goety:windswept_planks',
      tr: true,
      mek: true
    },
    {
      input: 'goety:windswept_wood',
      output: 'goety:windswept_planks',
      tr: true,
      mek: true
    },
    {
      input: 'goety:stripped_windswept_log',
      output: 'goety:windswept_planks',
      tr: true,
      mek: true
    },
    {
      input: 'goety:stripped_windswept_wood',
      output: 'goety:windswept_planks',
      tr: true,
      mek: true
    },
    {
      input: 'goety:chorus_log',
      output: 'goety:chorus_planks',
      tr: true,
      mek: true
    },
    {
      input: 'goety:chorus_wood',
      output: 'goety:chorus_planks',
      tr: true,
      mek: true
    },
    {
      input: 'goety:corrupt_chorus_log',
      output: 'goety:corrupt_chorus_planks',
      tr: true,
      mek: true
    },
    {
      input: 'goety:corrupt_chorus_wood',
      output: 'goety:corrupt_chorus_planks',
      tr: true,
      mek: true
    },
    {
      input: 'goety:steep_wood',
      output: 'goety:steep_planks',
      tr: true,
      mek: true
    },
    {
      input: 'integrateddynamics:menril_log',
      output: 'integrateddynamics:menril_planks',
      tr: true,
      mek: true
    },
    {
      input: 'integrateddynamics:menril_log_filled',
      output: 'integrateddynamics:menril_planks',
      tr: true,
      mek: true
    },
    {
      input: 'integrateddynamics:menril_wood',
      output: 'integrateddynamics:menril_planks',
      tr: true,
      mek: true
    },
    {
      input: 'integrateddynamics:menril_log_stripped',
      output: 'integrateddynamics:menril_planks',
      tr: true,
      mek: true
    },
    {
      input: 'integrateddynamics:menril_wood_stripped',
      output: 'integrateddynamics:menril_planks',
      tr: true,
      mek: true
    },
    {
      input: 'natures_spirit:aspen_log',
      output: 'natures_spirit:aspen_planks',
      tr: true,
      mek: true
    },
    {
      input: 'natures_spirit:aspen_wood',
      output: 'natures_spirit:aspen_planks',
      tr: true,
      mek: true
    },
    {
      input: 'natures_spirit:stripped_aspen_log',
      output: 'natures_spirit:aspen_planks',
      tr: true,
      mek: true
    },
    {
      input: 'natures_spirit:stripped_aspen_wood',
      output: 'natures_spirit:aspen_planks',
      tr: true,
      mek: true
    },
    {
      input: 'natures_spirit:cedar_log',
      output: 'natures_spirit:cedar_planks',
      tr: true,
      mek: true
    },
    {
      input: 'natures_spirit:cedar_wood',
      output: 'natures_spirit:cedar_planks',
      tr: true,
      mek: true
    },
    {
      input: 'natures_spirit:stripped_cedar_log',
      output: 'natures_spirit:cedar_planks',
      tr: true,
      mek: true
    },
    {
      input: 'natures_spirit:stripped_cedar_wood',
      output: 'natures_spirit:cedar_planks',
      tr: true,
      mek: true
    },
    {
      input: 'natures_spirit:coconut_log',
      output: 'natures_spirit:coconut_planks',
      tr: true,
      mek: true
    },
    {
      input: 'natures_spirit:coconut_wood',
      output: 'natures_spirit:coconut_planks',
      tr: true,
      mek: true
    },
    {
      input: 'natures_spirit:stripped_coconut_log',
      output: 'natures_spirit:coconut_planks',
      tr: true,
      mek: true
    },
    {
      input: 'natures_spirit:stripped_coconut_wood',
      output: 'natures_spirit:coconut_planks',
      tr: true,
      mek: true
    },
    {
      input: 'natures_spirit:cypress_log',
      output: 'natures_spirit:cypress_planks',
      tr: true,
      mek: true
    },
    {
      input: 'natures_spirit:cypress_wood',
      output: 'natures_spirit:cypress_planks',
      tr: true,
      mek: true
    },
    {
      input: 'natures_spirit:stripped_cypress_log',
      output: 'natures_spirit:cypress_planks',
      tr: true,
      mek: true
    },
    {
      input: 'natures_spirit:stripped_cypress_wood',
      output: 'natures_spirit:cypress_planks',
      tr: true,
      mek: true
    },
    {
      input: 'natures_spirit:fir_log',
      output: 'natures_spirit:fir_planks',
      tr: true,
      mek: true
    },
    {
      input: 'natures_spirit:fir_wood',
      output: 'natures_spirit:fir_planks',
      tr: true,
      mek: true
    },
    {
      input: 'natures_spirit:stripped_fir_log',
      output: 'natures_spirit:fir_planks',
      tr: true,
      mek: true
    },
    {
      input: 'natures_spirit:stripped_fir_wood',
      output: 'natures_spirit:fir_planks',
      tr: true,
      mek: true
    },
    {
      input: 'natures_spirit:ghaf_log',
      output: 'natures_spirit:ghaf_planks',
      tr: true,
      mek: true
    },
    {
      input: 'natures_spirit:ghaf_wood',
      output: 'natures_spirit:ghaf_planks',
      tr: true,
      mek: true
    },
    {
      input: 'natures_spirit:stripped_ghaf_log',
      output: 'natures_spirit:ghaf_planks',
      tr: true,
      mek: true
    },
    {
      input: 'natures_spirit:stripped_ghaf_wood',
      output: 'natures_spirit:ghaf_planks',
      tr: true,
      mek: true
    },
    {
      input: 'natures_spirit:larch_log',
      output: 'natures_spirit:larch_planks',
      tr: true,
      mek: true
    },
    {
      input: 'natures_spirit:larch_wood',
      output: 'natures_spirit:larch_planks',
      tr: true,
      mek: true
    },
    {
      input: 'natures_spirit:stripped_larch_log',
      output: 'natures_spirit:larch_planks',
      tr: true,
      mek: true
    },
    {
      input: 'natures_spirit:stripped_larch_wood',
      output: 'natures_spirit:larch_planks',
      tr: true,
      mek: true
    },
    {
      input: 'natures_spirit:mahogany_log',
      output: 'natures_spirit:mahogany_planks',
      tr: true,
      mek: true
    },
    {
      input: 'natures_spirit:mahogany_wood',
      output: 'natures_spirit:mahogany_planks',
      tr: true,
      mek: true
    },
    {
      input: 'natures_spirit:stripped_mahogany_log',
      output: 'natures_spirit:mahogany_planks',
      tr: true,
      mek: true
    },
    {
      input: 'natures_spirit:stripped_mahogany_wood',
      output: 'natures_spirit:mahogany_planks',
      tr: true,
      mek: true
    },
    {
      input: 'natures_spirit:maple_log',
      output: 'natures_spirit:maple_planks',
      tr: true,
      mek: true
    },
    {
      input: 'natures_spirit:maple_wood',
      output: 'natures_spirit:maple_planks',
      tr: true,
      mek: true
    },
    {
      input: 'natures_spirit:stripped_maple_log',
      output: 'natures_spirit:maple_planks',
      tr: true,
      mek: true
    },
    {
      input: 'natures_spirit:stripped_maple_wood',
      output: 'natures_spirit:maple_planks',
      tr: true,
      mek: true
    },
    {
      input: 'natures_spirit:olive_log',
      output: 'natures_spirit:olive_planks',
      tr: true,
      mek: true
    },
    {
      input: 'natures_spirit:olive_wood',
      output: 'natures_spirit:olive_planks',
      tr: true,
      mek: true
    },
    {
      input: 'natures_spirit:stripped_olive_log',
      output: 'natures_spirit:olive_planks',
      tr: true,
      mek: true
    },
    {
      input: 'natures_spirit:stripped_olive_wood',
      output: 'natures_spirit:olive_planks',
      tr: true,
      mek: true
    },
    {
      input: 'natures_spirit:palo_verde_log',
      output: 'natures_spirit:palo_verde_planks',
      tr: true,
      mek: true
    },
    {
      input: 'natures_spirit:palo_verde_wood',
      output: 'natures_spirit:palo_verde_planks',
      tr: true,
      mek: true
    },
    {
      input: 'natures_spirit:stripped_palo_verde_log',
      output: 'natures_spirit:palo_verde_planks',
      tr: true,
      mek: true
    },
    {
      input: 'natures_spirit:stripped_palo_verde_wood',
      output: 'natures_spirit:palo_verde_planks',
      tr: true,
      mek: true
    },
    {
      input: 'natures_spirit:redwood_log',
      output: 'natures_spirit:redwood_planks',
      tr: true,
      mek: true
    },
    {
      input: 'natures_spirit:redwood_wood',
      output: 'natures_spirit:redwood_planks',
      tr: true,
      mek: true
    },
    {
      input: 'natures_spirit:stripped_redwood_log',
      output: 'natures_spirit:redwood_planks',
      tr: true,
      mek: true
    },
    {
      input: 'natures_spirit:stripped_redwood_wood',
      output: 'natures_spirit:redwood_planks',
      tr: true,
      mek: true
    },
    {
      input: 'natures_spirit:saxaul_log',
      output: 'natures_spirit:saxaul_planks',
      tr: true,
      mek: true
    },
    {
      input: 'natures_spirit:saxaul_wood',
      output: 'natures_spirit:saxaul_planks',
      tr: true,
      mek: true
    },
    {
      input: 'natures_spirit:stripped_saxaul_log',
      output: 'natures_spirit:saxaul_planks',
      tr: true,
      mek: true
    },
    {
      input: 'natures_spirit:stripped_saxaul_wood',
      output: 'natures_spirit:saxaul_planks',
      tr: true,
      mek: true
    },
    {
      input: 'natures_spirit:sugi_log',
      output: 'natures_spirit:sugi_planks',
      tr: true,
      mek: true
    },
    {
      input: 'natures_spirit:sugi_wood',
      output: 'natures_spirit:sugi_planks',
      tr: true,
      mek: true
    },
    {
      input: 'natures_spirit:stripped_sugi_log',
      output: 'natures_spirit:sugi_planks',
      tr: true,
      mek: true
    },
    {
      input: 'natures_spirit:stripped_sugi_wood',
      output: 'natures_spirit:sugi_planks',
      tr: true,
      mek: true
    },
    {
      input: 'natures_spirit:willow_log',
      output: 'natures_spirit:willow_planks',
      tr: true,
      mek: true
    },
    {
      input: 'natures_spirit:willow_wood',
      output: 'natures_spirit:willow_planks',
      tr: true,
      mek: true
    },
    {
      input: 'natures_spirit:stripped_willow_log',
      output: 'natures_spirit:willow_planks',
      tr: true,
      mek: true
    },
    {
      input: 'natures_spirit:stripped_willow_wood',
      output: 'natures_spirit:willow_planks',
      tr: true,
      mek: true
    },
    {
      input: 'natures_spirit:wisteria_log',
      output: 'natures_spirit:wisteria_planks',
      tr: true,
      mek: true
    },
    {
      input: 'natures_spirit:wisteria_wood',
      output: 'natures_spirit:wisteria_planks',
      tr: true,
      mek: true
    },
    {
      input: 'natures_spirit:stripped_wisteria_log',
      output: 'natures_spirit:wisteria_planks',
      tr: true,
      mek: true
    },
    {
      input: 'natures_spirit:stripped_wisteria_wood',
      output: 'natures_spirit:wisteria_planks',
      tr: true,
      mek: true
    },
    {
      input: 'natures_spirit:joshua_log',
      output: 'natures_spirit:joshua_planks',
      tr: true,
      mek: true
    },
    {
      input: 'natures_spirit:stripped_joshua_log',
      output: 'natures_spirit:joshua_planks',
      tr: true,
      mek: true
    },
    {
      input: 'techreborn:rubber_log',
      output: 'techreborn:rubber_planks',
      tr: false,
      mek: true
    },
    {
      input: 'techreborn:rubber_log_stripped',
      output: 'techreborn:rubber_planks',
      tr: false,
      mek: true
    },
    {
      input: 'techreborn:rubber_wood',
      output: 'techreborn:rubber_planks',
      tr: false,
      mek: true
    },
    {
      input: 'techreborn:stripped_rubber_wood',
      output: 'techreborn:rubber_planks',
      tr: false,
      mek: true
    },
    {
      input: 'totemic:cedar_log',
      output: 'totemic:cedar_planks',
      tr: true,
      mek: true
    },
    {
      input: 'totemic:cedar_wood',
      output: 'totemic:cedar_planks',
      tr: true,
      mek: true
    },
    {
      input: 'totemic:stripped_cedar_log',
      output: 'totemic:cedar_planks',
      tr: true,
      mek: true
    },
    {
      input: 'totemic:stripped_cedar_wood',
      output: 'totemic:cedar_planks',
      tr: true,
      mek: true
    },
    {
      input: 'twilightforest:canopy_log',
      output: 'twilightforest:canopy_planks',
      tr: true,
      mek: true
    },
    {
      input: 'twilightforest:canopy_wood',
      output: 'twilightforest:canopy_planks',
      tr: true,
      mek: true
    },
    {
      input: 'twilightforest:stripped_canopy_log',
      output: 'twilightforest:canopy_planks',
      tr: true,
      mek: true
    },
    {
      input: 'twilightforest:stripped_canopy_wood',
      output: 'twilightforest:canopy_planks',
      tr: true,
      mek: true
    },
    {
      input: 'twilightforest:dark_log',
      output: 'twilightforest:dark_planks',
      tr: true,
      mek: true
    },
    {
      input: 'twilightforest:dark_wood',
      output: 'twilightforest:dark_planks',
      tr: true,
      mek: true
    },
    {
      input: 'twilightforest:stripped_dark_log',
      output: 'twilightforest:dark_planks',
      tr: true,
      mek: true
    },
    {
      input: 'twilightforest:stripped_dark_wood',
      output: 'twilightforest:dark_planks',
      tr: true,
      mek: true
    },
    {
      input: 'twilightforest:mangrove_log',
      output: 'twilightforest:mangrove_planks',
      tr: true,
      mek: true
    },
    {
      input: 'twilightforest:mangrove_wood',
      output: 'twilightforest:mangrove_planks',
      tr: true,
      mek: true
    },
    {
      input: 'twilightforest:stripped_mangrove_log',
      output: 'twilightforest:mangrove_planks',
      tr: true,
      mek: true
    },
    {
      input: 'twilightforest:stripped_mangrove_wood',
      output: 'twilightforest:mangrove_planks',
      tr: true,
      mek: true
    },
    {
      input: 'twilightforest:mining_log',
      output: 'twilightforest:mining_planks',
      tr: true,
      mek: true
    },
    {
      input: 'twilightforest:mining_wood',
      output: 'twilightforest:mining_planks',
      tr: true,
      mek: true
    },
    {
      input: 'twilightforest:stripped_mining_log',
      output: 'twilightforest:mining_planks',
      tr: true,
      mek: true
    },
    {
      input: 'twilightforest:stripped_mining_wood',
      output: 'twilightforest:mining_planks',
      tr: true,
      mek: true
    },
    {
      input: 'twilightforest:sorting_log',
      output: 'twilightforest:sorting_planks',
      tr: true,
      mek: true
    },
    {
      input: 'twilightforest:sorting_wood',
      output: 'twilightforest:sorting_planks',
      tr: true,
      mek: true
    },
    {
      input: 'twilightforest:stripped_sorting_log',
      output: 'twilightforest:sorting_planks',
      tr: true,
      mek: true
    },
    {
      input: 'twilightforest:stripped_sorting_wood',
      output: 'twilightforest:sorting_planks',
      tr: true,
      mek: true
    },
    {
      input: 'twilightforest:time_log',
      output: 'twilightforest:time_planks',
      tr: true,
      mek: true
    },
    {
      input: 'twilightforest:time_wood',
      output: 'twilightforest:time_planks',
      tr: true,
      mek: true
    },
    {
      input: 'twilightforest:stripped_time_log',
      output: 'twilightforest:time_planks',
      tr: true,
      mek: true
    },
    {
      input: 'twilightforest:stripped_time_wood',
      output: 'twilightforest:time_planks',
      tr: true,
      mek: true
    },
    {
      input: 'twilightforest:transformation_log',
      output: 'twilightforest:transformation_planks',
      tr: true,
      mek: true
    },
    {
      input: 'twilightforest:transformation_wood',
      output: 'twilightforest:transformation_planks',
      tr: true,
      mek: true
    },
    {
      input: 'twilightforest:stripped_transformation_log',
      output: 'twilightforest:transformation_planks',
      tr: true,
      mek: true
    },
    {
      input: 'twilightforest:stripped_transformation_wood',
      output: 'twilightforest:transformation_planks',
      tr: true,
      mek: true
    },
    {
      input: 'twilightforest:twilight_oak_log',
      output: 'twilightforest:twilight_oak_planks',
      tr: true,
      mek: true
    },
    {
      input: 'twilightforest:twilight_oak_wood',
      output: 'twilightforest:twilight_oak_planks',
      tr: true,
      mek: true
    },
    {
      input: 'twilightforest:stripped_twilight_oak_log',
      output: 'twilightforest:twilight_oak_planks',
      tr: true,
      mek: true
    },
    {
      input: 'twilightforest:stripped_twilight_oak_wood',
      output: 'twilightforest:twilight_oak_planks',
      tr: true,
      mek: true
    },
    {
      input: 'undergarden:grongle_log',
      output: 'undergarden:grongle_planks',
      tr: true,
      mek: true
    },
    {
      input: 'undergarden:grongle_wood',
      output: 'undergarden:grongle_planks',
      tr: true,
      mek: true
    },
    {
      input: 'undergarden:stripped_grongle_log',
      output: 'undergarden:grongle_planks',
      tr: true,
      mek: true
    },
    {
      input: 'undergarden:stripped_grongle_wood',
      output: 'undergarden:grongle_planks',
      tr: true,
      mek: true
    },
    {
      input: 'undergarden:smogstem_log',
      output: 'undergarden:smogstem_planks',
      tr: true,
      mek: true
    },
    {
      input: 'undergarden:smogstem_wood',
      output: 'undergarden:smogstem_planks',
      tr: true,
      mek: true
    },
    {
      input: 'undergarden:stripped_smogstem_log',
      output: 'undergarden:smogstem_planks',
      tr: true,
      mek: true
    },
    {
      input: 'undergarden:stripped_smogstem_wood',
      output: 'undergarden:smogstem_planks',
      tr: true,
      mek: true
    },
    {
      input: 'undergarden:wigglewood_log',
      output: 'undergarden:wigglewood_planks',
      tr: true,
      mek: true
    },
    {
      input: 'undergarden:wigglewood_wood',
      output: 'undergarden:wigglewood_planks',
      tr: true,
      mek: true
    },
    {
      input: 'undergarden:stripped_wigglewood_log',
      output: 'undergarden:wigglewood_planks',
      tr: true,
      mek: true
    },
    {
      input: 'undergarden:stripped_wigglewood_wood',
      output: 'undergarden:wigglewood_planks',
      tr: true,
      mek: true
    },
    {
      input: 'undergarden:ancient_root',
      output: 'undergarden:ancient_root_planks',
      tr: true,
      mek: true
    },
    {
      input: 'witchery:alder_log',
      output: 'witchery:alder_planks',
      tr: true,
      mek: true
    },
    {
      input: 'witchery:alder_wood',
      output: 'witchery:alder_planks',
      tr: true,
      mek: true
    },
    {
      input: 'witchery:stripped_alder_log',
      output: 'witchery:alder_planks',
      tr: true,
      mek: true
    },
    {
      input: 'witchery:stripped_alder_wood',
      output: 'witchery:alder_planks',
      tr: true,
      mek: true
    },
    {
      input: 'witchery:hawthorn_log',
      output: 'witchery:hawthorn_planks',
      tr: true,
      mek: true
    },
    {
      input: 'witchery:hawthorn_wood',
      output: 'witchery:hawthorn_planks',
      tr: true,
      mek: true
    },
    {
      input: 'witchery:stripped_hawthorn_log',
      output: 'witchery:hawthorn_planks',
      tr: true,
      mek: true
    },
    {
      input: 'witchery:stripped_hawthorn_wood',
      output: 'witchery:hawthorn_planks',
      tr: true,
      mek: true
    },
    {
      input: 'witchery:rowan_log',
      output: 'witchery:rowan_planks',
      tr: true,
      mek: true
    },
    {
      input: 'witchery:rowan_wood',
      output: 'witchery:rowan_planks',
      tr: true,
      mek: true
    },
    {
      input: 'witchery:stripped_rowan_log',
      output: 'witchery:rowan_planks',
      tr: true,
      mek: true
    },
    {
      input: 'witchery:stripped_rowan_wood',
      output: 'witchery:rowan_planks',
      tr: true,
      mek: true
    }
  ]

  SAWMILL_WOODS.forEach(w => {
    var safeId = w.input.replace(':', '_') + '_to_' + w.output.replace(':', '_')
    if (w.tr) {
      e.custom({
        type: 'techreborn:industrial_sawmill',
        fluid: { amount: { value: 1000 }, fluid: 'minecraft:water' },
        ingredients: [{ item: w.input }],
        outputs: [
          { count: 6, id: w.output },
          { count: 3, id: 'techreborn:saw_dust' }
        ],
        power: 40,
        time: 200
      }).id('decursio_companion:industrial/tr_industrial_sawmill/' + safeId)
    }
    if (w.mek) {
      e.custom({
        type: 'mekanism:sawing',
        input: { count: 1, item: w.input },
        main_output: { count: 6, id: w.output },
        secondary_chance: 0.25,
        secondary_output: { count: 1, id: 'mekanism:sawdust' }
      }).id('decursio_companion:industrial/mek_sawing/' + safeId)
    }
  })
})
