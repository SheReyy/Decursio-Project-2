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
// kubejsstudio custom: totemic:leather_from_hide
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/leather_from_hide', {
    type: 'minecraft:crafting_shapeless',
    category: 'misc',
    ingredients: [{ item: 'totemic:buffalo_hide' }],
    result: { id: 'firstworks:raw_hide', count: 4 }
  })
})
// kubejsstudio custom: decursio_companion:wheel_unfired_amphora
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/wheel_unfired_amphora', {
    type: 'firstworks:workshop_processing',
    result: { id: 'ytech:unfired_amphora' },
    ingredient: { item: 'minecraft:clay' },
    station: 'pottery_wheel',
    input_count: 4,
    work: 80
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
// kubejsstudio custom: decursio_companion:charcoal_block_horse_press
ServerEvents.generateData('after_mods', event => {
    event.json(
      'decursio_companion:recipe/charcoal_block_horse_press',
      {
        "type": "horsepowered:pressing",
        "ingredient": {"item":"minecraft:charcoal"},
        "inputCount": 9,
        "result": {"count":1,"id":"emendatusenigmatica:charcoal_block"}
      }
    )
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
  event.json(
    'decursio_companion:recipe/primitive_crafting_table_from_workspace',
    {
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
    }
  )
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
  event.remove({
    type: 'horsepowered:grinding',
    not: { mod: 'decursio_companion' }
  })
})
// kubejsstudio custom: kubejsstudio:bulk/type_horsepowered_crushing_e4af30f1
ServerEvents.recipes(event => {
  event.remove({ type: 'horsepowered:crushing' })
})
// kubejsstudio custom: kubejsstudio:bulk/type_horsepowered_chopping_c94d2922
ServerEvents.recipes(event => {
  event.remove({
    type: 'horsepowered:chopping',
    not: { mod: 'decursio_companion' }
  })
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
// kubejsstudio custom: decursio_companion:quern_rice
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/quern_rice', {
    type: 'firstworks:quern_grinding',
    result: { id: 'farmersdelight:rice', count: 1 },
    ingredient: { item: 'farmersdelight:rice_panicle' },
    input_count: 1,
    work: 50
  })
})
// kubejsstudio custom: decursio_companion:bone_meal_from_quern
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/bone_meal_from_quern', {
    type: 'firstworks:quern_grinding',
    result: { id: 'minecraft:bone_meal', count: 3 },
    ingredient: [
      { item: 'cataclysm:koboleton_bone' },
      { item: 'born_in_chaos_v1:fused_bone' },
      { item: 'bhc:wither_bone' },
      { item: 'undergarden:brute_tusk' },
      { item: 'minecraft:bone' },
      { item: 'born_in_chaos_v1:shattered_skull' },
      { item: 'born_in_chaos_v1:nightmare_stalker_skull' }
    ],
    input_count: 1,
    work: 60
  })
})
// kubejsstudio custom: decursio_companion:brick_blasting
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/brick_blasting', {
    type: 'minecraft:blasting',
    category: 'misc',
    ingredient: { item: 'firstworks:unfired_clay_brick' },
    result: { id: 'minecraft:brick' },
    experience: 0.3,
    cookingtime: 100
  })
})
// kubejsstudio custom: decursio_companion:wheel_unfired_clay_brick
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/wheel_unfired_clay_brick', {
    type: 'firstworks:workshop_processing',
    result: { id: 'firstworks:unfired_clay_brick' },
    ingredient: { item: 'minecraft:clay_ball' },
    station: 'pottery_wheel',
    input_count: 4,
    work: 40
  })
})
// kubejsstudio custom: decursio_companion:wheel_unfired_caminite_brick
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/wheel_unfired_caminite_brick', {
    type: 'firstworks:workshop_processing',
    result: { id: 'embers:unfired_caminite_brick' },
    ingredient: { item: 'embers:caminite_blend' },
    station: 'pottery_wheel',
    input_count: 4,
    work: 40
  })
})
// kubejsstudio custom: decursio_companion:unfired_clay_brick
ServerEvents.generateData('after_mods', event => {
  event.json(
    'decursio_companion:recipe/unfired_clay_brick',
    {
      "type": "kubejs:shapeless",
      "result": { "id": "firstworks:unfired_clay_brick", "count": 2 },
      "ingredients": [
        { "item": "minecraft:clay_ball" },
        { "item": "minecraft:clay_ball" }
      ],
      "_kubejs_changed_marker": {
        "source": "server_scripts:kubejsstudio/recipes.js",
        "line": 745
      }
    }
  )
})
// kubejsstudio custom: decursio_companion:mortar_from_barrel
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/mortar_from_barrel', {
    type: 'firstworks:barrel_processing',
    ingredient: { tag: 'c:sands' },
    result: { id: 'firstworks:mortar', count: 4 },
    fluid: 'minecraft:water',
    fluid_amount: 250,
    input_count: 2,
    duration: 1200,
    sealed: true
  })
})
// kubejsstudio custom: decursio_companion:dough_from_barrel
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/dough_from_barrel', {
    type: 'firstworks:barrel_processing',
    ingredient: { tag: 'c:flours/wheat' },
    result: { id: 'farmersdelight:wheat_dough', count: 1 },
    fluid: 'minecraft:water',
    fluid_amount: 250,
    input_count: 1,
    duration: 20,
    sealed: false
  })
})
// kubejsstudio custom: decursio:wheel_unfired_bucket
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/wheel_unfired_bucket', {
    type: 'firstworks:workshop_processing',
    result: { id: 'firstworks:unfired_clay_bucket' },
    ingredient: { item: 'minecraft:clay' },
    station: 'pottery_wheel',
    input_count: 1,
    work: 80
  })
})
// kubejsstudio custom: decursio_companion:fire_clay_bucket_from_smelting
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/fire_clay_bucket_from_smelting', {
    type: 'minecraft:smelting',
    category: 'misc',
    ingredient: { item: 'firstworks:unfired_clay_bucket' },
    result: { id: 'firstworks:clay_bucket' },
    experience: 0.1,
    cookingtime: 200
  })
})
// kubejsstudio custom: decursio_companion:horsepowered_press
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/horsepowered_press', {
    type: 'kubejs:shaped',
    result: { id: 'horsepowered:press', count: 1 },
    pattern: ['###', 'ABA', 'CCC'],
    key: {
      A: { item: 'emendatusenigmatica:wood_gear' },
      B: { tag: 'minecraft:logs' },
      '#': { tag: 'c:fences/wooden' },
      C: { tag: 'minecraft:planks' }
    }
  })
})
// kubejsstudio custom: decursio_companion:wooden_hopper_from_box
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/wooden_hopper_from_box', {
    type: 'minecraft:crafting_shaped',
    category: 'redstone',
    pattern: ['# #', '#A#', ' # '],
    key: {
      '#': { tag: 'minecraft:planks' },
      A: { tag: 'ytech:wooden_boxes' }
    },
    result: { id: 'horsepowered:wooden_hopper', count: 1 }
  })
})
// kubejsstudio custom: decursio_companion:wooden_hopper_from_chest
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/wooden_hopper_from_chest', {
    type: 'minecraft:crafting_shaped',
    category: 'redstone',
    pattern: ['# #', '#A#', ' # '],
    key: {
      '#': { tag: 'minecraft:planks' },
      A: { tag: 'c:chests/wooden' }
    },
    result: { id: 'horsepowered:wooden_hopper', count: 1 }
  })
})
// kubejsstudio custom: decursio:mixing/molten_dawnstone
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/mixing/molten_dawnstone', {
    type: 'embers:mixing',
    inputs: [
      { amount: 2, tag: 'c:molten_copper' },
      { amount: 2, tag: 'c:molten_gold' },
      { amount: 2, tag: 'c:molten_tin' }
    ],
    output: { amount: 6, tag: 'c:molten_dawnstone' }
  })
})
// kubejsstudio custom: decursio:kiln/brick
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/kiln/brick', {
    type: 'mazusfurnaces:kiln',
    category: 'misc',
    ingredient: { item: 'firstworks:unfired_clay_brick' },
    result: { id: 'minecraft:brick' },
    experience: 0.3,
    cookingtime: 300,
    min_temperature: 600
  })
})
// kubejsstudio custom: decursio:weave_wool_from_string
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/weave_wool_from_string', {
    type: 'firstworks:loom_weaving',
    ingredient: { tag: 'c:strings' },
    result: { id: 'minecraft:white_wool' },
    input_count: 16,
    strokes: 6
  })
})
// kubejsstudio custom: decursio_companion:kiln/caminite_brick
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/kiln/caminite_brick', {
    type: 'mazusfurnaces:kiln',
    category: 'misc',
    ingredient: { item: 'embers:unfired_caminite_brick' },
    result: { id: 'embers:caminite_brick' },
    experience: 0.3,
    cookingtime: 300,
    min_temperature: 1050
  })
})
// kubejsstudio custom: decursio_companion:bronze_sword_primitive
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/bronze_sword_primitive', {
    type: 'kubejs:shaped',
    result: { id: 'minecraft:golden_sword', count: 1 },
    pattern: ['B', 'A'],
    key: {
      A: { tag: 'c:rods/wooden' },
      B: { item: 'overgeared:golden_sword_blade' }
    },
    _kubejs_changed_marker: {
      source: 'server_scripts:kubejsstudio/recipes.js',
      line: 582
    }
  })
})
// kubejsstudio custom: kubejsstudio:bulk/type_mazusfurnaces_nether_forge_add3f8a4
ServerEvents.recipes(event => {
  event.remove({ type: 'mazusfurnaces:nether_forge' })
})
// kubejsstudio custom: decursio_companion:bloomery
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/caminite_kiln', {
    type: 'kubejs:shaped',
    result: { id: 'mazusfurnaces:bloomery', count: 1 },
    pattern: ['###', '#A#', 'BBB'],
    key: {
      A: { item: 'firstworks:crucible' },
      B: { item: 'embers:caminite_bricks' },
      '#': { item: 'minecraft:mud_bricks' }
    },
    _kubejs_changed_marker: {
      source: 'server_scripts:kubejsstudio/recipes.js',
      line: 564
    }
  })
})
// kubejsstudio custom: decursio_companion:bellows
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/bellows', {
    type: 'kubejs:shaped',
    result: { id: 'firstworks:bellows', count: 1 },
    pattern: ['###', 'AAA', '###'],
    key: {
      A: { tag: 'c:leathers' },
      '#': { tag: 'minecraft:planks' }
    },
    _kubejs_changed_marker: {
      source: 'server_scripts:kubejsstudio/recipes.js',
      line: 638
    }
  })
})
// kubejsstudio custom: decursio_companion:drying/rotten_flesh_to_leather
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/drying/rotten_flesh_to_leather', {
    type: 'horsepowered:drying',
    ingredient: { item: 'minecraft:rotten_flesh' },
    result: { count: 1, id: 'minecraft:leather' },
    time: 24000
  })
})
// kubejsstudio custom: decursio_companion:drying/wet_sponge_to_sponge
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/drying/wet_sponge_to_sponge', {
    type: 'horsepowered:drying',
    ingredient: { item: 'minecraft:wet_sponge' },
    result: { count: 1, id: 'minecraft:sponge' },
    time: 6000
  })
})
// kubejsstudio custom: decursio_companion:drying/mud_to_dirt
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/drying/mud_to_dirt', {
    type: 'horsepowered:drying',
    ingredient: { item: 'minecraft:mud' },
    result: { count: 1, id: 'minecraft:dirt' },
    time: 6000
  })
})
// kubejsstudio custom: decursio_companion:drying/kelp_to_dried_kelp
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/drying/kelp_to_dried_kelp', {
    type: 'horsepowered:drying',
    ingredient: { item: 'minecraft:kelp' },
    result: { count: 1, id: 'minecraft:dried_kelp' },
    time: 3000
  })
})
// kubejsstudio custom: decursio_companion:drying/beef_to_dried_beef
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/drying/beef_to_dried_beef', {
    type: 'horsepowered:drying',
    ingredient: { item: 'minecraft:beef' },
    result: { count: 1, id: 'ytech:dried_beef' },
    time: 500
  })
})
// kubejsstudio custom: decursio_companion:drying/chicken_to_dry_chicken
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/drying/chicken_to_dry_chicken', {
    type: 'horsepowered:drying',
    ingredient: { item: 'minecraft:chicken' },
    result: { count: 1, id: 'ytech:dried_chicken' },
    time: 500
  })
})
// kubejsstudio custom: decursio_companion:drying/cod_to_dried_cod
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/drying/cod_to_dried_cod', {
    type: 'horsepowered:drying',
    ingredient: { item: 'minecraft:cod' },
    result: { count: 1, id: 'ytech:dried_cod' },
    time: 500
  })
})
// kubejsstudio custom: decursio_companion:drying/mutton_to_dried_mutton
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/drying/mutton_to_dried_mutton', {
    type: 'horsepowered:drying',
    ingredient: { item: 'minecraft:mutton' },
    result: { count: 1, id: 'ytech:dried_mutton' },
    time: 500
  })
})
// kubejsstudio custom: decursio_companion:drying/porkchop_to_dried_porkchop
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/drying/porkchop_to_dried_porkchop', {
    type: 'horsepowered:drying',
    ingredient: { item: 'minecraft:porkchop' },
    result: { count: 1, id: 'ytech:dried_porkchop' },
    time: 500
  })
})
// kubejsstudio custom: decursio_companion:drying/rabbit_to_dried_rabbit
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/drying/rabbit_to_dried_rabbit', {
    type: 'horsepowered:drying',
    ingredient: { item: 'minecraft:rabbit' },
    result: { count: 1, id: 'ytech:dried_rabbit' },
    time: 500
  })
})
// kubejsstudio custom: decursio_companion:drying/salmon_to_dried_salmon
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/drying/salmon_to_dried_salmon', {
    type: 'horsepowered:drying',
    ingredient: { item: 'minecraft:salmon' },
    result: { count: 1, id: 'ytech:dried_salmon' },
    time: 500
  })
})
// kubejsstudio custom: decursio_companion:dwarven_bloomery/iron_with_coal
ServerEvents.generateData('after_mods', event => {
  event.json(
    'decursio_companion:recipe/dwarven_bloomery/iron_with_ember_grit',
    {
      "type": "mazusfurnaces:iron_furnace",
      "ingredients": [
        {
          "ingredient": [
            { "tag": "c:raw_materials/iron" },
            { "tag": "c:ores/iron" },
            { "tag": "c:ores/iron" }
          ],
          "count": 1
        }
      ],
      "fuel": [{ "item": "embers:ember_grit" }],
      "result": { "id": "ytech:iron_bloom", "count": 1 },
      "byproduct": { "id": "mazusfurnaces:sulfur_slag", "count": 2 },
      "experience": 2.1,
      "cookingtime": 1200,
      "min_temperature": 1450
    }
  )
})
// kubejsstudio custom: decursio_companion:iron_ingot_from_bloom
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/iron_ingot_from_bloom', {
    type: 'overgeared:forging',
    hammering: 4,
    has_quality: false,
    key: { A: { item: 'ytech:iron_bloom' } },
    need_quenching: false,
    pattern: ['A'],
    result: { count: 1, id: 'minecraft:iron_ingot' },
    show_notification: false,
    tier: 'iron'
  })
})
// kubejsstudio custom: decursio_companion:gold_nugget_from_blasting_golden_sword_blade
ServerEvents.generateData('after_mods', event => {
  event.json(
    'decursio_companion:recipe/gold_nugget_from_blasting_golden_sword_blade',
    {
      type: 'minecraft:blasting',
      category: 'misc',
      ingredient: { item: 'overgeared:golden_sword_blade' },
      result: { id: 'emendatusenigmatica:bronze_nugget' },
      experience: 0.1,
      cookingtime: 100
    }
  )
})
// kubejsstudio custom: decursio_companion:gold_nugget_from_smelting_golden_sword_blade
ServerEvents.generateData('after_mods', event => {
  event.json(
    'decursio_companion:recipe/gold_nugget_from_smelting_golden_sword_blade',
    {
      type: 'minecraft:smelting',
      category: 'misc',
      ingredient: { item: 'overgeared:golden_sword_blade' },
      result: { id: 'emendatusenigmatica:bronze_nugget' },
      experience: 0.1,
      cookingtime: 200
    }
  )
})
// kubejsstudio custom: decursio_companion:gold_nugget_from_blasting_golden_axe_head
ServerEvents.generateData('after_mods', event => {
  event.json(
    'decursio_companion:recipe/gold_nugget_from_blasting_golden_axe_head',
    {
      type: 'minecraft:blasting',
      category: 'misc',
      ingredient: { item: 'overgeared:golden_axe_head' },
      result: { id: 'emendatusenigmatica:bronze_nugget' },
      experience: 0.1,
      cookingtime: 100
    }
  )
})
// kubejsstudio custom: decursio_companion:gold_nugget_from_blasting_golden_hoe_head
ServerEvents.generateData('after_mods', event => {
  event.json(
    'decursio_companion:recipe/gold_nugget_from_blasting_golden_hoe_head',
    {
      type: 'minecraft:blasting',
      category: 'misc',
      ingredient: { item: 'overgeared:golden_hoe_head' },
      result: { id: 'emendatusenigmatica:bronze_nugget' },
      experience: 0.1,
      cookingtime: 100
    }
  )
})
// kubejsstudio custom: decursio_companion:gold_nugget_from_blasting_golden_pickaxe_head
ServerEvents.generateData('after_mods', event => {
  event.json(
    'decursio_companion:recipe/gold_nugget_from_blasting_golden_pickaxe_head',
    {
      type: 'minecraft:blasting',
      category: 'misc',
      ingredient: { item: 'overgeared:golden_pickaxe_head' },
      result: { id: 'emendatusenigmatica:bronze_nugget' },
      experience: 0.1,
      cookingtime: 100
    }
  )
})
// kubejsstudio custom: decursio_companion:gold_nugget_from_blasting_golden_shovel_head
ServerEvents.generateData('after_mods', event => {
  event.json(
    'decursio_companion:recipe/gold_nugget_from_blasting_golden_shovel_head',
    {
      type: 'minecraft:blasting',
      category: 'misc',
      ingredient: { item: 'overgeared:golden_shovel_head' },
      result: { id: 'emendatusenigmatica:bronze_nugget' },
      experience: 0.1,
      cookingtime: 100
    }
  )
})
// kubejsstudio custom: decursio_companion:gold_nugget_from_smelting_golden_axe_head
ServerEvents.generateData('after_mods', event => {
  event.json(
    'decursio_companion:recipe/gold_nugget_from_smelting_golden_axe_head',
    {
      type: 'minecraft:smelting',
      category: 'misc',
      ingredient: { item: 'overgeared:golden_axe_head' },
      result: { id: 'emendatusenigmatica:bronze_nugget' },
      experience: 0.1,
      cookingtime: 200
    }
  )
})
// kubejsstudio custom: decursio_companion:gold_nugget_from_smelting_golden_hoe_head
ServerEvents.generateData('after_mods', event => {
  event.json(
    'decursio_companion:recipe/gold_nugget_from_smelting_golden_hoe_head',
    {
      type: 'minecraft:smelting',
      category: 'misc',
      ingredient: { item: 'overgeared:golden_hoe_head' },
      result: { id: 'emendatusenigmatica:bronze_nugget' },
      experience: 0.1,
      cookingtime: 200
    }
  )
})
// kubejsstudio custom: decursio_companion:gold_nugget_from_smelting_golden_pickaxe_head
ServerEvents.generateData('after_mods', event => {
  event.json(
    'decursio_companion:recipe/gold_nugget_from_smelting_golden_pickaxe_head',
    {
      type: 'minecraft:smelting',
      category: 'misc',
      ingredient: { item: 'overgeared:golden_pickaxe_head' },
      result: { id: 'emendatusenigmatica:bronze_nugget' },
      experience: 0.1,
      cookingtime: 200
    }
  )
})
// kubejsstudio custom: decursio_companion:gold_nugget_from_smelting_golden_shovel_head
ServerEvents.generateData('after_mods', event => {
  event.json(
    'decursio_companion:recipe/gold_nugget_from_smelting_golden_shovel_head',
    {
      type: 'minecraft:smelting',
      category: 'misc',
      ingredient: { item: 'overgeared:golden_shovel_head' },
      result: { id: 'emendatusenigmatica:bronze_nugget' },
      experience: 0.1,
      cookingtime: 200
    }
  )
})
// kubejsstudio custom: decursio_companion:bronze_ingot_from_cooling
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/bronze_ingot_from_cooling', {
    type: 'overgeared:cooling',
    output: { id: 'emendatusenigmatica:bronze_ingot' },
    input: { item: 'overgeared:heated_bronze_ingot' }
  })
})
// kubejsstudio custom: decursio_companion:caminite_kiln/heated_bronze_ingot
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/caminite_kiln/heated_bronze_ingot', {
    type: 'mazusfurnaces_overgeared_compat:fallback_charge',
    furnace: 'bloomery',
    ingredients: [{ ingredient: { tag: 'c:ingots/bronze' }, count: 1 }],
    result: { id: 'overgeared:heated_bronze_ingot' },
    experience: 0.0,
    cookingtime: 100,
    min_temperature: 800
  })
})
// kubejsstudio custom: decursio_companion:iron_furnace/heated_bronze_ingot
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/iron_furnace/heated_bronze_ingot', {
    type: 'mazusfurnaces_overgeared_compat:fallback_charge',
    furnace: 'iron_furnace',
    ingredients: [{ ingredient: { tag: 'c:ingots/bronze' }, count: 1 }],
    result: { id: 'overgeared:heated_bronze_ingot' },
    experience: 0.0,
    cookingtime: 100,
    min_temperature: 800
  })
})
// kubejsstudio custom: decursio_companion:silver_ingot_from_cooling
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/silver_ingot_from_cooling', {
    type: 'overgeared:cooling',
    output: { id: 'emendatusenigmatica:silver_ingot' },
    input: { item: 'overgeared:heated_silver_ingot' }
  })
})
// kubejsstudio custom: decursio_companion:wheel_unfired_tool_cast
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/wheel_unfired_tool_cast', {
    type: 'firstworks:workshop_processing',
    result: { id: 'overgeared:unfired_tool_cast' },
    ingredient: { item: 'minecraft:clay_ball' },
    station: 'pottery_wheel',
    input_count: 2,
    work: 40
  })
})
// kubejsstudio custom: decursio_companion:quern_test
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/quern', {
    type: 'kubejs:shaped',
    result: { id: 'firstworks:quern', count: 1 },
    pattern: ['###', 'ABA', 'CCC'],
    key: {
      A: { tag: 'c:cobblestones' },
      B: { tag: 'c:gears/wood' },
      '#': { tag: 'c:stones' },
      C: { tag: 'minecraft:wooden_slabs' }
    },
    _kubejs_changed_marker: {
      source: 'server_scripts:kubejsstudio/recipes.js',
      line: 630
    }
  })
})
// kubejsstudio custom: decursio_companion:bronze_hoe_primitive
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/bronze_hoe_primitive', {
    type: 'kubejs:shapeless',
    result: { id: 'minecraft:golden_hoe', count: 1 },
    ingredients: [
      { tag: 'c:rods/wooden' },
      { item: 'overgeared:golden_hoe_head' }
    ],
    _kubejs_changed_marker: {
      source: 'server_scripts:kubejsstudio/recipes.js',
      line: 617
    }
  })
})
// kubejsstudio custom: decursio_companion:golden_pickaxe
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/bronze_pickaxe', {
    type: 'kubejs:shaped',
    result: { id: 'minecraft:golden_pickaxe', count: 1 },
    pattern: ['###', ' A ', ' A '],
    key: { A: { tag: 'c:rods/wooden' }, '#': { tag: 'c:ingots/bronze' } },
    _kubejs_changed_marker: {
      source: 'server_scripts:kubejsstudio/recipes.js',
      line: 1387
    }
  })
})
// kubejsstudio custom: decursio_companion:totem_whittling_knife
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/totem_whittling_knife', {
    type: 'kubejs:shaped',
    result: { id: 'totemic:totem_whittling_knife', count: 1 },
    pattern: ['  #', ' AB', 'A  '],
    key: {
      A: { tag: 'c:rods/wooden' },
      B: { item: 'minecraft:flint' },
      '#': { tag: 'c:ingots/copper' }
    },
    _kubejs_changed_marker: {
      source: 'server_scripts:kubejsstudio/recipes.js',
      line: 739
    }
  })
})
// kubejsstudio custom: kubejsstudio:bulk/type_horsepowered_chopping_output_minecraft_._pl_2b0fdd3c
ServerEvents.recipes(event => {
  event.remove({ id: 'horsepowered:chopping/acacia_log_to_planks' })
  event.remove({ id: 'horsepowered:chopping/bamboo_block_to_planks' })
  event.remove({ id: 'horsepowered:chopping/birch_log_to_planks' })
  event.remove({ id: 'horsepowered:chopping/cherry_log_to_planks' })
  event.remove({ id: 'horsepowered:chopping/crimson_stem_to_planks' })
  event.remove({ id: 'horsepowered:chopping/dark_oak_log_to_planks' })
  event.remove({ id: 'horsepowered:chopping/jungle_log_to_planks' })
  event.remove({ id: 'horsepowered:chopping/mangrove_log_to_planks' })
  event.remove({ id: 'horsepowered:chopping/oak_log_to_planks' })
  event.remove({ id: 'horsepowered:chopping/spruce_log_to_planks' })
  event.remove({ id: 'horsepowered:chopping/warped_stem_to_planks' })
})
// kubejsstudio custom: decursio_companion:pottery_wheel
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/pottery_wheel', {
    type: 'kubejs:shaped',
    result: { id: 'firstworks:pottery_wheel', count: 1 },
    pattern: ['###', 'ABA', 'C C'],
    key: {
      A: { tag: 'minecraft:wooden_slabs' },
      B: { item: 'emendatusenigmatica:wood_gear' },
      '#': { tag: 'c:cobblestones' },
      C: { tag: 'minecraft:logs' }
    },
    _kubejs_changed_marker: {
      source: 'server_scripts:kubejsstudio/recipes.js',
      line: 672
    }
  })
})
// kubejsstudio custom: decursio_companion:caminite_kiln/heated_lead_ingot
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/caminite_kiln/heated_lead_ingot', {
    type: 'mazusfurnaces_overgeared_compat:fallback_charge',
    furnace: 'bloomery',
    ingredients: [{ ingredient: { tag: 'c:ingots/lead' }, count: 1 }],
    result: { id: 'overgeared:heated_lead_ingot' },
    experience: 0,
    cookingtime: 100,
    min_temperature: 800
  })
})
// kubejsstudio custom: decursio_companion:iron_furnace/heated_lead_ingot
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/iron_furnace/heated_lead_ingot', {
    type: 'mazusfurnaces_overgeared_compat:fallback_charge',
    furnace: 'iron_furnace',
    ingredients: [{ ingredient: { tag: 'c:ingots/lead' }, count: 1 }],
    result: { id: 'overgeared:heated_lead_ingot' },
    experience: 0,
    cookingtime: 100,
    min_temperature: 800
  })
})
// kubejsstudio custom: decursio_companion:quern_from_minecraft_gravel
ServerEvents.generateData('after_mods', e => {
  e.json('decursio_companion:recipe/quern_from_minecraft_gravel', {
    type: 'firstworks:quern_grinding',
    ingredient: { item: 'minecraft:gravel' },
    input_count: 1,
    result: { id: 'minecraft:sand', count: 1 },
    work: 80
  })
})
// kubejsstudio custom: decursio_companion:quern_from_minecraft_cactus
ServerEvents.generateData('after_mods', e => {
  e.json('decursio_companion:recipe/quern_from_minecraft_cactus', {
    type: 'firstworks:quern_grinding',
    ingredient: { item: 'minecraft:cactus' },
    input_count: 1,
    result: { id: 'minecraft:green_dye', count: 1 },
    work: 40
  })
})
// kubejsstudio custom: decursio_companion:quern_from_minecraft_wither_rose
ServerEvents.generateData('after_mods', e => {
  e.json('decursio_companion:recipe/quern_from_minecraft_wither_rose', {
    type: 'firstworks:quern_grinding',
    ingredient: { item: 'minecraft:wither_rose' },
    input_count: 1,
    result: { id: 'minecraft:black_dye', count: 1 },
    work: 40
  })
})

// kubejsstudio custom: decursio_companion:quern_from_minecraft_cornflower
ServerEvents.generateData('after_mods', e => {
  e.json('decursio_companion:recipe/quern_from_minecraft_cornflower', {
    type: 'firstworks:quern_grinding',
    ingredient: { item: 'minecraft:cornflower' },
    input_count: 1,
    result: { id: 'minecraft:blue_dye', count: 1 },
    work: 40
  })
})

// kubejsstudio custom: decursio_companion:quern_from_minecraft_pitcher_plant
ServerEvents.generateData('after_mods', e => {
  e.json('decursio_companion:recipe/quern_from_minecraft_pitcher_plant', {
    type: 'firstworks:quern_grinding',
    ingredient: { item: 'minecraft:pitcher_plant' },
    input_count: 1,
    result: { id: 'minecraft:cyan_dye', count: 2 },
    work: 40
  })
})

// kubejsstudio custom: decursio_companion:quern_from_minecraft_blue_orchid
ServerEvents.generateData('after_mods', e => {
  e.json('decursio_companion:recipe/quern_from_minecraft_blue_orchid', {
    type: 'firstworks:quern_grinding',
    ingredient: { item: 'minecraft:blue_orchid' },
    input_count: 1,
    result: { id: 'minecraft:light_blue_dye', count: 1 },
    work: 40
  })
})

// kubejsstudio custom: decursio_companion:quern_from_minecraft_azure_bluet
ServerEvents.generateData('after_mods', e => {
  e.json('decursio_companion:recipe/quern_from_minecraft_azure_bluet', {
    type: 'firstworks:quern_grinding',
    ingredient: { item: 'minecraft:azure_bluet' },
    input_count: 1,
    result: { id: 'minecraft:light_gray_dye', count: 1 },
    work: 40
  })
})

// kubejsstudio custom: decursio_companion:quern_from_minecraft_oxeye_daisy
ServerEvents.generateData('after_mods', e => {
  e.json('decursio_companion:recipe/quern_from_minecraft_oxeye_daisy', {
    type: 'firstworks:quern_grinding',
    ingredient: { item: 'minecraft:oxeye_daisy' },
    input_count: 1,
    result: { id: 'minecraft:light_gray_dye', count: 1 },
    work: 40
  })
})

// kubejsstudio custom: decursio_companion:quern_from_minecraft_white_tulip
ServerEvents.generateData('after_mods', e => {
  e.json('decursio_companion:recipe/quern_from_minecraft_white_tulip', {
    type: 'firstworks:quern_grinding',
    ingredient: { item: 'minecraft:white_tulip' },
    input_count: 1,
    result: { id: 'minecraft:light_gray_dye', count: 1 },
    work: 40
  })
})

// kubejsstudio custom: decursio_companion:quern_from_minecraft_allium
ServerEvents.generateData('after_mods', e => {
  e.json('decursio_companion:recipe/quern_from_minecraft_allium', {
    type: 'firstworks:quern_grinding',
    ingredient: { item: 'minecraft:allium' },
    input_count: 1,
    result: { id: 'minecraft:magenta_dye', count: 1 },
    work: 40
  })
})

// kubejsstudio custom: decursio_companion:quern_from_minecraft_lilac
ServerEvents.generateData('after_mods', e => {
  e.json('decursio_companion:recipe/quern_from_minecraft_lilac', {
    type: 'firstworks:quern_grinding',
    ingredient: { item: 'minecraft:lilac' },
    input_count: 1,
    result: { id: 'minecraft:magenta_dye', count: 2 },
    work: 40
  })
})

// kubejsstudio custom: decursio_companion:quern_from_minecraft_orange_tulip
ServerEvents.generateData('after_mods', e => {
  e.json('decursio_companion:recipe/quern_from_minecraft_orange_tulip', {
    type: 'firstworks:quern_grinding',
    ingredient: { item: 'minecraft:orange_tulip' },
    input_count: 1,
    result: { id: 'minecraft:orange_dye', count: 1 },
    work: 40
  })
})

// kubejsstudio custom: decursio_companion:quern_from_minecraft_torchflower
ServerEvents.generateData('after_mods', e => {
  e.json('decursio_companion:recipe/quern_from_minecraft_torchflower', {
    type: 'firstworks:quern_grinding',
    ingredient: { item: 'minecraft:torchflower' },
    input_count: 1,
    result: { id: 'minecraft:orange_dye', count: 1 },
    work: 40
  })
})

// kubejsstudio custom: decursio_companion:quern_from_minecraft_peony
ServerEvents.generateData('after_mods', e => {
  e.json('decursio_companion:recipe/quern_from_minecraft_peony', {
    type: 'firstworks:quern_grinding',
    ingredient: { item: 'minecraft:peony' },
    input_count: 1,
    result: { id: 'minecraft:pink_dye', count: 2 },
    work: 40
  })
})

// kubejsstudio custom: decursio_companion:quern_from_minecraft_pink_petals
ServerEvents.generateData('after_mods', e => {
  e.json('decursio_companion:recipe/quern_from_minecraft_pink_petals', {
    type: 'firstworks:quern_grinding',
    ingredient: { item: 'minecraft:pink_petals' },
    input_count: 1,
    result: { id: 'minecraft:pink_dye', count: 1 },
    work: 40
  })
})

// kubejsstudio custom: decursio_companion:quern_from_minecraft_pink_tulip
ServerEvents.generateData('after_mods', e => {
  e.json('decursio_companion:recipe/quern_from_minecraft_pink_tulip', {
    type: 'firstworks:quern_grinding',
    ingredient: { item: 'minecraft:pink_tulip' },
    input_count: 1,
    result: { id: 'minecraft:pink_dye', count: 1 },
    work: 40
  })
})

// kubejsstudio custom: decursio_companion:quern_from_minecraft_poppy
ServerEvents.generateData('after_mods', e => {
  e.json('decursio_companion:recipe/quern_from_minecraft_poppy', {
    type: 'firstworks:quern_grinding',
    ingredient: { item: 'minecraft:poppy' },
    input_count: 1,
    result: { id: 'minecraft:red_dye', count: 1 },
    work: 40
  })
})

// kubejsstudio custom: decursio_companion:quern_from_minecraft_rose_bush
ServerEvents.generateData('after_mods', e => {
  e.json('decursio_companion:recipe/quern_from_minecraft_rose_bush', {
    type: 'firstworks:quern_grinding',
    ingredient: { item: 'minecraft:rose_bush' },
    input_count: 1,
    result: { id: 'minecraft:red_dye', count: 2 },
    work: 40
  })
})

// kubejsstudio custom: decursio_companion:quern_from_minecraft_red_tulip
ServerEvents.generateData('after_mods', e => {
  e.json('decursio_companion:recipe/quern_from_minecraft_red_tulip', {
    type: 'firstworks:quern_grinding',
    ingredient: { item: 'minecraft:red_tulip' },
    input_count: 1,
    result: { id: 'minecraft:red_dye', count: 1 },
    work: 40
  })
})

// kubejsstudio custom: decursio_companion:quern_from_minecraft_lily_of_the_valley
ServerEvents.generateData('after_mods', e => {
  e.json('decursio_companion:recipe/quern_from_minecraft_lily_of_the_valley', {
    type: 'firstworks:quern_grinding',
    ingredient: { item: 'minecraft:lily_of_the_valley' },
    input_count: 1,
    result: { id: 'minecraft:white_dye', count: 1 },
    work: 40
  })
})

// kubejsstudio custom: decursio_companion:quern_from_minecraft_dandelion
ServerEvents.generateData('after_mods', e => {
  e.json('decursio_companion:recipe/quern_from_minecraft_dandelion', {
    type: 'firstworks:quern_grinding',
    ingredient: { item: 'minecraft:dandelion' },
    input_count: 1,
    result: { id: 'minecraft:yellow_dye', count: 1 },
    work: 40
  })
})

// kubejsstudio custom: decursio_companion:quern_from_minecraft_sunflower
ServerEvents.generateData('after_mods', e => {
  e.json('decursio_companion:recipe/quern_from_minecraft_sunflower', {
    type: 'firstworks:quern_grinding',
    ingredient: { item: 'minecraft:sunflower' },
    input_count: 1,
    result: { id: 'minecraft:yellow_dye', count: 2 },
    work: 40
  })
})
// kubejsstudio custom: decursio_companion:quern_from_eternal_starlight_blue_crystalfleur
ServerEvents.generateData('after_mods', e => {
  e.json(
    'decursio_companion:recipe/quern_from_eternal_starlight_blue_crystalfleur',
    {
      type: 'firstworks:quern_grinding',
      ingredient: { item: 'eternal_starlight:blue_crystalfleur' },
      input_count: 1,
      result: { id: 'minecraft:blue_dye', count: 1 },
      work: 40
    }
  )
})
// kubejsstudio custom: decursio_companion:quern_from_eternal_starlight_starlight_flower
ServerEvents.generateData('after_mods', e => {
  e.json(
    'decursio_companion:recipe/quern_from_eternal_starlight_starlight_flower',
    {
      type: 'firstworks:quern_grinding',
      ingredient: { item: 'eternal_starlight:starlight_flower' },
      input_count: 1,
      result: { id: 'minecraft:blue_dye', count: 1 },
      work: 40
    }
  )
})
// kubejsstudio custom: decursio_companion:quern_from_eternal_starlight_conebloom
ServerEvents.generateData('after_mods', e => {
  e.json('decursio_companion:recipe/quern_from_eternal_starlight_conebloom', {
    type: 'firstworks:quern_grinding',
    ingredient: { item: 'eternal_starlight:conebloom' },
    input_count: 1,
    result: { id: 'minecraft:brown_dye', count: 1 },
    work: 40
  })
})
// kubejsstudio custom: decursio_companion:quern_from_eternal_starlight_swamp_rose
ServerEvents.generateData('after_mods', e => {
  e.json('decursio_companion:recipe/quern_from_eternal_starlight_swamp_rose', {
    type: 'firstworks:quern_grinding',
    ingredient: { item: 'eternal_starlight:swamp_rose' },
    input_count: 1,
    result: { id: 'minecraft:green_dye', count: 1 },
    work: 40
  })
})
// kubejsstudio custom: decursio_companion:quern_from_eternal_starlight_orange_scarlet_bud
ServerEvents.generateData('after_mods', e => {
  e.json(
    'decursio_companion:recipe/quern_from_eternal_starlight_orange_scarlet_bud',
    {
      type: 'firstworks:quern_grinding',
      ingredient: { item: 'eternal_starlight:orange_scarlet_bud' },
      input_count: 1,
      result: { id: 'minecraft:orange_dye', count: 1 },
      work: 40
    }
  )
})
// kubejsstudio custom: decursio_companion:quern_from_eternal_starlight_sunset_thornbloom
ServerEvents.generateData('after_mods', e => {
  e.json(
    'decursio_companion:recipe/quern_from_eternal_starlight_sunset_thornbloom',
    {
      type: 'firstworks:quern_grinding',
      ingredient: { item: 'eternal_starlight:sunset_thornbloom' },
      input_count: 1,
      result: { id: 'minecraft:orange_dye', count: 1 },
      work: 40
    }
  )
})
// kubejsstudio custom: decursio_companion:quern_from_eternal_starlight_withered_starlight_flower
ServerEvents.generateData('after_mods', e => {
  e.json(
    'decursio_companion:recipe/quern_from_eternal_starlight_withered_starlight_flower',
    {
      type: 'firstworks:quern_grinding',
      ingredient: { item: 'eternal_starlight:withered_starlight_flower' },
      input_count: 1,
      result: { id: 'minecraft:orange_dye', count: 1 },
      work: 40
    }
  )
})
// kubejsstudio custom: decursio_companion:quern_from_eternal_starlight_pink_rose
ServerEvents.generateData('after_mods', e => {
  e.json('decursio_companion:recipe/quern_from_eternal_starlight_pink_rose', {
    type: 'firstworks:quern_grinding',
    ingredient: { item: 'eternal_starlight:pink_rose' },
    input_count: 1,
    result: { id: 'minecraft:pink_dye', count: 1 },
    work: 40
  })
})
// kubejsstudio custom: decursio_companion:quern_from_eternal_starlight_pink_rose_bush
ServerEvents.generateData('after_mods', e => {
  e.json(
    'decursio_companion:recipe/quern_from_eternal_starlight_pink_rose_bush',
    {
      type: 'firstworks:quern_grinding',
      ingredient: { item: 'eternal_starlight:pink_rose_bush' },
      input_count: 1,
      result: { id: 'minecraft:pink_dye', count: 1 },
      work: 40
    }
  )
})
// kubejsstudio custom: decursio_companion:quern_from_eternal_starlight_whisperbloom
ServerEvents.generateData('after_mods', e => {
  e.json(
    'decursio_companion:recipe/quern_from_eternal_starlight_whisperbloom',
    {
      type: 'firstworks:quern_grinding',
      ingredient: { item: 'eternal_starlight:whisperbloom' },
      input_count: 1,
      result: { id: 'minecraft:pink_dye', count: 1 },
      work: 40
    }
  )
})
// kubejsstudio custom: decursio_companion:quern_from_eternal_starlight_desert_amethysia
ServerEvents.generateData('after_mods', e => {
  e.json(
    'decursio_companion:recipe/quern_from_eternal_starlight_desert_amethysia',
    {
      type: 'firstworks:quern_grinding',
      ingredient: { item: 'eternal_starlight:desert_amethysia' },
      input_count: 1,
      result: { id: 'minecraft:purple_dye', count: 1 },
      work: 40
    }
  )
})
// kubejsstudio custom: decursio_companion:quern_from_eternal_starlight_purple_scarlet_bud
ServerEvents.generateData('after_mods', e => {
  e.json(
    'decursio_companion:recipe/quern_from_eternal_starlight_purple_scarlet_bud',
    {
      type: 'firstworks:quern_grinding',
      ingredient: { item: 'eternal_starlight:purple_scarlet_bud' },
      input_count: 1,
      result: { id: 'minecraft:purple_dye', count: 1 },
      work: 40
    }
  )
})
// kubejsstudio custom: decursio_companion:quern_from_eternal_starlight_withered_desert_amethysia
ServerEvents.generateData('after_mods', e => {
  e.json(
    'decursio_companion:recipe/quern_from_eternal_starlight_withered_desert_amethysia',
    {
      type: 'firstworks:quern_grinding',
      ingredient: { item: 'eternal_starlight:withered_desert_amethysia' },
      input_count: 1,
      result: { id: 'minecraft:purple_dye', count: 1 },
      work: 40
    }
  )
})
// kubejsstudio custom: decursio_companion:quern_from_eternal_starlight_fire_orchid
ServerEvents.generateData('after_mods', e => {
  e.json('decursio_companion:recipe/quern_from_eternal_starlight_fire_orchid', {
    type: 'firstworks:quern_grinding',
    ingredient: { item: 'eternal_starlight:fire_orchid' },
    input_count: 1,
    result: { id: 'minecraft:red_dye', count: 1 },
    work: 40
  })
})
// kubejsstudio custom: decursio_companion:quern_from_eternal_starlight_red_crystalfleur
ServerEvents.generateData('after_mods', e => {
  e.json(
    'decursio_companion:recipe/quern_from_eternal_starlight_red_crystalfleur',
    {
      type: 'firstworks:quern_grinding',
      ingredient: { item: 'eternal_starlight:red_crystalfleur' },
      input_count: 1,
      result: { id: 'minecraft:red_dye', count: 1 },
      work: 40
    }
  )
})
// kubejsstudio custom: decursio_companion:quern_from_eternal_starlight_red_scarlet_bud
ServerEvents.generateData('after_mods', e => {
  e.json(
    'decursio_companion:recipe/quern_from_eternal_starlight_red_scarlet_bud',
    {
      type: 'firstworks:quern_grinding',
      ingredient: { item: 'eternal_starlight:red_scarlet_bud' },
      input_count: 1,
      result: { id: 'minecraft:red_dye', count: 1 },
      work: 40
    }
  )
})
// kubejsstudio custom: decursio_companion:quern_from_eternal_starlight_red_velvetumoss_flower
ServerEvents.generateData('after_mods', e => {
  e.json(
    'decursio_companion:recipe/quern_from_eternal_starlight_red_velvetumoss_flower',
    {
      type: 'firstworks:quern_grinding',
      ingredient: { item: 'eternal_starlight:red_velvetumoss_flower' },
      input_count: 1,
      result: { id: 'minecraft:red_dye', count: 1 },
      work: 40
    }
  )
})
// kubejsstudio custom: decursio_companion:quern_from_eternal_starlight_aureate_flower
ServerEvents.generateData('after_mods', e => {
  e.json(
    'decursio_companion:recipe/quern_from_eternal_starlight_aureate_flower',
    {
      type: 'firstworks:quern_grinding',
      ingredient: { item: 'eternal_starlight:aureate_flower' },
      input_count: 1,
      result: { id: 'minecraft:yellow_dye', count: 1 },
      work: 40
    }
  )
})
// kubejsstudio custom: decursio_companion:quern_from_eternal_starlight_sacred_starlight_flower
ServerEvents.generateData('after_mods', e => {
  e.json(
    'decursio_companion:recipe/quern_from_eternal_starlight_sacred_starlight_flower',
    {
      type: 'firstworks:quern_grinding',
      ingredient: { item: 'eternal_starlight:sacred_starlight_flower' },
      input_count: 1,
      result: { id: 'minecraft:yellow_dye', count: 1 },
      work: 40
    }
  )
})
// kubejsstudio custom: decursio_companion:quern_from_eternal_starlight_starlight_torchflower
ServerEvents.generateData('after_mods', e => {
  e.json(
    'decursio_companion:recipe/quern_from_eternal_starlight_starlight_torchflower',
    {
      type: 'firstworks:quern_grinding',
      ingredient: { item: 'eternal_starlight:starlight_torchflower' },
      input_count: 1,
      result: { id: 'minecraft:yellow_dye', count: 1 },
      work: 40
    }
  )
})
// kubejsstudio custom: decursio_companion:quern_from_goety_corpse_blossom
ServerEvents.generateData('after_mods', e => {
  e.json('decursio_companion:recipe/quern_from_goety_corpse_blossom', {
    type: 'firstworks:quern_grinding',
    ingredient: { item: 'goety:corpse_blossom' },
    input_count: 1,
    result: { id: 'minecraft:magenta_dye', count: 2 },
    work: 40
  })
})
// kubejsstudio custom: decursio_companion:quern_from_natures_spirit_dwarf_blossoms
ServerEvents.generateData('after_mods', e => {
  e.json('decursio_companion:recipe/quern_from_natures_spirit_dwarf_blossoms', {
    type: 'firstworks:quern_grinding',
    ingredient: { item: 'natures_spirit:dwarf_blossoms' },
    input_count: 1,
    result: { id: 'minecraft:pink_dye', count: 1 },
    work: 40
  })
})
// kubejsstudio custom: decursio_companion:quern_from_natures_spirit_yellow_wildflower
ServerEvents.generateData('after_mods', e => {
  e.json(
    'decursio_companion:recipe/quern_from_natures_spirit_yellow_wildflower',
    {
      type: 'firstworks:quern_grinding',
      ingredient: { item: 'natures_spirit:yellow_wildflower' },
      input_count: 1,
      result: { id: 'minecraft:yellow_dye', count: 2 },
      work: 40
    }
  )
})
// kubejsstudio custom: decursio_companion:quern_from_natures_spirit_red_heather
ServerEvents.generateData('after_mods', e => {
  e.json('decursio_companion:recipe/quern_from_natures_spirit_red_heather', {
    type: 'firstworks:quern_grinding',
    ingredient: { item: 'natures_spirit:red_heather' },
    input_count: 1,
    result: { id: 'minecraft:red_dye', count: 2 },
    work: 40
  })
})
// kubejsstudio custom: decursio_companion:quern_from_natures_spirit_snapdragon
ServerEvents.generateData('after_mods', e => {
  e.json('decursio_companion:recipe/quern_from_natures_spirit_snapdragon', {
    type: 'firstworks:quern_grinding',
    ingredient: { item: 'natures_spirit:snapdragon' },
    input_count: 1,
    result: { id: 'minecraft:pink_dye', count: 2 },
    work: 40
  })
})
// kubejsstudio custom: decursio_companion:quern_from_natures_spirit_lavender
ServerEvents.generateData('after_mods', e => {
  e.json('decursio_companion:recipe/quern_from_natures_spirit_lavender', {
    type: 'firstworks:quern_grinding',
    ingredient: { item: 'natures_spirit:lavender' },
    input_count: 1,
    result: { id: 'minecraft:purple_dye', count: 4 },
    work: 40
  })
})
// kubejsstudio custom: decursio_companion:quern_from_natures_spirit_anemone
ServerEvents.generateData('after_mods', e => {
  e.json('decursio_companion:recipe/quern_from_natures_spirit_anemone', {
    type: 'firstworks:quern_grinding',
    ingredient: { item: 'natures_spirit:anemone' },
    input_count: 1,
    result: { id: 'minecraft:magenta_dye', count: 1 },
    work: 40
  })
})
// kubejsstudio custom: decursio_companion:quern_from_natures_spirit_gardenia
ServerEvents.generateData('after_mods', e => {
  e.json('decursio_companion:recipe/quern_from_natures_spirit_gardenia', {
    type: 'firstworks:quern_grinding',
    ingredient: { item: 'natures_spirit:gardenia' },
    input_count: 1,
    result: { id: 'minecraft:white_dye', count: 2 },
    work: 40
  })
})
// kubejsstudio custom: decursio_companion:quern_from_natures_spirit_bluebell
ServerEvents.generateData('after_mods', e => {
  e.json('decursio_companion:recipe/quern_from_natures_spirit_bluebell', {
    type: 'firstworks:quern_grinding',
    ingredient: { item: 'natures_spirit:bluebell' },
    input_count: 1,
    result: { id: 'minecraft:blue_dye', count: 2 },
    work: 40
  })
})
// kubejsstudio custom: decursio_companion:quern_from_natures_spirit_foxglove
ServerEvents.generateData('after_mods', e => {
  e.json('decursio_companion:recipe/quern_from_natures_spirit_foxglove', {
    type: 'firstworks:quern_grinding',
    ingredient: { item: 'natures_spirit:foxglove' },
    input_count: 1,
    result: { id: 'minecraft:purple_dye', count: 2 },
    work: 40
  })
})
// kubejsstudio custom: decursio_companion:quern_from_natures_spirit_tiger_lily
ServerEvents.generateData('after_mods', e => {
  e.json('decursio_companion:recipe/quern_from_natures_spirit_tiger_lily', {
    type: 'firstworks:quern_grinding',
    ingredient: { item: 'natures_spirit:tiger_lily' },
    input_count: 1,
    result: { id: 'minecraft:orange_dye', count: 2 },
    work: 40
  })
})
// kubejsstudio custom: decursio_companion:quern_from_natures_spirit_blue_iris
ServerEvents.generateData('after_mods', e => {
  e.json('decursio_companion:recipe/quern_from_natures_spirit_blue_iris', {
    type: 'firstworks:quern_grinding',
    ingredient: { item: 'natures_spirit:blue_iris' },
    input_count: 1,
    result: { id: 'minecraft:light_blue_dye', count: 1 },
    work: 40
  })
})
// kubejsstudio custom: decursio_companion:quern_from_natures_spirit_marigold
ServerEvents.generateData('after_mods', e => {
  e.json('decursio_companion:recipe/quern_from_natures_spirit_marigold', {
    type: 'firstworks:quern_grinding',
    ingredient: { item: 'natures_spirit:marigold' },
    input_count: 1,
    result: { id: 'minecraft:orange_dye', count: 2 },
    work: 40
  })
})
// kubejsstudio custom: decursio_companion:quern_from_natures_spirit_purple_heather
ServerEvents.generateData('after_mods', e => {
  e.json('decursio_companion:recipe/quern_from_natures_spirit_purple_heather', {
    type: 'firstworks:quern_grinding',
    ingredient: { item: 'natures_spirit:purple_heather' },
    input_count: 1,
    result: { id: 'minecraft:purple_dye', count: 2 },
    work: 40
  })
})
// kubejsstudio custom: decursio_companion:quern_from_natures_spirit_bleeding_heart
ServerEvents.generateData('after_mods', e => {
  e.json('decursio_companion:recipe/quern_from_natures_spirit_bleeding_heart', {
    type: 'firstworks:quern_grinding',
    ingredient: { item: 'natures_spirit:bleeding_heart' },
    input_count: 1,
    result: { id: 'minecraft:pink_dye', count: 4 },
    work: 40
  })
})
// kubejsstudio custom: decursio_companion:quern_from_natures_spirit_hibiscus
ServerEvents.generateData('after_mods', e => {
  e.json('decursio_companion:recipe/quern_from_natures_spirit_hibiscus', {
    type: 'firstworks:quern_grinding',
    ingredient: { item: 'natures_spirit:hibiscus' },
    input_count: 1,
    result: { id: 'minecraft:red_dye', count: 1 },
    work: 40
  })
})
// kubejsstudio custom: decursio_companion:quern_from_natures_spirit_helvola_flower
ServerEvents.generateData('after_mods', e => {
  e.json('decursio_companion:recipe/quern_from_natures_spirit_helvola_flower', {
    type: 'firstworks:quern_grinding',
    ingredient: { item: 'natures_spirit:helvola_flower' },
    input_count: 1,
    result: { id: 'minecraft:white_dye', count: 1 },
    work: 40
  })
})
// kubejsstudio custom: decursio_companion:quern_from_natures_spirit_blue_bulbs
ServerEvents.generateData('after_mods', e => {
  e.json('decursio_companion:recipe/quern_from_natures_spirit_blue_bulbs', {
    type: 'firstworks:quern_grinding',
    ingredient: { item: 'natures_spirit:blue_bulbs' },
    input_count: 1,
    result: { id: 'minecraft:blue_dye', count: 4 },
    work: 40
  })
})
// kubejsstudio custom: decursio_companion:quern_from_natures_spirit_ruby_blossoms
ServerEvents.generateData('after_mods', e => {
  e.json('decursio_companion:recipe/quern_from_natures_spirit_ruby_blossoms', {
    type: 'firstworks:quern_grinding',
    ingredient: { item: 'natures_spirit:ruby_blossoms' },
    input_count: 1,
    result: { id: 'minecraft:red_dye', count: 2 },
    work: 40
  })
})
// kubejsstudio custom: decursio_companion:quern_from_natures_spirit_purple_wildflower
ServerEvents.generateData('after_mods', e => {
  e.json(
    'decursio_companion:recipe/quern_from_natures_spirit_purple_wildflower',
    {
      type: 'firstworks:quern_grinding',
      ingredient: { item: 'natures_spirit:purple_wildflower' },
      input_count: 1,
      result: { id: 'minecraft:purple_dye', count: 2 },
      work: 40
    }
  )
})
// kubejsstudio custom: decursio_companion:quern_from_natures_spirit_carnation
ServerEvents.generateData('after_mods', e => {
  e.json('decursio_companion:recipe/quern_from_natures_spirit_carnation', {
    type: 'firstworks:quern_grinding',
    ingredient: { item: 'natures_spirit:carnation' },
    input_count: 1,
    result: { id: 'minecraft:red_dye', count: 4 },
    work: 40
  })
})
// kubejsstudio custom: decursio_companion:quern_from_natures_spirit_black_iris
ServerEvents.generateData('after_mods', e => {
  e.json('decursio_companion:recipe/quern_from_natures_spirit_black_iris', {
    type: 'firstworks:quern_grinding',
    ingredient: { item: 'natures_spirit:black_iris' },
    input_count: 1,
    result: { id: 'minecraft:black_dye', count: 1 },
    work: 40
  })
})
// kubejsstudio custom: decursio_companion:quern_from_natures_spirit_protea
ServerEvents.generateData('after_mods', e => {
  e.json('decursio_companion:recipe/quern_from_natures_spirit_protea', {
    type: 'firstworks:quern_grinding',
    ingredient: { item: 'natures_spirit:protea' },
    input_count: 1,
    result: { id: 'minecraft:pink_dye', count: 1 },
    work: 40
  })
})
// kubejsstudio custom: decursio_companion:quern_from_natures_spirit_begonia
ServerEvents.generateData('after_mods', e => {
  e.json('decursio_companion:recipe/quern_from_natures_spirit_begonia', {
    type: 'firstworks:quern_grinding',
    ingredient: { item: 'natures_spirit:begonia' },
    input_count: 1,
    result: { id: 'minecraft:orange_dye', count: 2 },
    work: 40
  })
})
// kubejsstudio custom: decursio_companion:quern_from_natures_spirit_white_heather
ServerEvents.generateData('after_mods', e => {
  e.json('decursio_companion:recipe/quern_from_natures_spirit_white_heather', {
    type: 'firstworks:quern_grinding',
    ingredient: { item: 'natures_spirit:white_heather' },
    input_count: 1,
    result: { id: 'minecraft:white_dye', count: 2 },
    work: 40
  })
})
// kubejsstudio custom: decursio_companion:quern_from_natures_spirit_lotus_flower
ServerEvents.generateData('after_mods', e => {
  e.json('decursio_companion:recipe/quern_from_natures_spirit_lotus_flower', {
    type: 'firstworks:quern_grinding',
    ingredient: { item: 'natures_spirit:lotus_flower' },
    input_count: 1,
    result: { id: 'minecraft:pink_dye', count: 1 },
    work: 40
  })
})
// kubejsstudio custom: decursio_companion:quern_from_undergarden_amorous_bristle
ServerEvents.generateData('after_mods', e => {
  e.json('decursio_companion:recipe/quern_from_undergarden_amorous_bristle', {
    type: 'firstworks:quern_grinding',
    ingredient: { item: 'undergarden:amorous_bristle' },
    input_count: 1,
    result: { id: 'minecraft:pink_dye', count: 1 },
    work: 40
  })
})
// kubejsstudio custom: decursio_companion:quern_from_undergarden_miserabell
ServerEvents.generateData('after_mods', e => {
  e.json('decursio_companion:recipe/quern_from_undergarden_miserabell', {
    type: 'firstworks:quern_grinding',
    ingredient: { item: 'undergarden:miserabell' },
    input_count: 1,
    result: { id: 'minecraft:light_blue_dye', count: 1 },
    work: 40
  })
})
// kubejsstudio custom: decursio_companion:quern_from_undergarden_butterbunch
ServerEvents.generateData('after_mods', e => {
  e.json('decursio_companion:recipe/quern_from_undergarden_butterbunch', {
    type: 'firstworks:quern_grinding',
    ingredient: { item: 'undergarden:butterbunch' },
    input_count: 1,
    result: { id: 'minecraft:yellow_dye', count: 1 },
    work: 40
  })
})
// kubejsstudio custom: decursio_companion:quern_from_twilightforest_thorn_rose
ServerEvents.generateData('after_mods', e => {
  e.json('decursio_companion:recipe/quern_from_twilightforest_thorn_rose', {
    type: 'firstworks:quern_grinding',
    ingredient: { item: 'twilightforest:thorn_rose' },
    input_count: 1,
    result: { id: 'minecraft:red_dye', count: 1 },
    work: 40
  })
})
// kubejsstudio custom: decursio_companion:crafting/grindstone
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/crafting/grindstone', {
    type: 'kubejs:shaped',
    result: { id: 'horsepowered:grindstone', count: 1 },
    pattern: ['#A#', '#C#', 'BBB'],
    key: {
      A: { tag: 'c:fences/wooden' },
      B: { tag: 'c:cobblestones' },
      C: { tag: 'c:gears/copper' },
      '#': { tag: 'c:stones' }
    },
    _kubejs_changed_marker: {
      source: 'server_scripts:kubejsstudio/recipes.js',
      line: 662
    }
  })
})
// kubejsstudio custom: decursio_companion:caminite_kiln/copper_ingot_from_raw_copper
ServerEvents.generateData('after_mods', event => {
  event.json(
    'decursio_companion:recipe/caminite_kiln/copper_ingot_from_raw_copper',
    {
      type: 'mazusfurnaces:bloomery',
      ingredients: [
        { ingredient: [{ tag: 'c:raw_materials/copper' }], count: 4 }
      ],
      result: { id: 'minecraft:copper_ingot', count: 1 },
      experience: 0.7,
      cookingtime: 200,
      min_temperature: 1085
    }
  )
})
// kubejsstudio custom: decursio_companion:dwarven_bloomery/copper_ingot_from_raw_copper
ServerEvents.generateData('after_mods', event => {
  event.json(
    'decursio_companion:recipe/dwarven_bloomery/copper_ingot_from_raw_copper',
    {
      type: 'mazusfurnaces:iron_furnace',
      ingredients: [
        { ingredient: [{ tag: 'c:raw_materials/copper' }], count: 2 }
      ],
      result: { id: 'minecraft:copper_ingot', count: 1 },
      experience: 0.7,
      cookingtime: 200,
      min_temperature: 1085
    }
  )
})
// kubejsstudio custom: decursio_companion:caminite_kiln/copper_ingot_from_copper_nugget
ServerEvents.generateData('after_mods', event => {
  event.json(
    'decursio_companion:recipe/caminite_kiln/copper_ingot_from_copper_nugget',
    {
      type: 'mazusfurnaces:bloomery',
      ingredients: [
        { ingredient: [{ tag: 'c:nuggets/copper' }], count: 36 }
      ],
      result: { id: 'minecraft:copper_ingot', count: 1 },
      experience: 0.7,
      cookingtime: 200,
      min_temperature: 1085
    }
  )
})
// kubejsstudio custom: decursio_companion:dwarven_bloomery/copper_ingot_from_copper_nugget
ServerEvents.generateData('after_mods', event => {
  event.json(
    'decursio_companion:recipe/dwarven_bloomery/copper_ingot_from_copper_nugget',
    {
      type: 'mazusfurnaces:iron_furnace',
      ingredients: [
        { ingredient: [{ tag: 'c:nuggets/copper' }], count: 18 }
      ],
      result: { id: 'minecraft:copper_ingot', count: 1 },
      experience: 0.7,
      cookingtime: 200,
      min_temperature: 1085
    }
  )
})
// kubejsstudio custom: decursio_companion:caminite_kiln/lead_ingot_from_raw_lead
ServerEvents.generateData('after_mods', event => {
  event.json(
    'decursio_companion:recipe/caminite_kiln/lead_ingot_from_raw_lead',
    {
      type: 'mazusfurnaces:bloomery',
      ingredients: [
        { ingredient: [{ tag: 'c:raw_materials/lead' }], count: 4 }
      ],
      result: { id: 'emendatusenigmatica:lead_ingot', count: 1 },
      experience: 0.7,
      cookingtime: 200,
      min_temperature: 1085
    }
  )
})
// kubejsstudio custom: decursio_companion:dwarven_bloomery/lead_ingot_from_raw_lead
ServerEvents.generateData('after_mods', event => {
  event.json(
    'decursio_companion:recipe/dwarven_bloomery/lead_ingot_from_raw_lead',
    {
      type: 'mazusfurnaces:iron_furnace',
      ingredients: [
        { ingredient: [{ tag: 'c:raw_materials/lead' }], count: 2 }
      ],
      result: { id: 'emendatusenigmatica:lead_ingot', count: 1 },
      experience: 0.7,
      cookingtime: 200,
      min_temperature: 1085
    }
  )
})
// kubejsstudio custom: decursio_companion:dwarven_bloomery/lead_ingot_from_lead_nugget
ServerEvents.generateData('after_mods', event => {
  event.json(
    'decursio_companion:recipe/caminite_kiln/lead_ingot_from_lead_nugget',
    {
      type: 'mazusfurnaces:bloomery',
      ingredients: [
        { ingredient: [{ tag: 'c:nuggets/lead' }], count: 36 }
      ],
      result: { id: 'minecraft:lead_ingot', count: 1 },
      experience: 0.7,
      cookingtime: 200,
      min_temperature: 1085
    }
  )
})
// kubejsstudio custom: decursio_companion:caminite_kiln/lead_ingot_from_lead_nugget
ServerEvents.generateData('after_mods', event => {
  event.json(
    'decursio_companion:recipe/dwarven_bloomery/lead_ingot_from_lead_nugget',
    {
      type: 'mazusfurnaces:iron_furnace',
      ingredients: [
        { ingredient: [{ tag: 'c:nuggets/lead' }], count: 18 }
      ],
      result: { id: 'emendatusenigmatica:lead_ingot', count: 1 },
      experience: 0.7,
      cookingtime: 200,
      min_temperature: 1085
    }
  )
})
// kubejsstudio custom: decursio_companion:caminite_kiln/silver_ingot_from_raw_silver
ServerEvents.generateData('after_mods', event => {
  event.json(
    'decursio_companion:recipe/caminite_kiln/silver_ingot_from_raw_silver',
    {
      type: 'mazusfurnaces:bloomery',
      ingredients: [
        { ingredient: [{ tag: 'c:raw_materials/silver' }], count: 4 }
      ],
      result: { id: 'emendatusenigmatica:silver_ingot', count: 1 },
      experience: 0.7,
      cookingtime: 200,
      min_temperature: 1085
    }
  )
})
// kubejsstudio custom: decursio_companion:dwarven_bloomery/silver_ingot_from_raw_silver
ServerEvents.generateData('after_mods', event => {
  event.json(
    'decursio_companion:recipe/dwarven_bloomery/silver_ingot_from_raw_silver',
    {
      type: 'mazusfurnaces:iron_furnace',
      ingredients: [
        { ingredient: [{ tag: 'c:raw_materials/silver' }], count: 2 }
      ],
      result: { id: 'emendatusenigmatica:silver_ingot', count: 1 },
      experience: 0.7,
      cookingtime: 200,
      min_temperature: 1085
    }
  )
})
// kubejsstudio custom: decursio_companion:caminite_kiln/silver_ingot_from_silver_nugget
ServerEvents.generateData('after_mods', event => {
  event.json(
    'decursio_companion:recipe/caminite_kiln/silver_ingot_from_silver_nugget',
    {
      type: 'mazusfurnaces:bloomery',
      ingredients: [
        { ingredient: [{ tag: 'c:nuggets/silver' }], count: 36 }
      ],
      result: { id: 'emendatusenigmatica:silver_ingot', count: 1 },
      experience: 0.7,
      cookingtime: 200,
      min_temperature: 1085
    }
  )
})
// kubejsstudio custom: decursio_companion:dwarven_bloomery/silver_ingot_from_silver_nugget
ServerEvents.generateData('after_mods', event => {
  event.json(
    'decursio_companion:recipe/dwarven_bloomery/silver_ingot_from_silver_nugget',
    {
      type: 'mazusfurnaces:iron_furnace',
      ingredients: [
        { ingredient: [{ tag: 'c:nuggets/silver' }], count: 18 }
      ],
      result: { id: 'emendatusenigmatica:silver_ingot', count: 1 },
      experience: 0.7,
      cookingtime: 200,
      min_temperature: 1085
    }
  )
})
// kubejsstudio custom: decursio_companion:caminite_kiln/gold_ingot_from_raw_gold
ServerEvents.generateData('after_mods', event => {
  event.json(
    'decursio_companion:recipe/caminite_kiln/gold_ingot_from_raw_gold',
    {
      type: 'mazusfurnaces:bloomery',
      ingredients: [
        { ingredient: [{ tag: 'c:raw_materials/gold' }], count: 4 }
      ],
      result: { id: 'minecraft:gold_ingot', count: 1 },
      experience: 0.7,
      cookingtime: 200,
      min_temperature: 1085
    }
  )
})
// kubejsstudio custom: decursio_companion:dwarven_bloomery/gold_ingot_from_raw_gold
ServerEvents.generateData('after_mods', event => {
  event.json(
    'decursio_companion:recipe/dwarven_bloomery/gold_ingot_from_raw_gold',
    {
      type: 'mazusfurnaces:iron_furnace',
      ingredients: [
        { ingredient: [{ tag: 'c:raw_materials/gold' }], count: 2 }
      ],
      result: { id: 'minecraft:gold_ingot', count: 1 },
      experience: 0.7,
      cookingtime: 200,
      min_temperature: 1085
    }
  )
})

// kubejsstudio custom: decursio_companion:caminite_kiln/gold_ingot_from_gold_nuggets
ServerEvents.generateData('after_mods', event => {
  event.json(
    'decursio_companion:recipe/caminite_kiln/gold_ingot_from_gold_nuggets',
    {
      type: 'mazusfurnaces:bloomery',
      ingredients: [
        { ingredient: [{ tag: 'c:nuggets/gold' }], count: 36 }
      ],
      result: { id: 'minecraft:gold_ingot', count: 1 },
      experience: 0.7,
      cookingtime: 200,
      min_temperature: 1085
    }
  )
})
// kubejsstudio custom: decursio_companion:dwarven_bloomery/gold_ingot_from_gold_nuggets
ServerEvents.generateData('after_mods', event => {
  event.json(
    'decursio_companion:recipe/dwarven_bloomery/gold_ingot_from_gold_nuggets',
    {
      type: 'mazusfurnaces:iron_furnace',
      ingredients: [
        { ingredient: [{ tag: 'c:nuggets/gold' }], count: 18 }
      ],
      result: { id: 'minecraft:gold_ingot', count: 1 },
      experience: 0.7,
      cookingtime: 200,
      min_temperature: 1085
    }
  )
})
// kubejsstudio custom: decursio_companion:dwarven_bloomery/gold_ingot_from_gold_dust
ServerEvents.generateData('after_mods', event => {
  event.json(
    'decursio_companion:recipe/dwarven_bloomery/gold_ingot_from_gold_dust',
    {
      type: 'mazusfurnaces:iron_furnace',
      ingredients: [{ ingredient: [{ tag: 'c:dusts/gold' }], count: 1 }],
      result: { id: 'minecraft:gold_ingot', count: 1 },
      experience: 0.7,
      cookingtime: 200,
      min_temperature: 1085
    }
  )
})
// kubejsstudio custom: decursio_companion:dwarven_bloomery/copper_ingot_from_copper_dust
ServerEvents.generateData('after_mods', event => {
  event.json(
    'decursio_companion:recipe/dwarven_bloomery/copper_ingot_from_copper_dust',
    {
      type: 'mazusfurnaces:iron_furnace',
      ingredients: [{ ingredient: [{ tag: 'c:dusts/copper' }], count: 1 }],
      result: { id: 'minecraft:copper_ingot', count: 1 },
      experience: 0.7,
      cookingtime: 200,
      min_temperature: 1085
    }
  )
})
// kubejsstudio custom: decursio_companion:dwarven_bloomery/lead_ingot_from_lead_dust
ServerEvents.generateData('after_mods', event => {
  event.json(
    'decursio_companion:recipe/dwarven_bloomery/lead_ingot_from_lead_dust',
    {
      type: 'mazusfurnaces:iron_furnace',
      ingredients: [{ ingredient: [{ tag: 'c:dusts/lead' }], count: 1 }],
      result: { id: 'emendatusenigmatica:lead_ingot', count: 1 },
      experience: 0.7,
      cookingtime: 200,
      min_temperature: 1085
    }
  )
})
// kubejsstudio custom: decursio_companion:dwarven_bloomery/silver_ingot_from_silver_dust
ServerEvents.generateData('after_mods', event => {
  event.json(
    'decursio_companion:recipe/dwarven_bloomery/silver_ingot_from_silver_dust',
    {
      type: 'mazusfurnaces:iron_furnace',
      ingredients: [{ ingredient: [{ tag: 'c:dusts/silver' }], count: 1 }],
      result: { id: 'emendatusenigmatica:silver_ingot', count: 1 },
      experience: 0.7,
      cookingtime: 200,
      min_temperature: 1085
    }
  )
})

// kubejsstudio custom: decursio_companion:grindstone_brick_dust_from_quern
ServerEvents.generateData('after_mods', e => {
  e.json('decursio_companion:recipe/grindstone_brick_dust_from_quern', {
    type: 'horsepowered:grinding',
    ingredient: { item: 'minecraft:brick' },
    result: { id: 'modern_industrialization:brick_dust', count: 2 },
    time: 8,
    tier: 'horse_only'
  })
})

// kubejsstudio custom: decursio_companion:grindstone_quern_wheat_flour
ServerEvents.generateData('after_mods', e => {
  e.json('decursio_companion:recipe/grindstone_quern_wheat_flour', {
    type: 'horsepowered:grinding',
    ingredient: { tag: 'c:crops/wheat' },
    result: { id: 'firstworks:flour', count: 1 },
    time: 8,
    tier: 'horse_only'
  })
})

// kubejsstudio custom: decursio_companion:grindstone_quern_rice
ServerEvents.generateData('after_mods', e => {
  e.json('decursio_companion:recipe/grindstone_quern_rice', {
    type: 'horsepowered:grinding',
    ingredient: { item: 'farmersdelight:rice_panicle' },
    result: { id: 'farmersdelight:rice', count: 1 },
    time: 8,
    tier: 'horse_only'
  })
})

// kubejsstudio custom: decursio_companion:grindstone_redstone_dust_from_cinnabar_quern
ServerEvents.generateData('after_mods', e => {
  e.json(
    'decursio_companion:recipe/grindstone_redstone_dust_from_cinnabar_quern',
    {
      type: 'horsepowered:grinding',
      ingredient: { tag: 'c:raw_materials/cinnabar' },
      result: { id: 'minecraft:redstone', count: 4 },
      time: 8,
      tier: 'horse_only'
    }
  )
})

// kubejsstudio custom: decursio_companion:grindstone_bone_meal_from_quern
ServerEvents.generateData('after_mods', e => {
  e.json('decursio_companion:recipe/grindstone_bone_meal_from_quern', {
    type: 'horsepowered:grinding',
    ingredient: [
      { item: 'cataclysm:koboleton_bone' },
      { item: 'born_in_chaos_v1:fused_bone' },
      { item: 'bhc:wither_bone' },
      { item: 'undergarden:brute_tusk' },
      { item: 'minecraft:bone' },
      { item: 'born_in_chaos_v1:shattered_skull' },
      { item: 'born_in_chaos_v1:nightmare_stalker_skull' }
    ],
    result: { id: 'minecraft:bone_meal', count: 3 },
    time: 8,
    tier: 'horse_only'
  })
})

// kubejsstudio custom: decursio_companion:grindstone_quern_from_minecraft_gravel
ServerEvents.generateData('after_mods', e => {
  e.json('decursio_companion:recipe/grindstone_quern_from_minecraft_gravel', {
    type: 'horsepowered:grinding',
    ingredient: { item: 'minecraft:gravel' },
    result: { id: 'minecraft:sand', count: 1 },
    time: 8,
    tier: 'horse_only'
  })
})

// kubejsstudio custom: decursio_companion:grindstone_quern_from_minecraft_cactus
ServerEvents.generateData('after_mods', e => {
  e.json('decursio_companion:recipe/grindstone_quern_from_minecraft_cactus', {
    type: 'horsepowered:grinding',
    ingredient: { item: 'minecraft:cactus' },
    result: { id: 'minecraft:green_dye', count: 1 },
    time: 8,
    tier: 'horse_only'
  })
})

// kubejsstudio custom: decursio_companion:grindstone_quern_from_minecraft_wither_rose
ServerEvents.generateData('after_mods', e => {
  e.json(
    'decursio_companion:recipe/grindstone_quern_from_minecraft_wither_rose',
    {
      type: 'horsepowered:grinding',
      ingredient: { item: 'minecraft:wither_rose' },
      result: { id: 'minecraft:black_dye', count: 1 },
      time: 8,
      tier: 'horse_only'
    }
  )
})

// kubejsstudio custom: decursio_companion:grindstone_quern_from_minecraft_cornflower
ServerEvents.generateData('after_mods', e => {
  e.json(
    'decursio_companion:recipe/grindstone_quern_from_minecraft_cornflower',
    {
      type: 'horsepowered:grinding',
      ingredient: { item: 'minecraft:cornflower' },
      result: { id: 'minecraft:blue_dye', count: 1 },
      time: 8,
      tier: 'horse_only'
    }
  )
})

// kubejsstudio custom: decursio_companion:grindstone_quern_from_minecraft_pitcher_plant
ServerEvents.generateData('after_mods', e => {
  e.json(
    'decursio_companion:recipe/grindstone_quern_from_minecraft_pitcher_plant',
    {
      type: 'horsepowered:grinding',
      ingredient: { item: 'minecraft:pitcher_plant' },
      result: { id: 'minecraft:cyan_dye', count: 2 },
      time: 8,
      tier: 'horse_only'
    }
  )
})

// kubejsstudio custom: decursio_companion:grindstone_quern_from_minecraft_blue_orchid
ServerEvents.generateData('after_mods', e => {
  e.json(
    'decursio_companion:recipe/grindstone_quern_from_minecraft_blue_orchid',
    {
      type: 'horsepowered:grinding',
      ingredient: { item: 'minecraft:blue_orchid' },
      result: { id: 'minecraft:light_blue_dye', count: 1 },
      time: 8,
      tier: 'horse_only'
    }
  )
})

// kubejsstudio custom: decursio_companion:grindstone_quern_from_minecraft_azure_bluet
ServerEvents.generateData('after_mods', e => {
  e.json(
    'decursio_companion:recipe/grindstone_quern_from_minecraft_azure_bluet',
    {
      type: 'horsepowered:grinding',
      ingredient: { item: 'minecraft:azure_bluet' },
      result: { id: 'minecraft:light_gray_dye', count: 1 },
      time: 8,
      tier: 'horse_only'
    }
  )
})

// kubejsstudio custom: decursio_companion:grindstone_quern_from_minecraft_oxeye_daisy
ServerEvents.generateData('after_mods', e => {
  e.json(
    'decursio_companion:recipe/grindstone_quern_from_minecraft_oxeye_daisy',
    {
      type: 'horsepowered:grinding',
      ingredient: { item: 'minecraft:oxeye_daisy' },
      result: { id: 'minecraft:light_gray_dye', count: 1 },
      time: 8,
      tier: 'horse_only'
    }
  )
})

// kubejsstudio custom: decursio_companion:grindstone_quern_from_minecraft_white_tulip
ServerEvents.generateData('after_mods', e => {
  e.json(
    'decursio_companion:recipe/grindstone_quern_from_minecraft_white_tulip',
    {
      type: 'horsepowered:grinding',
      ingredient: { item: 'minecraft:white_tulip' },
      result: { id: 'minecraft:light_gray_dye', count: 1 },
      time: 8,
      tier: 'horse_only'
    }
  )
})

// kubejsstudio custom: decursio_companion:grindstone_quern_from_minecraft_allium
ServerEvents.generateData('after_mods', e => {
  e.json('decursio_companion:recipe/grindstone_quern_from_minecraft_allium', {
    type: 'horsepowered:grinding',
    ingredient: { item: 'minecraft:allium' },
    result: { id: 'minecraft:magenta_dye', count: 1 },
    time: 8,
    tier: 'horse_only'
  })
})

// kubejsstudio custom: decursio_companion:grindstone_quern_from_minecraft_lilac
ServerEvents.generateData('after_mods', e => {
  e.json('decursio_companion:recipe/grindstone_quern_from_minecraft_lilac', {
    type: 'horsepowered:grinding',
    ingredient: { item: 'minecraft:lilac' },
    result: { id: 'minecraft:magenta_dye', count: 2 },
    time: 8,
    tier: 'horse_only'
  })
})

// kubejsstudio custom: decursio_companion:grindstone_quern_from_minecraft_orange_tulip
ServerEvents.generateData('after_mods', e => {
  e.json(
    'decursio_companion:recipe/grindstone_quern_from_minecraft_orange_tulip',
    {
      type: 'horsepowered:grinding',
      ingredient: { item: 'minecraft:orange_tulip' },
      result: { id: 'minecraft:orange_dye', count: 1 },
      time: 8,
      tier: 'horse_only'
    }
  )
})

// kubejsstudio custom: decursio_companion:grindstone_quern_from_minecraft_torchflower
ServerEvents.generateData('after_mods', e => {
  e.json(
    'decursio_companion:recipe/grindstone_quern_from_minecraft_torchflower',
    {
      type: 'horsepowered:grinding',
      ingredient: { item: 'minecraft:torchflower' },
      result: { id: 'minecraft:orange_dye', count: 1 },
      time: 8,
      tier: 'horse_only'
    }
  )
})

// kubejsstudio custom: decursio_companion:grindstone_quern_from_minecraft_peony
ServerEvents.generateData('after_mods', e => {
  e.json('decursio_companion:recipe/grindstone_quern_from_minecraft_peony', {
    type: 'horsepowered:grinding',
    ingredient: { item: 'minecraft:peony' },
    result: { id: 'minecraft:pink_dye', count: 2 },
    time: 8,
    tier: 'horse_only'
  })
})

// kubejsstudio custom: decursio_companion:grindstone_quern_from_minecraft_pink_petals
ServerEvents.generateData('after_mods', e => {
  e.json(
    'decursio_companion:recipe/grindstone_quern_from_minecraft_pink_petals',
    {
      type: 'horsepowered:grinding',
      ingredient: { item: 'minecraft:pink_petals' },
      result: { id: 'minecraft:pink_dye', count: 1 },
      time: 8,
      tier: 'horse_only'
    }
  )
})

// kubejsstudio custom: decursio_companion:grindstone_quern_from_minecraft_pink_tulip
ServerEvents.generateData('after_mods', e => {
  e.json(
    'decursio_companion:recipe/grindstone_quern_from_minecraft_pink_tulip',
    {
      type: 'horsepowered:grinding',
      ingredient: { item: 'minecraft:pink_tulip' },
      result: { id: 'minecraft:pink_dye', count: 1 },
      time: 8,
      tier: 'horse_only'
    }
  )
})

// kubejsstudio custom: decursio_companion:grindstone_quern_from_minecraft_poppy
ServerEvents.generateData('after_mods', e => {
  e.json('decursio_companion:recipe/grindstone_quern_from_minecraft_poppy', {
    type: 'horsepowered:grinding',
    ingredient: { item: 'minecraft:poppy' },
    result: { id: 'minecraft:red_dye', count: 1 },
    time: 8,
    tier: 'horse_only'
  })
})

// kubejsstudio custom: decursio_companion:grindstone_quern_from_minecraft_rose_bush
ServerEvents.generateData('after_mods', e => {
  e.json(
    'decursio_companion:recipe/grindstone_quern_from_minecraft_rose_bush',
    {
      type: 'horsepowered:grinding',
      ingredient: { item: 'minecraft:rose_bush' },
      result: { id: 'minecraft:red_dye', count: 2 },
      time: 8,
      tier: 'horse_only'
    }
  )
})

// kubejsstudio custom: decursio_companion:grindstone_quern_from_minecraft_red_tulip
ServerEvents.generateData('after_mods', e => {
  e.json(
    'decursio_companion:recipe/grindstone_quern_from_minecraft_red_tulip',
    {
      type: 'horsepowered:grinding',
      ingredient: { item: 'minecraft:red_tulip' },
      result: { id: 'minecraft:red_dye', count: 1 },
      time: 8,
      tier: 'horse_only'
    }
  )
})

// kubejsstudio custom: decursio_companion:grindstone_quern_from_minecraft_lily_of_the_valley
ServerEvents.generateData('after_mods', e => {
  e.json(
    'decursio_companion:recipe/grindstone_quern_from_minecraft_lily_of_the_valley',
    {
      type: 'horsepowered:grinding',
      ingredient: { item: 'minecraft:lily_of_the_valley' },
      result: { id: 'minecraft:white_dye', count: 1 },
      time: 8,
      tier: 'horse_only'
    }
  )
})

// kubejsstudio custom: decursio_companion:grindstone_quern_from_minecraft_dandelion
ServerEvents.generateData('after_mods', e => {
  e.json(
    'decursio_companion:recipe/grindstone_quern_from_minecraft_dandelion',
    {
      type: 'horsepowered:grinding',
      ingredient: { item: 'minecraft:dandelion' },
      result: { id: 'minecraft:yellow_dye', count: 1 },
      time: 8,
      tier: 'horse_only'
    }
  )
})

// kubejsstudio custom: decursio_companion:grindstone_quern_from_minecraft_sunflower
ServerEvents.generateData('after_mods', e => {
  e.json(
    'decursio_companion:recipe/grindstone_quern_from_minecraft_sunflower',
    {
      type: 'horsepowered:grinding',
      ingredient: { item: 'minecraft:sunflower' },
      result: { id: 'minecraft:yellow_dye', count: 2 },
      time: 8,
      tier: 'horse_only'
    }
  )
})

// kubejsstudio custom: decursio_companion:grindstone_quern_from_eternal_starlight_blue_crystalfleur
ServerEvents.generateData('after_mods', e => {
  e.json(
    'decursio_companion:recipe/grindstone_quern_from_eternal_starlight_blue_crystalfleur',
    {
      type: 'horsepowered:grinding',
      ingredient: { item: 'eternal_starlight:blue_crystalfleur' },
      result: { id: 'minecraft:blue_dye', count: 1 },
      time: 8,
      tier: 'horse_only'
    }
  )
})

// kubejsstudio custom: decursio_companion:grindstone_quern_from_eternal_starlight_starlight_flower
ServerEvents.generateData('after_mods', e => {
  e.json(
    'decursio_companion:recipe/grindstone_quern_from_eternal_starlight_starlight_flower',
    {
      type: 'horsepowered:grinding',
      ingredient: { item: 'eternal_starlight:starlight_flower' },
      result: { id: 'minecraft:blue_dye', count: 1 },
      time: 8,
      tier: 'horse_only'
    }
  )
})

// kubejsstudio custom: decursio_companion:grindstone_quern_from_eternal_starlight_conebloom
ServerEvents.generateData('after_mods', e => {
  e.json(
    'decursio_companion:recipe/grindstone_quern_from_eternal_starlight_conebloom',
    {
      type: 'horsepowered:grinding',
      ingredient: { item: 'eternal_starlight:conebloom' },
      result: { id: 'minecraft:brown_dye', count: 1 },
      time: 8,
      tier: 'horse_only'
    }
  )
})

// kubejsstudio custom: decursio_companion:grindstone_quern_from_eternal_starlight_swamp_rose
ServerEvents.generateData('after_mods', e => {
  e.json(
    'decursio_companion:recipe/grindstone_quern_from_eternal_starlight_swamp_rose',
    {
      type: 'horsepowered:grinding',
      ingredient: { item: 'eternal_starlight:swamp_rose' },
      result: { id: 'minecraft:green_dye', count: 1 },
      time: 8,
      tier: 'horse_only'
    }
  )
})

// kubejsstudio custom: decursio_companion:grindstone_quern_from_eternal_starlight_orange_scarlet_bud
ServerEvents.generateData('after_mods', e => {
  e.json(
    'decursio_companion:recipe/grindstone_quern_from_eternal_starlight_orange_scarlet_bud',
    {
      type: 'horsepowered:grinding',
      ingredient: { item: 'eternal_starlight:orange_scarlet_bud' },
      result: { id: 'minecraft:orange_dye', count: 1 },
      time: 8,
      tier: 'horse_only'
    }
  )
})

// kubejsstudio custom: decursio_companion:grindstone_quern_from_eternal_starlight_sunset_thornbloom
ServerEvents.generateData('after_mods', e => {
  e.json(
    'decursio_companion:recipe/grindstone_quern_from_eternal_starlight_sunset_thornbloom',
    {
      type: 'horsepowered:grinding',
      ingredient: { item: 'eternal_starlight:sunset_thornbloom' },
      result: { id: 'minecraft:orange_dye', count: 1 },
      time: 8,
      tier: 'horse_only'
    }
  )
})

// kubejsstudio custom: decursio_companion:grindstone_quern_from_eternal_starlight_withered_starlight_flower
ServerEvents.generateData('after_mods', e => {
  e.json(
    'decursio_companion:recipe/grindstone_quern_from_eternal_starlight_withered_starlight_flower',
    {
      type: 'horsepowered:grinding',
      ingredient: { item: 'eternal_starlight:withered_starlight_flower' },
      result: { id: 'minecraft:orange_dye', count: 1 },
      time: 8,
      tier: 'horse_only'
    }
  )
})

// kubejsstudio custom: decursio_companion:grindstone_quern_from_eternal_starlight_pink_rose
ServerEvents.generateData('after_mods', e => {
  e.json(
    'decursio_companion:recipe/grindstone_quern_from_eternal_starlight_pink_rose',
    {
      type: 'horsepowered:grinding',
      ingredient: { item: 'eternal_starlight:pink_rose' },
      result: { id: 'minecraft:pink_dye', count: 1 },
      time: 8,
      tier: 'horse_only'
    }
  )
})

// kubejsstudio custom: decursio_companion:grindstone_quern_from_eternal_starlight_pink_rose_bush
ServerEvents.generateData('after_mods', e => {
  e.json(
    'decursio_companion:recipe/grindstone_quern_from_eternal_starlight_pink_rose_bush',
    {
      type: 'horsepowered:grinding',
      ingredient: { item: 'eternal_starlight:pink_rose_bush' },
      result: { id: 'minecraft:pink_dye', count: 1 },
      time: 8,
      tier: 'horse_only'
    }
  )
})

// kubejsstudio custom: decursio_companion:grindstone_quern_from_eternal_starlight_whisperbloom
ServerEvents.generateData('after_mods', e => {
  e.json(
    'decursio_companion:recipe/grindstone_quern_from_eternal_starlight_whisperbloom',
    {
      type: 'horsepowered:grinding',
      ingredient: { item: 'eternal_starlight:whisperbloom' },
      result: { id: 'minecraft:pink_dye', count: 1 },
      time: 8,
      tier: 'horse_only'
    }
  )
})

// kubejsstudio custom: decursio_companion:grindstone_quern_from_eternal_starlight_desert_amethysia
ServerEvents.generateData('after_mods', e => {
  e.json(
    'decursio_companion:recipe/grindstone_quern_from_eternal_starlight_desert_amethysia',
    {
      type: 'horsepowered:grinding',
      ingredient: { item: 'eternal_starlight:desert_amethysia' },
      result: { id: 'minecraft:purple_dye', count: 1 },
      time: 8,
      tier: 'horse_only'
    }
  )
})

// kubejsstudio custom: decursio_companion:grindstone_quern_from_eternal_starlight_purple_scarlet_bud
ServerEvents.generateData('after_mods', e => {
  e.json(
    'decursio_companion:recipe/grindstone_quern_from_eternal_starlight_purple_scarlet_bud',
    {
      type: 'horsepowered:grinding',
      ingredient: { item: 'eternal_starlight:purple_scarlet_bud' },
      result: { id: 'minecraft:purple_dye', count: 1 },
      time: 8,
      tier: 'horse_only'
    }
  )
})

// kubejsstudio custom: decursio_companion:grindstone_quern_from_eternal_starlight_withered_desert_amethysia
ServerEvents.generateData('after_mods', e => {
  e.json(
    'decursio_companion:recipe/grindstone_quern_from_eternal_starlight_withered_desert_amethysia',
    {
      type: 'horsepowered:grinding',
      ingredient: { item: 'eternal_starlight:withered_desert_amethysia' },
      result: { id: 'minecraft:purple_dye', count: 1 },
      time: 8,
      tier: 'horse_only'
    }
  )
})

// kubejsstudio custom: decursio_companion:grindstone_quern_from_eternal_starlight_fire_orchid
ServerEvents.generateData('after_mods', e => {
  e.json(
    'decursio_companion:recipe/grindstone_quern_from_eternal_starlight_fire_orchid',
    {
      type: 'horsepowered:grinding',
      ingredient: { item: 'eternal_starlight:fire_orchid' },
      result: { id: 'minecraft:red_dye', count: 1 },
      time: 8,
      tier: 'horse_only'
    }
  )
})

// kubejsstudio custom: decursio_companion:grindstone_quern_from_eternal_starlight_red_crystalfleur
ServerEvents.generateData('after_mods', e => {
  e.json(
    'decursio_companion:recipe/grindstone_quern_from_eternal_starlight_red_crystalfleur',
    {
      type: 'horsepowered:grinding',
      ingredient: { item: 'eternal_starlight:red_crystalfleur' },
      result: { id: 'minecraft:red_dye', count: 1 },
      time: 8,
      tier: 'horse_only'
    }
  )
})

// kubejsstudio custom: decursio_companion:grindstone_quern_from_eternal_starlight_red_scarlet_bud
ServerEvents.generateData('after_mods', e => {
  e.json(
    'decursio_companion:recipe/grindstone_quern_from_eternal_starlight_red_scarlet_bud',
    {
      type: 'horsepowered:grinding',
      ingredient: { item: 'eternal_starlight:red_scarlet_bud' },
      result: { id: 'minecraft:red_dye', count: 1 },
      time: 8,
      tier: 'horse_only'
    }
  )
})

// kubejsstudio custom: decursio_companion:grindstone_quern_from_eternal_starlight_red_velvetumoss_flower
ServerEvents.generateData('after_mods', e => {
  e.json(
    'decursio_companion:recipe/grindstone_quern_from_eternal_starlight_red_velvetumoss_flower',
    {
      type: 'horsepowered:grinding',
      ingredient: { item: 'eternal_starlight:red_velvetumoss_flower' },
      result: { id: 'minecraft:red_dye', count: 1 },
      time: 8,
      tier: 'horse_only'
    }
  )
})

// kubejsstudio custom: decursio_companion:grindstone_quern_from_eternal_starlight_aureate_flower
ServerEvents.generateData('after_mods', e => {
  e.json(
    'decursio_companion:recipe/grindstone_quern_from_eternal_starlight_aureate_flower',
    {
      type: 'horsepowered:grinding',
      ingredient: { item: 'eternal_starlight:aureate_flower' },
      result: { id: 'minecraft:yellow_dye', count: 1 },
      time: 8,
      tier: 'horse_only'
    }
  )
})

// kubejsstudio custom: decursio_companion:grindstone_quern_from_eternal_starlight_sacred_starlight_flower
ServerEvents.generateData('after_mods', e => {
  e.json(
    'decursio_companion:recipe/grindstone_quern_from_eternal_starlight_sacred_starlight_flower',
    {
      type: 'horsepowered:grinding',
      ingredient: { item: 'eternal_starlight:sacred_starlight_flower' },
      result: { id: 'minecraft:yellow_dye', count: 1 },
      time: 8,
      tier: 'horse_only'
    }
  )
})

// kubejsstudio custom: decursio_companion:grindstone_quern_from_eternal_starlight_starlight_torchflower
ServerEvents.generateData('after_mods', e => {
  e.json(
    'decursio_companion:recipe/grindstone_quern_from_eternal_starlight_starlight_torchflower',
    {
      type: 'horsepowered:grinding',
      ingredient: { item: 'eternal_starlight:starlight_torchflower' },
      result: { id: 'minecraft:yellow_dye', count: 1 },
      time: 8,
      tier: 'horse_only'
    }
  )
})

// kubejsstudio custom: decursio_companion:grindstone_quern_from_goety_corpse_blossom
ServerEvents.generateData('after_mods', e => {
  e.json(
    'decursio_companion:recipe/grindstone_quern_from_goety_corpse_blossom',
    {
      type: 'horsepowered:grinding',
      ingredient: { item: 'goety:corpse_blossom' },
      result: { id: 'minecraft:magenta_dye', count: 2 },
      time: 8,
      tier: 'horse_only'
    }
  )
})

// kubejsstudio custom: decursio_companion:grindstone_quern_from_natures_spirit_dwarf_blossoms
ServerEvents.generateData('after_mods', e => {
  e.json(
    'decursio_companion:recipe/grindstone_quern_from_natures_spirit_dwarf_blossoms',
    {
      type: 'horsepowered:grinding',
      ingredient: { item: 'natures_spirit:dwarf_blossoms' },
      result: { id: 'minecraft:pink_dye', count: 1 },
      time: 8,
      tier: 'horse_only'
    }
  )
})

// kubejsstudio custom: decursio_companion:grindstone_quern_from_natures_spirit_yellow_wildflower
ServerEvents.generateData('after_mods', e => {
  e.json(
    'decursio_companion:recipe/grindstone_quern_from_natures_spirit_yellow_wildflower',
    {
      type: 'horsepowered:grinding',
      ingredient: { item: 'natures_spirit:yellow_wildflower' },
      result: { id: 'minecraft:yellow_dye', count: 2 },
      time: 8,
      tier: 'horse_only'
    }
  )
})

// kubejsstudio custom: decursio_companion:grindstone_quern_from_natures_spirit_red_heather
ServerEvents.generateData('after_mods', e => {
  e.json(
    'decursio_companion:recipe/grindstone_quern_from_natures_spirit_red_heather',
    {
      type: 'horsepowered:grinding',
      ingredient: { item: 'natures_spirit:red_heather' },
      result: { id: 'minecraft:red_dye', count: 2 },
      time: 8,
      tier: 'horse_only'
    }
  )
})

// kubejsstudio custom: decursio_companion:grindstone_quern_from_natures_spirit_snapdragon
ServerEvents.generateData('after_mods', e => {
  e.json(
    'decursio_companion:recipe/grindstone_quern_from_natures_spirit_snapdragon',
    {
      type: 'horsepowered:grinding',
      ingredient: { item: 'natures_spirit:snapdragon' },
      result: { id: 'minecraft:pink_dye', count: 2 },
      time: 8,
      tier: 'horse_only'
    }
  )
})

// kubejsstudio custom: decursio_companion:grindstone_quern_from_natures_spirit_lavender
ServerEvents.generateData('after_mods', e => {
  e.json(
    'decursio_companion:recipe/grindstone_quern_from_natures_spirit_lavender',
    {
      type: 'horsepowered:grinding',
      ingredient: { item: 'natures_spirit:lavender' },
      result: { id: 'minecraft:purple_dye', count: 4 },
      time: 8,
      tier: 'horse_only'
    }
  )
})

// kubejsstudio custom: decursio_companion:grindstone_quern_from_natures_spirit_anemone
ServerEvents.generateData('after_mods', e => {
  e.json(
    'decursio_companion:recipe/grindstone_quern_from_natures_spirit_anemone',
    {
      type: 'horsepowered:grinding',
      ingredient: { item: 'natures_spirit:anemone' },
      result: { id: 'minecraft:magenta_dye', count: 1 },
      time: 8,
      tier: 'horse_only'
    }
  )
})

// kubejsstudio custom: decursio_companion:grindstone_quern_from_natures_spirit_gardenia
ServerEvents.generateData('after_mods', e => {
  e.json(
    'decursio_companion:recipe/grindstone_quern_from_natures_spirit_gardenia',
    {
      type: 'horsepowered:grinding',
      ingredient: { item: 'natures_spirit:gardenia' },
      result: { id: 'minecraft:white_dye', count: 2 },
      time: 8,
      tier: 'horse_only'
    }
  )
})

// kubejsstudio custom: decursio_companion:grindstone_quern_from_natures_spirit_bluebell
ServerEvents.generateData('after_mods', e => {
  e.json(
    'decursio_companion:recipe/grindstone_quern_from_natures_spirit_bluebell',
    {
      type: 'horsepowered:grinding',
      ingredient: { item: 'natures_spirit:bluebell' },
      result: { id: 'minecraft:blue_dye', count: 2 },
      time: 8,
      tier: 'horse_only'
    }
  )
})

// kubejsstudio custom: decursio_companion:grindstone_quern_from_natures_spirit_foxglove
ServerEvents.generateData('after_mods', e => {
  e.json(
    'decursio_companion:recipe/grindstone_quern_from_natures_spirit_foxglove',
    {
      type: 'horsepowered:grinding',
      ingredient: { item: 'natures_spirit:foxglove' },
      result: { id: 'minecraft:purple_dye', count: 2 },
      time: 8,
      tier: 'horse_only'
    }
  )
})

// kubejsstudio custom: decursio_companion:grindstone_quern_from_natures_spirit_tiger_lily
ServerEvents.generateData('after_mods', e => {
  e.json(
    'decursio_companion:recipe/grindstone_quern_from_natures_spirit_tiger_lily',
    {
      type: 'horsepowered:grinding',
      ingredient: { item: 'natures_spirit:tiger_lily' },
      result: { id: 'minecraft:orange_dye', count: 2 },
      time: 8,
      tier: 'horse_only'
    }
  )
})

// kubejsstudio custom: decursio_companion:grindstone_quern_from_natures_spirit_blue_iris
ServerEvents.generateData('after_mods', e => {
  e.json(
    'decursio_companion:recipe/grindstone_quern_from_natures_spirit_blue_iris',
    {
      type: 'horsepowered:grinding',
      ingredient: { item: 'natures_spirit:blue_iris' },
      result: { id: 'minecraft:light_blue_dye', count: 1 },
      time: 8,
      tier: 'horse_only'
    }
  )
})

// kubejsstudio custom: decursio_companion:grindstone_quern_from_natures_spirit_marigold
ServerEvents.generateData('after_mods', e => {
  e.json(
    'decursio_companion:recipe/grindstone_quern_from_natures_spirit_marigold',
    {
      type: 'horsepowered:grinding',
      ingredient: { item: 'natures_spirit:marigold' },
      result: { id: 'minecraft:orange_dye', count: 2 },
      time: 8,
      tier: 'horse_only'
    }
  )
})

// kubejsstudio custom: decursio_companion:grindstone_quern_from_natures_spirit_purple_heather
ServerEvents.generateData('after_mods', e => {
  e.json(
    'decursio_companion:recipe/grindstone_quern_from_natures_spirit_purple_heather',
    {
      type: 'horsepowered:grinding',
      ingredient: { item: 'natures_spirit:purple_heather' },
      result: { id: 'minecraft:purple_dye', count: 2 },
      time: 8,
      tier: 'horse_only'
    }
  )
})

// kubejsstudio custom: decursio_companion:grindstone_quern_from_natures_spirit_bleeding_heart
ServerEvents.generateData('after_mods', e => {
  e.json(
    'decursio_companion:recipe/grindstone_quern_from_natures_spirit_bleeding_heart',
    {
      type: 'horsepowered:grinding',
      ingredient: { item: 'natures_spirit:bleeding_heart' },
      result: { id: 'minecraft:pink_dye', count: 4 },
      time: 8,
      tier: 'horse_only'
    }
  )
})

// kubejsstudio custom: decursio_companion:grindstone_quern_from_natures_spirit_hibiscus
ServerEvents.generateData('after_mods', e => {
  e.json(
    'decursio_companion:recipe/grindstone_quern_from_natures_spirit_hibiscus',
    {
      type: 'horsepowered:grinding',
      ingredient: { item: 'natures_spirit:hibiscus' },
      result: { id: 'minecraft:red_dye', count: 1 },
      time: 8,
      tier: 'horse_only'
    }
  )
})

// kubejsstudio custom: decursio_companion:grindstone_quern_from_natures_spirit_helvola_flower
ServerEvents.generateData('after_mods', e => {
  e.json(
    'decursio_companion:recipe/grindstone_quern_from_natures_spirit_helvola_flower',
    {
      type: 'horsepowered:grinding',
      ingredient: { item: 'natures_spirit:helvola_flower' },
      result: { id: 'minecraft:white_dye', count: 1 },
      time: 8,
      tier: 'horse_only'
    }
  )
})

// kubejsstudio custom: decursio_companion:grindstone_quern_from_natures_spirit_blue_bulbs
ServerEvents.generateData('after_mods', e => {
  e.json(
    'decursio_companion:recipe/grindstone_quern_from_natures_spirit_blue_bulbs',
    {
      type: 'horsepowered:grinding',
      ingredient: { item: 'natures_spirit:blue_bulbs' },
      result: { id: 'minecraft:blue_dye', count: 4 },
      time: 8,
      tier: 'horse_only'
    }
  )
})

// kubejsstudio custom: decursio_companion:grindstone_quern_from_natures_spirit_ruby_blossoms
ServerEvents.generateData('after_mods', e => {
  e.json(
    'decursio_companion:recipe/grindstone_quern_from_natures_spirit_ruby_blossoms',
    {
      type: 'horsepowered:grinding',
      ingredient: { item: 'natures_spirit:ruby_blossoms' },
      result: { id: 'minecraft:red_dye', count: 2 },
      time: 8,
      tier: 'horse_only'
    }
  )
})

// kubejsstudio custom: decursio_companion:grindstone_quern_from_natures_spirit_purple_wildflower
ServerEvents.generateData('after_mods', e => {
  e.json(
    'decursio_companion:recipe/grindstone_quern_from_natures_spirit_purple_wildflower',
    {
      type: 'horsepowered:grinding',
      ingredient: { item: 'natures_spirit:purple_wildflower' },
      result: { id: 'minecraft:purple_dye', count: 2 },
      time: 8,
      tier: 'horse_only'
    }
  )
})

// kubejsstudio custom: decursio_companion:grindstone_quern_from_natures_spirit_carnation
ServerEvents.generateData('after_mods', e => {
  e.json(
    'decursio_companion:recipe/grindstone_quern_from_natures_spirit_carnation',
    {
      type: 'horsepowered:grinding',
      ingredient: { item: 'natures_spirit:carnation' },
      result: { id: 'minecraft:red_dye', count: 4 },
      time: 8,
      tier: 'horse_only'
    }
  )
})

// kubejsstudio custom: decursio_companion:grindstone_quern_from_natures_spirit_black_iris
ServerEvents.generateData('after_mods', e => {
  e.json(
    'decursio_companion:recipe/grindstone_quern_from_natures_spirit_black_iris',
    {
      type: 'horsepowered:grinding',
      ingredient: { item: 'natures_spirit:black_iris' },
      result: { id: 'minecraft:black_dye', count: 1 },
      time: 8,
      tier: 'horse_only'
    }
  )
})

// kubejsstudio custom: decursio_companion:grindstone_quern_from_natures_spirit_protea
ServerEvents.generateData('after_mods', e => {
  e.json(
    'decursio_companion:recipe/grindstone_quern_from_natures_spirit_protea',
    {
      type: 'horsepowered:grinding',
      ingredient: { item: 'natures_spirit:protea' },
      result: { id: 'minecraft:pink_dye', count: 1 },
      time: 8,
      tier: 'horse_only'
    }
  )
})

// kubejsstudio custom: decursio_companion:grindstone_quern_from_natures_spirit_begonia
ServerEvents.generateData('after_mods', e => {
  e.json(
    'decursio_companion:recipe/grindstone_quern_from_natures_spirit_begonia',
    {
      type: 'horsepowered:grinding',
      ingredient: { item: 'natures_spirit:begonia' },
      result: { id: 'minecraft:orange_dye', count: 2 },
      time: 8,
      tier: 'horse_only'
    }
  )
})

// kubejsstudio custom: decursio_companion:grindstone_quern_from_natures_spirit_white_heather
ServerEvents.generateData('after_mods', e => {
  e.json(
    'decursio_companion:recipe/grindstone_quern_from_natures_spirit_white_heather',
    {
      type: 'horsepowered:grinding',
      ingredient: { item: 'natures_spirit:white_heather' },
      result: { id: 'minecraft:white_dye', count: 2 },
      time: 8,
      tier: 'horse_only'
    }
  )
})

// kubejsstudio custom: decursio_companion:grindstone_quern_from_natures_spirit_lotus_flower
ServerEvents.generateData('after_mods', e => {
  e.json(
    'decursio_companion:recipe/grindstone_quern_from_natures_spirit_lotus_flower',
    {
      type: 'horsepowered:grinding',
      ingredient: { item: 'natures_spirit:lotus_flower' },
      result: { id: 'minecraft:pink_dye', count: 1 },
      time: 8,
      tier: 'horse_only'
    }
  )
})

// kubejsstudio custom: decursio_companion:grindstone_quern_from_undergarden_amorous_bristle
ServerEvents.generateData('after_mods', e => {
  e.json(
    'decursio_companion:recipe/grindstone_quern_from_undergarden_amorous_bristle',
    {
      type: 'horsepowered:grinding',
      ingredient: { item: 'undergarden:amorous_bristle' },
      result: { id: 'minecraft:pink_dye', count: 1 },
      time: 8,
      tier: 'horse_only'
    }
  )
})

// kubejsstudio custom: decursio_companion:grindstone_quern_from_undergarden_miserabell
ServerEvents.generateData('after_mods', e => {
  e.json(
    'decursio_companion:recipe/grindstone_quern_from_undergarden_miserabell',
    {
      type: 'horsepowered:grinding',
      ingredient: { item: 'undergarden:miserabell' },
      result: { id: 'minecraft:light_blue_dye', count: 1 },
      time: 8,
      tier: 'horse_only'
    }
  )
})

// kubejsstudio custom: decursio_companion:grindstone_quern_from_undergarden_butterbunch
ServerEvents.generateData('after_mods', e => {
  e.json(
    'decursio_companion:recipe/grindstone_quern_from_undergarden_butterbunch',
    {
      type: 'horsepowered:grinding',
      ingredient: { item: 'undergarden:butterbunch' },
      result: { id: 'minecraft:yellow_dye', count: 1 },
      time: 8,
      tier: 'horse_only'
    }
  )
})

// kubejsstudio custom: decursio_companion:grindstone_quern_from_twilightforest_thorn_rose
ServerEvents.generateData('after_mods', e => {
  e.json(
    'decursio_companion:recipe/grindstone_quern_from_twilightforest_thorn_rose',
    {
      type: 'horsepowered:grinding',
      ingredient: { item: 'twilightforest:thorn_rose' },
      result: { id: 'minecraft:red_dye', count: 1 },
      time: 8,
      tier: 'horse_only'
    }
  )
})

// kubejsstudio custom: decursio_companion:grindstone_cobblestone_to_gravel
ServerEvents.generateData('after_mods', e => {
  e.json('decursio_companion:recipe/grindstone_cobblestone_to_gravel', {
    type: 'horsepowered:grinding',
    ingredient: { item: 'minecraft:cobblestone' },
    result: { id: 'minecraft:gravel', count: 1 },
    time: 8,
    tier: 'horse_only'
  })
})

// kubejsstudio custom: decursio_companion:grindstone_hay_bale_to_flour
ServerEvents.generateData('after_mods', e => {
  e.json('decursio_companion:recipe/grindstone_hay_bale_to_flour', {
    type: 'horsepowered:grinding',
    ingredient: { item: 'minecraft:hay_block' },
    result: { id: 'firstworks:flour', count: 9 },
    time: 8,
    tier: 'horse_only'
  })
})

// kubejsstudio custom: decursio_companion:grindstone_rice_bale_to_rice
ServerEvents.generateData('after_mods', e => {
  e.json('decursio_companion:recipe/grindstone_rice_bale_to_rice', {
    type: 'horsepowered:grinding',
    ingredient: { item: 'farmersdelight:rice_bale' },
    result: { id: 'farmersdelight:rice', count: 9 },
    time: 8,
    tier: 'horse_only'
  })
})

// kubejsstudio custom: decursio_companion:grindstone_raw_copper_to_dust
ServerEvents.generateData('after_mods', e => {
  e.json('decursio_companion:recipe/grindstone_raw_copper_to_dust', {
    type: 'horsepowered:grinding',
    ingredient: { tag: 'c:raw_materials/copper' },
    result: { id: 'emendatusenigmatica:copper_dust', count: 1 },
    time: 8,
    tier: 'horse_only'
  })
})

// kubejsstudio custom: decursio_companion:grindstone_raw_lead_to_dust
ServerEvents.generateData('after_mods', e => {
  e.json('decursio_companion:recipe/grindstone_raw_lead_to_dust', {
    type: 'horsepowered:grinding',
    ingredient: { tag: 'c:raw_materials/lead' },
    result: { id: 'emendatusenigmatica:lead_dust', count: 1 },
    time: 8,
    tier: 'horse_only'
  })
})

// kubejsstudio custom: decursio_companion:grindstone_raw_silver_to_dust
ServerEvents.generateData('after_mods', e => {
  e.json('decursio_companion:recipe/grindstone_raw_silver_to_dust', {
    type: 'horsepowered:grinding',
    ingredient: { tag: 'c:raw_materials/silver' },
    result: { id: 'emendatusenigmatica:silver_dust', count: 1 },
    time: 8,
    tier: 'horse_only'
  })
})

// kubejsstudio custom: decursio_companion:grindstone_raw_gold_to_dust
ServerEvents.generateData('after_mods', e => {
  e.json('decursio_companion:recipe/grindstone_raw_gold_to_dust', {
    type: 'horsepowered:grinding',
    ingredient: { tag: 'c:raw_materials/gold' },
    result: { id: 'emendatusenigmatica:gold_dust', count: 1 },
    time: 8,
    tier: 'horse_only'
  })
})
// kubejsstudio custom: decursio_companion:wheel_clay_jar
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/wheel_clay_jar', {
    type: 'firstworks:workshop_processing',
    result: { id: 'witchery:clay_jar' },
    ingredient: { item: 'minecraft:clay_ball' },
    station: 'pottery_wheel',
    input_count: 1,
    work: 40
  })
})
// kubejsstudio custom: decursio_companion:wheel_unfired_crucible
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/wheel_unfired_crucible', {
    type: 'firstworks:workshop_processing',
    result: { id: 'firstworks:unfired_crucible' },
    ingredient: { item: 'embers:raw_caminite_block' },
    station: 'pottery_wheel',
    input_count: 4,
    work: 80
  })
})
// kubejsstudio custom: decursio_companion:golden_axe_head
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/golden_axe_head', {
    type: 'overgeared:forging',
    category: 'TOOL_HEADS',
    hammering: 3,
    key: { '#': { item: 'overgeared:heated_bronze_ingot' } },
    need_quenching: false,
    pattern: ['##', '# '],
    result: { count: 1, id: 'overgeared:golden_axe_head' },
    show_notification: false,
    tier: 'iron'
  })
})

// kubejsstudio custom: decursio_companion:golden_hoe_head
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/golden_hoe_head', {
    type: 'overgeared:forging',
    category: 'TOOL_HEADS',
    hammering: 3,
    key: { '#': { item: 'overgeared:heated_bronze_ingot' } },
    need_quenching: false,
    pattern: ['##'],
    result: { count: 1, id: 'overgeared:golden_hoe_head' },
    show_notification: false,
    tier: 'iron'
  })
})

// kubejsstudio custom: decursio_companion:golden_pickaxe_head
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/golden_pickaxe_head', {
    type: 'overgeared:forging',
    category: 'TOOL_HEADS',
    hammering: 3,
    key: { '#': { item: 'overgeared:heated_bronze_ingot' } },
    need_quenching: false,
    pattern: ['###'],
    result: { count: 1, id: 'overgeared:golden_pickaxe_head' },
    show_notification: false,
    tier: 'iron'
  })
})

// kubejsstudio custom: decursio_companion:golden_shovel_head
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/golden_shovel_head', {
    type: 'overgeared:forging',
    category: 'TOOL_HEADS',
    hammering: 3,
    key: { '#': { item: 'overgeared:heated_bronze_ingot' } },
    need_quenching: false,
    pattern: ['#'],
    result: { count: 1, id: 'overgeared:golden_shovel_head' },
    show_notification: false,
    tier: 'iron'
  })
})

// kubejsstudio custom: decursio_companion:golden_sword_blade
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/golden_sword_blade', {
    type: 'overgeared:forging',
    category: 'TOOL_HEADS',
    hammering: 3,
    key: { '#': { item: 'overgeared:heated_bronze_ingot' } },
    need_quenching: false,
    pattern: ['#', '#'],
    result: { count: 1, id: 'overgeared:golden_sword_blade' },
    show_notification: false,
    tier: 'iron'
  })
})

// kubejsstudio custom: mazusfurnaces_overgeared_compat:bloomery/recycle_gold
ServerEvents.generateData('after_mods', event => {
  event.json('mazusfurnaces_overgeared_compat:recipe/bloomery/recycle_gold', {
    type: 'mazusfurnaces_overgeared_compat:recycling',
    furnace: 'bloomery',
    pieces: [
      {
        ingredient: { item: 'overgeared:golden_pickaxe_head' },
        units: 27
      },
      {
        ingredient: { item: 'overgeared:golden_axe_head' },
        units: 27
      },
      {
        ingredient: { item: 'overgeared:golden_sword_blade' },
        units: 18
      },
      {
        ingredient: { item: 'overgeared:golden_hoe_head' },
        units: 18
      },
      {
        ingredient: { item: 'overgeared:golden_shovel_head' },
        units: 9
      }
    ],
    ingot: { id: 'emendatusenigmatica:bronze_ingot' },
    nugget: { id: 'emendatusenigmatica:bronze_nugget' },
    experience: 0.1,
    cookingtime: 240,
    min_temperature: 1064
  })
})
// kubejsstudio custom: mazusfurnaces_overgeared_compat:iron_furnace/recycle_gold
ServerEvents.generateData('after_mods', event => {
  event.json(
    'mazusfurnaces_overgeared_compat:recipe/iron_furnace/recycle_gold',
    {
      type: 'mazusfurnaces_overgeared_compat:recycling',
      furnace: 'iron_furnace',
      pieces: [
        {
          ingredient: { item: 'overgeared:golden_pickaxe_head' },
          units: 27
        },
        {
          ingredient: { item: 'overgeared:golden_axe_head' },
          units: 27
        },
        {
          ingredient: { item: 'overgeared:golden_sword_blade' },
          units: 18
        },
        {
          ingredient: { item: 'overgeared:golden_hoe_head' },
          units: 18
        },
        {
          ingredient: { item: 'overgeared:golden_shovel_head' },
          units: 9
        }
      ],
      ingot: { id: 'emendatusenigmatica:bronze_ingot' },
      nugget: { id: 'emendatusenigmatica:bronze_nugget' },
      experience: 0.1,
      cookingtime: 360,
      min_temperature: 1064
    }
  )
})
// kubejsstudio custom: decursio_companion:iron_bells
ServerEvents.recipes(event => {
  event
    .shaped('totemic:iron_bells', [' # ', '#A#', ' # '], {
      '#': '#c:plates/copper',
      A: '#c:nuggets/copper'
    })
    .id('decursio_companion:iron_bells')
})
// kubejsstudio custom: mazusfurnaces:bloomery/recycle_gold
ServerEvents.generateData('after_mods', event => {
  event.json('mazusfurnaces:recipe/bloomery/recycle_gold', {
    type: 'mazusfurnaces:recycling',
    furnace: 'bloomery',
    pieces: [
      {
        ingredient: { item: 'minecraft:golden_pickaxe' },
        units: 27
      },
      { ingredient: { item: 'minecraft:golden_axe' }, units: 27 },
      { ingredient: { item: 'minecraft:golden_sword' }, units: 18 },
      { ingredient: { item: 'minecraft:golden_hoe' }, units: 18 },
      { ingredient: { item: 'minecraft:golden_shovel' }, units: 9 }
    ],
    ingot: { id: 'emendatusenigmatica:bronze_ingot' },
    nugget: { id: 'emendatusenigmatica:bronze_nugget' },
    experience: 0.1,
    cookingtime: 240,
    min_temperature: 1064
  })
})
// kubejsstudio custom: overgeared:golden_axe_head_from_casting_furnace
ServerEvents.generateData('after_mods', event => {
  event.json('overgeared:recipe/golden_axe_head_from_casting_furnace', {
    type: 'overgeared:casting',
    cookingtime: 100,
    experience: 0.3,
    input: { bronze: 27 },
    need_polishing: true,
    result: { count: 1, id: 'overgeared:golden_axe_head' },
    tool_type: 'axe'
  })
})
// kubejsstudio custom: overgeared:golden_hoe_head_from_casting_furnace
ServerEvents.generateData('after_mods', event => {
  event.json('overgeared:recipe/golden_hoe_head_from_casting_furnace', {
    type: 'overgeared:casting',
    cookingtime: 70,
    experience: 0.2,
    input: { bronze: 18 },
    need_polishing: true,
    result: { count: 1, id: 'overgeared:golden_hoe_head' },
    tool_type: 'hoe'
  })
})
// kubejsstudio custom: overgeared:golden_pickaxe_head_from_casting_furnace
ServerEvents.generateData('after_mods', event => {
  event.json('overgeared:recipe/golden_pickaxe_head_from_casting_furnace', {
    type: 'overgeared:casting',
    cookingtime: 100,
    experience: 0.3,
    input: { bronze: 27 },
    need_polishing: true,
    result: { count: 1, id: 'overgeared:golden_pickaxe_head' },
    tool_type: 'pickaxe'
  })
})
// kubejsstudio custom: overgeared:golden_shovel_head_from_casting_furnace
ServerEvents.generateData('after_mods', event => {
  event.json('overgeared:recipe/golden_shovel_head_from_casting_furnace', {
    type: 'overgeared:casting',
    cookingtime: 80,
    experience: 0.2,
    input: { bronze: 9 },
    need_polishing: true,
    result: { count: 1, id: 'overgeared:golden_shovel_head' },
    tool_type: 'shovel'
  })
})
// kubejsstudio custom: overgeared:golden_sword_blade_from_casting_furnace
ServerEvents.generateData('after_mods', event => {
  event.json('overgeared:recipe/golden_sword_blade_from_casting_furnace', {
    type: 'overgeared:casting',
    cookingtime: 110,
    experience: 0.4,
    input: { bronze: 18 },
    need_polishing: true,
    result: { count: 1, id: 'overgeared:golden_sword_blade' },
    tool_type: 'sword'
  })
})
// kubejsstudio custom: decursio_companion:lead_axe_head_from_casting_furnace
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/lead_axe_head_from_casting_furnace', {
    type: 'overgeared:casting',
    cookingtime: 150,
    experience: 0.4,
    input: { lead: 27 },
    need_polishing: true,
    result: { count: 1, id: 'embers:lead_axe_head' },
    tool_type: 'axe'
  })
})
// kubejsstudio custom: decursio_companion:bronze_hammer_head_from_casting_furnace
ServerEvents.generateData('after_mods', event => {
  event.json(
    'decursio_companion:recipe/bronze_hammer_head_from_casting_furnace',
    {
      type: 'overgeared:casting',
      cookingtime: 100,
      experience: 0.3,
      input: { bronze: 27 },
      need_polishing: true,
      result: { count: 1, id: 'overgeared:steel_hammer_head' },
      tool_type: 'hammer'
    }
  )
})
// kubejsstudio custom: decursio_companion:lead_pickaxe_head_from_casting_furnace
ServerEvents.generateData('after_mods', event => {
  event.json(
    'decursio_companion:recipe/lead_pickaxe_head_from_casting_furnace',
    {
      type: 'overgeared:casting',
      cookingtime: 150,
      experience: 0.4,
      input: { lead: 27 },
      need_polishing: true,
      result: { count: 1, id: 'embers:lead_pickaxe_head' },
      tool_type: 'pickaxe'
    }
  )
})

// kubejsstudio custom: decursio_companion:lead_shovel_head_from_casting_furnace
ServerEvents.generateData('after_mods', event => {
  event.json(
    'decursio_companion:recipe/lead_shovel_head_from_casting_furnace',
    {
      type: 'overgeared:casting',
      cookingtime: 150,
      experience: 0.4,
      input: { lead: 9 },
      need_polishing: true,
      result: { count: 1, id: 'embers:lead_shovel_head' },
      tool_type: 'shovel'
    }
  )
})

// kubejsstudio custom: decursio_companion:lead_hoe_head_from_casting_furnace
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/lead_hoe_head_from_casting_furnace', {
    type: 'overgeared:casting',
    cookingtime: 150,
    experience: 0.4,
    input: { lead: 18 },
    need_polishing: true,
    result: { count: 1, id: 'embers:lead_hoe_head' },
    tool_type: 'hoe'
  })
})

// kubejsstudio custom: decursio_companion:lead_sword_blade_from_casting_furnace
ServerEvents.generateData('after_mods', event => {
  event.json(
    'decursio_companion:recipe/lead_sword_blade_from_casting_furnace',
    {
      type: 'overgeared:casting',
      cookingtime: 150,
      experience: 0.4,
      input: { lead: 18 },
      need_polishing: true,
      result: { count: 1, id: 'embers:lead_sword_blade' },
      tool_type: 'sword'
    }
  )
})

// kubejsstudio custom: decursio_companion:silver_axe_head_from_casting_furnace
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/silver_axe_head_from_casting_furnace', {
    type: 'overgeared:casting',
    cookingtime: 150,
    experience: 0.4,
    input: { silver: 27 },
    need_polishing: true,
    result: { count: 1, id: 'embers:silver_axe_head' },
    tool_type: 'axe'
  })
})

// kubejsstudio custom: decursio_companion:silver_pickaxe_head_from_casting_furnace
ServerEvents.generateData('after_mods', event => {
  event.json(
    'decursio_companion:recipe/silver_pickaxe_head_from_casting_furnace',
    {
      type: 'overgeared:casting',
      cookingtime: 150,
      experience: 0.4,
      input: { silver: 27 },
      need_polishing: true,
      result: { count: 1, id: 'embers:silver_pickaxe_head' },
      tool_type: 'pickaxe'
    }
  )
})

// kubejsstudio custom: decursio_companion:silver_shovel_head_from_casting_furnace
ServerEvents.generateData('after_mods', event => {
  event.json(
    'decursio_companion:recipe/silver_shovel_head_from_casting_furnace',
    {
      type: 'overgeared:casting',
      cookingtime: 150,
      experience: 0.4,
      input: { silver: 9 },
      need_polishing: true,
      result: { count: 1, id: 'embers:silver_shovel_head' },
      tool_type: 'shovel'
    }
  )
})

// kubejsstudio custom: decursio_companion:silver_hoe_head_from_casting_furnace
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/silver_hoe_head_from_casting_furnace', {
    type: 'overgeared:casting',
    cookingtime: 150,
    experience: 0.4,
    input: { silver: 18 },
    need_polishing: true,
    result: { count: 1, id: 'embers:silver_hoe_head' },
    tool_type: 'hoe'
  })
})

// kubejsstudio custom: decursio_companion:silver_sword_blade_from_casting_furnace
ServerEvents.generateData('after_mods', event => {
  event.json(
    'decursio_companion:recipe/silver_sword_blade_from_casting_furnace',
    {
      type: 'overgeared:casting',
      cookingtime: 150,
      experience: 0.4,
      input: { silver: 18 },
      need_polishing: true,
      result: { count: 1, id: 'embers:silver_sword_blade' },
      tool_type: 'sword'
    }
  )
})

// kubejsstudio custom: decursio_companion:copper_axe_head_smithing
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/copper_axe_head_smithing', {
    type: 'overgeared:forging',
    category: 'TOOL_HEADS',
    hammering: 3,
    key: { '#': { item: 'overgeared:heated_copper_ingot' } },
    need_quenching: false,
    pattern: ['##', '# '],
    result: { count: 1, id: 'overgeared:copper_axe_head' },
    show_notification: false,
    tier: 'stone'
  })
})

// kubejsstudio custom: decursio_companion:copper_hoe_head_smithing
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/copper_hoe_head_smithing', {
    type: 'overgeared:forging',

    category: 'TOOL_HEADS',
    hammering: 3,
    key: { '#': { item: 'overgeared:heated_copper_ingot' } },
    need_quenching: false,
    pattern: ['##'],
    result: { count: 1, id: 'overgeared:copper_hoe_head' },
    show_notification: false,
    tier: 'stone'
  })
})

// kubejsstudio custom: decursio_companion:copper_pickaxe_head_smithing
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/copper_pickaxe_head_smithing', {
    type: 'overgeared:forging',

    category: 'TOOL_HEADS',
    hammering: 3,
    key: { '#': { item: 'overgeared:heated_copper_ingot' } },
    need_quenching: false,
    pattern: ['###'],
    result: { count: 1, id: 'overgeared:copper_pickaxe_head' },
    show_notification: false,
    tier: 'stone'
  })
})

// kubejsstudio custom: decursio_companion:copper_shovel_head_smithing
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/copper_shovel_head_smithing', {
    type: 'overgeared:forging',

    category: 'TOOL_HEADS',
    hammering: 3,
    key: { '#': { item: 'overgeared:heated_copper_ingot' } },
    need_quenching: false,
    pattern: ['#'],
    result: { count: 1, id: 'overgeared:copper_shovel_head' },
    show_notification: false,
    tier: 'stone'
  })
})

// kubejsstudio custom: decursio_companion:copper_sword_blade_smithing
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/copper_sword_blade_smithing', {
    type: 'overgeared:forging',

    category: 'TOOL_HEADS',
    hammering: 3,
    key: { '#': { item: 'overgeared:heated_copper_ingot' } },
    need_quenching: false,
    pattern: ['#', '#'],
    result: { count: 1, id: 'overgeared:copper_sword_blade' },
    show_notification: false,
    tier: 'stone'
  })
})

// kubejsstudio custom: decursio_companion:lead_axe_head_smithing
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/lead_axe_head_smithing', {
    type: 'overgeared:forging',

    category: 'TOOL_HEADS',
    hammering: 3,
    key: { '#': { item: 'overgeared:heated_lead_ingot' } },
    need_quenching: false,
    pattern: ['##', '# '],
    result: { count: 1, id: 'embers:lead_axe_head' },
    show_notification: false,
    tier: 'stone'
  })
})

// kubejsstudio custom: decursio_companion:lead_hoe_head_smithing
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/lead_hoe_head_smithing', {
    type: 'overgeared:forging',

    category: 'TOOL_HEADS',
    hammering: 3,
    key: { '#': { item: 'overgeared:heated_lead_ingot' } },
    need_quenching: false,
    pattern: ['##'],
    result: { count: 1, id: 'embers:lead_hoe_head' },
    show_notification: false,
    tier: 'stone'
  })
})

// kubejsstudio custom: decursio_companion:lead_pickaxe_head_smithing
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/lead_pickaxe_head_smithing', {
    type: 'overgeared:forging',

    category: 'TOOL_HEADS',
    hammering: 3,
    key: { '#': { item: 'overgeared:heated_lead_ingot' } },
    need_quenching: false,
    pattern: ['###'],
    result: { count: 1, id: 'embers:lead_pickaxe_head' },
    show_notification: false,
    tier: 'stone'
  })
})

// kubejsstudio custom: decursio_companion:lead_shovel_head_smithing
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/lead_shovel_head_smithing', {
    type: 'overgeared:forging',

    category: 'TOOL_HEADS',
    hammering: 3,
    key: { '#': { item: 'overgeared:heated_lead_ingot' } },
    need_quenching: false,
    pattern: ['#'],
    result: { count: 1, id: 'embers:lead_shovel_head' },
    show_notification: false,
    tier: 'stone'
  })
})

// kubejsstudio custom: decursio_companion:lead_sword_blade_smithing
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/lead_sword_blade_smithing', {
    type: 'overgeared:forging',

    category: 'TOOL_HEADS',
    hammering: 3,
    key: { '#': { item: 'overgeared:heated_lead_ingot' } },
    need_quenching: false,
    pattern: ['#', '#'],
    result: { count: 1, id: 'embers:lead_sword_blade' },
    show_notification: false,
    tier: 'stone'
  })
})

// kubejsstudio custom: decursio_companion:silver_axe_head_smithing
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/silver_axe_head_smithing', {
    type: 'overgeared:forging',

    category: 'TOOL_HEADS',
    hammering: 3,
    key: { '#': { item: 'overgeared:heated_silver_ingot' } },
    need_quenching: false,
    pattern: ['##', '# '],
    result: { count: 1, id: 'embers:silver_axe_head' },
    show_notification: false,
    tier: 'stone'
  })
})

// kubejsstudio custom: decursio_companion:silver_hoe_head_smithing
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/silver_hoe_head_smithing', {
    type: 'overgeared:forging',

    category: 'TOOL_HEADS',
    hammering: 3,
    key: { '#': { item: 'overgeared:heated_silver_ingot' } },
    need_quenching: false,
    pattern: ['##'],
    result: { count: 1, id: 'embers:silver_hoe_head' },
    show_notification: false,
    tier: 'stone'
  })
})

// kubejsstudio custom: decursio_companion:silver_pickaxe_head_smithing
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/silver_pickaxe_head_smithing', {
    type: 'overgeared:forging',

    category: 'TOOL_HEADS',
    hammering: 3,
    key: { '#': { item: 'overgeared:heated_silver_ingot' } },
    need_quenching: false,
    pattern: ['###'],
    result: { count: 1, id: 'embers:silver_pickaxe_head' },
    show_notification: false,
    tier: 'stone'
  })
})

// kubejsstudio custom: decursio_companion:silver_shovel_head_smithing
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/silver_shovel_head_smithing', {
    type: 'overgeared:forging',

    category: 'TOOL_HEADS',
    hammering: 3,
    key: { '#': { item: 'overgeared:heated_silver_ingot' } },
    need_quenching: false,
    pattern: ['#'],
    result: { count: 1, id: 'embers:silver_shovel_head' },
    show_notification: false,
    tier: 'stone'
  })
})

// kubejsstudio custom: decursio_companion:silver_sword_blade_smithing
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/silver_sword_blade_smithing', {
    type: 'overgeared:forging',

    category: 'TOOL_HEADS',
    hammering: 3,
    key: { '#': { item: 'overgeared:heated_silver_ingot' } },
    need_quenching: false,
    pattern: ['#', '#'],
    result: { count: 1, id: 'embers:silver_sword_blade' },
    show_notification: false,
    tier: 'stone'
  })
})

// kubejsstudio custom: decursio_companion:iron_axe_head_smithing
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/iron_axe_head_smithing', {
    type: 'overgeared:forging',

    category: 'TOOL_HEADS',
    hammering: 3,
    key: { '#': { item: 'overgeared:heated_iron_ingot' } },
    need_quenching: true,
    pattern: ['##', '# '],
    result: { count: 1, id: 'overgeared:iron_axe_head' },
    show_notification: false,
    tier: 'iron'
  })
})

// kubejsstudio custom: decursio_companion:iron_hoe_head_smithing
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/iron_hoe_head_smithing', {
    type: 'overgeared:forging',

    category: 'TOOL_HEADS',
    hammering: 3,
    key: { '#': { item: 'overgeared:heated_iron_ingot' } },
    need_quenching: true,
    pattern: ['##'],
    result: { count: 1, id: 'overgeared:iron_hoe_head' },
    show_notification: false,
    tier: 'iron'
  })
})

// kubejsstudio custom: decursio_companion:iron_pickaxe_head_smithing
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/iron_pickaxe_head_smithing', {
    type: 'overgeared:forging',

    category: 'TOOL_HEADS',
    hammering: 3,
    key: { '#': { item: 'overgeared:heated_iron_ingot' } },
    need_quenching: true,
    pattern: ['###'],
    result: { count: 1, id: 'overgeared:iron_pickaxe_head' },
    show_notification: false,
    tier: 'iron'
  })
})

// kubejsstudio custom: decursio_companion:iron_shovel_head_smithing
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/iron_shovel_head_smithing', {
    type: 'overgeared:forging',

    category: 'TOOL_HEADS',
    hammering: 3,
    key: { '#': { item: 'overgeared:heated_iron_ingot' } },
    need_quenching: true,
    pattern: ['#'],
    result: { count: 1, id: 'overgeared:iron_shovel_head' },
    show_notification: false,
    tier: 'iron'
  })
})

// kubejsstudio custom: decursio_companion:iron_sword_blade_smithing
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/iron_sword_blade_smithing', {
    type: 'overgeared:forging',
    category: 'TOOL_HEADS',
    hammering: 3,
    key: { '#': { item: 'overgeared:heated_iron_ingot' } },
    pattern: ['#', '#'],
    result: { count: 1, id: 'overgeared:iron_sword_blade' },
    show_notification: false,
    tier: 'iron'
  })
})

// kubejsstudio custom: decursio_companion:iron_helmet_smithing
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/iron_helmet_smithing', {
    type: 'overgeared:forging',
    category: 'ARMORS',
    hammering: 3,
    has_polishing: false,
    need_quenching: false,
    key: { '#': { item: 'overgeared:heated_iron_ingot' } },
    pattern: ['###', '# #'],
    result: { id: 'minecraft:iron_helmet', count: 1 },
    show_notification: false,
    tier: 'iron'
  })
})

// kubejsstudio custom: decursio_companion:iron_chestplate_smithing
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/iron_chestplate_smithing', {
    type: 'overgeared:forging',
    category: 'ARMORS',
    hammering: 5,
    has_polishing: false,
    need_quenching: false,
    key: { '#': { item: 'overgeared:heated_iron_ingot' } },
    pattern: ['# #', '###', '###'],
    result: { id: 'minecraft:iron_chestplate', count: 1 },
    show_notification: false,
    tier: 'iron'
  })
})

// kubejsstudio custom: decursio_companion:iron_leggings_smithing
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/iron_leggings_smithing', {
    type: 'overgeared:forging',
    category: 'ARMORS',
    hammering: 4,
    has_polishing: false,
    need_quenching: false,
    key: { '#': { item: 'overgeared:heated_iron_ingot' } },
    pattern: ['###', '# #', '# #'],
    result: { id: 'minecraft:iron_leggings', count: 1 },
    show_notification: false,
    tier: 'iron'
  })
})

// kubejsstudio custom: decursio_companion:iron_boots_smithing
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/iron_boots_smithing', {
    type: 'overgeared:forging',
    category: 'ARMORS',
    hammering: 3,
    has_polishing: false,
    need_quenching: false,
    key: { '#': { item: 'overgeared:heated_iron_ingot' } },
    pattern: ['# #', '# #'],
    result: { id: 'minecraft:iron_boots', count: 1 },
    show_notification: false,
    tier: 'iron'
  })
})

// kubejsstudio custom: decursio_companion:copper_plate_smithing
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/copper_plate_smithing', {
    type: 'overgeared:forging',
    hammering: 3,
    has_quality: false,
    need_quenching: false,
    key: { '#': { tag: 'c:ingots/copper' } },
    pattern: ['###'],
    result: { id: 'emendatusenigmatica:copper_plate', count: 1 },
    show_notification: false,
    tier: 'stone'
  })
})

// kubejsstudio custom: decursio_companion:silver_plate_smithing
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/silver_plate_smithing', {
    type: 'overgeared:forging',
    hammering: 3,
    has_quality: false,
    need_quenching: false,
    key: { '#': { tag: 'c:ingots/silver' } },
    pattern: ['###'],
    result: { id: 'emendatusenigmatica:silver_plate', count: 1 },
    show_notification: false,
    tier: 'stone'
  })
})

// kubejsstudio custom: decursio_companion:lead_plate_smithing
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/lead_plate_smithing', {
    type: 'overgeared:forging',
    hammering: 3,
    has_quality: false,
    need_quenching: false,
    key: { '#': { tag: 'c:ingots/lead' } },
    pattern: ['###'],
    result: { id: 'emendatusenigmatica:lead_plate', count: 1 },
    show_notification: false,
    tier: 'stone'
  })
})

// kubejsstudio custom: decursio_companion:bronze_plate_smithing
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/bronze_plate_smithing', {
    type: 'overgeared:forging',
    hammering: 3,
    has_quality: false,
    need_quenching: false,
    key: { '#': { tag: 'c:ingots/bronze' } },
    pattern: ['###'],
    result: { id: 'emendatusenigmatica:bronze_plate', count: 1 },
    show_notification: false,
    tier: 'stone'
  })
})

// kubejsstudio custom: decursio_companion:dawnstone_plate_smithing
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/dawnstone_plate_smithing', {
    type: 'overgeared:forging',
    hammering: 3,
    has_quality: false,
    need_quenching: false,
    key: { '#': { tag: 'c:ingots/dawnstone' } },
    pattern: ['###'],
    result: { id: 'emendatusenigmatica:dawnstone_plate', count: 1 },
    show_notification: false,
    tier: 'stone'
  })
})

// kubejsstudio custom: decursio_companion:iron_plate_smithing
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/iron_plate_smithing', {
    type: 'overgeared:forging',
    hammering: 3,
    has_quality: false,
    need_quenching: false,
    key: { '#': { tag: 'c:ingots/iron' } },
    pattern: ['###'],
    result: { id: 'emendatusenigmatica:iron_plate', count: 1 },
    show_notification: false,
    tier: 'iron'
  })
})

// kubejsstudio custom: decursio_companion:copper_gear_smithing
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/copper_gear_smithing', {
    type: 'overgeared:forging',
    hammering: 3,
    has_quality: false,
    need_quenching: false,
    key: { '#': { tag: 'c:ingots/copper' } },
    pattern: [' # ', '# #', ' # '],
    result: { id: 'emendatusenigmatica:copper_gear', count: 1 },
    show_notification: false,
    tier: 'stone'
  })
})

// kubejsstudio custom: decursio_companion:copper_rod_smithing
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/copper_rod_smithing', {
    type: 'overgeared:forging',
    hammering: 3,
    has_quality: false,
    need_quenching: false,
    key: { '#': { tag: 'c:ingots/copper' } },
    pattern: ['#', '#'],
    result: { id: 'emendatusenigmatica:copper_rod', count: 1 },
    show_notification: false,
    tier: 'stone'
  })
})

// kubejsstudio custom: decursio_companion:bronze_gear_smithing
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/bronze_gear_smithing', {
    type: 'overgeared:forging',
    hammering: 3,
    has_quality: false,
    need_quenching: false,
    key: { '#': { tag: 'c:ingots/bronze' } },
    pattern: [' # ', '# #', ' # '],
    result: { id: 'emendatusenigmatica:bronze_gear', count: 1 },
    show_notification: false,
    tier: 'stone'
  })
})

// kubejsstudio custom: decursio_companion:bronze_rod_smithing
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/bronze_rod_smithing', {
    type: 'overgeared:forging',
    hammering: 3,
    has_quality: false,
    need_quenching: false,
    key: { '#': { tag: 'c:ingots/bronze' } },
    pattern: ['#', '#'],
    result: { id: 'emendatusenigmatica:bronze_rod', count: 1 },
    show_notification: false,
    tier: 'stone'
  })
})

// kubejsstudio custom: decursio_companion:iron_gear_smithing
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/iron_gear_smithing', {
    type: 'overgeared:forging',
    hammering: 3,
    has_quality: false,
    need_quenching: false,
    key: { '#': { tag: 'c:ingots/iron' } },
    pattern: [' # ', '# #', ' # '],
    result: { id: 'emendatusenigmatica:iron_gear', count: 1 },
    show_notification: false,
    tier: 'iron'
  })
})

// kubejsstudio custom: decursio_companion:iron_rod_smithing
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/iron_rod_smithing', {
    type: 'overgeared:forging',
    hammering: 3,
    has_quality: false,
    need_quenching: false,
    key: { '#': { tag: 'c:ingots/iron' } },
    pattern: ['#', '#'],
    result: { id: 'emendatusenigmatica:iron_rod', count: 1 },
    show_notification: false,
    tier: 'iron'
  })
})

// kubejsstudio custom: decursio_companion:copper_helmet_smithing
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/copper_helmet_smithing', {
    type: 'overgeared:forging',
    category: 'ARMORS',
    hammering: 3,
    has_polishing: false,
    need_quenching: false,
    key: { '#': { item: 'overgeared:heated_copper_ingot' } },
    pattern: ['###', '# #'],
    result: { id: 'overgeared:copper_helmet', count: 1 },
    show_notification: false,
    tier: 'stone'
  })
})

// kubejsstudio custom: decursio_companion:copper_chestplate_smithing
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/copper_chestplate_smithing', {
    type: 'overgeared:forging',
    category: 'ARMORS',
    hammering: 5,
    has_polishing: false,
    need_quenching: false,
    key: { '#': { item: 'overgeared:heated_copper_ingot' } },
    pattern: ['# #', '###', '###'],
    result: { id: 'overgeared:copper_chestplate', count: 1 },
    show_notification: false,
    tier: 'stone'
  })
})

// kubejsstudio custom: decursio_companion:copper_leggings_smithing
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/copper_leggings_smithing', {
    type: 'overgeared:forging',
    category: 'ARMORS',
    hammering: 4,
    has_polishing: false,
    need_quenching: false,
    key: { '#': { item: 'overgeared:heated_copper_ingot' } },
    pattern: ['###', '# #', '# #'],
    result: { id: 'overgeared:copper_leggings', count: 1 },
    show_notification: false,
    tier: 'stone'
  })
})

// kubejsstudio custom: decursio_companion:copper_boots_smithing
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/copper_boots_smithing', {
    type: 'overgeared:forging',
    category: 'ARMORS',
    hammering: 3,
    has_polishing: false,
    need_quenching: false,
    key: { '#': { item: 'overgeared:heated_copper_ingot' } },
    pattern: ['# #', '# #'],
    result: { id: 'overgeared:copper_boots', count: 1 },
    show_notification: false,
    tier: 'stone'
  })
})

// kubejsstudio custom: decursio_companion:golden_helmet_smithing
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/golden_helmet_smithing', {
    type: 'overgeared:forging',
    category: 'ARMORS',
    hammering: 3,
    has_polishing: false,
    need_quenching: false,
    key: { '#': { tag: 'c:ingots/gold' } },
    pattern: ['###', '# #'],
    result: { id: 'minecraft:golden_helmet', count: 1 },
    show_notification: false,
    tier: 'stone'
  })
})

// kubejsstudio custom: decursio_companion:golden_chestplate_smithing
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/golden_chestplate_smithing', {
    type: 'overgeared:forging',
    category: 'ARMORS',
    hammering: 5,
    has_polishing: false,
    need_quenching: false,
    key: { '#': { tag: 'c:ingots/gold' } },
    pattern: ['# #', '###', '###'],
    result: { id: 'minecraft:golden_chestplate', count: 1 },
    show_notification: false,
    tier: 'stone'
  })
})

// kubejsstudio custom: decursio_companion:golden_leggings_smithing
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/golden_leggings_smithing', {
    type: 'overgeared:forging',
    category: 'ARMORS',
    hammering: 4,
    has_polishing: false,
    need_quenching: false,
    key: { '#': { tag: 'c:ingots/gold' } },
    pattern: ['###', '# #', '# #'],
    result: { id: 'minecraft:golden_leggings', count: 1 },
    show_notification: false,
    tier: 'stone'
  })
})

// kubejsstudio custom: decursio_companion:golden_boots_smithing
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/golden_boots_smithing', {
    type: 'overgeared:forging',
    category: 'ARMORS',
    hammering: 3,
    has_polishing: false,
    need_quenching: false,
    key: { '#': { tag: 'c:ingots/gold' } },
    pattern: ['# #', '# #'],
    result: { id: 'minecraft:golden_boots', count: 1 },
    show_notification: false,
    tier: 'stone'
  })
})
// kubejsstudio custom: decursio_companion:materials/osmium/assembler/gear
ServerEvents.generateData('after_mods', event => {
  event.json(
    'decursio_companion:recipe/materials/osmium/assembler/gear',
    {
      "type": "modern_industrialization:assembler",
      "duration": 400,
      "eu": 2,
      "fluid_inputs": [
        {
          "amount": 100,
          "fluid": "modern_industrialization:soldering_alloy"
        }
      ],
      "item_inputs": [
        { "amount": 4, "tag": "c:plates/osmium" }
      ],
      "item_outputs": [
        {
          "amount": 1,
          "item": "emendatusenigmatica:osmium_gear"
        }
      ]
    }
  )
})
// kubejsstudio custom: decursio_companion:kiln/crucible
ServerEvents.generateData('after_mods', event => {
  event.json(
    'decursio_companion:recipe/kiln/crucible',
    {
      "type": "mazusfurnaces:kiln",
      "category": "misc",
      "ingredient": { "item": "firstworks:unfired_crucible" },
      "result": { "id": "firstworks:crucible" },
      "experience": 0.3,
      "cookingtime": 300,
      "min_temperature": 1050
    }
  )
})
// kubejsstudio custom: decursio_companion:kiln/amphora
ServerEvents.generateData('after_mods', event => {
  event.json(
    'decursio_companion:recipe/kiln/amphora',
    {
      "type": "mazusfurnaces:kiln",
      "category": "misc",
      "ingredient": { "item": "ytech:unfired_amphora" },
      "result": { "id": "ytech:amphora" },
      "experience": 0.35,
      "cookingtime": 450,
      "min_temperature": 700
    }
  )
})
// kubejsstudio custom: decursio_companion:kiln/clay_bucket
ServerEvents.generateData('after_mods', event => {
  event.json(
    'decursio_companion:recipe/kiln/clay_bucket',
    {
      "type": "mazusfurnaces:kiln",
      "category": "misc",
      "ingredient": { "item": "firstworks:unfired_clay_bucket" },
      "result": { "id": "firstworks:clay_bucket" },
      "experience": 0.35,
      "cookingtime": 450,
      "min_temperature": 700
    }
  )
})
// kubejsstudio custom: decursio_companion:kiln/witchery_jar
ServerEvents.generateData('after_mods', event => {
  event.json(
    'decursio_companion:recipe/kiln/witchery_jar',
    {
      "type": "mazusfurnaces:kiln",
      "category": "misc",
      "ingredient": { "item": "witchery:clay_jar" },
      "result": { "id": "witchery:jar" },
      "experience": 0.3,
      "cookingtime": 300,
      "min_temperature": 600
    }
  )
})
// kubejsstudio custom: mazusfurnaces:iron_furnace/recycle_gold
ServerEvents.generateData('after_mods', event => {
  event.json(
    'mazusfurnaces:recipe/iron_furnace/recycle_gold',
    {
      "type": "mazusfurnaces:recycling",
      "furnace": "iron_furnace",
      "pieces": [
        {
          "ingredient": { "item": "minecraft:golden_pickaxe" },
          "units": 27
        },
        { "ingredient": { "item": "minecraft:golden_axe" }, "units": 27 },
        { "ingredient": { "item": "minecraft:golden_sword" }, "units": 18 },
        { "ingredient": { "item": "minecraft:golden_hoe" }, "units": 18 },
        { "ingredient": { "item": "minecraft:golden_shovel" }, "units": 9 }
      ],
      "ingot": { "id": "emendatusenigmatica:bronze_ingot" },
      "nugget": { "id": "emendatusenigmatica:bronze_nugget" },
      "experience": 0.1,
      "cookingtime": 360,
      "min_temperature": 1064
    }
  )
})

// kubejsstudio custom: decursio_companion:bloomery/recycle_copper
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/bloomery/recycle_copper', {
    type: 'mazusfurnaces:recycling',
    furnace: 'bloomery',
    pieces: [
      { ingredient: { item: 'overgeared:copper_pickaxe' }, units: 27 },
      { ingredient: { item: 'overgeared:copper_axe' }, units: 27 },
      { ingredient: { item: 'overgeared:copper_sword' }, units: 18 },
      { ingredient: { item: 'overgeared:copper_hoe' }, units: 18 },
      { ingredient: { item: 'overgeared:copper_shovel' }, units: 9 },
      { ingredient: { item: 'overgeared:copper_pickaxe_head' }, units: 27 },
      { ingredient: { item: 'overgeared:copper_axe_head' }, units: 27 },
      { ingredient: { item: 'overgeared:copper_sword_blade' }, units: 18 },
      { ingredient: { item: 'overgeared:copper_hoe_head' }, units: 18 },
      { ingredient: { item: 'overgeared:copper_shovel_head' }, units: 9 },
      { ingredient: { item: 'overgeared:copper_helmet' }, units: 45 },
      { ingredient: { item: 'overgeared:copper_chestplate' }, units: 72 },
      { ingredient: { item: 'overgeared:copper_leggings' }, units: 63 },
      { ingredient: { item: 'overgeared:copper_boots' }, units: 36 },
      { ingredient: { item: 'overgeared:copper_hammer_head' }, units: 18 },
      { ingredient: { item: 'overgeared:copper_smithing_hammer' }, units: 18 },
      { ingredient: { item: 'ytech:copper_knife' }, units: 9 },
      { ingredient: { item: 'ytech:copper_shears' }, units: 18 }
    ],
    ingot: { id: 'minecraft:copper_ingot' },
    nugget: { id: 'emendatusenigmatica:copper_nugget' },
    experience: 0.1,
    cookingtime: 240,
    min_temperature: 1085
  })
})

// kubejsstudio custom: decursio_companion:iron_furnace/recycle_copper
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/iron_furnace/recycle_copper', {
    type: 'mazusfurnaces:recycling',
    furnace: 'iron_furnace',
    pieces: [
      { ingredient: { item: 'overgeared:copper_pickaxe' }, units: 27 },
      { ingredient: { item: 'overgeared:copper_axe' }, units: 27 },
      { ingredient: { item: 'overgeared:copper_sword' }, units: 18 },
      { ingredient: { item: 'overgeared:copper_hoe' }, units: 18 },
      { ingredient: { item: 'overgeared:copper_shovel' }, units: 9 },
      { ingredient: { item: 'overgeared:copper_pickaxe_head' }, units: 27 },
      { ingredient: { item: 'overgeared:copper_axe_head' }, units: 27 },
      { ingredient: { item: 'overgeared:copper_sword_blade' }, units: 18 },
      { ingredient: { item: 'overgeared:copper_hoe_head' }, units: 18 },
      { ingredient: { item: 'overgeared:copper_shovel_head' }, units: 9 },
      { ingredient: { item: 'overgeared:copper_helmet' }, units: 45 },
      { ingredient: { item: 'overgeared:copper_chestplate' }, units: 72 },
      { ingredient: { item: 'overgeared:copper_leggings' }, units: 63 },
      { ingredient: { item: 'overgeared:copper_boots' }, units: 36 },
      { ingredient: { item: 'overgeared:copper_hammer_head' }, units: 18 },
      { ingredient: { item: 'overgeared:copper_smithing_hammer' }, units: 18 },
      { ingredient: { item: 'ytech:copper_knife' }, units: 9 },
      { ingredient: { item: 'ytech:copper_shears' }, units: 18 }
    ],
    ingot: { id: 'minecraft:copper_ingot' },
    nugget: { id: 'emendatusenigmatica:copper_nugget' },
    experience: 0.1,
    cookingtime: 360,
    min_temperature: 1085
  })
})

// kubejsstudio custom: decursio_companion:bloomery/recycle_lead
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/bloomery/recycle_lead', {
    type: 'mazusfurnaces:recycling',
    furnace: 'bloomery',
    pieces: [
      { ingredient: { item: 'embers:lead_pickaxe' }, units: 27 },
      { ingredient: { item: 'embers:lead_axe' }, units: 27 },
      { ingredient: { item: 'embers:lead_sword' }, units: 18 },
      { ingredient: { item: 'embers:lead_hoe' }, units: 18 },
      { ingredient: { item: 'embers:lead_shovel' }, units: 9 },
      { ingredient: { item: 'embers:lead_pickaxe_head' }, units: 27 },
      { ingredient: { item: 'embers:lead_axe_head' }, units: 27 },
      { ingredient: { item: 'embers:lead_sword_blade' }, units: 18 },
      { ingredient: { item: 'embers:lead_hoe_head' }, units: 18 },
      { ingredient: { item: 'embers:lead_shovel_head' }, units: 9 }
    ],
    ingot: { id: 'emendatusenigmatica:lead_ingot' },
    nugget: { id: 'emendatusenigmatica:lead_nugget' },
    experience: 0.1,
    cookingtime: 240,
    min_temperature: 1085
  })
})

// kubejsstudio custom: decursio_companion:iron_furnace/recycle_lead
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/iron_furnace/recycle_lead', {
    type: 'mazusfurnaces:recycling',
    furnace: 'iron_furnace',
    pieces: [
      { ingredient: { item: 'embers:lead_pickaxe' }, units: 27 },
      { ingredient: { item: 'embers:lead_axe' }, units: 27 },
      { ingredient: { item: 'embers:lead_sword' }, units: 18 },
      { ingredient: { item: 'embers:lead_hoe' }, units: 18 },
      { ingredient: { item: 'embers:lead_shovel' }, units: 9 },
      { ingredient: { item: 'embers:lead_pickaxe_head' }, units: 27 },
      { ingredient: { item: 'embers:lead_axe_head' }, units: 27 },
      { ingredient: { item: 'embers:lead_sword_blade' }, units: 18 },
      { ingredient: { item: 'embers:lead_hoe_head' }, units: 18 },
      { ingredient: { item: 'embers:lead_shovel_head' }, units: 9 }
    ],
    ingot: { id: 'emendatusenigmatica:lead_ingot' },
    nugget: { id: 'emendatusenigmatica:lead_nugget' },
    experience: 0.1,
    cookingtime: 360,
    min_temperature: 1085
  })
})

// kubejsstudio custom: decursio_companion:bloomery/recycle_silver
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/bloomery/recycle_silver', {
    type: 'mazusfurnaces:recycling',
    furnace: 'bloomery',
    pieces: [
      { ingredient: { item: 'embers:silver_pickaxe' }, units: 27 },
      { ingredient: { item: 'embers:silver_axe' }, units: 27 },
      { ingredient: { item: 'embers:silver_sword' }, units: 18 },
      { ingredient: { item: 'embers:silver_hoe' }, units: 18 },
      { ingredient: { item: 'embers:silver_shovel' }, units: 9 },
      { ingredient: { item: 'embers:silver_pickaxe_head' }, units: 27 },
      { ingredient: { item: 'embers:silver_axe_head' }, units: 27 },
      { ingredient: { item: 'embers:silver_sword_blade' }, units: 18 },
      { ingredient: { item: 'embers:silver_hoe_head' }, units: 18 },
      { ingredient: { item: 'embers:silver_shovel_head' }, units: 9 }
    ],
    ingot: { id: 'emendatusenigmatica:silver_ingot' },
    nugget: { id: 'emendatusenigmatica:silver_nugget' },
    experience: 0.1,
    cookingtime: 240,
    min_temperature: 1085
  })
})

// kubejsstudio custom: decursio_companion:iron_furnace/recycle_silver
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/iron_furnace/recycle_silver', {
    type: 'mazusfurnaces:recycling',
    furnace: 'iron_furnace',
    pieces: [
      { ingredient: { item: 'embers:silver_pickaxe' }, units: 27 },
      { ingredient: { item: 'embers:silver_axe' }, units: 27 },
      { ingredient: { item: 'embers:silver_sword' }, units: 18 },
      { ingredient: { item: 'embers:silver_hoe' }, units: 18 },
      { ingredient: { item: 'embers:silver_shovel' }, units: 9 },
      { ingredient: { item: 'embers:silver_pickaxe_head' }, units: 27 },
      { ingredient: { item: 'embers:silver_axe_head' }, units: 27 },
      { ingredient: { item: 'embers:silver_sword_blade' }, units: 18 },
      { ingredient: { item: 'embers:silver_hoe_head' }, units: 18 },
      { ingredient: { item: 'embers:silver_shovel_head' }, units: 9 }
    ],
    ingot: { id: 'emendatusenigmatica:silver_ingot' },
    nugget: { id: 'emendatusenigmatica:silver_nugget' },
    experience: 0.1,
    cookingtime: 360,
    min_temperature: 1085
  })
})

// kubejsstudio custom: decursio_companion:bloomery/recycle_bronze
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/bloomery/recycle_bronze', {
    type: 'mazusfurnaces:recycling',
    furnace: 'bloomery',
    pieces: [
      { ingredient: { item: 'minecraft:golden_pickaxe' }, units: 27 },
      { ingredient: { item: 'minecraft:golden_axe' }, units: 27 },
      { ingredient: { item: 'minecraft:golden_sword' }, units: 18 },
      { ingredient: { item: 'minecraft:golden_hoe' }, units: 18 },
      { ingredient: { item: 'minecraft:golden_shovel' }, units: 9 },
      { ingredient: { item: 'overgeared:golden_pickaxe_head' }, units: 27 },
      { ingredient: { item: 'overgeared:golden_axe_head' }, units: 27 },
      { ingredient: { item: 'overgeared:golden_sword_blade' }, units: 18 },
      { ingredient: { item: 'overgeared:golden_hoe_head' }, units: 18 },
      { ingredient: { item: 'overgeared:golden_shovel_head' }, units: 9 },
      { ingredient: { item: 'ytech:bronze_shears' }, units: 18 }
    ],
    ingot: { id: 'emendatusenigmatica:bronze_ingot' },
    nugget: { id: 'emendatusenigmatica:bronze_nugget' },
    experience: 0.1,
    cookingtime: 240,
    min_temperature: 1085
  })
})

// kubejsstudio custom: decursio_companion:iron_furnace/recycle_bronze
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/iron_furnace/recycle_bronze', {
    type: 'mazusfurnaces:recycling',
    furnace: 'iron_furnace',
    pieces: [
      { ingredient: { item: 'minecraft:golden_pickaxe' }, units: 27 },
      { ingredient: { item: 'minecraft:golden_axe' }, units: 27 },
      { ingredient: { item: 'minecraft:golden_sword' }, units: 18 },
      { ingredient: { item: 'minecraft:golden_hoe' }, units: 18 },
      { ingredient: { item: 'minecraft:golden_shovel' }, units: 9 },
      { ingredient: { item: 'overgeared:golden_pickaxe_head' }, units: 27 },
      { ingredient: { item: 'overgeared:golden_axe_head' }, units: 27 },
      { ingredient: { item: 'overgeared:golden_sword_blade' }, units: 18 },
      { ingredient: { item: 'overgeared:golden_hoe_head' }, units: 18 },
      { ingredient: { item: 'overgeared:golden_shovel_head' }, units: 9 },
      { ingredient: { item: 'ytech:bronze_shears' }, units: 18 }
    ],
    ingot: { id: 'emendatusenigmatica:bronze_ingot' },
    nugget: { id: 'emendatusenigmatica:bronze_nugget' },
    experience: 0.1,
    cookingtime: 360,
    min_temperature: 1085
  })
})

// kubejsstudio custom: decursio_companion:bloomery/recycle_gold
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/bloomery/recycle_gold', {
    type: 'mazusfurnaces:recycling',
    furnace: 'bloomery',
    pieces: [
      { ingredient: { item: 'minecraft:golden_helmet' }, units: 45 },
      { ingredient: { item: 'minecraft:golden_chestplate' }, units: 72 },
      { ingredient: { item: 'minecraft:golden_leggings' }, units: 63 },
      { ingredient: { item: 'minecraft:golden_boots' }, units: 36 },
      { ingredient: { item: 'minecraft:golden_horse_armor' }, units: 63 }
    ],
    ingot: { id: 'minecraft:gold_ingot' },
    nugget: { id: 'minecraft:gold_nugget' },
    experience: 0.1,
    cookingtime: 240,
    min_temperature: 1085
  })
})

// kubejsstudio custom: decursio_companion:iron_furnace/recycle_gold
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/iron_furnace/recycle_gold', {
    type: 'mazusfurnaces:recycling',
    furnace: 'iron_furnace',
    pieces: [
      { ingredient: { item: 'minecraft:golden_helmet' }, units: 45 },
      { ingredient: { item: 'minecraft:golden_chestplate' }, units: 72 },
      { ingredient: { item: 'minecraft:golden_leggings' }, units: 63 },
      { ingredient: { item: 'minecraft:golden_boots' }, units: 36 },
      { ingredient: { item: 'minecraft:golden_horse_armor' }, units: 63 }
    ],
    ingot: { id: 'minecraft:gold_ingot' },
    nugget: { id: 'minecraft:gold_nugget' },
    experience: 0.1,
    cookingtime: 360,
    min_temperature: 1085
  })
})

// kubejsstudio custom: decursio_companion:iron_furnace/recycle_iron
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/iron_furnace/recycle_iron', {
    type: 'mazusfurnaces:recycling',
    furnace: 'iron_furnace',
    pieces: [
      { ingredient: { item: 'minecraft:iron_pickaxe' }, units: 27 },
      { ingredient: { item: 'minecraft:iron_axe' }, units: 27 },
      { ingredient: { item: 'minecraft:iron_sword' }, units: 18 },
      { ingredient: { item: 'minecraft:iron_hoe' }, units: 18 },
      { ingredient: { item: 'minecraft:iron_shovel' }, units: 9 },
      { ingredient: { item: 'overgeared:iron_pickaxe_head' }, units: 27 },
      { ingredient: { item: 'overgeared:iron_axe_head' }, units: 27 },
      { ingredient: { item: 'overgeared:iron_sword_blade' }, units: 18 },
      { ingredient: { item: 'overgeared:iron_hoe_head' }, units: 18 },
      { ingredient: { item: 'overgeared:iron_shovel_head' }, units: 9 },
      { ingredient: { item: 'minecraft:iron_helmet' }, units: 45 },
      { ingredient: { item: 'minecraft:iron_chestplate' }, units: 72 },
      { ingredient: { item: 'minecraft:iron_leggings' }, units: 63 },
      { ingredient: { item: 'minecraft:iron_boots' }, units: 36 },
      { ingredient: { item: 'minecraft:iron_horse_armor' }, units: 63 },
      { ingredient: { item: 'minecraft:shears' }, units: 72 },
      { ingredient: { item: 'overgeared:iron_tong' }, units: 36 },
      { ingredient: { item: 'minecraft:flint_and_steel' }, units: 9 }
    ],
    ingot: { id: 'minecraft:iron_ingot' },
    nugget: { id: 'minecraft:iron_nugget' },
    experience: 0.1,
    cookingtime: 360,
    min_temperature: 1450
  })
})
// kubejsstudio custom: yo_hooks:copper_hook_head
ServerEvents.recipes(event => {
  event.shaped(
    'yo_hooks:copper_hook_head',
    ['##', 'A#'],
    { '#': '#c:ingots/copper', 'A': '#c:nuggets/copper' }
  ).id('yo_hooks:copper_hook_head')
})
// kubejsstudio custom: yo_hooks:copper_grappling_hook
ServerEvents.recipes(event => {
  event.shaped(
    'yo_hooks:copper_grappling_hook',
    ['  #', ' A ', 'B  '],
    {
      '#': 'yo_hooks:copper_hook_head',
      'A': 'minecraft:chain',
      'B': 'minecraft:stick'
    }
  ).id('yo_hooks:copper_grappling_hook')
})
// kubejsstudio custom: decursio_companion:caminite_kiln/charcoal
ServerEvents.generateData('after_mods', event => {
  event.json(
    'decursio_companion:recipe/caminite_kiln/charcoal',
    {
      "type": "mazusfurnaces:bloomery",
      "ingredients": [{ "ingredient": [{ "tag": "minecraft:logs_that_burn" }], "count": 1 }],
      "result": { "id": "minecraft:charcoal", "count": 1 },
      "experience": 0.7,
      "cookingtime": 600,
      "min_temperature": 1085
    }
  )
})
// kubejsstudio custom: decursio_companion:dwarven_bloomery/charcoal
ServerEvents.generateData('after_mods', event => {
  event.json(
    'decursio_companion:recipe/dwarven_bloomery/charcoal',
    {
      "type": "mazusfurnaces:iron_furnace",
      "ingredients": [{ "ingredient": [{ "tag": "minecraft:logs_that_burn" }], "count": 1 }],
      "result": { "id": "minecraft:charcoal", "count": 1 },
      "experience": 0.7,
      "cookingtime": 400,
      "min_temperature": 1085
    }
  )
})

// kubejsstudio custom: decursio_companion:kiln/campfire/artifacts/eternal_steak_campfire
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/kiln/campfire/artifacts/eternal_steak_campfire', {
    type: 'mazusfurnaces:kiln',
    kiln: 'clay_kiln',
    category: 'food',
    ingredient: { "item": "artifacts:everlasting_beef" },
    result: { "id": "artifacts:eternal_steak" },
    experience: 0.35,
    cookingtime: 300,
    min_temperature: 600
  })
})

// kubejsstudio custom: decursio_companion:kiln/campfire/born_in_chaos_v1/fried_maggot_k_3
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/kiln/campfire/born_in_chaos_v1/fried_maggot_k_3', {
    type: 'mazusfurnaces:kiln',
    kiln: 'clay_kiln',
    category: 'food',
    ingredient: { "item": "born_in_chaos_v1:corpse_maggot" },
    result: { "id": "born_in_chaos_v1:fried_maggot" },
    experience: 1,
    cookingtime: 300,
    min_temperature: 600
  })
})

// kubejsstudio custom: decursio_companion:kiln/campfire/born_in_chaos_v1/smoked_monster_flesh_k_2
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/kiln/campfire/born_in_chaos_v1/smoked_monster_flesh_k_2', {
    type: 'mazusfurnaces:kiln',
    kiln: 'clay_kiln',
    category: 'food',
    ingredient: { "item": "born_in_chaos_v1:monster_flesh" },
    result: { "id": "born_in_chaos_v1:smoked_monster_flesh" },
    experience: 2,
    cookingtime: 300,
    min_temperature: 600
  })
})

// kubejsstudio custom: decursio_companion:kiln/campfire/eternal_starlight/cooked_aurora_deer_steak_from_campfire_cooking
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/kiln/campfire/eternal_starlight/cooked_aurora_deer_steak_from_campfire_cooking', {
    type: 'mazusfurnaces:kiln',
    kiln: 'clay_kiln',
    category: 'food',
    ingredient: { "item": "eternal_starlight:aurora_deer_steak" },
    result: { "count": 1, "id": "eternal_starlight:cooked_aurora_deer_steak" },
    experience: 0.35,
    cookingtime: 300,
    min_temperature: 600
  })
})

// kubejsstudio custom: decursio_companion:kiln/campfire/eternal_starlight/cooked_luminaris_from_campfire_cooking
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/kiln/campfire/eternal_starlight/cooked_luminaris_from_campfire_cooking', {
    type: 'mazusfurnaces:kiln',
    kiln: 'clay_kiln',
    category: 'food',
    ingredient: { "item": "eternal_starlight:luminaris" },
    result: { "count": 1, "id": "eternal_starlight:cooked_luminaris" },
    experience: 0.35,
    cookingtime: 300,
    min_temperature: 600
  })
})

// kubejsstudio custom: decursio_companion:kiln/campfire/eternal_starlight/cooked_luminofish_from_campfire_cooking
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/kiln/campfire/eternal_starlight/cooked_luminofish_from_campfire_cooking', {
    type: 'mazusfurnaces:kiln',
    kiln: 'clay_kiln',
    category: 'food',
    ingredient: { "item": "eternal_starlight:luminofish" },
    result: { "count": 1, "id": "eternal_starlight:cooked_luminofish" },
    experience: 0.35,
    cookingtime: 300,
    min_temperature: 600
  })
})

// kubejsstudio custom: decursio_companion:kiln/campfire/eternal_starlight/cooked_ratlin_meat_from_campfire_cooking
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/kiln/campfire/eternal_starlight/cooked_ratlin_meat_from_campfire_cooking', {
    type: 'mazusfurnaces:kiln',
    kiln: 'clay_kiln',
    category: 'food',
    ingredient: { "item": "eternal_starlight:ratlin_meat" },
    result: { "count": 1, "id": "eternal_starlight:cooked_ratlin_meat" },
    experience: 0.35,
    cookingtime: 300,
    min_temperature: 600
  })
})

// kubejsstudio custom: decursio_companion:kiln/campfire/eternal_starlight/cooked_rookfish_from_campfire_cooking
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/kiln/campfire/eternal_starlight/cooked_rookfish_from_campfire_cooking', {
    type: 'mazusfurnaces:kiln',
    kiln: 'clay_kiln',
    category: 'food',
    ingredient: { "item": "eternal_starlight:rookfish" },
    result: { "count": 1, "id": "eternal_starlight:cooked_rookfish" },
    experience: 0.35,
    cookingtime: 300,
    min_temperature: 600
  })
})

// kubejsstudio custom: decursio_companion:kiln/campfire/eternal_starlight/cooked_shadow_snail_meat_from_campfire_cooking
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/kiln/campfire/eternal_starlight/cooked_shadow_snail_meat_from_campfire_cooking', {
    type: 'mazusfurnaces:kiln',
    kiln: 'clay_kiln',
    category: 'food',
    ingredient: { "item": "eternal_starlight:shadow_snail_meat" },
    result: { "count": 1, "id": "eternal_starlight:cooked_shadow_snail_meat" },
    experience: 0.35,
    cookingtime: 300,
    min_temperature: 600
  })
})

// kubejsstudio custom: decursio_companion:kiln/campfire/eternal_starlight/dried_kelp_from_campfire_cooking
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/kiln/campfire/eternal_starlight/dried_kelp_from_campfire_cooking', {
    type: 'mazusfurnaces:kiln',
    kiln: 'clay_kiln',
    category: 'food',
    ingredient: { "item": "eternal_starlight:spiral_kelp" },
    result: { "count": 1, "id": "minecraft:dried_kelp" },
    experience: 0.1,
    cookingtime: 300,
    min_temperature: 600
  })
})

// kubejsstudio custom: decursio_companion:kiln/campfire/eternal_starlight/jinglestem_crisp_from_campfire_cooking
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/kiln/campfire/eternal_starlight/jinglestem_crisp_from_campfire_cooking', {
    type: 'mazusfurnaces:kiln',
    kiln: 'clay_kiln',
    category: 'food',
    ingredient: { "item": "eternal_starlight:jinglestem_sapling" },
    result: { "count": 1, "id": "eternal_starlight:jinglestem_crisp" },
    experience: 0.1,
    cookingtime: 300,
    min_temperature: 600
  })
})

// kubejsstudio custom: decursio_companion:kiln/campfire/eternal_starlight/lunaris_cactus_gel_from_campfire_cooking
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/kiln/campfire/eternal_starlight/lunaris_cactus_gel_from_campfire_cooking', {
    type: 'mazusfurnaces:kiln',
    kiln: 'clay_kiln',
    category: 'food',
    ingredient: { "item": "eternal_starlight:lunaris_cactus_fruit" },
    result: { "count": 1, "id": "eternal_starlight:lunaris_cactus_gel" },
    experience: 0.35,
    cookingtime: 300,
    min_temperature: 600
  })
})

// kubejsstudio custom: decursio_companion:kiln/campfire/eternal_starlight/roasted_forgotten_nocturnal_millet_from_campfire_cooking
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/kiln/campfire/eternal_starlight/roasted_forgotten_nocturnal_millet_from_campfire_cooking', {
    type: 'mazusfurnaces:kiln',
    kiln: 'clay_kiln',
    category: 'food',
    ingredient: { "item": "eternal_starlight:forgotten_nocturnal_millet" },
    result: { "count": 1, "id": "eternal_starlight:roasted_forgotten_nocturnal_millet" },
    experience: 0.1,
    cookingtime: 300,
    min_temperature: 600
  })
})

// kubejsstudio custom: decursio_companion:kiln/campfire/farmersdelight/beef_patty_from_campfire_cooking
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/kiln/campfire/farmersdelight/beef_patty_from_campfire_cooking', {
    type: 'mazusfurnaces:kiln',
    kiln: 'clay_kiln',
    category: 'food',
    ingredient: { "item": "farmersdelight:minced_beef" },
    result: { "count": 1, "id": "farmersdelight:beef_patty" },
    experience: 0.35,
    cookingtime: 300,
    min_temperature: 600
  })
})

// kubejsstudio custom: decursio_companion:kiln/campfire/farmersdelight/cooked_bacon_from_campfire_cooking
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/kiln/campfire/farmersdelight/cooked_bacon_from_campfire_cooking', {
    type: 'mazusfurnaces:kiln',
    kiln: 'clay_kiln',
    category: 'food',
    ingredient: { "item": "farmersdelight:bacon" },
    result: { "count": 1, "id": "farmersdelight:cooked_bacon" },
    experience: 0.35,
    cookingtime: 300,
    min_temperature: 600
  })
})

// kubejsstudio custom: decursio_companion:kiln/campfire/farmersdelight/cooked_chicken_cuts_from_campfire_cooking
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/kiln/campfire/farmersdelight/cooked_chicken_cuts_from_campfire_cooking', {
    type: 'mazusfurnaces:kiln',
    kiln: 'clay_kiln',
    category: 'food',
    ingredient: { "item": "farmersdelight:chicken_cuts" },
    result: { "count": 1, "id": "farmersdelight:cooked_chicken_cuts" },
    experience: 0.35,
    cookingtime: 300,
    min_temperature: 600
  })
})

// kubejsstudio custom: decursio_companion:kiln/campfire/farmersdelight/cooked_cod_slice_from_campfire_cooking
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/kiln/campfire/farmersdelight/cooked_cod_slice_from_campfire_cooking', {
    type: 'mazusfurnaces:kiln',
    kiln: 'clay_kiln',
    category: 'food',
    ingredient: { "item": "farmersdelight:cod_slice" },
    result: { "count": 1, "id": "farmersdelight:cooked_cod_slice" },
    experience: 0.35,
    cookingtime: 300,
    min_temperature: 600
  })
})

// kubejsstudio custom: decursio_companion:kiln/campfire/farmersdelight/cooked_mutton_chops_from_campfire_cooking
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/kiln/campfire/farmersdelight/cooked_mutton_chops_from_campfire_cooking', {
    type: 'mazusfurnaces:kiln',
    kiln: 'clay_kiln',
    category: 'food',
    ingredient: { "item": "farmersdelight:mutton_chops" },
    result: { "count": 1, "id": "farmersdelight:cooked_mutton_chops" },
    experience: 0.35,
    cookingtime: 300,
    min_temperature: 600
  })
})

// kubejsstudio custom: decursio_companion:kiln/campfire/farmersdelight/cooked_salmon_slice_from_campfire_cooking
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/kiln/campfire/farmersdelight/cooked_salmon_slice_from_campfire_cooking', {
    type: 'mazusfurnaces:kiln',
    kiln: 'clay_kiln',
    category: 'food',
    ingredient: { "item": "farmersdelight:salmon_slice" },
    result: { "count": 1, "id": "farmersdelight:cooked_salmon_slice" },
    experience: 0.35,
    cookingtime: 300,
    min_temperature: 600
  })
})

// kubejsstudio custom: decursio_companion:kiln/campfire/farmersdelight/fried_egg_from_campfire_cooking
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/kiln/campfire/farmersdelight/fried_egg_from_campfire_cooking', {
    type: 'mazusfurnaces:kiln',
    kiln: 'clay_kiln',
    category: 'food',
    ingredient: { "item": "minecraft:egg" },
    result: { "count": 1, "id": "farmersdelight:fried_egg" },
    experience: 0.35,
    cookingtime: 300,
    min_temperature: 600
  })
})

// kubejsstudio custom: decursio_companion:kiln/campfire/firstworks/bread_from_campfire_dough
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/kiln/campfire/firstworks/bread_from_campfire_dough', {
    type: 'mazusfurnaces:kiln',
    kiln: 'clay_kiln',
    category: 'food',
    ingredient: { "tag": "c:doughs/wheat" },
    result: { "id": "minecraft:bread" },
    experience: 0.35,
    cookingtime: 300,
    min_temperature: 600
  })
})

// kubejsstudio custom: decursio_companion:kiln/campfire/minecraft/cooked_bacon_from_campfire_cooking
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/kiln/campfire/minecraft/cooked_bacon_from_campfire_cooking', {
    type: 'mazusfurnaces:kiln',
    kiln: 'clay_kiln',
    category: 'food',
    ingredient: { "item": "forcecraft:raw_bacon" },
    result: { "count": 1, "id": "forcecraft:cooked_bacon" },
    experience: 0.1,
    cookingtime: 300,
    min_temperature: 600
  })
})

// kubejsstudio custom: decursio_companion:kiln/campfire/goety/cooked_feet_of_frog_from_campfire_cooking
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/kiln/campfire/goety/cooked_feet_of_frog_from_campfire_cooking', {
    type: 'mazusfurnaces:kiln',
    kiln: 'clay_kiln',
    category: 'food',
    ingredient: { "item": "goety:feet_of_frog" },
    result: { "id": "goety:cooked_feet_of_frog", "count": 1 },
    experience: 0.35,
    cookingtime: 300,
    min_temperature: 600
  })
})

// kubejsstudio custom: decursio_companion:kiln/campfire/naturalist/cooked_anglerfish_from_campfire_cooking
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/kiln/campfire/naturalist/cooked_anglerfish_from_campfire_cooking', {
    type: 'mazusfurnaces:kiln',
    kiln: 'clay_kiln',
    category: 'food',
    ingredient: { "item": "naturalist:anglerfish" },
    result: { "id": "naturalist:cooked_anglerfish" },
    experience: 0.35,
    cookingtime: 300,
    min_temperature: 600
  })
})

// kubejsstudio custom: decursio_companion:kiln/campfire/naturalist/cooked_bass_from_campfire_cooking
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/kiln/campfire/naturalist/cooked_bass_from_campfire_cooking', {
    type: 'mazusfurnaces:kiln',
    kiln: 'clay_kiln',
    category: 'food',
    ingredient: { "item": "naturalist:bass" },
    result: { "id": "naturalist:cooked_bass" },
    experience: 0.35,
    cookingtime: 300,
    min_temperature: 600
  })
})

// kubejsstudio custom: decursio_companion:kiln/campfire/naturalist/cooked_blobfish_from_campfire_cooking
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/kiln/campfire/naturalist/cooked_blobfish_from_campfire_cooking', {
    type: 'mazusfurnaces:kiln',
    kiln: 'clay_kiln',
    category: 'food',
    ingredient: { "item": "naturalist:blobfish" },
    result: { "id": "naturalist:cooked_blobfish" },
    experience: 0.35,
    cookingtime: 300,
    min_temperature: 600
  })
})

// kubejsstudio custom: decursio_companion:kiln/campfire/naturalist/cooked_bushmeat_from_campfire_cooking
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/kiln/campfire/naturalist/cooked_bushmeat_from_campfire_cooking', {
    type: 'mazusfurnaces:kiln',
    kiln: 'clay_kiln',
    category: 'food',
    ingredient: { "item": "naturalist:bushmeat" },
    result: { "id": "naturalist:cooked_bushmeat" },
    experience: 0.35,
    cookingtime: 300,
    min_temperature: 600
  })
})

// kubejsstudio custom: decursio_companion:kiln/campfire/naturalist/cooked_catfish_from_campfire_cooking
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/kiln/campfire/naturalist/cooked_catfish_from_campfire_cooking', {
    type: 'mazusfurnaces:kiln',
    kiln: 'clay_kiln',
    category: 'food',
    ingredient: { "item": "naturalist:catfish" },
    result: { "id": "naturalist:cooked_catfish" },
    experience: 0.35,
    cookingtime: 300,
    min_temperature: 600
  })
})

// kubejsstudio custom: decursio_companion:kiln/campfire/naturalist/cooked_clam_meat_from_campfire_cooking
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/kiln/campfire/naturalist/cooked_clam_meat_from_campfire_cooking', {
    type: 'mazusfurnaces:kiln',
    kiln: 'clay_kiln',
    category: 'food',
    ingredient: { "item": "naturalist:clam_meat" },
    result: { "id": "naturalist:cooked_clam_meat" },
    experience: 0.35,
    cookingtime: 300,
    min_temperature: 600
  })
})

// kubejsstudio custom: decursio_companion:kiln/campfire/naturalist/cooked_crab_meat_from_campfire_cooking
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/kiln/campfire/naturalist/cooked_crab_meat_from_campfire_cooking', {
    type: 'mazusfurnaces:kiln',
    kiln: 'clay_kiln',
    category: 'food',
    ingredient: { "item": "naturalist:crab_meat" },
    result: { "id": "naturalist:cooked_crab_meat" },
    experience: 0.35,
    cookingtime: 300,
    min_temperature: 600
  })
})

// kubejsstudio custom: decursio_companion:kiln/campfire/naturalist/cooked_drumstick_from_campfire_cooking
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/kiln/campfire/naturalist/cooked_drumstick_from_campfire_cooking', {
    type: 'mazusfurnaces:kiln',
    kiln: 'clay_kiln',
    category: 'food',
    ingredient: { "item": "naturalist:drumstick" },
    result: { "id": "naturalist:cooked_drumstick" },
    experience: 0.35,
    cookingtime: 300,
    min_temperature: 600
  })
})

// kubejsstudio custom: decursio_companion:kiln/campfire/naturalist/cooked_duck_from_campfire_cooking
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/kiln/campfire/naturalist/cooked_duck_from_campfire_cooking', {
    type: 'mazusfurnaces:kiln',
    kiln: 'clay_kiln',
    category: 'food',
    ingredient: { "item": "naturalist:duck" },
    result: { "id": "naturalist:cooked_duck" },
    experience: 0.35,
    cookingtime: 300,
    min_temperature: 600
  })
})

// kubejsstudio custom: decursio_companion:kiln/campfire/naturalist/cooked_tortoise_egg
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/kiln/campfire/naturalist/cooked_tortoise_egg', {
    type: 'mazusfurnaces:kiln',
    kiln: 'clay_kiln',
    category: 'food',
    ingredient: { "item": "naturalist:tortoise_egg" },
    result: { "id": "naturalist:cooked_egg" },
    experience: 0.35,
    cookingtime: 300,
    min_temperature: 600
  })
})

// kubejsstudio custom: decursio_companion:kiln/campfire/naturalist/cooked_alligator_egg
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/kiln/campfire/naturalist/cooked_alligator_egg', {
    type: 'mazusfurnaces:kiln',
    kiln: 'clay_kiln',
    category: 'food',
    ingredient: { "item": "naturalist:alligator_egg" },
    result: { "id": "naturalist:cooked_egg" },
    experience: 0.35,
    cookingtime: 300,
    min_temperature: 600
  })
})

// kubejsstudio custom: decursio_companion:kiln/campfire/naturalist/cooked_ostrich_egg
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/kiln/campfire/naturalist/cooked_ostrich_egg', {
    type: 'mazusfurnaces:kiln',
    kiln: 'clay_kiln',
    category: 'food',
    ingredient: { "item": "naturalist:ostrich_egg" },
    result: { "id": "naturalist:cooked_egg" },
    experience: 0.35,
    cookingtime: 300,
    min_temperature: 600
  })
})

// kubejsstudio custom: decursio_companion:kiln/campfire/naturalist/cooked_duck_egg
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/kiln/campfire/naturalist/cooked_duck_egg', {
    type: 'mazusfurnaces:kiln',
    kiln: 'clay_kiln',
    category: 'food',
    ingredient: { "item": "naturalist:duck_egg" },
    result: { "id": "naturalist:cooked_egg" },
    experience: 0.35,
    cookingtime: 300,
    min_temperature: 600
  })
})

// kubejsstudio custom: decursio_companion:kiln/campfire/naturalist/cooked_lizard_tail_from_campfire_cooking
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/kiln/campfire/naturalist/cooked_lizard_tail_from_campfire_cooking', {
    type: 'mazusfurnaces:kiln',
    kiln: 'clay_kiln',
    category: 'food',
    ingredient: { "item": "naturalist:lizard_tail" },
    result: { "id": "naturalist:cooked_lizard_tail" },
    experience: 0.35,
    cookingtime: 300,
    min_temperature: 600
  })
})

// kubejsstudio custom: decursio_companion:kiln/campfire/naturalist/cooked_mammoth_meat_from_campfire_cooking
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/kiln/campfire/naturalist/cooked_mammoth_meat_from_campfire_cooking', {
    type: 'mazusfurnaces:kiln',
    kiln: 'clay_kiln',
    category: 'food',
    ingredient: { "item": "naturalist:mammoth_meat" },
    result: { "id": "naturalist:cooked_mammoth_meat" },
    experience: 0.35,
    cookingtime: 300,
    min_temperature: 600
  })
})

// kubejsstudio custom: decursio_companion:kiln/campfire/naturalist/cooked_piranha_from_campfire_cooking
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/kiln/campfire/naturalist/cooked_piranha_from_campfire_cooking', {
    type: 'mazusfurnaces:kiln',
    kiln: 'clay_kiln',
    category: 'food',
    ingredient: { "item": "naturalist:piranha" },
    result: { "id": "naturalist:cooked_piranha" },
    experience: 0.35,
    cookingtime: 300,
    min_temperature: 600
  })
})

// kubejsstudio custom: decursio_companion:kiln/campfire/naturalist/cooked_venison_from_campfire_cooking
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/kiln/campfire/naturalist/cooked_venison_from_campfire_cooking', {
    type: 'mazusfurnaces:kiln',
    kiln: 'clay_kiln',
    category: 'food',
    ingredient: { "item": "naturalist:venison" },
    result: { "id": "naturalist:cooked_venison" },
    experience: 0.35,
    cookingtime: 300,
    min_temperature: 600
  })
})

// kubejsstudio custom: decursio_companion:kiln/campfire/naturalist/glow_goop_from_campfire_cooking
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/kiln/campfire/naturalist/glow_goop_from_campfire_cooking', {
    type: 'mazusfurnaces:kiln',
    kiln: 'clay_kiln',
    category: 'food',
    ingredient: { "item": "minecraft:glow_berries" },
    result: { "id": "naturalist:glow_goop" },
    experience: 0.35,
    cookingtime: 300,
    min_temperature: 600
  })
})

// kubejsstudio custom: decursio_companion:kiln/campfire/rottencreatures/rotten_flesh_from_campfire_cooking
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/kiln/campfire/rottencreatures/rotten_flesh_from_campfire_cooking', {
    type: 'mazusfurnaces:kiln',
    kiln: 'clay_kiln',
    category: 'food',
    ingredient: { "item": "rottencreatures:frozen_rotten_flesh" },
    result: { "id": "minecraft:rotten_flesh" },
    experience: 0.1,
    cookingtime: 300,
    min_temperature: 600
  })
})

// kubejsstudio custom: decursio_companion:kiln/campfire/undergarden/campfire_dweller_meat
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/kiln/campfire/undergarden/campfire_dweller_meat', {
    type: 'mazusfurnaces:kiln',
    kiln: 'clay_kiln',
    category: 'food',
    ingredient: { "item": "undergarden:raw_dweller_meat" },
    result: { "count": 1, "id": "undergarden:dweller_steak" },
    experience: 0.35,
    cookingtime: 300,
    min_temperature: 600
  })
})

// kubejsstudio custom: decursio_companion:kiln/campfire/undergarden/campfire_glitterkelp
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/kiln/campfire/undergarden/campfire_glitterkelp', {
    type: 'mazusfurnaces:kiln',
    kiln: 'clay_kiln',
    category: 'food',
    ingredient: { "item": "undergarden:glitterkelp" },
    result: { "count": 1, "id": "minecraft:dried_kelp" },
    experience: 0.1,
    cookingtime: 300,
    min_temperature: 600
  })
})

// kubejsstudio custom: decursio_companion:kiln/campfire/undergarden/campfire_gloomper_leg
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/kiln/campfire/undergarden/campfire_gloomper_leg', {
    type: 'mazusfurnaces:kiln',
    kiln: 'clay_kiln',
    category: 'food',
    ingredient: { "item": "undergarden:raw_gloomper_leg" },
    result: { "count": 1, "id": "undergarden:gloomper_leg" },
    experience: 0.35,
    cookingtime: 300,
    min_temperature: 600
  })
})

// kubejsstudio custom: decursio_companion:kiln/campfire/undergarden/campfire_gwibling
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/kiln/campfire/undergarden/campfire_gwibling', {
    type: 'mazusfurnaces:kiln',
    kiln: 'clay_kiln',
    category: 'food',
    ingredient: { "item": "undergarden:raw_gwibling" },
    result: { "count": 1, "id": "undergarden:cooked_gwibling" },
    experience: 0.35,
    cookingtime: 300,
    min_temperature: 600
  })
})

// kubejsstudio custom: decursio_companion:kiln/campfire/undergarden/campfire_underbeans
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/kiln/campfire/undergarden/campfire_underbeans', {
    type: 'mazusfurnaces:kiln',
    kiln: 'clay_kiln',
    category: 'food',
    ingredient: { "item": "undergarden:underbeans" },
    result: { "count": 1, "id": "undergarden:roasted_underbeans" },
    experience: 0.35,
    cookingtime: 300,
    min_temperature: 600
  })
})

// kubejsstudio custom: decursio_companion:kiln/campfire/minecraft/cooked_buffalo_meat_from_campfire_cooking
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/kiln/campfire/minecraft/cooked_buffalo_meat_from_campfire_cooking', {
    type: 'mazusfurnaces:kiln',
    kiln: 'clay_kiln',
    category: 'food',
    ingredient: { "item": "totemic:buffalo_meat" },
    result: { "count": 1, "id": "totemic:cooked_buffalo_meat" },
    experience: 0.35,
    cookingtime: 300,
    min_temperature: 600
  })
})

// kubejsstudio custom: decursio_companion:kiln/campfire/twilightforest/food/campfired_meef
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/kiln/campfire/twilightforest/food/campfired_meef', {
    type: 'mazusfurnaces:kiln',
    kiln: 'clay_kiln',
    category: 'food',
    ingredient: { "item": "twilightforest:raw_meef" },
    result: { "count": 1, "id": "twilightforest:cooked_meef" },
    experience: 0.35,
    cookingtime: 300,
    min_temperature: 600
  })
})

// kubejsstudio custom: decursio_companion:kiln/campfire/twilightforest/food/campfired_venison
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/kiln/campfire/twilightforest/food/campfired_venison', {
    type: 'mazusfurnaces:kiln',
    kiln: 'clay_kiln',
    category: 'food',
    ingredient: { "item": "twilightforest:raw_venison" },
    result: { "count": 1, "id": "twilightforest:cooked_venison" },
    experience: 0.35,
    cookingtime: 300,
    min_temperature: 600
  })
})

// kubejsstudio custom: decursio_companion:kiln/campfire/minecraft/baked_potato_from_campfire_cooking
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/kiln/campfire/minecraft/baked_potato_from_campfire_cooking', {
    type: 'mazusfurnaces:kiln',
    kiln: 'clay_kiln',
    category: 'food',
    ingredient: { "item": "minecraft:potato" },
    result: { "id": "minecraft:baked_potato" },
    experience: 0.35,
    cookingtime: 300,
    min_temperature: 600
  })
})

// kubejsstudio custom: decursio_companion:kiln/campfire/minecraft/cooked_beef_from_campfire_cooking
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/kiln/campfire/minecraft/cooked_beef_from_campfire_cooking', {
    type: 'mazusfurnaces:kiln',
    kiln: 'clay_kiln',
    category: 'food',
    ingredient: { "item": "minecraft:beef" },
    result: { "id": "minecraft:cooked_beef" },
    experience: 0.35,
    cookingtime: 300,
    min_temperature: 600
  })
})

// kubejsstudio custom: decursio_companion:kiln/campfire/minecraft/cooked_chicken_from_campfire_cooking
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/kiln/campfire/minecraft/cooked_chicken_from_campfire_cooking', {
    type: 'mazusfurnaces:kiln',
    kiln: 'clay_kiln',
    category: 'food',
    ingredient: { "item": "minecraft:chicken" },
    result: { "id": "minecraft:cooked_chicken" },
    experience: 0.35,
    cookingtime: 300,
    min_temperature: 600
  })
})

// kubejsstudio custom: decursio_companion:kiln/campfire/minecraft/cooked_cod_from_campfire_cooking
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/kiln/campfire/minecraft/cooked_cod_from_campfire_cooking', {
    type: 'mazusfurnaces:kiln',
    kiln: 'clay_kiln',
    category: 'food',
    ingredient: { "item": "minecraft:cod" },
    result: { "id": "minecraft:cooked_cod" },
    experience: 0.35,
    cookingtime: 300,
    min_temperature: 600
  })
})

// kubejsstudio custom: decursio_companion:kiln/campfire/minecraft/cooked_mutton_from_campfire_cooking
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/kiln/campfire/minecraft/cooked_mutton_from_campfire_cooking', {
    type: 'mazusfurnaces:kiln',
    kiln: 'clay_kiln',
    category: 'food',
    ingredient: { "item": "minecraft:mutton" },
    result: { "id": "minecraft:cooked_mutton" },
    experience: 0.35,
    cookingtime: 300,
    min_temperature: 600
  })
})

// kubejsstudio custom: decursio_companion:kiln/campfire/minecraft/cooked_porkchop_from_campfire_cooking
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/kiln/campfire/minecraft/cooked_porkchop_from_campfire_cooking', {
    type: 'mazusfurnaces:kiln',
    kiln: 'clay_kiln',
    category: 'food',
    ingredient: { "item": "minecraft:porkchop" },
    result: { "id": "minecraft:cooked_porkchop" },
    experience: 0.35,
    cookingtime: 300,
    min_temperature: 600
  })
})

// kubejsstudio custom: decursio_companion:kiln/campfire/minecraft/cooked_rabbit_from_campfire_cooking
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/kiln/campfire/minecraft/cooked_rabbit_from_campfire_cooking', {
    type: 'mazusfurnaces:kiln',
    kiln: 'clay_kiln',
    category: 'food',
    ingredient: { "item": "minecraft:rabbit" },
    result: { "id": "minecraft:cooked_rabbit" },
    experience: 0.35,
    cookingtime: 300,
    min_temperature: 600
  })
})

// kubejsstudio custom: decursio_companion:kiln/campfire/minecraft/cooked_salmon_from_campfire_cooking
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/kiln/campfire/minecraft/cooked_salmon_from_campfire_cooking', {
    type: 'mazusfurnaces:kiln',
    kiln: 'clay_kiln',
    category: 'food',
    ingredient: { "item": "minecraft:salmon" },
    result: { "id": "minecraft:cooked_salmon" },
    experience: 0.35,
    cookingtime: 300,
    min_temperature: 600
  })
})
// kubejsstudio custom: decursio_companion:materials/charcoal/packer/block
ServerEvents.generateData('after_mods', event => {
    event.json(
      'decursio_companion:recipe/materials/charcoal/packer/block',
      {
        "type": "modern_industrialization:packer",
        "duration": 100,
        "eu": 2,
        "item_inputs": [
          {"amount":9,"item":"minecraft:charcoal"},
          {
            "amount": 1,
            "item": "modern_industrialization:packer_block_template",
            "probability": 0.0
          }
        ],
        "item_outputs": [{"amount":1,"item":"emendatusenigmatica:charcoal_block"}]
      }
    )
})
// kubejsstudio custom: decursio_companion:coal_block_horse_press
ServerEvents.generateData('after_mods', event => {
    event.json(
      'decursio_companion:recipe/coal_block_horse_press',
      {
        "type": "horsepowered:pressing",
        "ingredient": {"item":"minecraft:coal"},
        "inputCount": 9,
        "result": {"count":1,"id":"emendatusenigmatica:coal_block"}
      }
    )
})
// kubejsstudio custom: decursio_companion:flint_and_tinder
ServerEvents.generateData('after_mods', event => {
    event.json(
      'decursio_companion:recipe/flint_and_tinder',
      {
        "type": "kubejs:shaped",
        "result": {"id":"horsepowered:flint_and_tinder","count":1},
        "pattern": ["#B","A "],
        "key": {
          "A": {"item":"minecraft:flint"},
          "B": {"item":"overgeared:knappable_rock"},
          "#": {"item":"farmersdelight:straw"}
        },
        "_kubejs_changed_marker": {
          "source": "server_scripts:kubejsstudio/recipes.js",
          "line": 1531
        }
      }
    )
})
