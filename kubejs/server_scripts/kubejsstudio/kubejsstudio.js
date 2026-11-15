// kubejsstudio custom: modern_industrialization:compressor/ostrum_ingot_to_plate
ServerEvents.generateData('after_mods', event => {
  event.json(
    'decursio_companion:recipe/ostrum_ingot_to_plate_from_compressor',
    {
      'fabric:load_conditions': [
        {
          condition: 'fabric:all_mods_loaded',
          values: ['modern_industrialization']
        }
      ],
      'neoforge:conditions': [
        {
          type: 'almostunified:conditional',
          conditions_met: true,
          original_conditions: [
            {
              type: 'neoforge:mod_loaded',
              modid: 'modern_industrialization'
            }
          ]
        }
      ],
      type: 'modern_industrialization:compressor',
      duration: 200,
      eu: 2,
      item_inputs: [{ amount: 1, tag: 'c:ingots/ostrum' }],
      item_outputs: [{ amount: 1, item: 'emendatusenigmatica:ostrum_plate' }]
    }
  )
})
// kubejsstudio custom: modern_industrialization:compressor/calorite_ingot_to_plate
ServerEvents.generateData('after_mods', event => {
  event.json(
    'decursio_companion:recipe/calorite_ingot_to_plate_from_compressor',
    {
      'fabric:load_conditions': [
        {
          condition: 'fabric:all_mods_loaded',
          values: ['modern_industrialization']
        }
      ],
      'neoforge:conditions': [
        {
          type: 'almostunified:conditional',
          conditions_met: true,
          original_conditions: [
            {
              type: 'neoforge:mod_loaded',
              modid: 'modern_industrialization'
            }
          ]
        }
      ],
      type: 'modern_industrialization:compressor',
      duration: 200,
      eu: 2,
      item_inputs: [{ amount: 1, tag: 'c:ingots/calorite' }],
      item_outputs: [{ amount: 1, item: 'emendatusenigmatica:calorite_plate' }]
    }
  )
})
// kubejsstudio custom: modern_industrialization:compressor/desh_ingot_to_plate
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/desh_ingot_to_plate_from_compressor', {
    'fabric:load_conditions': [
      {
        condition: 'fabric:all_mods_loaded',
        values: ['modern_industrialization']
      }
    ],
    'neoforge:conditions': [
      {
        type: 'almostunified:conditional',
        conditions_met: true,
        original_conditions: [
          {
            type: 'neoforge:mod_loaded',
            modid: 'modern_industrialization'
          }
        ]
      }
    ],
    type: 'modern_industrialization:compressor',
    duration: 200,
    eu: 2,
    item_inputs: [{ amount: 1, tag: 'c:ingots/desh' }],
    item_outputs: [{ amount: 1, item: 'emendatusenigmatica:desh_plate' }]
  })
})
// kubejsstudio custom: decursio_companion:brick_dust_from_quern
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/brick_dust_from_quern', {
    type: 'firstworks:quern_grinding',
    result: { id: 'modern_industrialization:brick_dust', count: 2 },
    ingredient: { item: 'minecraft:brick' },
    input_count: 1,
    work: 40
  })
})
// kubejsstudio custom: firstworks:tan_scraped_hide
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/tan_scraped_hide', {
    type: 'firstworks:barrel_processing',
    ingredient: { item: 'firstworks:scraped_hide' },
    fluid: 'firstworks:tannin_solution',
    fluid_amount: 250,
    result: { id: 'minecraft:leather' },
    duration: 12000,
    sealed: true
  })
})
// kubejsstudio custom: primitive_crafting:primitive_crafting_table
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/primitive_crafting_table', {
    type: 'kubejs:shaped',
    result: { id: 'primitive_crafting:primitive_table', count: 1 },
    pattern: ['##', 'AA', 'AA'],
    key: {
      A: { tag: 'c:cobblestones' },
      '#': [
        { item: 'firstworks:raw_hide' },
        { item: 'totemic:buffalo_hide' },
        { item: 'naturalist:hide' },
        { item: 'minecraft:rabbit_hide' },
        { item: 'minecraft:leather' },
        { item: 'immersiveengineering:ersatz_leather' },
        { item: 'twilightforest:tanned_leather' },
        { item: 'twilightforest:treated_leather' },
        { item: 'witchery:nullified_leather' }
      ]
    },
    _kubejs_changed_marker: {
      source: 'server_scripts:kubejsstudio/recipes.js',
      line: 83
    }
  })
})
// kubejsstudio custom: firstworks:weave_canvas_from_straw
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/weave_canvas_from_straw', {
    type: 'firstworks:loom_weaving',
    ingredient: { tag: 'c:straws' },
    result: { id: 'farmersdelight:canvas' },
    input_count: 4,
    strokes: 8
  })
})
// kubejsstudio custom: firstworks:brew_tannin_solution
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/brew_tannin_solution', {
    type: 'firstworks:barrel_processing',
    ingredient: { tag: 'minecraft:logs' },
    input_count: 4,
    fluid: 'minecraft:water',
    fluid_amount: 1000,
    output_fluid: 'firstworks:tannin_solution',
    output_fluid_amount: 1000,
    duration: 6000,
    sealed: true
  })
})
// kubejsstudio custom: firstworks:bronze_ingot_from_raw_ore
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/bronze_ingot_from_raw_ore', {
    type: 'firstworks:workshop_processing',
    result: { id: 'emendatusenigmatica:bronze_ingot' },
    ingredient: { item: 'minecraft:raw_copper' },
    catalyst: { tag: 'c:raw_materials/tin' },
    station: 'crucible_furnace',
    input_count: 3,
    catalyst_count: 1,
    consume_catalyst: true,
    work: 320,
    priority: 2,
    required_temperature: 1150
  })
})
// kubejsstudio custom: firstworks:bone_axe
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/bone_axe', {
    type: 'minecraft:crafting_shaped',
    category: 'equipment',
    pattern: ['##', '#A', ' A'],
    key: {
      '#': { item: 'minecraft:bone' },
      A: { item: 'minecraft:stick' }
    },
    result: { id: 'firstworks:bone_axe', count: 1 }
  })
})
// kubejsstudio custom: firstworks:bone_hoe
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/bone_hoe', {
    type: 'minecraft:crafting_shaped',
    category: 'equipment',
    pattern: ['##', ' A', ' A'],
    key: {
      '#': { item: 'minecraft:bone' },
      A: { item: 'minecraft:stick' }
    },
    result: { id: 'firstworks:bone_hoe', count: 1 }
  })
})
// kubejsstudio custom: firstworks:bone_knife
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/bone_knife', {
    type: 'minecraft:crafting_shaped',
    category: 'equipment',
    pattern: ['#', 'A'],
    key: {
      '#': { item: 'minecraft:bone' },
      A: { item: 'minecraft:stick' }
    },
    result: { id: 'firstworks:bone_knife', count: 1 }
  })
})
// kubejsstudio custom: firstworks:bone_shovel
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/bone_shovel', {
    type: 'minecraft:crafting_shaped',
    category: 'equipment',
    pattern: ['#', 'A', 'A'],
    key: {
      '#': { item: 'minecraft:bone' },
      A: { item: 'minecraft:stick' }
    },
    result: { id: 'firstworks:bone_shovel', count: 1 }
  })
})
// kubejsstudio custom: firstworks:bone_sword
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/bone_sword', {
    type: 'minecraft:crafting_shaped',
    category: 'equipment',
    pattern: ['#', '#', 'A'],
    key: {
      '#': { item: 'minecraft:bone' },
      A: { item: 'minecraft:stick' }
    },
    result: { id: 'firstworks:bone_sword', count: 1 }
  })
})
// kubejsstudio custom: firstworks:copper_ingot_from_nugget
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/copper_ingot_from_nugget', {
    type: 'firstworks:workshop_processing',
    result: { id: 'minecraft:copper_ingot' },
    ingredient: { tag: 'c:nuggets/copper' },
    station: 'crucible_furnace',
    input_count: 9,
    work: 160,
    priority: 1,
    required_temperature: 800
  })
})
// kubejsstudio custom: firstworks:copper_ingot_from_raw_ore
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/copper_ingot_from_raw_ore', {
    type: 'firstworks:workshop_processing',
    result: { id: 'minecraft:copper_ingot' },
    ingredient: { item: 'minecraft:raw_copper' },
    station: 'crucible_furnace',
    input_count: 4,
    work: 160,
    priority: 1,
    required_temperature: 800
  })
})
// kubejsstudio custom: firstworks:crucible_furnace
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/crucible_furnace', {
    type: 'minecraft:crafting_shaped',
    category: 'misc',
    pattern: ['#A#', '#B#', '###'],
    key: {
      '#': { item: 'embers:caminite_brick' },
      A: { item: 'firstworks:crucible' },
      B: { item: 'emendatusenigmatica:charcoal_block' }
    },
    result: { id: 'firstworks:crucible_furnace', count: 1 }
  })
})
// kubejsstudio custom: firstworks:flint_axe
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/flint_axe', {
    type: 'minecraft:crafting_shaped',
    category: 'equipment',
    pattern: ['##', '#A', ' A'],
    key: {
      '#': { item: 'minecraft:flint' },
      A: { item: 'minecraft:stick' }
    },
    result: { id: 'firstworks:flint_axe', count: 1 }
  })
})
// kubejsstudio custom: firstworks:flint_hoe
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/flint_hoe', {
    type: 'minecraft:crafting_shaped',
    category: 'equipment',
    pattern: ['##', ' A', ' A'],
    key: {
      '#': { item: 'minecraft:flint' },
      A: { item: 'minecraft:stick' }
    },
    result: { id: 'firstworks:flint_hoe', count: 1 }
  })
})
// kubejsstudio custom: firstworks:flint_shovel
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/flint_shovel', {
    type: 'minecraft:crafting_shaped',
    category: 'equipment',
    pattern: ['#', 'A', 'A'],
    key: {
      '#': { item: 'minecraft:flint' },
      A: { item: 'minecraft:stick' }
    },
    result: { id: 'firstworks:flint_shovel', count: 1 }
  })
})
// kubejsstudio custom: firstworks:flint_sword
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/flint_sword', {
    type: 'minecraft:crafting_shaped',
    category: 'equipment',
    pattern: ['#', '#', 'A'],
    key: {
      '#': { item: 'minecraft:flint' },
      A: { item: 'minecraft:stick' }
    },
    result: { id: 'firstworks:flint_sword', count: 1 }
  })
})
// kubejsstudio custom: firstworks:refractory_clay
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/refractory_clay', {
    type: 'minecraft:crafting_shapeless',
    category: 'misc',
    ingredients: [
      { item: 'minecraft:clay_ball' },
      { item: 'minecraft:clay_ball' },
      { item: 'modern_industrialization:brick_dust' }
    ],
    result: { id: 'embers:caminite_blend', count: 2 }
  })
})
// kubejsstudio custom: kubejsstudio:flint_from_gravel
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/flint_from_gravel', {
    type: 'kubejs:shapeless',
    result: { id: 'minecraft:flint', count: 1 },
    ingredients: [
      { tag: 'c:gravels' },
      { tag: 'c:gravels' },
      { tag: 'c:gravels' }
    ],
    _kubejs_changed_marker: {
      source: 'server_scripts:kubejsstudio/recipes.js',
      line: 45
    }
  })
})
// kubejsstudio custom: kubejsstudio:garnet_block
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/garnet_block', {
    type: 'kubejs:shapeless',
    group: 'emendatusenigmatica',
    result: { id: 'emendatusenigmatica:garnet_block', count: 1 },
    ingredients: [
      { tag: 'c:gems/garnet' },
      { tag: 'c:gems/garnet' },
      { tag: 'c:gems/garnet' },
      { tag: 'c:gems/garnet' },
      { tag: 'c:gems/garnet' },
      { tag: 'c:gems/garnet' },
      { tag: 'c:gems/garnet' },
      { tag: 'c:gems/garnet' },
      { tag: 'c:gems/garnet' }
    ],
    _kubejs_changed_marker: {
      source: 'server_scripts:kubejsstudio/recipes.js',
      line: 39
    }
  })
})
// kubejsstudio custom: kubejsstudio:jade_block
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/jade_block', {
    type: 'kubejs:shapeless',
    group: 'emendatusenigmatica',
    result: { id: 'emendatusenigmatica:jade_block', count: 1 },
    ingredients: [
      { tag: 'c:gems/jade' },
      { tag: 'c:gems/jade' },
      { tag: 'c:gems/jade' },
      { tag: 'c:gems/jade' },
      { tag: 'c:gems/jade' },
      { tag: 'c:gems/jade' },
      { tag: 'c:gems/jade' },
      { tag: 'c:gems/jade' },
      { tag: 'c:gems/jade' }
    ],
    _kubejs_changed_marker: {
      source: 'server_scripts:kubejsstudio/recipes.js',
      line: 41
    }
  })
})
// kubejsstudio custom: kubejsstudio:moonstone_block
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/moonstone_block', {
    type: 'kubejs:shapeless',
    group: 'emendatusenigmatica',
    result: { id: 'emendatusenigmatica:moonstone_block', count: 1 },
    ingredients: [
      { tag: 'c:gems/moonstone' },
      { tag: 'c:gems/moonstone' },
      { tag: 'c:gems/moonstone' },
      { tag: 'c:gems/moonstone' },
      { tag: 'c:gems/moonstone' },
      { tag: 'c:gems/moonstone' },
      { tag: 'c:gems/moonstone' },
      { tag: 'c:gems/moonstone' },
      { tag: 'c:gems/moonstone' }
    ],
    _kubejs_changed_marker: {
      source: 'server_scripts:kubejsstudio/recipes.js',
      line: 38
    }
  })
})
// kubejsstudio custom: kubejsstudio:onyx_block
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/onyx_block', {
    type: 'kubejs:shapeless',
    group: 'emendatusenigmatica',
    result: { id: 'emendatusenigmatica:onyx_block', count: 1 },
    ingredients: [
      { tag: 'c:gems/onyx' },
      { tag: 'c:gems/onyx' },
      { tag: 'c:gems/onyx' },
      { tag: 'c:gems/onyx' },
      { tag: 'c:gems/onyx' },
      { tag: 'c:gems/onyx' },
      { tag: 'c:gems/onyx' },
      { tag: 'c:gems/onyx' },
      { tag: 'c:gems/onyx' }
    ],
    _kubejs_changed_marker: {
      source: 'server_scripts:kubejsstudio/recipes.js',
      line: 40
    }
  })
})
// kubejsstudio custom: kubejsstudio:peridot_block
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/peridot_block', {
    type: 'kubejs:shapeless',
    group: 'emendatusenigmatica',
    result: { id: 'emendatusenigmatica:peridot_block', count: 1 },
    ingredients: [
      { tag: 'c:gems/peridot' },
      { tag: 'c:gems/peridot' },
      { tag: 'c:gems/peridot' },
      { tag: 'c:gems/peridot' },
      { tag: 'c:gems/peridot' },
      { tag: 'c:gems/peridot' },
      { tag: 'c:gems/peridot' },
      { tag: 'c:gems/peridot' },
      { tag: 'c:gems/peridot' }
    ],
    _kubejs_changed_marker: {
      source: 'server_scripts:kubejsstudio/recipes.js',
      line: 37
    }
  })
})
// kubejsstudio custom: kubejsstudio:ruby_block
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ruby_block', {
    type: 'kubejs:shapeless',
    group: 'emendatusenigmatica',
    result: { id: 'emendatusenigmatica:ruby_block', count: 1 },
    ingredients: [
      { tag: 'c:gems/ruby' },
      { tag: 'c:gems/ruby' },
      { tag: 'c:gems/ruby' },
      { tag: 'c:gems/ruby' },
      { tag: 'c:gems/ruby' },
      { tag: 'c:gems/ruby' },
      { tag: 'c:gems/ruby' },
      { tag: 'c:gems/ruby' },
      { tag: 'c:gems/ruby' }
    ],
    _kubejs_changed_marker: {
      source: 'server_scripts:kubejsstudio/recipes.js',
      line: 35
    }
  })
})
// kubejsstudio custom: kubejsstudio:sapphire_block
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/sapphire_block', {
    type: 'kubejs:shapeless',
    group: 'emendatusenigmatica',
    result: { id: 'emendatusenigmatica:sapphire_block', count: 1 },
    ingredients: [
      { tag: 'c:gems/sapphire' },
      { tag: 'c:gems/sapphire' },
      { tag: 'c:gems/sapphire' },
      { tag: 'c:gems/sapphire' },
      { tag: 'c:gems/sapphire' },
      { tag: 'c:gems/sapphire' },
      { tag: 'c:gems/sapphire' },
      { tag: 'c:gems/sapphire' },
      { tag: 'c:gems/sapphire' }
    ],
    _kubejs_changed_marker: {
      source: 'server_scripts:kubejsstudio/recipes.js',
      line: 36
    }
  })
})
// kubejsstudio custom: kubejsstudio:topaz_block
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/topaz_block', {
    type: 'kubejs:shapeless',
    group: 'emendatusenigmatica',
    result: { id: 'emendatusenigmatica:topaz_block', count: 1 },
    ingredients: [
      { tag: 'c:gems/topaz' },
      { tag: 'c:gems/topaz' },
      { tag: 'c:gems/topaz' },
      { tag: 'c:gems/topaz' },
      { tag: 'c:gems/topaz' },
      { tag: 'c:gems/topaz' },
      { tag: 'c:gems/topaz' },
      { tag: 'c:gems/topaz' },
      { tag: 'c:gems/topaz' }
    ],
    _kubejs_changed_marker: {
      source: 'server_scripts:kubejsstudio/recipes.js',
      line: 42
    }
  })
})
// kubejsstudio custom: philosopherstone:leather_to_rabbit
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/leather_to_rabbit', {
    type: 'minecraft:crafting_shapeless',
    category: 'misc',
    ingredients: [
      { item: 'philosopherstone:philosophers_stone' },
      { item: 'totemic:buffalo_hide' }
    ],
    result: { id: 'minecraft:leather', count: 4 }
  })
})
// kubejsstudio custom: totemic:leather_from_hide
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/leather_from_hide', {
    type: 'minecraft:crafting_shapeless',
    category: 'misc',
    ingredients: [{ item: 'totemic:buffalo_hide' }],
    result: { id: 'firstworks:raw_hide', count: 4 }
  })
})
// kubejsstudio custom: decursio_companion:crucible_furnace_primitive
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/crucible_furnace_primitive', {
    type: 'primitive_crafting:primitive_crafting',
    category: 'misc',
    pattern: ['#A#', '#B#', '###'],
    key: {
      '#': { item: 'embers:caminite_brick' },
      A: { item: 'firstworks:crucible' },
      B: { item: 'emendatusenigmatica:charcoal_block' }
    },
    tool: { tag: 'c:hammers' },
    result: { id: 'firstworks:crucible_furnace' }
  })
})
// kubejsstudio custom: decursio_companion:wheel_unfired_amphora
ServerEvents.generateData('after_mods', event => {
    event.json(
      'decursio_companion:recipe/wheel_unfired_amphora',
      {
        "type": "firstworks:workshop_processing",
        "result": {"id":"ytech:unfired_amphora"},
        "ingredient": {"item":"minecraft:clay"},
        "station": "pottery_wheel",
        "input_count": 4,
        "work": 80
      }
    )
})
// kubejsstudio custom: decursio_companion:wheel_unfired_crucible
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/stone_anvil_copper_block', {
    type: 'firstworks:workshop_processing',
    station: 'stone_anvil',
    result: { id: 'emendatusenigmatica:copper_block' },
    ingredient: { tag: 'c:ingots/copper' },
    input_count: 18,
    required_temperature: 0,
    work: 3,
    forge: {
      actions: [
        'flatten',
        'flatten',
        'flatten',
        'flatten',
        'flatten',
        'draw',
        'draw'
      ],
      visual: { type: 'deformable', initial_profile: 'billet' }
    }
  })
})
// kubejsstudio custom: decursio_companion:stone_hammer
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/stone_hammer', {
    type: 'ytech:remaining_shaped_crafting',
    category: 'equipment',
    key: {
      T: { tag: 'c:cobblestones' },
      S: { item: 'minecraft:stick' }
    },
    pattern: [' T ', ' ST', 'S  '],
    result: { count: 1, id: 'ytech:stone_hammer' },
    _kubejs_changed_marker: { source: '', line: 0 }
  })
})
// kubejsstudio custom: decursio_companion:weave_canvas_from_straw
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/weave_canvas_from_straw', {
    type: 'firstworks:loom_weaving',
    ingredient: { tag: 'c:straws' },
    result: { id: 'farmersdelight:canvas' },
    input_count: 4,
    strokes: 4
  })
})
// kubejsstudio custom: decursio_companion:stone_anvil_copper_rod
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/stone_anvil_copper_rod', {
    type: 'firstworks:workshop_processing',
    station: 'stone_anvil',
    result: { id: 'emendatusenigmatica:copper_rod' },
    ingredient: { tag: 'c:ingots/copper', count: 1 },
    input_count: 2,
    work: 3,
    forge: {
      actions: [
        'flatten',
        'flatten',
        'flatten',
        'draw',
        'draw',
        'draw',
        'draw',
        'draw',
        'draw',
        'draw',
        'draw'
      ],
      visual: { type: 'deformable', initial_profile: 'billet' },
      minimum_temperature: 0
    },
    required_temperature: 0
  })
})
// kubejsstudio custom: kubejsstudio:stone_anvil_copper_gear
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/stone_anvil_copper_gear', {
    type: 'firstworks:workshop_processing',
    station: 'stone_anvil',
    ingredient: { tag: 'c:ingots/copper' },
    input_count: 8,
    result: { id: 'emendatusenigmatica:copper_gear', count: 1 },
    work: 3,
    required_temperature: 0,
    forge: {
      actions: ['flatten', 'flatten', 'flatten', 'flatten', 'draw'],
      visual: { type: 'deformable', initial_profile: 'billet' },
      minimum_temperature: 0
    }
  })
})
// kubejsstudio custom: kubejsstudio:stone_anvil_copper_plate
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/stone_anvil_copper_plate', {
    type: 'firstworks:workshop_processing',
    station: 'stone_anvil',
    ingredient: { tag: 'c:ingots/copper' },
    input_count: 4,
    result: { id: 'emendatusenigmatica:copper_plate', count: 1 },
    work: 3,
    required_temperature: 0,
    forge: {
      actions: [
        'flatten',
        'flatten',
        'flatten',
        'flatten',
        'flatten',
        'draw',
        'draw'
      ],
      visual: { type: 'deformable', initial_profile: 'billet' },
      minimum_temperature: 0
    }
  })
})
// kubejsstudio custom: decursio_companion:copper_shears
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/copper_shears', {
    type: 'kubejs:shaped',
    result: { id: 'ytech:copper_shears', count: 1 },
    pattern: [' # ', '# A', ' AA'],
    key: { A: { tag: 'c:ingots/copper' }, '#': { tag: 'c:plates/copper' } },
    _kubejs_changed_marker: {
      source: 'server_scripts:kubejsstudio/recipes.js',
      line: 158
    }
  })
})
// kubejsstudio custom: decursio_companion:bronze_shears
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/bronze_shears', {
    type: 'kubejs:shaped',
    result: { id: 'ytech:bronze_shears', count: 1 },
    pattern: [' # ', '# A', ' AA'],
    key: { A: { tag: 'c:ingots/bronze' }, '#': { tag: 'c:plates/bronze' } },
    _kubejs_changed_marker: {
      source: 'server_scripts:kubejsstudio/recipes.js',
      line: 158
    }
  })
})
// kubejsstudio custom: decursio_companion:charcoal_block_horse_press
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/charcoal_block_horse_press', {
    type: 'horsepowered:pressing',
    ingredient: { tag: 'c:charcoal' },
    inputCount: 9,
    result: { count: 1, id: 'emendatusenigmatica:charcoal_block' }
  })
})
// kubejsstudio custom: kubejsstudio:bulk/type_ytech_drying_f37d064b
ServerEvents.recipes(event => {
  event.remove({ type: 'ytech:drying' })
})
// kubejsstudio custom: decursio_companion:well_pulley
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/well_pulley', {
    type: 'ytech:workspace_crafting',
    key: {
      B: { tag: 'ytech:terracotta_bricks' },
      L: { tag: 'minecraft:logs' },
      P: { tag: 'minecraft:planks' },
      T: { tag: 'c:ropes' },
      V: { tag: 'ytech:aqueduct_valves' }
    },
    pattern: {
      bottom: ['BBB', 'BVB', 'BBB'],
      middle: ['   ', 'LTL', '   '],
      top: ['   ', 'LPL', '   ']
    },
    result: { count: 1, id: 'ytech:well_pulley' },
    tool: { tag: 'c:hammers' }
  })
})
// kubejsstudio custom: decursio_companion:rope_spinning
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/rope_spinning', {
    type: 'firstworks:spinning',
    ingredient: { tag: 'c:straws' },
    result: { id: 'farmersdelight:rope' },
    input_count: 8,
    duration: 90
  })
})
// kubejsstudio custom: decursio_companion:string_spinning_hemp
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/string_spinning_hemp', {
    type: 'firstworks:spinning',
    ingredient: { item: 'immersiveengineering:hemp_fiber' },
    result: { id: 'minecraft:string' },
    input_count: 4,
    duration: 60
  })
})
// kubejsstudio custom: decursio_companion:string_spinning_fleece
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/string_spinning_fleece', {
    type: 'firstworks:spinning',
    ingredient: { item: 'firstworks:raw_fleece' },
    result: { id: 'minecraft:string', count: 4 },
    input_count: 1,
    duration: 60
  })
})
// kubejsstudio custom: decursio_companion:weave_wool_from_string
ServerEvents.generateData('after_mods', event => {
  event.json('decursio:recipe/weave_wool_from_string', {
    type: 'firstworks:loom_weaving',
    ingredient: { tag: 'c:strings' },
    result: { id: 'minecraft:white_wool' },
    input_count: 16,
    strokes: 6
  })
})
// kubejsstudio custom: decursio_companion:red_bed
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/red_bed', {
    type: 'kubejs:shaped',
    result: { id: 'minecraft:red_bed', count: 1 },
    pattern: ['###', 'AAA'],
    key: {
      A: { tag: 'immersiveengineering:treated_wood' },
      '#': { tag: 'c:wools/red' }
    },
    _kubejs_changed_marker: {
      source: 'server_scripts:kubejsstudio/recipes.js',
      line: 462
    }
  })
})
// kubejsstudio custom: decursio_companion:gray_bed
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/gray_bed', {
    type: 'kubejs:shaped',
    result: { id: 'minecraft:gray_bed', count: 1 },
    pattern: ['###', 'AAA'],
    key: {
      A: { tag: 'immersiveengineering:treated_wood' },
      '#': { tag: 'c:wools/gray' }
    },
    _kubejs_changed_marker: {
      source: 'server_scripts:kubejsstudio/recipes.js',
      line: 462
    }
  })
})
// kubejsstudio custom: decursio_companion:yellow_bed
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/yellow_bed', {
    type: 'kubejs:shaped',
    result: { id: 'minecraft:yellow_bed', count: 1 },
    pattern: ['###', 'AAA'],
    key: {
      A: { tag: 'immersiveengineering:treated_wood' },
      '#': { tag: 'c:wools/yellow' }
    },
    _kubejs_changed_marker: {
      source: 'server_scripts:kubejsstudio/recipes.js',
      line: 462
    }
  })
})
// kubejsstudio custom: decursio_companion:orange_bed
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/orange_bed', {
    type: 'kubejs:shaped',
    result: { id: 'minecraft:orange_bed', count: 1 },
    pattern: ['###', 'AAA'],
    key: {
      A: { tag: 'immersiveengineering:treated_wood' },
      '#': { tag: 'c:wools/orange' }
    },
    _kubejs_changed_marker: {
      source: 'server_scripts:kubejsstudio/recipes.js',
      line: 462
    }
  })
})
// kubejsstudio custom: decursio_companion:light_gray_bed
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/light_gray_bed', {
    type: 'kubejs:shaped',
    result: { id: 'minecraft:light_gray_bed', count: 1 },
    pattern: ['###', 'AAA'],
    key: {
      A: { tag: 'immersiveengineering:treated_wood' },
      '#': { tag: 'c:wools/light_gray' }
    },
    _kubejs_changed_marker: {
      source: 'server_scripts:kubejsstudio/recipes.js',
      line: 462
    }
  })
})
// kubejsstudio custom: decursio_companion:light_blue_bed
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/light_blue_bed', {
    type: 'kubejs:shaped',
    result: { id: 'minecraft:light_blue_bed', count: 1 },
    pattern: ['###', 'AAA'],
    key: {
      A: { tag: 'immersiveengineering:treated_wood' },
      '#': { tag: 'c:wools/light_blue' }
    },
    _kubejs_changed_marker: {
      source: 'server_scripts:kubejsstudio/recipes.js',
      line: 462
    }
  })
})
// kubejsstudio custom: decursio_companion:green_bed
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/green_bed', {
    type: 'kubejs:shaped',
    result: { id: 'minecraft:green_bed', count: 1 },
    pattern: ['###', 'AAA'],
    key: {
      A: { tag: 'immersiveengineering:treated_wood' },
      '#': { tag: 'c:wools/green' }
    },
    _kubejs_changed_marker: {
      source: 'server_scripts:kubejsstudio/recipes.js',
      line: 462
    }
  })
})
// kubejsstudio custom: decursio_companion:lime_bed
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/lime_bed', {
    type: 'kubejs:shaped',
    result: { id: 'minecraft:lime_bed', count: 1 },
    pattern: ['###', 'AAA'],
    key: {
      A: { tag: 'immersiveengineering:treated_wood' },
      '#': { tag: 'c:wools/lime' }
    },
    _kubejs_changed_marker: {
      source: 'server_scripts:kubejsstudio/recipes.js',
      line: 462
    }
  })
})
// kubejsstudio custom: decursio_companion:purple_bed
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/purple_bed', {
    type: 'kubejs:shaped',
    result: { id: 'minecraft:purple_bed', count: 1 },
    pattern: ['###', 'AAA'],
    key: {
      A: { tag: 'immersiveengineering:treated_wood' },
      '#': { tag: 'c:wools/purple' }
    },
    _kubejs_changed_marker: {
      source: 'server_scripts:kubejsstudio/recipes.js',
      line: 462
    }
  })
})
// kubejsstudio custom: decursio_companion:magenta_bed
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/magenta_bed', {
    type: 'kubejs:shaped',
    result: { id: 'minecraft:magenta_bed', count: 1 },
    pattern: ['###', 'AAA'],
    key: {
      A: { tag: 'immersiveengineering:treated_wood' },
      '#': { tag: 'c:wools/magenta' }
    },
    _kubejs_changed_marker: {
      source: 'server_scripts:kubejsstudio/recipes.js',
      line: 462
    }
  })
})
// kubejsstudio custom: decursio_companion:pink_bed
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/pink_bed', {
    type: 'kubejs:shaped',
    result: { id: 'minecraft:pink_bed', count: 1 },
    pattern: ['###', 'AAA'],
    key: {
      A: { tag: 'immersiveengineering:treated_wood' },
      '#': { tag: 'c:wools/pink' }
    },
    _kubejs_changed_marker: {
      source: 'server_scripts:kubejsstudio/recipes.js',
      line: 462
    }
  })
})
// kubejsstudio custom: decursio_companion:cyan_bed
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/cyan_bed', {
    type: 'kubejs:shaped',
    result: { id: 'minecraft:cyan_bed', count: 1 },
    pattern: ['###', 'AAA'],
    key: {
      A: { tag: 'immersiveengineering:treated_wood' },
      '#': { tag: 'c:wools/cyan' }
    },
    _kubejs_changed_marker: {
      source: 'server_scripts:kubejsstudio/recipes.js',
      line: 462
    }
  })
})
// kubejsstudio custom: decursio_companion:brown_bed
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/brown_bed', {
    type: 'kubejs:shaped',
    result: { id: 'minecraft:brown_bed', count: 1 },
    pattern: ['###', 'AAA'],
    key: {
      A: { tag: 'immersiveengineering:treated_wood' },
      '#': { tag: 'c:wools/brown' }
    },
    _kubejs_changed_marker: {
      source: 'server_scripts:kubejsstudio/recipes.js',
      line: 462
    }
  })
})
// kubejsstudio custom: decursio_companion:hand_spindle
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/hand_spindle', {
    type: 'kubejs:shaped',
    result: { id: 'firstworks:hand_spindle', count: 1 },
    pattern: [' B ', 'CAC', ' B '],
    key: {
      A: { tag: 'minecraft:stone_slabs' },
      B: { tag: 'c:rods/wooden' },
      C: { tag: 'c:string' }
    },
    _kubejs_changed_marker: {
      source: 'server_scripts:kubejsstudio/kubejsstudio.js',
      line: 1127
    }
  })
})
// kubejsstudio custom: decursio_companion:copper_pickaxe
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/copper_pickaxe', {
    type: 'kubejs:shaped',
    result: { id: 'ytech:copper_pickaxe', count: 1 },
    pattern: ['#', 'A'],
    key: {
      A: { tag: 'c:rods/wooden' },
      '#': { item: 'ytech:copper_pickaxe_head_part' }
    },
    _kubejs_changed_marker: {
      source: 'server_scripts:kubejsstudio/recipes.js',
      line: 464
    }
  })
})
// kubejsstudio custom: decursio_companion:copper_pickaxe_primitive_crafting
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/copper_pickaxe_primitive_crafting', {
    type: 'primitive_crafting:primitive_crafting',
    pattern: ['A', 'B'],
    key: {
      A: { item: 'ytech:copper_pickaxe_head_part' },
      B: { tag: 'c:rods/wooden' }
    },
    tool: { tag: 'c:hammers' },
    result: { count: 1, id: 'ytech:copper_pickaxe' }
  })
})

// kubejsstudio custom: decursio_companion:bronze_pickaxe
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/bronze_pickaxe', {
    type: 'kubejs:shaped',
    result: { id: 'ytech:bronze_pickaxe', count: 1 },
    pattern: ['#', 'A'],
    key: {
      A: { tag: 'c:rods/wooden' },
      '#': { item: 'ytech:bronze_pickaxe_head_part' }
    },
    _kubejs_changed_marker: {
      source: 'server_scripts:kubejsstudio/recipes.js',
      line: 466
    }
  })
})
// kubejsstudio custom: decursio_companion:bronze_pickaxe_primitive_crafting
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/bronze_pickaxe_primitive_crafting', {
    type: 'primitive_crafting:primitive_crafting',
    pattern: ['A', 'B'],
    key: {
      A: { item: 'ytech:bronze_pickaxe_head_part' },
      B: { tag: 'c:rods/wooden' }
    },
    tool: { tag: 'c:hammers' },
    result: { count: 1, id: 'ytech:bronze_pickaxe' }
  })
})
// kubejsstudio custom: decursio_companion:iron_pickaxe
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/iron_pickaxe', {
    type: 'kubejs:shaped',
    result: { id: 'minecraft:iron_pickaxe', count: 1 },
    pattern: ['###', ' A ', ' A '],
    key: { A: { tag: 'c:rods/wooden' }, '#': { tag: 'c:ingots/iron' } },
    _kubejs_changed_marker: {
      source: 'server_scripts:kubejsstudio/recipes.js',
      line: 467
    }
  })
})
// kubejsstudio custom: decursio:primitive_crafting_table_from_workspace
ServerEvents.generateData('after_mods', event => {
  event.json('decursio:recipe/primitive_crafting_table_from_workspace', {
    type: 'ytech:workspace_crafting',
    key: {
      A: { tag: 'c:cobblestones' },
      B: { tag: 'c:straws' },
      C: { item: 'firstworks:raw_hide' }
    },
    pattern: {
      bottom: ['AAA', 'AAA', 'AAA'],
      middle: ['AAA', 'AAA', 'AAA'],
      top: ['BBB', 'BCB', 'BBB']
    },
    result: { count: 1, id: 'primitive_crafting:primitive_table' },
    tool: { tag: 'c:knives' }
  })
})
// kubejsstudio custom: decursio_companion:primitive_crafting/tree_stump
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/primitive_crafting/tree_stump', {
    type: 'primitive_crafting:primitive_crafting',
    pattern: ['AAA', 'AAA', 'BBB'],
    key: { A: { tag: 'minecraft:logs' }, B: { tag: 'c:cobblestones' } },
    tool: { tag: 'c:knives' },
    result: { id: 'ytech:tree_stump' }
  })
})
// kubejsstudio custom: decursio_companion:brick_dust
ServerEvents.recipes(event => {
  event
    .shapeless('modern_industrialization:brick_dust', [
      '#c:hammers',
      'minecraft:brick'
    ])
    .damageIngredient('#c:hammers', 1)
    .id('decursio_companion:brick_dust')
})
// kubejsstudio custom: decursio_companion:primitive_crafting_table
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/primitive_crafting_table', {
    type: 'kubejs:shaped',
    result: { id: 'primitive_crafting:primitive_table', count: 1 },
    pattern: ['##', 'AA', 'AA'],
    key: {
      A: { tag: 'c:cobblestones' },
      '#': { item: 'firstworks:raw_hide' }
    },
    _kubejs_changed_marker: {
      source: 'server_scripts:kubejsstudio/recipes.js',
      line: 83
    }
  })
})
// kubejsstudio custom: decursio_companion:wooden_box
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/wooden_box', {
    type: 'kubejs:shaped',
    result: { id: 'ytech:wooden_box', count: 1 },
    pattern: ['A A', 'BBB'],
    key: {
      A: { tag: 'minecraft:wooden_slabs' },
      B: { tag: 'minecraft:planks' }
    },
    _kubejs_changed_marker: {
      source: 'server_scripts:kubejsstudio/recipes.js',
      line: 191
    }
  })
})
// kubejsstudio custom: kubejsstudio:bulk/type_eternal_starlight_drying_79e031b8
ServerEvents.recipes(event => {
  event.remove({ type: 'eternal_starlight:drying' })
})
// kubejsstudio custom: kubejsstudio:bulk/type_twilightforest_drying_ecfbc53b
ServerEvents.recipes(event => {
  event.remove({ type: 'twilightforest:drying' })
})
// kubejsstudio custom: kubejsstudio:bulk/type_horsepowered_grinding_6f7175f8
ServerEvents.recipes(event => {
  event.remove({ type: 'horsepowered:grinding' })
})
// kubejsstudio custom: kubejsstudio:bulk/type_horsepowered_crushing_e4af30f1
ServerEvents.recipes(event => {
  event.remove({ type: 'horsepowered:crushing' })
})
// kubejsstudio custom: kubejsstudio:bulk/type_horsepowered_chopping_c94d2922
ServerEvents.recipes(event => {
  event.remove({ type: 'horsepowered:chopping' })
})
// kubejsstudio custom: decursio_companion:pebble
ServerEvents.recipes(event => {
  event
    .shapeless('ytech:pebble', ['#c:gravels', '#minecraft:shovels'])
    .damageIngredient('#minecraft:shovels', 1)
    .id('decursio_companion:pebble')
})
// kubejsstudio custom: decursio_companion:copper_block_horse_press
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/copper_block_horse_press', {
    type: 'horsepowered:pressing',
    ingredient: { tag: 'c:ingots/copper' },
    inputCount: 9,
    result: { count: 1, id: 'emendatusenigmatica:copper_block' }
  })
})
// kubejsstudio custom: decursio_companion:copper_ingot_from_nugget
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/copper_ingot_from_nugget', {
    type: 'firstworks:workshop_processing',
    result: { id: 'minecraft:copper_ingot' },
    ingredient: { tag: 'c:nuggets/copper' },
    station: 'crucible_furnace',
    input_count: 18,
    work: 160,
    priority: 1,
    required_temperature: 0
  })
})
// kubejsstudio custom: decursio_companion:bronze_ingot_from_raw_ore
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/bronze_ingot_from_raw_ore', {
    type: 'firstworks:workshop_processing',
    result: { id: 'emendatusenigmatica:bronze_ingot' },
    ingredient: { tag: 'c:raw_materials/copper' },
    catalyst: { tag: 'c:raw_materials/tin' },
    station: 'crucible_furnace',
    input_count: 3,
    catalyst_count: 1,
    consume_catalyst: true,
    work: 320,
    priority: 2,
    required_temperature: 0
  })
})
// kubejsstudio custom: decursio_companion:copper_ingot_from_raw_ore
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/copper_ingot_from_raw_ore', {
    type: 'firstworks:workshop_processing',
    result: { id: 'minecraft:copper_ingot' },
    ingredient: { tag: 'c:raw_materials/copper' },
    station: 'crucible_furnace',
    input_count: 4,
    work: 160,
    priority: 1,
    required_temperature: 0
  })
})
// kubejsstudio custom: emendatusenigmatica:gear/from_wood/wood
ServerEvents.generateData('after_mods', event => {
  event.json('emendatusenigmatica:recipe/gear/from_wood/wood', {
    type: 'kubejs:shaped',
    group: 'emendatusenigmatica',
    result: { id: 'emendatusenigmatica:wood_gear', count: 1 },
    pattern: [' # ', '# #', ' # '],
    key: { '#': { tag: 'c:rods/wooden' } },
    _kubejs_changed_marker: {
      source: 'server_scripts:kubejsstudio/recipes.js',
      line: 514
    }
  })
})
// kubejsstudio custom: decursio_companion:copper_block_from_ingots
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/copper_block_from_ingots', {
    type: 'firstworks:workshop_processing',
    station: 'stone_anvil',
    result: { id: 'emendatusenigmatica:copper_block' },
    ingredient: { tag: 'c:ingots/copper' },
    input_count: 9,
    work: 3,
    required_temperature: 0,
    forge: {
      actions: ['draw', 'flatten', 'draw', 'flatten', 'draw', 'flatten'],
      visual: { type: 'deformable', initial_profile: 'billet' },
      minimum_temperature: 0
    }
  })
})
// kubejsstudio custom: decursio_companion:quern_wheat_flour
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/quern_wheat_flour', {
    type: 'firstworks:quern_grinding',
    result: { id: 'firstworks:flour', count: 1 },
    ingredient: { tag: 'c:crops/wheat' },
    input_count: 2,
    work: 60
  })
})
// kubejsstudio custom: decursio_companion:redstone_dust_from_cinnabar_quern
ServerEvents.generateData('after_mods', event => {
    event.json(
      'decursio_companion:recipe/redstone_dust_from_cinnabar_quern',
      {
        "type": "firstworks:quern_grinding",
        "result": {"id":"minecraft:redstone","count":4},
        "ingredient": {"tag":"c:raw_materials/cinnabar"},
        "input_count": 1,
        "work": 40
      }
    )
})
// kubejsstudio custom: decursio_companion:bone_meal_from_quern
ServerEvents.generateData('after_mods', event => {
    event.json(
      'decursio_companion:recipe/bone_meal_from_quern',
      {
        "type": "firstworks:quern_grinding",
        "result": {"id":"minecraft:bone_meal","count":3},
        "ingredient": [
          {"item":"cataclysm:koboleton_bone"},
          {"item":"born_in_chaos_v1:fused_bone"},
          {"item":"bhc:wither_bone"},
          {"item":"undergarden:brute_tusk"},
          {"item":"minecraft:bone"},
          {"item":"born_in_chaos_v1:shattered_skull"},
          {"item":"born_in_chaos_v1:nightmare_stalker_skull"}
        ],
        "input_count": 1,
        "work": 60
      }
    )
})
// kubejsstudio custom: decursio_companion:brick_blasting
ServerEvents.generateData('after_mods', event => {
    event.json(
      'decursio_companion:recipe/brick_blasting',
      {
        "type": "minecraft:blasting",
        "category": "misc",
        "ingredient": {"item":"firstworks:unfired_clay_brick"},
        "result": {"id":"minecraft:brick"},
        "experience": 0.3,
        "cookingtime": 100
      }
    )
})
// kubejsstudio custom: decursio_companion:wheel_unfired_clay_brick
ServerEvents.generateData('after_mods', event => {
    event.json(
      'decursio_companion:recipe/wheel_unfired_clay_brick',
      {
        "type": "firstworks:workshop_processing",
        "result": {"id":"firstworks:unfired_clay_brick"},
        "ingredient": {"item":"minecraft:clay_ball"},
        "station": "pottery_wheel",
        "input_count": 4,
        "work": 40
      }
    )
})
// kubejsstudio custom: decursio_companion:wheel_unfired_caminite_brick
ServerEvents.generateData('after_mods', event => {
    event.json(
      'decursio_companion:recipe/wheel_unfired_caminite_brick',
      {
        "type": "firstworks:workshop_processing",
        "result": {"id":"embers:unfired_caminite_brick"},
        "ingredient": {"item":"embers:caminite_blend"},
        "station": "pottery_wheel",
        "input_count": 4,
        "work": 40
      }
    )
})
// kubejsstudio custom: decursio_companion:unfired_clay_brick
ServerEvents.generateData('after_mods', event => {
    event.json(
      'decursio_companion:recipe/unfired_clay_brick',
      {
        "type": "kubejs:shapeless",
        "result": {"id":"firstworks:unfired_clay_brick","count":2},
        "ingredients": [
          {"item":"minecraft:clay_ball"},
          {"item":"minecraft:clay_ball"}
        ],
        "_kubejs_changed_marker": {
          "source": "server_scripts:kubejsstudio/recipes.js",
          "line": 485
        }
      }
    )
})
// kubejsstudio custom: decursio_companion:mortar_from_barrel
ServerEvents.generateData('after_mods', event => {
    event.json(
      'decursio_companion:recipe/mortar_from_barrel',
      {
        "type": "firstworks:barrel_processing",
        "ingredient": {"tag":"c:sands"},
        "result": {"id":"firstworks:mortar","count":4},
        "fluid": "minecraft:water",
        "fluid_amount": 250,
        "input_count": 2,
        "duration": 1200,
        "sealed": true
      }
    )
})
// kubejsstudio custom: decursio_companion:dough_from_barrel
ServerEvents.generateData('after_mods', event => {
    event.json(
      'decursio_companion:recipe/dough_from_barrel',
      {
        "type": "firstworks:barrel_processing",
        "ingredient": {"tag":"c:flours/wheat"},
        "result": {"id":"farmersdelight:wheat_dough","count":1},
        "fluid": "minecraft:water",
        "fluid_amount": 250,
        "input_count": 1,
        "duration": 20,
        "sealed": false
      }
    )
})
// kubejsstudio custom: decursio:wheel_unfired_bucket
ServerEvents.generateData('after_mods', event => {
    event.json(
      'decursio:recipe/wheel_unfired_bucket',
      {
        "type": "firstworks:workshop_processing",
        "result": {"id":"firstworks:unfired_clay_bucket"},
        "ingredient": {"item":"minecraft:clay"},
        "station": "pottery_wheel",
        "input_count": 1,
        "work": 80
      }
    )
})
// kubejsstudio custom: decursio_companion:fire_clay_bucket_from_smelting
ServerEvents.generateData('after_mods', event => {
    event.json(
      'decursio_companion:recipe/fire_clay_bucket_from_smelting',
      {
        "type": "minecraft:smelting",
        "category": "misc",
        "ingredient": {"item":"firstworks:unfired_clay_bucket"},
        "result": {"id":"firstworks:clay_bucket"},
        "experience": 0.1,
        "cookingtime": 200
      }
    )
})
// kubejsstudio custom: decursio:wheel_unfired_crucible
ServerEvents.generateData('after_mods', event => {
    event.json(
      'decursio:recipe/wheel_unfired_crucible',
      {
        "type": "firstworks:workshop_processing",
        "result": {"id":"firstworks:unfired_crucible"},
        "ingredient": {"item":"embers:raw_caminite_block"},
        "station": "pottery_wheel",
        "input_count": 4,
        "work": 80
      }
    )
})
// kubejsstudio custom: decursio_companion:horsepowered_press
ServerEvents.generateData('after_mods', event => {
    event.json(
      'decursio_companion:recipe/horsepowered_press',
      {
        "type": "kubejs:shaped",
        "result": {"id":"horsepowered:press","count":1},
        "pattern": ["###","ABA","CCC"],
        "key": {
          "A": {"item":"emendatusenigmatica:wood_gear"},
          "B": {"tag":"minecraft:logs"},
          "#": {"tag":"c:fences/wooden"},
          "C": {"tag":"minecraft:planks"}
        }
      }
    )
})
// kubejsstudio custom: decursio_companion:wooden_hopper_from_box
ServerEvents.generateData('after_mods', event => {
    event.json(
      'decursio_companion:recipe/wooden_hopper_from_box',
      {
        "type": "minecraft:crafting_shaped",
        "category": "redstone",
        "pattern": ["# #","#A#"," # "],
        "key": {
          "#": {"tag":"minecraft:planks"},
          "A": {"tag":"ytech:wooden_boxes"}
        },
        "result": {"id":"horsepowered:wooden_hopper","count":1}
      }
    )
})
// kubejsstudio custom: decursio_companion:wooden_hopper_from_chest
ServerEvents.generateData('after_mods', event => {
    event.json(
      'decursio_companion:recipe/wooden_hopper_from_chest',
      {
        "type": "minecraft:crafting_shaped",
        "category": "redstone",
        "pattern": ["# #","#A#"," # "],
        "key": {
          "#": {"tag":"minecraft:planks"},
          "A": {"tag":"c:chests/wooden"}
        },
        "result": {"id":"horsepowered:wooden_hopper","count":1}
      }
    )
})
