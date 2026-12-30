// ============================================================================
// goety — Recipes (Ported from KubeJS Studio)
// ============================================================================

ServerEvents.recipes(e => {
  const SHAPED_RECIPES = [
    {
      id: 'shaped/cursed_infuser',
      output: 'goety:cursed_infuser',
      pattern: ['#A#', 'BCB'],
      key: {
        '#': '#c:gems/lapis',
        A: '#c:storage_blocks/coal',
        B: '#goety:shade_stone',
        C: 'minecraft:cauldron'
      }
    },
    {
      id: 'shaped/witch_cauldron',
      output: 'goety:witch_cauldron',
      pattern: ['# #', '# #', '###'],
      key: { '#': 'goety:pale_steel_ingot' }
    },
    {
      id: 'shaped/empty_soul_jar',
      output: 'goety:empty_soul_jar',
      pattern: [' # ', '#A#', '###'],
      key: { '#': 'goety:shade_stone', A: 'witchery:jar' }
    },
    {
      id: 'shaped/flame_capture',
      output: 'goety:flame_capture',
      pattern: [' # ', '# #', ' # '],
      key: { '#': 'goety:cursed_ingot' }
    },
    {
      id: 'shaped/forbidden_scroll',
      output: 'goety:forbidden_scroll',
      pattern: ['#AA', 'ABA', 'AAC'],
      key: {
        '#': 'thaumaturge:scribing_tools',
        A: 'goety:forbidden_fragment',
        B: 'goety:unholy_blood',
        C: 'farmersdelight:canvas'
      },
      mods: [['damageIngredient', ['thaumaturge:scribing_tools', 4]]]
    },
    {
      id: 'shaped/end_basalt_bricks',
      output: Item.of('goety:end_basalt_bricks', 10),
      pattern: ['#A#', 'A#A', '#A#'],
      key: { '#': 'goety:end_basalt', A: 'firstworks:mortar' }
    },
    {
      id: 'shaped/end_rock_bricks',
      output: Item.of('goety:end_rock_bricks', 10),
      pattern: ['#A#', 'A#A', '#A#'],
      key: { '#': 'goety:end_rock', A: 'firstworks:mortar' }
    },
    {
      id: 'shaped/shade_stone_bricks',
      output: Item.of('goety:shade_stone_bricks', 10),
      pattern: ['#A#', 'A#A', '#A#'],
      key: { '#': 'goety:shade_stone_polished', A: 'firstworks:mortar' }
    },
    {
      id: 'shaped/crag_bricks',
      output: Item.of('goety:crag_bricks', 10),
      pattern: ['#A#', 'A#A', '#A#'],
      key: { '#': 'goety:cragrocks', A: 'firstworks:mortar' }
    },
    {
      id: 'shaped/highrock_bricks',
      output: Item.of('goety:highrock_bricks', 10),
      pattern: ['#A#', 'A#A', '#A#'],
      key: { '#': 'goety:polished_highrock', A: 'firstworks:mortar' }
    },
    {
      id: 'shaped/siltstone_bricks',
      output: Item.of('goety:siltstone_bricks', 10),
      pattern: ['#A#', 'A#A', '#A#'],
      key: { '#': 'goety:smooth_siltstone', A: 'firstworks:mortar' }
    },
    {
      id: 'shaped/ominous_stone_bricks',
      output: Item.of('goety:ominous_stone_bricks', 10),
      pattern: ['#A#', 'A#A', '#A#'],
      key: { '#': 'goety:polished_ominous_stone', A: 'firstworks:mortar' }
    },
    {
      id: 'shaped/snow_bricks',
      output: Item.of('goety:snow_bricks', 10),
      pattern: ['#A#', 'ABA', 'CAC'],
      key: {
        '#': '#c:stone',
        A: 'firstworks:mortar',
        B: ['#c:stone', 'minecraft:snow_block'],
        C: 'minecraft:snow_block'
      }
    }
  ]

  const CUSTOM_RECIPES = [
    {
      id: 'mazusfurnaces_kiln/cooked_feet_of_frog',
      json: {
        type: 'mazusfurnaces:kiln',
        kiln: 'clay_kiln',
        category: 'food',
        ingredient: { item: 'goety:feet_of_frog' },
        result: { id: 'goety:cooked_feet_of_frog', count: 1 },
        experience: 0.35,
        cookingtime: 300,
        min_temperature: 600
      }
    },
    {
      id: 'witchery_spinning_wheel/chill_fabric',
      json: {
        type: 'witchery:spinning_wheel',
        altar_power: 5,
        cooking_time: 100,
        input_items: [
          { count: 1, id: 'minecraft:white_wool' },
          { count: 1, id: 'minecraft:blue_ice' },
          { count: 1, id: 'witchery:odor_of_purity' },
          { count: 1, id: 'goety:ectoplasm' }
        ],
        output_item: { count: 2, id: 'goety:chill_fabric' }
      }
    },
    {
      id: 'witchery_spinning_wheel/dark_fabric',
      json: {
        type: 'witchery:spinning_wheel',
        altar_power: 5,
        cooking_time: 100,
        input_items: [
          { count: 1, id: 'minecraft:white_wool' },
          { count: 1, id: 'goety:grave_dust' },
          { count: 1, id: 'witchery:reek_of_misfortune' },
          { count: 1, id: 'goety:ectoplasm' }
        ],
        output_item: { count: 2, id: 'goety:dark_fabric' }
      }
    },
    {
      id: 'witchery_spinning_wheel/gale_fabric',
      json: {
        type: 'witchery:spinning_wheel',
        altar_power: 5,
        cooking_time: 100,
        input_items: [
          { count: 1, id: 'minecraft:white_wool' },
          { count: 1, id: 'goety:jade' },
          { count: 1, id: 'witchery:whiff_of_magic' },
          { count: 1, id: 'goety:ectoplasm' }
        ],
        output_item: { count: 2, id: 'goety:gale_fabric' }
      }
    },
    {
      id: 'witchery_spinning_wheel/magic_fabric',
      json: {
        type: 'witchery:spinning_wheel',
        altar_power: 5,
        cooking_time: 100,
        input_items: [
          { count: 1, id: 'minecraft:white_wool' },
          { count: 1, id: 'emendatusenigmatica:dawnstone_ingot' },
          { count: 1, id: 'witchery:whiff_of_magic' },
          { count: 1, id: 'goety:ectoplasm' }
        ],
        output_item: { count: 2, id: 'goety:magic_fabric' }
      }
    },
    {
      id: 'witchery_spinning_wheel/occult_fabric',
      json: {
        type: 'witchery:spinning_wheel',
        altar_power: 5,
        cooking_time: 100,
        input_items: [
          { count: 1, id: 'minecraft:white_wool' },
          { count: 1, id: 'witchery:attuned_stone' },
          { count: 1, id: 'witchery:whiff_of_magic' },
          { count: 1, id: 'goety:ectoplasm' }
        ],
        output_item: { count: 2, id: 'goety:occult_fabric' }
      }
    },
    {
      id: 'witchery_spinning_wheel/spirit_fabric',
      json: {
        type: 'witchery:spinning_wheel',
        altar_power: 5,
        cooking_time: 100,
        input_items: [
          { count: 1, id: 'minecraft:white_wool' },
          { count: 1, id: 'goety:cursed_ingot' },
          { count: 1, id: 'witchery:phantom_vapor' },
          { count: 1, id: 'goety:ectoplasm' }
        ],
        output_item: { count: 2, id: 'goety:spirit_fabric' }
      }
    },
    {
      json: {
        id: 'goety_cauldron/flying_ointment',
        type: 'goety:cauldron',
        soulCost: 2000,
        color: 15002780,
        levelLeft: 1,
        take_with: { item: 'minecraft:glass_bottle' },
        ingredients: [
          { item: 'goety:henbane_flower' },
          { item: 'minecraft:poppy' },
          { item: 'minecraft:rotten_flesh' },
          { tag: 'c:crops/wheat' },
          { tag: 'c:gems/jade' },
          { item: 'goety:wind_core' },
          { item: 'witchery:flying_ointment' }
        ],
        result: { id: 'goety:flying_ointment', count: 1 }
      }
    },
    {
      id: 'goety_ritual/pale_crystal_ball',
      json: {
        type: 'goety:ritual',
        ritual_type: 'goety:craft',
        activation_item: { item: 'witchery:seer_stone' },
        craftType: 'magic',
        soulCost: 1,
        duration: 10,
        ingredients: [
          { item: 'goety:ectoplasm' },
          { tag: 'goety:ominous_metal_ingot' },
          { item: 'minecraft:ghast_tear' },
          { tag: 'c:ender_pearls' }
        ],
        result: { id: 'goety:pale_crystal_ball' }
      }
    },
    {
      id: 'goety_ritual/jei_dummy_none',
      json: {
        type: 'goety:ritual',
        ritual_type: 'goety:summon',
        activation_item: { tag: 'c:ingots/netherite' },
        craftType: 'sabbath',
        entity_to_summon: 'goety:summon_apostle',
        soulCost: 1,
        duration: 30,
        ingredients: [
          { item: 'goety:crone_hat' },
          { item: 'goety:malefic_helm' },
          { item: 'goety:withered_manuscript' },
          { item: 'goety:infernal_tome' }
        ],
        result: { id: 'goety:jei_dummy/none' }
      }
    },
    {
      id: 'goety_brazier/dark_ingot',
      json: {
        type: 'goety:brazier',
        soulCost: 2000,
        ingredients: [
          { item: 'minecraft:ghast_tear' },
          { item: 'minecraft:sculk' },
          { tag: 'c:ingots/steel' }
        ],
        result: { id: 'goety:dark_ingot' }
      }
    },
    {
      id: 'goety_brazier/dark_ingot_2',
      json: {
        type: 'goety:brazier',
        soulCost: 500,
        ingredients: [
          { item: 'goety:shadow_essence' },
          { item: 'minecraft:sculk' },
          { tag: 'c:ingots/steel' }
        ],
        result: { id: 'goety:dark_ingot' }
      }
    },
    {
      id: 'immersiveengineering_alloy/pale_steel_ingot',
      json: {
        type: 'immersiveengineering:alloy',
        input0: { item: 'goety:cursed_ingot' },
        input1: { tag: 'c:ingots/steel' },
        result: { basePredicate: { item: 'goety:pale_steel_ingot' }, count: 2 }
      }
    },
    {
      id: 'goety_cursed_infuser_recipes/empty_focus',
      json: {
        type: 'goety:cursed_infuser_recipes',
        ingredient: { item: 'witchery:necromantic_stone' },
        result: { id: 'goety:empty_focus', count: 8 },
        cookingTime: 120
      }
    },
    {
      id: 'goety_cursed_infuser_recipes/empty_focus_2',
      json: {
        type: 'goety:cursed_infuser_recipes',
        ingredient: { item: 'witchery:attuned_stone' },
        result: { id: 'goety:empty_focus', count: 1 },
        cookingTime: 60
      }
    },
    {
      id: 'goety_ritual/biting_focus',
      json: {
        type: 'goety:ritual',
        ritual_type: 'goety:craft',
        activation_item: { item: 'goety:empty_focus' },
        craftType: 'magic',
        soulCost: 1,
        duration: 10,
        ingredients: [
          { item: 'goety:magic_emerald' },
          { item: 'goety:magic_emerald' },
          { item: 'goety:magic_emerald' },
          { item: 'goety:magic_emerald' },
          { item: 'goety:savage_tooth' },
          { item: 'goety:savage_tooth' },
          { item: 'goety:savage_tooth' },
          { item: 'goety:savage_tooth' }
        ],
        result: { id: 'goety:biting_focus' }
      }
    },
    {
      id: 'goety_ritual/bombardment_focus',
      json: {
        type: 'goety:ritual',
        ritual_type: 'goety:craft',
        activation_item: { item: 'goety:fireball_focus' },
        craftType: 'adept_nether',
        soulCost: 5,
        duration: 20,
        ingredients: [
          { tag: 'c:rods/blaze' },
          { tag: 'c:rods/blaze' },
          { tag: 'c:rods/blaze' },
          { tag: 'c:rods/blaze' },
          { item: 'goety:wind_core' },
          { item: 'minecraft:dispenser' },
          { item: 'minecraft:dispenser' },
          { item: 'minecraft:dispenser' }
        ],
        result: { id: 'goety:bombardment_focus' }
      }
    },
    {
      id: 'goety_ritual/burrowing_focus',
      json: {
        type: 'goety:ritual',
        ritual_type: 'goety:craft',
        activation_item: { item: 'goety:empty_focus' },
        craftType: 'geoturgy',
        soulCost: 1,
        duration: 10,
        ingredients: [
          { tag: 'c:gems/emerald' },
          { tag: 'c:gems/emerald' },
          { tag: 'c:gems/quartz' },
          { tag: 'c:gems/quartz' },
          { tag: 'c:gems/quartz' },
          { tag: 'c:gems/quartz' },
          { tag: 'c:ingots/iron' },
          { tag: 'c:ingots/iron' }
        ],
        result: { id: 'goety:burrowing_focus' }
      }
    },
    {
      id: 'goety_ritual/charge_focus',
      json: {
        type: 'goety:ritual',
        ritual_type: 'goety:craft',
        activation_item: { item: 'goety:empty_focus' },
        craftType: 'sky',
        soulCost: 1,
        duration: 10,
        ingredients: [
          { tag: 'c:ingots/copper' },
          { tag: 'c:ingots/copper' },
          { tag: 'c:ingots/copper' },
          { tag: 'c:ingots/copper' },
          { tag: 'minecraft:wool_carpets' },
          { tag: 'minecraft:wool_carpets' },
          { tag: 'minecraft:wool_carpets' },
          { tag: 'minecraft:wool_carpets' }
        ],
        result: { id: 'goety:charge_focus' }
      }
    },
    {
      id: 'goety_ritual/chilling_focus',
      json: {
        type: 'goety:ritual',
        ritual_type: 'goety:craft',
        activation_item: { item: 'goety:iron_hide_focus' },
        craftType: 'frost',
        soulCost: 5,
        duration: 20,
        ingredients: [
          { item: 'minecraft:blue_ice' },
          { item: 'minecraft:blue_ice' },
          { item: 'minecraft:blue_ice' },
          { item: 'minecraft:blue_ice' },
          { item: 'minecraft:powder_snow_bucket' },
          { item: 'minecraft:powder_snow_bucket' },
          { item: 'minecraft:powder_snow_bucket' },
          { item: 'minecraft:powder_snow_bucket' }
        ],
        result: { id: 'goety:chilling_focus' }
      }
    },
    {
      id: 'goety_ritual/command_focus',
      json: {
        type: 'goety:ritual',
        ritual_type: 'goety:craft',
        activation_item: { item: 'goety:empty_focus' },
        craftType: 'magic',
        soulCost: 1,
        duration: 10,
        ingredients: [
          { item: 'goety:waystone' },
          { item: 'goety:waystone' },
          { item: 'goety:waystone' },
          { item: 'goety:waystone' },
          { item: 'minecraft:note_block' },
          { item: 'minecraft:note_block' },
          { item: 'minecraft:note_block' },
          { item: 'minecraft:note_block' }
        ],
        result: { id: 'goety:command_focus' }
      }
    },
    {
      id: 'goety_ritual/crafting_focus',
      json: {
        type: 'goety:ritual',
        ritual_type: 'goety:craft',
        activation_item: { item: 'goety:empty_focus' },
        craftType: 'magic',
        soulCost: 1,
        duration: 10,
        ingredients: [
          { tag: 'minecraft:planks' },
          { tag: 'minecraft:planks' },
          { tag: 'minecraft:planks' },
          { tag: 'minecraft:planks' }
        ],
        result: { id: 'goety:crafting_focus' }
      }
    },
    {
      id: 'goety_ritual/cushion_focus',
      json: {
        type: 'goety:ritual',
        ritual_type: 'goety:craft',
        activation_item: { item: 'goety:empty_focus' },
        craftType: 'sky',
        soulCost: 1,
        duration: 10,
        ingredients: [
          { tag: 'minecraft:wool' },
          { tag: 'minecraft:wool' },
          { tag: 'minecraft:wool' },
          { tag: 'minecraft:wool' },
          { item: 'minecraft:hay_block' },
          { item: 'minecraft:hay_block' },
          { item: 'minecraft:hay_block' },
          { item: 'minecraft:hay_block' }
        ],
        result: { id: 'goety:cushion_focus' }
      }
    },
    {
      id: 'goety_ritual/earth_punch_focus',
      json: {
        type: 'goety:ritual',
        ritual_type: 'goety:craft',
        activation_item: { item: 'goety:empty_focus' },
        craftType: 'geoturgy',
        soulCost: 1,
        duration: 10,
        ingredients: [
          { tag: 'c:gunpowder' },
          { tag: 'c:stone' },
          { tag: 'c:stone' },
          { item: 'goety:magic_emerald' },
          { item: 'goety:magic_emerald' },
          { item: 'goety:magic_emerald' },
          { item: 'goety:magic_emerald' },
          { item: 'minecraft:piston' }
        ],
        result: { id: 'goety:earth_punch_focus' }
      }
    },
    {
      id: 'goety_ritual/electrocute_focus',
      json: {
        type: 'goety:ritual',
        ritual_type: 'goety:craft',
        activation_item: { item: 'goety:shocking_focus' },
        craftType: 'storm',
        soulCost: 5,
        duration: 20,
        ingredients: [
          { item: 'minecraft:lightning_rod' },
          { item: 'minecraft:lightning_rod' },
          { item: 'minecraft:lightning_rod' },
          { item: 'minecraft:lightning_rod' }
        ],
        result: { id: 'goety:electrocute_focus' }
      }
    },
    {
      id: 'goety_ritual/fire_breath_focus',
      json: {
        type: 'goety:ritual',
        ritual_type: 'goety:craft',
        activation_item: { item: 'goety:empty_focus' },
        craftType: 'forge',
        soulCost: 1,
        duration: 10,
        ingredients: [
          { tag: 'minecraft:coals' },
          { tag: 'minecraft:coals' },
          { tag: 'minecraft:coals' },
          { tag: 'minecraft:coals' },
          { item: 'minecraft:gunpowder' },
          { item: 'minecraft:gunpowder' },
          { item: 'minecraft:gunpowder' },
          { item: 'minecraft:gunpowder' }
        ],
        result: { id: 'goety:fire_breath_focus' }
      }
    },
    {
      id: 'goety_ritual/fireball_focus',
      json: {
        type: 'goety:ritual',
        ritual_type: 'goety:craft',
        activation_item: { item: 'goety:ignite_focus' },
        craftType: 'forge',
        soulCost: 5,
        duration: 20,
        ingredients: [
          { tag: 'c:gunpowder' },
          { tag: 'c:gunpowder' },
          { tag: 'c:rods/blaze' },
          { tag: 'c:rods/blaze' },
          { tag: 'c:storage_blocks/coal' },
          { tag: 'c:storage_blocks/coal' },
          { item: 'minecraft:dispenser' },
          { item: 'minecraft:dispenser' }
        ],
        result: { id: 'goety:fireball_focus' }
      }
    },
    {
      id: 'goety_ritual/frost_breath_focus',
      json: {
        type: 'goety:ritual',
        ritual_type: 'goety:craft',
        activation_item: { item: 'goety:empty_focus' },
        craftType: 'frost',
        soulCost: 1,
        duration: 10,
        ingredients: [
          { item: 'minecraft:paper' },
          { item: 'minecraft:paper' },
          { item: 'minecraft:paper' },
          { item: 'minecraft:paper' },
          { item: 'minecraft:snowball' },
          { item: 'minecraft:snowball' },
          { item: 'minecraft:snowball' },
          { item: 'minecraft:snowball' }
        ],
        result: { id: 'goety:frost_breath_focus' }
      }
    },
    {
      id: 'goety_ritual/glow_light_focus',
      json: {
        type: 'goety:ritual',
        ritual_type: 'goety:craft',
        activation_item: { item: 'goety:soul_light_focus' },
        craftType: 'magic',
        soulCost: 5,
        duration: 20,
        ingredients: [
          { tag: 'c:dusts/glowstone' },
          { tag: 'c:dusts/glowstone' },
          { tag: 'c:dusts/glowstone' },
          { tag: 'c:dusts/glowstone' },
          { tag: 'c:netherrack' },
          { tag: 'c:netherrack' },
          { tag: 'c:netherrack' },
          { tag: 'c:netherrack' }
        ],
        result: { id: 'goety:glow_light_focus' }
      }
    },
    {
      id: 'goety_ritual/hunting_focus',
      json: {
        type: 'goety:ritual',
        ritual_type: 'goety:craft',
        activation_item: { item: 'goety:hunger_core' },
        craftType: 'overgrown',
        soulCost: 1,
        duration: 10,
        ingredients: [
          { tag: 'c:bones' },
          { tag: 'c:bones' },
          { tag: 'c:bones' },
          { tag: 'c:bones' },
          { tag: 'goety:meat' },
          { tag: 'goety:meat' },
          { tag: 'goety:meat' },
          { tag: 'goety:meat' }
        ],
        result: { id: 'goety:hunting_focus' }
      }
    },
    {
      id: 'goety_ritual/ice_spike_focus',
      json: {
        type: 'goety:ritual',
        ritual_type: 'goety:craft',
        activation_item: { item: 'goety:frost_breath_focus' },
        craftType: 'frost',
        soulCost: 5,
        duration: 20,
        ingredients: [
          { item: 'minecraft:arrow' },
          { item: 'minecraft:arrow' },
          { item: 'minecraft:arrow' },
          { item: 'minecraft:arrow' },
          { item: 'minecraft:blue_ice' },
          { item: 'minecraft:blue_ice' },
          { item: 'minecraft:blue_ice' },
          { item: 'minecraft:blue_ice' }
        ],
        result: { id: 'goety:ice_spike_focus' }
      }
    },
    {
      id: 'goety_ritual/ignite_focus',
      json: {
        type: 'goety:ritual',
        ritual_type: 'goety:craft',
        activation_item: { item: 'goety:empty_focus' },
        craftType: 'magic',
        soulCost: 1,
        duration: 10,
        ingredients: [
          { tag: 'c:ingots/iron' },
          { tag: 'c:ingots/iron' },
          { item: 'minecraft:flint' },
          { item: 'minecraft:flint' }
        ],
        result: { id: 'goety:ignite_focus' }
      }
    },
    {
      id: 'goety_ritual/illuminate_focus',
      json: {
        type: 'goety:ritual',
        ritual_type: 'goety:craft',
        activation_item: { item: 'goety:glow_light_focus' },
        craftType: 'magic',
        soulCost: 5,
        duration: 20,
        ingredients: [
          { tag: 'c:ender_pearls' },
          { tag: 'c:ender_pearls' },
          { tag: 'c:slimeballs' },
          { tag: 'c:slimeballs' },
          { item: 'minecraft:glowstone' },
          { item: 'minecraft:glowstone' },
          { item: 'minecraft:glowstone' },
          { item: 'minecraft:glowstone' }
        ],
        result: { id: 'goety:illuminate_focus' }
      }
    },
    {
      id: 'goety_ritual/iron_hide_focus',
      json: {
        type: 'goety:ritual',
        ritual_type: 'goety:craft',
        activation_item: { item: 'goety:empty_focus' },
        craftType: 'magic',
        soulCost: 1,
        duration: 10,
        ingredients: [
          { tag: 'c:ingots/iron' },
          { tag: 'c:ingots/iron' },
          { tag: 'c:ingots/iron' },
          { tag: 'c:ingots/iron' },
          { item: 'goety:magic_emerald' },
          { item: 'goety:magic_emerald' },
          { item: 'goety:magic_emerald' },
          { item: 'goety:magic_emerald' }
        ],
        result: { id: 'goety:iron_hide_focus' }
      }
    },
    {
      id: 'goety_ritual/mauling_focus',
      json: {
        type: 'goety:ritual',
        ritual_type: 'goety:craft',
        activation_item: { item: 'goety:hunting_focus' },
        craftType: 'overgrown',
        soulCost: 5,
        duration: 20,
        ingredients: [
          { tag: 'minecraft:fishes' },
          { tag: 'minecraft:fishes' },
          { tag: 'minecraft:fishes' },
          { tag: 'minecraft:fishes' },
          { item: 'minecraft:honeycomb' },
          { item: 'minecraft:sweet_berries' },
          { item: 'minecraft:sweet_berries' },
          { item: 'minecraft:sweet_berries' }
        ],
        result: { id: 'goety:mauling_focus' }
      }
    },
    {
      id: 'goety_ritual/ministrous_focus',
      json: {
        type: 'goety:ritual',
        ritual_type: 'goety:craft',
        activation_item: { item: 'goety:animation_core' },
        craftType: 'geoturgy',
        soulCost: 1,
        duration: 10,
        ingredients: [
          { tag: 'c:stone' },
          { tag: 'c:stone' },
          { tag: 'c:stone' },
          { tag: 'c:stone' },
          { tag: 'c:storage_blocks/amethyst' },
          { tag: 'c:storage_blocks/amethyst' },
          { item: 'minecraft:lava_bucket' },
          { item: 'minecraft:lava_bucket' }
        ],
        result: { id: 'goety:ministrous_focus' }
      }
    },
    {
      id: 'goety_ritual/poison_dart_focus',
      json: {
        type: 'goety:ritual',
        ritual_type: 'goety:craft',
        activation_item: { item: 'goety:swarm_focus' },
        craftType: 'overgrown',
        soulCost: 5,
        duration: 20,
        ingredients: [
          { item: 'goety:venomous_fang' },
          { item: 'goety:venomous_fang' },
          { item: 'goety:venomous_fang' },
          { item: 'goety:venomous_fang' },
          { item: 'minecraft:arrow' },
          { item: 'minecraft:arrow' },
          { item: 'minecraft:arrow' },
          { item: 'minecraft:arrow' }
        ],
        result: { id: 'goety:poison_dart_focus' }
      }
    },
    {
      id: 'goety_ritual/prisma_beam_focus',
      json: {
        type: 'goety:ritual',
        ritual_type: 'goety:craft',
        activation_item: { item: 'goety:empty_focus' },
        craftType: 'deep',
        soulCost: 1,
        duration: 10,
        ingredients: [
          { tag: 'c:dusts/prismarine' },
          { tag: 'c:dusts/prismarine' },
          { tag: 'c:dusts/prismarine' },
          { tag: 'c:dusts/prismarine' },
          { tag: 'c:gems/prismarine' },
          { tag: 'c:gems/prismarine' },
          { tag: 'c:gems/prismarine' },
          { tag: 'c:gems/prismarine' }
        ],
        result: { id: 'goety:prisma_beam_focus' }
      }
    },
    {
      id: 'goety_ritual/pulverize_focus',
      json: {
        type: 'goety:ritual',
        ritual_type: 'goety:craft',
        activation_item: { item: 'goety:empty_focus' },
        craftType: 'geoturgy',
        soulCost: 1,
        duration: 10,
        ingredients: [
          { tag: 'c:storage_blocks/iron' },
          { tag: 'c:storage_blocks/iron' },
          { tag: 'c:storage_blocks/iron' },
          { tag: 'minecraft:logs' }
        ],
        result: { id: 'goety:pulverize_focus' }
      }
    },
    {
      id: 'goety_ritual/quaking_focus',
      json: {
        type: 'goety:ritual',
        ritual_type: 'goety:craft',
        activation_item: { item: 'goety:empty_focus' },
        craftType: 'geoturgy',
        soulCost: 1,
        duration: 10,
        ingredients: [
          { tag: 'c:stone' },
          { tag: 'c:stone' },
          { tag: 'c:stone' },
          { tag: 'c:stone' },
          { item: 'goety:magic_emerald' },
          { item: 'goety:magic_emerald' },
          { item: 'goety:magic_emerald' },
          { item: 'goety:magic_emerald' }
        ],
        result: { id: 'goety:quaking_focus' }
      }
    },
    {
      id: 'goety_ritual/rotation_focus',
      json: {
        type: 'goety:ritual',
        ritual_type: 'goety:craft',
        activation_item: { item: 'goety:empty_focus' },
        craftType: 'geoturgy',
        soulCost: 1,
        duration: 10,
        ingredients: [
          { tag: 'c:ingots/iron' },
          { tag: 'c:ingots/iron' },
          { tag: 'minecraft:planks' },
          { tag: 'minecraft:planks' }
        ],
        result: { id: 'goety:rotation_focus' }
      }
    },
    {
      id: 'goety_ritual/scatter_focus',
      json: {
        type: 'goety:ritual',
        ritual_type: 'goety:craft',
        activation_item: { item: 'goety:empty_focus' },
        craftType: 'geoturgy',
        soulCost: 1,
        duration: 10,
        ingredients: [
          { tag: 'c:gunpowder' },
          { tag: 'c:gunpowder' },
          { tag: 'c:gunpowder' },
          { tag: 'c:gunpowder' },
          { tag: 'c:storage_blocks/redstone' },
          { tag: 'c:storage_blocks/redstone' },
          { tag: 'c:storage_blocks/redstone' },
          { tag: 'c:storage_blocks/redstone' }
        ],
        result: { id: 'goety:scatter_focus' }
      }
    },
    {
      id: 'goety_ritual/sensing_focus',
      json: {
        type: 'goety:ritual',
        ritual_type: 'goety:craft',
        activation_item: { item: 'goety:empty_focus' },
        craftType: 'geoturgy',
        soulCost: 1,
        duration: 10,
        ingredients: [
          { tag: 'c:dusts/redstone' },
          { tag: 'c:dusts/redstone' },
          { tag: 'c:dusts/redstone' },
          { tag: 'c:dusts/redstone' },
          { tag: 'c:gems/amethyst' },
          { tag: 'c:gems/amethyst' },
          { tag: 'c:gems/amethyst' },
          { tag: 'c:gems/amethyst' }
        ],
        result: { id: 'goety:sensing_focus' }
      }
    },
    {
      id: 'goety_ritual/shocking_focus',
      json: {
        type: 'goety:ritual',
        ritual_type: 'goety:craft',
        activation_item: { item: 'goety:empty_focus' },
        craftType: 'sky',
        soulCost: 1,
        duration: 10,
        ingredients: [
          { tag: 'c:gems/quartz' },
          { tag: 'c:gems/quartz' },
          { tag: 'c:gems/quartz' },
          { tag: 'c:gems/quartz' },
          { tag: 'c:ingots/copper' },
          { tag: 'c:ingots/copper' },
          { tag: 'c:ingots/copper' },
          { tag: 'c:ingots/copper' }
        ],
        result: { id: 'goety:shocking_focus' }
      }
    },
    {
      id: 'goety_ritual/shredding_focus',
      json: {
        type: 'goety:ritual',
        ritual_type: 'goety:craft',
        activation_item: { item: 'goety:biting_focus' },
        craftType: 'magic',
        soulCost: 5,
        duration: 20,
        ingredients: [
          { item: 'goety:magic_emerald' },
          { item: 'goety:magic_emerald' },
          { item: 'goety:magic_emerald' },
          { item: 'goety:savage_tooth' },
          { item: 'goety:savage_tooth' },
          { item: 'goety:savage_tooth' },
          { item: 'goety:savage_tooth' },
          { item: 'goety:soul_ruby' }
        ],
        result: { id: 'goety:shredding_focus' }
      }
    },
    {
      id: 'goety_ritual/smack_stone_focus',
      json: {
        type: 'goety:ritual',
        ritual_type: 'goety:craft',
        activation_item: { item: 'goety:empty_focus' },
        craftType: 'geoturgy',
        soulCost: 1,
        duration: 10,
        ingredients: [
          { tag: 'c:gunpowder' },
          { tag: 'c:gunpowder' },
          { tag: 'c:gunpowder' },
          { tag: 'c:gunpowder' },
          { tag: 'c:stone' },
          { tag: 'c:stone' },
          { item: 'minecraft:dispenser' },
          { item: 'minecraft:dispenser' }
        ],
        result: { id: 'goety:smack_stone_focus' }
      }
    },
    {
      id: 'goety_ritual/soul_bolt_focus',
      json: {
        type: 'goety:ritual',
        ritual_type: 'goety:craft',
        activation_item: { item: 'goety:soul_light_focus' },
        craftType: 'magic',
        soulCost: 5,
        duration: 20,
        ingredients: [
          { tag: 'minecraft:arrows' },
          { tag: 'minecraft:arrows' },
          { tag: 'minecraft:arrows' },
          { item: 'goety:ectoplasm' }
        ],
        result: { id: 'goety:soul_bolt_focus' }
      }
    },
    {
      id: 'goety_ritual/soul_light_focus',
      json: {
        type: 'goety:ritual',
        ritual_type: 'goety:craft',
        activation_item: { item: 'goety:empty_focus' },
        craftType: 'magic',
        soulCost: 1,
        duration: 10,
        ingredients: [
          { tag: 'c:rods/wooden' },
          { tag: 'c:rods/wooden' },
          { tag: 'c:rods/wooden' },
          { tag: 'c:rods/wooden' },
          { tag: 'minecraft:coals' },
          { tag: 'minecraft:coals' },
          { tag: 'minecraft:coals' },
          { tag: 'minecraft:coals' }
        ],
        result: { id: 'goety:soul_light_focus' }
      }
    },
    {
      id: 'goety_ritual/sprightly_focus',
      json: {
        type: 'goety:ritual',
        ritual_type: 'goety:craft',
        activation_item: { item: 'goety:electrocute_focus' },
        craftType: 'storm',
        soulCost: 5,
        duration: 20,
        ingredients: [
          { tag: 'c:glass' },
          { tag: 'c:glass' },
          { item: 'goety:animation_core' },
          { item: 'goety:ectoplasm' },
          { item: 'goety:ectoplasm' },
          { item: 'goety:ectoplasm' },
          { item: 'goety:ectoplasm' },
          { item: 'goety:glow_light_focus' }
        ],
        result: { id: 'goety:sprightly_focus' }
      }
    },
    {
      id: 'goety_ritual/steaming_focus',
      json: {
        type: 'goety:ritual',
        ritual_type: 'goety:craft',
        activation_item: { item: 'goety:water_jet_focus' },
        craftType: 'deep',
        soulCost: 5,
        duration: 20,
        ingredients: [
          { item: 'goety:ectoplasm' },
          { item: 'goety:soul_bolt_focus' },
          { item: 'minecraft:lava_bucket' },
          { item: 'minecraft:water_bucket' }
        ],
        result: { id: 'goety:steaming_focus' }
      }
    },
    {
      id: 'goety_ritual/surging_focus',
      json: {
        type: 'goety:ritual',
        ritual_type: 'goety:craft',
        activation_item: { item: 'goety:electrocute_focus' },
        craftType: 'storm',
        soulCost: 5,
        duration: 20,
        ingredients: [
          { tag: 'c:rods/blaze' },
          { tag: 'c:rods/blaze' },
          { item: 'goety:wind_core' },
          { item: 'minecraft:comparator' },
          { item: 'minecraft:comparator' },
          { item: 'minecraft:crossbow' },
          { item: 'minecraft:dispenser' },
          { item: 'minecraft:dispenser' }
        ],
        result: { id: 'goety:surging_focus' }
      }
    },
    {
      id: 'goety_ritual/swarm_focus',
      json: {
        type: 'goety:ritual',
        ritual_type: 'goety:craft',
        activation_item: { item: 'goety:empty_focus' },
        craftType: 'overgrown',
        soulCost: 1,
        duration: 10,
        ingredients: [
          { item: 'goety:corpse_blossom' },
          { item: 'goety:corpse_blossom' },
          { item: 'goety:corpse_blossom' },
          { item: 'goety:corpse_blossom' },
          { item: 'minecraft:rotten_flesh' },
          { item: 'minecraft:rotten_flesh' },
          { item: 'minecraft:rotten_flesh' },
          { item: 'minecraft:rotten_flesh' }
        ],
        result: { id: 'goety:swarm_focus' }
      }
    },
    {
      id: 'goety_ritual/teeth_focus',
      json: {
        type: 'goety:ritual',
        ritual_type: 'goety:craft',
        activation_item: { item: 'goety:mystic_core' },
        craftType: 'magic',
        soulCost: 1,
        duration: 10,
        ingredients: [
          { item: 'goety:magic_emerald' },
          { item: 'goety:magic_emerald' },
          { item: 'goety:magic_emerald' },
          { item: 'goety:savage_tooth' },
          { item: 'goety:savage_tooth' },
          { item: 'minecraft:bone_block' },
          { item: 'minecraft:bone_block' },
          { item: 'minecraft:bone_block' }
        ],
        result: { id: 'goety:teeth_focus' }
      }
    },
    {
      id: 'goety_ritual/thunderbolt_focus',
      json: {
        type: 'goety:ritual',
        ritual_type: 'goety:craft',
        activation_item: { item: 'goety:shocking_focus' },
        craftType: 'storm',
        soulCost: 5,
        duration: 20,
        ingredients: [
          { tag: 'c:gems/diamond' },
          { tag: 'c:gems/diamond' },
          { tag: 'c:gems/diamond' },
          { tag: 'c:gems/diamond' },
          { tag: 'c:storage_blocks/redstone' },
          { tag: 'c:storage_blocks/redstone' },
          { tag: 'c:storage_blocks/redstone' },
          { tag: 'c:storage_blocks/redstone' }
        ],
        result: { id: 'goety:thunderbolt_focus' }
      }
    },
    {
      id: 'goety_ritual/updraft_focus',
      json: {
        type: 'goety:ritual',
        ritual_type: 'goety:craft',
        activation_item: { item: 'goety:empty_focus' },
        craftType: 'sky',
        soulCost: 1,
        duration: 10,
        ingredients: [
          { tag: 'c:gems/jade' },
          { tag: 'c:gems/jade' },
          { tag: 'c:gems/jade' },
          { tag: 'c:gems/jade' },
          { item: 'goety:savage_tooth' },
          { item: 'goety:savage_tooth' },
          { item: 'goety:savage_tooth' },
          { item: 'goety:savage_tooth' }
        ],
        result: { id: 'goety:updraft_focus' }
      }
    },
    {
      id: 'goety_ritual/water_jet_focus',
      json: {
        type: 'goety:ritual',
        ritual_type: 'goety:craft',
        activation_item: { item: 'goety:empty_focus' },
        craftType: 'deep',
        soulCost: 1,
        duration: 10,
        ingredients: [
          { item: 'minecraft:magma_block' },
          { item: 'minecraft:magma_block' },
          { item: 'minecraft:soul_sand' },
          { item: 'minecraft:soul_sand' },
          { item: 'minecraft:water_bucket' },
          { item: 'minecraft:water_bucket' },
          { item: 'minecraft:water_bucket' },
          { item: 'minecraft:water_bucket' }
        ],
        result: { id: 'goety:water_jet_focus' }
      }
    },
    {
      id: 'goety_ritual/water_whip_focus',
      json: {
        type: 'goety:ritual',
        ritual_type: 'goety:craft',
        activation_item: { item: 'goety:empty_focus' },
        craftType: 'deep',
        soulCost: 1,
        duration: 10,
        ingredients: [
          { item: 'minecraft:glow_ink_sac' },
          { item: 'minecraft:glow_ink_sac' },
          { item: 'minecraft:glow_ink_sac' },
          { item: 'minecraft:glow_ink_sac' },
          { item: 'minecraft:ink_sac' },
          { item: 'minecraft:ink_sac' },
          { item: 'minecraft:ink_sac' },
          { item: 'minecraft:ink_sac' }
        ],
        result: { id: 'goety:water_whip_focus' }
      }
    },
    {
      id: 'goety_ritual/wind_blast_focus',
      json: {
        type: 'goety:ritual',
        ritual_type: 'goety:craft',
        activation_item: { item: 'goety:wind_core' },
        craftType: 'sky',
        soulCost: 1,
        duration: 10,
        ingredients: [
          { tag: 'minecraft:wool' },
          { tag: 'minecraft:wool' },
          { tag: 'minecraft:wool' },
          { tag: 'minecraft:wool' }
        ],
        result: { id: 'goety:wind_blast_focus' }
      }
    },
    {
      json: {
        id: 'goety_cauldron/resilience_lotion',
        type: 'goety:cauldron',
        soulCost: 2000,
        color: 3815994,
        levelLeft: 1,
        take_with: { item: 'minecraft:glass_bottle' },
        ingredients: [
          { item: 'goety:henbane_flower' },
          { item: 'minecraft:heart_of_the_sea' },
          { item: 'minecraft:nautilus_shell' },
          { tag: 'c:gems/sapphire' },
          { item: 'minecraft:prismarine_shard' },
          { item: 'minecraft:kelp' },
          { item: 'witchery:brew_of_the_depths' }
        ],
        result: { id: 'goety:resilience_lotion', count: 1 }
      }
    },
    {
      json: {
        id: 'goety_cauldron/aging_cream',
        type: 'goety:cauldron',
        soulCost: 2000,
        color: 3815994,
        levelLeft: 1,
        take_with: { item: 'minecraft:glass_bottle' },
        ingredients: [
          { item: 'goety:henbane_flower' },
          { item: 'embers:shifting_scales' },
          { item: 'minecraft:ancient_debris' },
          { tag: 'c:gems/peridot' },
          { item: 'goety:rotten_sapling' },
          { item: 'goety:snap_warts' },
          { item: 'witchery:soul_of_the_world' }
        ],
        result: { id: 'goety:aging_cream', count: 1 }
      }
    },
    {
      json: {
        id: 'goety_cauldron/concord_paste',
        type: 'goety:cauldron',
        soulCost: 2000,
        color: 3815994,
        levelLeft: 1,
        take_with: { item: 'minecraft:glass_bottle' },
        ingredients: [
          { item: 'goety:henbane_flower' },
          { item: 'natures_spirit:chalk_powder' },
          { item: 'minecraft:quartz_block' },
          { tag: 'c:gems/moonstone' },
          { tag: 'c:ingots/tin' },
          { item: 'embers:isolated_materia' },
          { item: 'witchery:ghost_of_the_light' }
        ],
        result: { id: 'goety:concord_paste', count: 1 }
      }
    },
    {
      json: {
        id: 'goety_cauldron/ember_balm',
        type: 'goety:cauldron',
        soulCost: 2000,
        color: 3815994,
        levelLeft: 1,
        take_with: { item: 'minecraft:glass_bottle' },
        ingredients: [
          { item: 'goety:henbane_flower' },
          { item: 'embers:ember_crystal_cluster' },
          { item: 'minecraft:redstone_block' },
          { tag: 'c:gems/ruby' },
          { item: 'minecraft:nether_brick' },
          { item: 'minecraft:blaze_powder' },
          { item: 'witchery:infernal_animus' }
        ],
        result: { id: 'goety:ember_balm', count: 1 }
      }
    },
    {
      json: {
        id: 'goety_cauldron/ashen_unguent',
        type: 'goety:cauldron',
        soulCost: 2000,
        color: 3815994,
        levelLeft: 1,
        take_with: { item: 'minecraft:glass_bottle' },
        ingredients: [
          { item: 'goety:henbane_flower' },
          { item: 'embers:ashen_fabric' },
          { item: 'goety:shade_stone' },
          { tag: 'c:gems/onyx' },
          { item: 'goety:dark_ingot' },
          { item: 'minecraft:wither_rose' },
          { item: 'witchery:happenstance_oil' }
        ],
        result: { id: 'goety:ashen_unguent', count: 1 }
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

// ============================================================================
// Existing hand-written recipes (preserved)
// ============================================================================
ServerEvents.recipes(e => {
  let recipes = [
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
      id: 'goety_chorus_slab_from_goety_chorus_planks',
      plank: 'goety:chorus_planks',
      slab: 'goety:chorus_slab'
    },
    {
      id: 'goety_compacted_pine_slab_from_goety_compacted_pine_planks',
      plank: 'goety:compacted_pine_planks',
      slab: 'goety:compacted_pine_slab'
    },
    {
      id: 'goety_compacted_windswept_slab_from_goety_compacted_windswept_planks',
      plank: 'goety:compacted_windswept_planks',
      slab: 'goety:compacted_windswept_slab'
    },
    {
      id: 'goety_corrupt_chorus_slab_from_goety_corrupt_chorus_planks',
      plank: 'goety:corrupt_chorus_planks',
      slab: 'goety:corrupt_chorus_slab'
    },
    {
      id: 'goety_haunted_slab_from_goety_haunted_planks',
      plank: 'goety:haunted_planks',
      slab: 'goety:haunted_slab'
    },
    {
      id: 'goety_pine_slab_from_goety_pine_planks',
      plank: 'goety:pine_planks',
      slab: 'goety:pine_slab'
    },
    {
      id: 'goety_rotten_slab_from_goety_rotten_planks',
      plank: 'goety:rotten_planks',
      slab: 'goety:rotten_slab'
    },
    {
      id: 'goety_sky_wood_slab_from_goety_sky_wood_planks',
      plank: 'goety:sky_wood_planks',
      slab: 'goety:sky_wood_slab'
    },
    {
      id: 'goety_steep_slab_from_goety_steep_planks',
      plank: 'goety:steep_planks',
      slab: 'goety:steep_slab'
    },
    {
      id: 'goety_windswept_slab_from_goety_windswept_planks',
      plank: 'goety:windswept_planks',
      slab: 'goety:windswept_slab'
    },
    {
      id: 'goety_windswept_slab_from_goety_marsh_planks',
      plank: 'goety:marsh_planks',
      slab: 'goety:marsh_slab'
    },
    {
      id: 'goety_weathered_oak_slab_from_planks',
      plank: 'goety:weathered_oak_planks',
      slab: 'goety:weathered_oak_slab'
    },
    {
      id: 'goety_weathered_dark_oak_slab_from_planks',
      plank: 'goety:weathered_dark_oak_planks',
      slab: 'goety:weathered_dark_oak_slab'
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
