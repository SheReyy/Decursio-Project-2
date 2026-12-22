// kubejsstudio custom: decursio_companion:brick_dust_from_quern
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/brick_dust_from_quern', {
    type: 'firstworks:quern_grinding',
    result: { id: 'firstworks:grog', count: 2 },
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
      { item: 'firstworks:grog' }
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
      "ingredient": { "item": "minecraft:charcoal" },
      "inputCount": 9,
      "result": { "count": 1, "id": "emendatusenigmatica:charcoal_block" }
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
    input_count: 8,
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
  event.json(
    'decursio_companion:recipe/hand_spindle',
    {
      "type": "kubejs:shaped",
      "result": { "id": "firstworks:hand_spindle", "count": 1 },
      "pattern": [" B ", " A ", " B "],
      "key": {
        "A": { "tag": "minecraft:slabs" },
        "B": { "tag": "c:rods/wooden" }
      }
    }
  )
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
// kubejsstudio custom: decursio_companion:pressing/stone_1x
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/pressing/stone_1x', {
    type: 'horsepowered:pressing',
    ingredient: { item: 'minecraft:stone' },
    inputCount: 9,
    result: { id: 'omnicomp:stone_1x', count: 1 }
  })
})

// kubejsstudio custom: decursio_companion:pressing/deepslate_1x
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/pressing/deepslate_1x', {
    type: 'horsepowered:pressing',
    ingredient: { item: 'minecraft:deepslate' },
    inputCount: 9,
    result: { id: 'omnicomp:deepslate_1x', count: 1 }
  })
})

// kubejsstudio custom: decursio_companion:pressing/cobbled_deepslate_1x
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/pressing/cobbled_deepslate_1x', {
    type: 'horsepowered:pressing',
    ingredient: { item: 'minecraft:cobbled_deepslate' },
    inputCount: 9,
    result: { id: 'omnicomp:cobbled_deepslate_1x', count: 1 }
  })
})

// kubejsstudio custom: decursio_companion:pressing/cobblestone_1x
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/pressing/cobblestone_1x', {
    type: 'horsepowered:pressing',
    ingredient: { item: 'minecraft:cobblestone' },
    inputCount: 9,
    result: { id: 'omnicomp:cobblestone_1x', count: 1 }
  })
})

// kubejsstudio custom: decursio_companion:pressing/mossy_cobblestone_1x
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/pressing/mossy_cobblestone_1x', {
    type: 'horsepowered:pressing',
    ingredient: { item: 'minecraft:mossy_cobblestone' },
    inputCount: 9,
    result: { id: 'omnicomp:mossy_cobblestone_1x', count: 1 }
  })
})

// kubejsstudio custom: decursio_companion:pressing/andesite_1x
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/pressing/andesite_1x', {
    type: 'horsepowered:pressing',
    ingredient: { item: 'minecraft:andesite' },
    inputCount: 9,
    result: { id: 'omnicomp:andesite_1x', count: 1 }
  })
})

// kubejsstudio custom: decursio_companion:pressing/diorite_1x
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/pressing/diorite_1x', {
    type: 'horsepowered:pressing',
    ingredient: { item: 'minecraft:diorite' },
    inputCount: 9,
    result: { id: 'omnicomp:diorite_1x', count: 1 }
  })
})

// kubejsstudio custom: decursio_companion:pressing/granite_1x
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/pressing/granite_1x', {
    type: 'horsepowered:pressing',
    ingredient: { item: 'minecraft:granite' },
    inputCount: 9,
    result: { id: 'omnicomp:granite_1x', count: 1 }
  })
})

// kubejsstudio custom: decursio_companion:pressing/calcite_1x
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/pressing/calcite_1x', {
    type: 'horsepowered:pressing',
    ingredient: { item: 'minecraft:calcite' },
    inputCount: 9,
    result: { id: 'omnicomp:calcite_1x', count: 1 }
  })
})

// kubejsstudio custom: decursio_companion:pressing/tuff_1x
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/pressing/tuff_1x', {
    type: 'horsepowered:pressing',
    ingredient: { item: 'minecraft:tuff' },
    inputCount: 9,
    result: { id: 'omnicomp:tuff_1x', count: 1 }
  })
})

// kubejsstudio custom: decursio_companion:pressing/dripstone_block_1x
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/pressing/dripstone_block_1x', {
    type: 'horsepowered:pressing',
    ingredient: { item: 'minecraft:dripstone_block' },
    inputCount: 9,
    result: { id: 'omnicomp:dripstone_block_1x', count: 1 }
  })
})

// kubejsstudio custom: decursio_companion:pressing/dirt_1x
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/pressing/dirt_1x', {
    type: 'horsepowered:pressing',
    ingredient: { item: 'minecraft:dirt' },
    inputCount: 9,
    result: { id: 'omnicomp:dirt_1x', count: 1 }
  })
})

// kubejsstudio custom: decursio_companion:pressing/coarse_dirt_1x
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/pressing/coarse_dirt_1x', {
    type: 'horsepowered:pressing',
    ingredient: { item: 'minecraft:coarse_dirt' },
    inputCount: 9,
    result: { id: 'omnicomp:coarse_dirt_1x', count: 1 }
  })
})

// kubejsstudio custom: decursio_companion:pressing/gravel_1x
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/pressing/gravel_1x', {
    type: 'horsepowered:pressing',
    ingredient: { item: 'minecraft:gravel' },
    inputCount: 9,
    result: { id: 'omnicomp:gravel_1x', count: 1 }
  })
})

// kubejsstudio custom: decursio_companion:pressing/sand_1x
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/pressing/sand_1x', {
    type: 'horsepowered:pressing',
    ingredient: { item: 'minecraft:sand' },
    inputCount: 9,
    result: { id: 'omnicomp:sand_1x', count: 1 }
  })
})

// kubejsstudio custom: decursio_companion:pressing/red_sand_1x
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/pressing/red_sand_1x', {
    type: 'horsepowered:pressing',
    ingredient: { item: 'minecraft:red_sand' },
    inputCount: 9,
    result: { id: 'omnicomp:red_sand_1x', count: 1 }
  })
})

// kubejsstudio custom: decursio_companion:pressing/sandstone_1x
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/pressing/sandstone_1x', {
    type: 'horsepowered:pressing',
    ingredient: { item: 'minecraft:sandstone' },
    inputCount: 9,
    result: { id: 'omnicomp:sandstone_1x', count: 1 }
  })
})

// kubejsstudio custom: decursio_companion:pressing/red_sandstone_1x
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/pressing/red_sandstone_1x', {
    type: 'horsepowered:pressing',
    ingredient: { item: 'minecraft:red_sandstone' },
    inputCount: 9,
    result: { id: 'omnicomp:red_sandstone_1x', count: 1 }
  })
})

// kubejsstudio custom: decursio_companion:pressing/clay_1x
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/pressing/clay_1x', {
    type: 'horsepowered:pressing',
    ingredient: { item: 'minecraft:clay' },
    inputCount: 9,
    result: { id: 'omnicomp:clay_1x', count: 1 }
  })
})

// kubejsstudio custom: decursio_companion:pressing/mud_1x
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/pressing/mud_1x', {
    type: 'horsepowered:pressing',
    ingredient: { item: 'minecraft:mud' },
    inputCount: 9,
    result: { id: 'omnicomp:mud_1x', count: 1 }
  })
})

// kubejsstudio custom: decursio_companion:pressing/obsidian_1x
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/pressing/obsidian_1x', {
    type: 'horsepowered:pressing',
    ingredient: { item: 'minecraft:obsidian' },
    inputCount: 9,
    result: { id: 'omnicomp:obsidian_1x', count: 1 }
  })
})

// kubejsstudio custom: decursio_companion:pressing/glowstone_1x
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/pressing/glowstone_1x', {
    type: 'horsepowered:pressing',
    ingredient: { item: 'minecraft:glowstone' },
    inputCount: 9,
    result: { id: 'omnicomp:glowstone_1x', count: 1 }
  })
})

// kubejsstudio custom: decursio_companion:pressing/netherrack_1x
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/pressing/netherrack_1x', {
    type: 'horsepowered:pressing',
    ingredient: { item: 'minecraft:netherrack' },
    inputCount: 9,
    result: { id: 'omnicomp:netherrack_1x', count: 1 }
  })
})

// kubejsstudio custom: decursio_companion:pressing/soul_sand_1x
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/pressing/soul_sand_1x', {
    type: 'horsepowered:pressing',
    ingredient: { item: 'minecraft:soul_sand' },
    inputCount: 9,
    result: { id: 'omnicomp:soul_sand_1x', count: 1 }
  })
})

// kubejsstudio custom: decursio_companion:pressing/soul_soil_1x
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/pressing/soul_soil_1x', {
    type: 'horsepowered:pressing',
    ingredient: { item: 'minecraft:soul_soil' },
    inputCount: 9,
    result: { id: 'omnicomp:soul_soil_1x', count: 1 }
  })
})

// kubejsstudio custom: decursio_companion:pressing/blackstone_1x
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/pressing/blackstone_1x', {
    type: 'horsepowered:pressing',
    ingredient: { item: 'minecraft:blackstone' },
    inputCount: 9,
    result: { id: 'omnicomp:blackstone_1x', count: 1 }
  })
})

// kubejsstudio custom: decursio_companion:pressing/basalt_1x
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/pressing/basalt_1x', {
    type: 'horsepowered:pressing',
    ingredient: { item: 'minecraft:basalt' },
    inputCount: 9,
    result: { id: 'omnicomp:basalt_1x', count: 1 }
  })
})

// kubejsstudio custom: decursio_companion:pressing/end_stone_1x
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/pressing/end_stone_1x', {
    type: 'horsepowered:pressing',
    ingredient: { item: 'minecraft:end_stone' },
    inputCount: 9,
    result: { id: 'omnicomp:end_stone_1x', count: 1 }
  })
})

// kubejsstudio custom: decursio_companion:pressing/coal_block_1x
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/pressing/coal_block_1x', {
    type: 'horsepowered:pressing',
    ingredient: { item: 'minecraft:coal_block' },
    inputCount: 9,
    result: { id: 'omnicomp:coal_block_1x', count: 1 }
  })
})

// kubejsstudio custom: decursio_companion:pressing/copper_block_1x
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/pressing/copper_block_1x', {
    type: 'horsepowered:pressing',
    ingredient: { item: 'minecraft:copper_block' },
    inputCount: 9,
    result: { id: 'omnicomp:copper_block_1x', count: 1 }
  })
})

// kubejsstudio custom: decursio_companion:pressing/iron_block_1x
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/pressing/iron_block_1x', {
    type: 'horsepowered:pressing',
    ingredient: { item: 'minecraft:iron_block' },
    inputCount: 9,
    result: { id: 'omnicomp:iron_block_1x', count: 1 }
  })
})

// kubejsstudio custom: decursio_companion:pressing/gold_block_1x
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/pressing/gold_block_1x', {
    type: 'horsepowered:pressing',
    ingredient: { item: 'minecraft:gold_block' },
    inputCount: 9,
    result: { id: 'omnicomp:gold_block_1x', count: 1 }
  })
})

// kubejsstudio custom: decursio_companion:pressing/redstone_block_1x
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/pressing/redstone_block_1x', {
    type: 'horsepowered:pressing',
    ingredient: { item: 'minecraft:redstone_block' },
    inputCount: 9,
    result: { id: 'omnicomp:redstone_block_1x', count: 1 }
  })
})

// kubejsstudio custom: decursio_companion:pressing/lapis_lazuli_block_1x
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/pressing/lapis_lazuli_block_1x', {
    type: 'horsepowered:pressing',
    ingredient: { item: 'minecraft:lapis_block' },
    inputCount: 9,
    result: { id: 'omnicomp:lapis_lazuli_block_1x', count: 1 }
  })
})

// kubejsstudio custom: decursio_companion:pressing/emerald_block_1x
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/pressing/emerald_block_1x', {
    type: 'horsepowered:pressing',
    ingredient: { item: 'minecraft:emerald_block' },
    inputCount: 9,
    result: { id: 'omnicomp:emerald_block_1x', count: 1 }
  })
})

// kubejsstudio custom: decursio_companion:pressing/diamond_block_1x
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/pressing/diamond_block_1x', {
    type: 'horsepowered:pressing',
    ingredient: { item: 'minecraft:diamond_block' },
    inputCount: 9,
    result: { id: 'omnicomp:diamond_block_1x', count: 1 }
  })
})

// kubejsstudio custom: decursio_companion:pressing/netherite_block_1x
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/pressing/netherite_block_1x', {
    type: 'horsepowered:pressing',
    ingredient: { item: 'minecraft:netherite_block' },
    inputCount: 9,
    result: { id: 'omnicomp:netherite_block_1x', count: 1 }
  })
})

// kubejsstudio custom: decursio_companion:pressing/quartz_block_1x
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/pressing/quartz_block_1x', {
    type: 'horsepowered:pressing',
    ingredient: { item: 'minecraft:quartz_block' },
    inputCount: 9,
    result: { id: 'omnicomp:quartz_block_1x', count: 1 }
  })
})

// kubejsstudio custom: decursio_companion:pressing/amethyst_block_1x
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/pressing/amethyst_block_1x', {
    type: 'horsepowered:pressing',
    ingredient: { item: 'minecraft:amethyst_block' },
    inputCount: 9,
    result: { id: 'omnicomp:amethyst_block_1x', count: 1 }
  })
})
// kubejsstudio custom: decursio_companion:mud_from_pressing
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/mud_from_pressing', {
    type: 'horsepowered:pressing',
    ingredient: { item: 'minecraft:clay' },
    inputCount: 1,
    result: { id: 'minecraft:mud', count: 1 }
  })
})
// kubejsstudio custom: decursio_companion:copper_block_horse_press
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/copper_block_horse_press', {
    type: 'horsepowered:pressing',
    ingredient: { tag: 'c:ingots/copper' },
    inputCount: 9,
    result: { count: 1, id: 'minecraft:copper_block' }
  })
})
// kubejsstudio custom: decursio_companion:gold_block_horse_press
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/gold_block_horse_press', {
    type: 'horsepowered:pressing',
    ingredient: { tag: 'c:ingots/gold' },
    inputCount: 9,
    result: { count: 1, id: 'minecraft:gold_block' }
  })
})
// kubejsstudio custom: decursio_companion:lead_block_horse_press
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/lead_block_horse_press', {
    type: 'horsepowered:pressing',
    ingredient: { tag: 'c:ingots/lead' },
    inputCount: 9,
    result: { count: 1, id: 'emendatusenigmatica:lead_block' }
  })
})
// kubejsstudio custom: decursio_companion:silver_block_horse_press
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/silver_block_horse_press', {
    type: 'horsepowered:pressing',
    ingredient: { tag: 'c:ingots/silver' },
    inputCount: 9,
    result: { count: 1, id: 'emendatusenigmatica:silver_block' }
  })
})
// kubejsstudio custom: decursio_companion:copper_plate_from_pressing
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/copper_plate_from_pressing', {
    type: 'horsepowered:pressing',
    ingredient: { tag: 'c:ingots/copper' },
    inputCount: 3,
    result: { id: 'emendatusenigmatica:copper_plate', count: 1 }
  })
})
// kubejsstudio custom: decursio_companion:silver_plate_from_pressing
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/silver_plate_from_pressing', {
    type: 'horsepowered:pressing',
    ingredient: { tag: 'c:ingots/silver' },
    inputCount: 3,
    result: { id: 'emendatusenigmatica:silver_plate', count: 1 }
  })
})
// kubejsstudio custom: decursio_companion:lead_plate_from_pressing
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/lead_plate_from_pressing', {
    type: 'horsepowered:pressing',
    ingredient: { tag: 'c:ingots/lead' },
    inputCount: 3,
    result: { id: 'emendatusenigmatica:lead_plate', count: 1 }
  })
})
// kubejsstudio custom: decursio_companion:gold_plate_from_pressing
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/gold_plate_from_pressing', {
    type: 'horsepowered:pressing',
    ingredient: { tag: 'c:ingots/gold' },
    inputCount: 3,
    result: { id: 'emendatusenigmatica:gold_plate', count: 1 }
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
        "line": 1251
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
    result: { id: 'undergarden:unfired_clay_jug' },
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
    ingredient: { item: 'undergarden:unfired_clay_jug' },
    result: { id: 'undergarden:cloggrum_bucket' },
    experience: 0.1,
    cookingtime: 200
  })
})
// kubejsstudio custom: decursio_companion:horsepowered_press
ServerEvents.generateData('after_mods', event => {
  event.json(
    'decursio_companion:recipe/horsepowered_press',
    {
      "type": "kubejs:shaped",
      "result": { "id": "horsepowered:press", "count": 1 },
      "pattern": ["###", "ABA", "CCC"],
      "key": {
        "A": { "tag": "c:gears/copper" },
        "B": { "tag": "minecraft:logs" },
        "#": { "tag": "c:fences/wooden" },
        "C": { "tag": "minecraft:planks" }
      }
    }
  )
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
// kubejsstudio custom: decursio_companion:kiln/brick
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
// kubejsstudio custom: decursio_companion:weave_wool_from_string
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/weave_wool_from_string', {
    type: 'firstworks:loom_weaving',
    ingredient: { tag: 'c:strings' },
    result: { id: 'minecraft:white_wool' },
    input_count: 16,
    strokes: 6
  })
})
// kubejsstudio custom: decursio_companion:weave_cloth_from_canvas
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/weave_cloth_from_canvas', {
    type: 'firstworks:loom_weaving',
    ingredient: { item: 'farmersdelight:canvas' },
    result: { id: 'firstworks:cloth' },
    input_count: 4,
    strokes: 12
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
// kubejsstudio custom: decursio_companion:quern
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
    id: 'decursio_companion:quern'
  })
})
// kubejsstudio custom: decursio_companion:totem_whittling_knife
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/totem_whittling_knife', {
    type: "kubejs:shaped",
    result: { id: "totemic:totem_whittling_knife", count: 1 },
    pattern: ["  #", " AB", "A  "],
    key: {
      A: { "tag": "c:rods/wooden" },
      B: { "item": "minecraft:flint" },
      '#': { "tag": "c:plates/copper" }
    },
    "_kubejs_changed_marker": {
      "source": "server_scripts:kubejsstudio/recipes.js",
      "line": 739
    }
  }
  )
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
    result: { id: 'minecraft:green_dye', count: 4 },
    work: 40
  })
})
// kubejsstudio custom: decursio_companion:quern_from_minecraft_wither_rose
ServerEvents.generateData('after_mods', e => {
  e.json('decursio_companion:recipe/quern_from_minecraft_wither_rose', {
    type: 'firstworks:quern_grinding',
    ingredient: { item: 'minecraft:wither_rose' },
    input_count: 1,
    result: { id: 'minecraft:black_dye', count: 4 },
    work: 40
  })
})

// kubejsstudio custom: decursio_companion:quern_from_minecraft_cornflower
ServerEvents.generateData('after_mods', e => {
  e.json('decursio_companion:recipe/quern_from_minecraft_cornflower', {
    type: 'firstworks:quern_grinding',
    ingredient: { item: 'minecraft:cornflower' },
    input_count: 1,
    result: { id: 'minecraft:blue_dye', count: 4 },
    work: 40
  })
})

// kubejsstudio custom: decursio_companion:quern_from_minecraft_pitcher_plant
ServerEvents.generateData('after_mods', e => {
  e.json('decursio_companion:recipe/quern_from_minecraft_pitcher_plant', {
    type: 'firstworks:quern_grinding',
    ingredient: { item: 'minecraft:pitcher_plant' },
    input_count: 1,
    result: { id: 'minecraft:cyan_dye', count: 4 },
    work: 40
  })
})

// kubejsstudio custom: decursio_companion:quern_from_minecraft_blue_orchid
ServerEvents.generateData('after_mods', e => {
  e.json('decursio_companion:recipe/quern_from_minecraft_blue_orchid', {
    type: 'firstworks:quern_grinding',
    ingredient: { item: 'minecraft:blue_orchid' },
    input_count: 1,
    result: { id: 'minecraft:light_blue_dye', count: 4 },
    work: 40
  })
})

// kubejsstudio custom: decursio_companion:quern_from_minecraft_azure_bluet
ServerEvents.generateData('after_mods', e => {
  e.json('decursio_companion:recipe/quern_from_minecraft_azure_bluet', {
    type: 'firstworks:quern_grinding',
    ingredient: { item: 'minecraft:azure_bluet' },
    input_count: 1,
    result: { id: 'minecraft:light_gray_dye', count: 4 },
    work: 40
  })
})

// kubejsstudio custom: decursio_companion:quern_from_minecraft_oxeye_daisy
ServerEvents.generateData('after_mods', e => {
  e.json('decursio_companion:recipe/quern_from_minecraft_oxeye_daisy', {
    type: 'firstworks:quern_grinding',
    ingredient: { item: 'minecraft:oxeye_daisy' },
    input_count: 1,
    result: { id: 'minecraft:light_gray_dye', count: 4 },
    work: 40
  })
})

// kubejsstudio custom: decursio_companion:quern_from_minecraft_white_tulip
ServerEvents.generateData('after_mods', e => {
  e.json('decursio_companion:recipe/quern_from_minecraft_white_tulip', {
    type: 'firstworks:quern_grinding',
    ingredient: { item: 'minecraft:white_tulip' },
    input_count: 1,
    result: { id: 'minecraft:light_gray_dye', count: 4 },
    work: 40
  })
})

// kubejsstudio custom: decursio_companion:quern_from_minecraft_allium
ServerEvents.generateData('after_mods', e => {
  e.json('decursio_companion:recipe/quern_from_minecraft_allium', {
    type: 'firstworks:quern_grinding',
    ingredient: { item: 'minecraft:allium' },
    input_count: 1,
    result: { id: 'minecraft:magenta_dye', count: 4 },
    work: 40
  })
})

// kubejsstudio custom: decursio_companion:quern_from_minecraft_lilac
ServerEvents.generateData('after_mods', e => {
  e.json('decursio_companion:recipe/quern_from_minecraft_lilac', {
    type: 'firstworks:quern_grinding',
    ingredient: { item: 'minecraft:lilac' },
    input_count: 1,
    result: { id: 'minecraft:magenta_dye', count: 4 },
    work: 40
  })
})

// kubejsstudio custom: decursio_companion:quern_from_minecraft_orange_tulip
ServerEvents.generateData('after_mods', e => {
  e.json('decursio_companion:recipe/quern_from_minecraft_orange_tulip', {
    type: 'firstworks:quern_grinding',
    ingredient: { item: 'minecraft:orange_tulip' },
    input_count: 1,
    result: { id: 'minecraft:orange_dye', count: 4 },
    work: 40
  })
})

// kubejsstudio custom: decursio_companion:quern_from_minecraft_torchflower
ServerEvents.generateData('after_mods', e => {
  e.json('decursio_companion:recipe/quern_from_minecraft_torchflower', {
    type: 'firstworks:quern_grinding',
    ingredient: { item: 'minecraft:torchflower' },
    input_count: 1,
    result: { id: 'minecraft:orange_dye', count: 4 },
    work: 40
  })
})

// kubejsstudio custom: decursio_companion:quern_from_minecraft_peony
ServerEvents.generateData('after_mods', e => {
  e.json('decursio_companion:recipe/quern_from_minecraft_peony', {
    type: 'firstworks:quern_grinding',
    ingredient: { item: 'minecraft:peony' },
    input_count: 1,
    result: { id: 'minecraft:pink_dye', count: 4 },
    work: 40
  })
})

// kubejsstudio custom: decursio_companion:quern_from_minecraft_pink_petals
ServerEvents.generateData('after_mods', e => {
  e.json('decursio_companion:recipe/quern_from_minecraft_pink_petals', {
    type: 'firstworks:quern_grinding',
    ingredient: { item: 'minecraft:pink_petals' },
    input_count: 1,
    result: { id: 'minecraft:pink_dye', count: 4 },
    work: 40
  })
})

// kubejsstudio custom: decursio_companion:quern_from_minecraft_pink_tulip
ServerEvents.generateData('after_mods', e => {
  e.json('decursio_companion:recipe/quern_from_minecraft_pink_tulip', {
    type: 'firstworks:quern_grinding',
    ingredient: { item: 'minecraft:pink_tulip' },
    input_count: 1,
    result: { id: 'minecraft:pink_dye', count: 4 },
    work: 40
  })
})

// kubejsstudio custom: decursio_companion:quern_from_minecraft_poppy
ServerEvents.generateData('after_mods', e => {
  e.json('decursio_companion:recipe/quern_from_minecraft_poppy', {
    type: 'firstworks:quern_grinding',
    ingredient: { item: 'minecraft:poppy' },
    input_count: 1,
    result: { id: 'minecraft:red_dye', count: 4 },
    work: 40
  })
})

// kubejsstudio custom: decursio_companion:quern_from_minecraft_rose_bush
ServerEvents.generateData('after_mods', e => {
  e.json('decursio_companion:recipe/quern_from_minecraft_rose_bush', {
    type: 'firstworks:quern_grinding',
    ingredient: { item: 'minecraft:rose_bush' },
    input_count: 1,
    result: { id: 'minecraft:red_dye', count: 4 },
    work: 40
  })
})

// kubejsstudio custom: decursio_companion:quern_from_minecraft_red_tulip
ServerEvents.generateData('after_mods', e => {
  e.json('decursio_companion:recipe/quern_from_minecraft_red_tulip', {
    type: 'firstworks:quern_grinding',
    ingredient: { item: 'minecraft:red_tulip' },
    input_count: 1,
    result: { id: 'minecraft:red_dye', count: 4 },
    work: 40
  })
})

// kubejsstudio custom: decursio_companion:quern_from_minecraft_lily_of_the_valley
ServerEvents.generateData('after_mods', e => {
  e.json('decursio_companion:recipe/quern_from_minecraft_lily_of_the_valley', {
    type: 'firstworks:quern_grinding',
    ingredient: { item: 'minecraft:lily_of_the_valley' },
    input_count: 1,
    result: { id: 'minecraft:white_dye', count: 4 },
    work: 40
  })
})

// kubejsstudio custom: decursio_companion:quern_from_minecraft_dandelion
ServerEvents.generateData('after_mods', e => {
  e.json('decursio_companion:recipe/quern_from_minecraft_dandelion', {
    type: 'firstworks:quern_grinding',
    ingredient: { item: 'minecraft:dandelion' },
    input_count: 1,
    result: { id: 'minecraft:yellow_dye', count: 4 },
    work: 40
  })
})

// kubejsstudio custom: decursio_companion:quern_from_minecraft_sunflower
ServerEvents.generateData('after_mods', e => {
  e.json('decursio_companion:recipe/quern_from_minecraft_sunflower', {
    type: 'firstworks:quern_grinding',
    ingredient: { item: 'minecraft:sunflower' },
    input_count: 1,
    result: { id: 'minecraft:yellow_dye', count: 4 },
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
      result: { id: 'minecraft:blue_dye', count: 4 },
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
      result: { id: 'minecraft:blue_dye', count: 4 },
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
    result: { id: 'minecraft:brown_dye', count: 4 },
    work: 40
  })
})
// kubejsstudio custom: decursio_companion:quern_from_eternal_starlight_swamp_rose
ServerEvents.generateData('after_mods', e => {
  e.json('decursio_companion:recipe/quern_from_eternal_starlight_swamp_rose', {
    type: 'firstworks:quern_grinding',
    ingredient: { item: 'eternal_starlight:swamp_rose' },
    input_count: 1,
    result: { id: 'minecraft:green_dye', count: 4 },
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
      result: { id: 'minecraft:orange_dye', count: 4 },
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
      result: { id: 'minecraft:orange_dye', count: 4 },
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
      result: { id: 'minecraft:orange_dye', count: 4 },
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
    result: { id: 'minecraft:pink_dye', count: 4 },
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
      result: { id: 'minecraft:pink_dye', count: 4 },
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
      result: { id: 'minecraft:pink_dye', count: 4 },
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
      result: { id: 'minecraft:purple_dye', count: 4 },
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
      result: { id: 'minecraft:purple_dye', count: 4 },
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
      result: { id: 'minecraft:purple_dye', count: 4 },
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
    result: { id: 'minecraft:red_dye', count: 4 },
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
      result: { id: 'minecraft:red_dye', count: 4 },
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
      result: { id: 'minecraft:red_dye', count: 4 },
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
      result: { id: 'minecraft:red_dye', count: 4 },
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
      result: { id: 'minecraft:yellow_dye', count: 4 },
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
      result: { id: 'minecraft:yellow_dye', count: 4 },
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
      result: { id: 'minecraft:yellow_dye', count: 4 },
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
    result: { id: 'minecraft:magenta_dye', count: 4 },
    work: 40
  })
})
// kubejsstudio custom: decursio_companion:quern_from_natures_spirit_dwarf_blossoms
ServerEvents.generateData('after_mods', e => {
  e.json('decursio_companion:recipe/quern_from_natures_spirit_dwarf_blossoms', {
    type: 'firstworks:quern_grinding',
    ingredient: { item: 'natures_spirit:dwarf_blossoms' },
    input_count: 1,
    result: { id: 'minecraft:pink_dye', count: 4 },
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
      result: { id: 'minecraft:yellow_dye', count: 4 },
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
    result: { id: 'minecraft:red_dye', count: 4 },
    work: 40
  })
})
// kubejsstudio custom: decursio_companion:quern_from_natures_spirit_snapdragon
ServerEvents.generateData('after_mods', e => {
  e.json('decursio_companion:recipe/quern_from_natures_spirit_snapdragon', {
    type: 'firstworks:quern_grinding',
    ingredient: { item: 'natures_spirit:snapdragon' },
    input_count: 1,
    result: { id: 'minecraft:pink_dye', count: 4 },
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
    result: { id: 'minecraft:magenta_dye', count: 4 },
    work: 40
  })
})
// kubejsstudio custom: decursio_companion:quern_from_natures_spirit_gardenia
ServerEvents.generateData('after_mods', e => {
  e.json('decursio_companion:recipe/quern_from_natures_spirit_gardenia', {
    type: 'firstworks:quern_grinding',
    ingredient: { item: 'natures_spirit:gardenia' },
    input_count: 1,
    result: { id: 'minecraft:white_dye', count: 4 },
    work: 40
  })
})
// kubejsstudio custom: decursio_companion:quern_from_natures_spirit_bluebell
ServerEvents.generateData('after_mods', e => {
  e.json('decursio_companion:recipe/quern_from_natures_spirit_bluebell', {
    type: 'firstworks:quern_grinding',
    ingredient: { item: 'natures_spirit:bluebell' },
    input_count: 1,
    result: { id: 'minecraft:blue_dye', count: 4 },
    work: 40
  })
})
// kubejsstudio custom: decursio_companion:quern_from_natures_spirit_foxglove
ServerEvents.generateData('after_mods', e => {
  e.json('decursio_companion:recipe/quern_from_natures_spirit_foxglove', {
    type: 'firstworks:quern_grinding',
    ingredient: { item: 'natures_spirit:foxglove' },
    input_count: 1,
    result: { id: 'minecraft:purple_dye', count: 4 },
    work: 40
  })
})
// kubejsstudio custom: decursio_companion:quern_from_natures_spirit_tiger_lily
ServerEvents.generateData('after_mods', e => {
  e.json('decursio_companion:recipe/quern_from_natures_spirit_tiger_lily', {
    type: 'firstworks:quern_grinding',
    ingredient: { item: 'natures_spirit:tiger_lily' },
    input_count: 1,
    result: { id: 'minecraft:orange_dye', count: 4 },
    work: 40
  })
})
// kubejsstudio custom: decursio_companion:quern_from_natures_spirit_blue_iris
ServerEvents.generateData('after_mods', e => {
  e.json('decursio_companion:recipe/quern_from_natures_spirit_blue_iris', {
    type: 'firstworks:quern_grinding',
    ingredient: { item: 'natures_spirit:blue_iris' },
    input_count: 1,
    result: { id: 'minecraft:light_blue_dye', count: 4 },
    work: 40
  })
})
// kubejsstudio custom: decursio_companion:quern_from_natures_spirit_marigold
ServerEvents.generateData('after_mods', e => {
  e.json('decursio_companion:recipe/quern_from_natures_spirit_marigold', {
    type: 'firstworks:quern_grinding',
    ingredient: { item: 'natures_spirit:marigold' },
    input_count: 1,
    result: { id: 'minecraft:orange_dye', count: 4 },
    work: 40
  })
})
// kubejsstudio custom: decursio_companion:quern_from_natures_spirit_purple_heather
ServerEvents.generateData('after_mods', e => {
  e.json('decursio_companion:recipe/quern_from_natures_spirit_purple_heather', {
    type: 'firstworks:quern_grinding',
    ingredient: { item: 'natures_spirit:purple_heather' },
    input_count: 1,
    result: { id: 'minecraft:purple_dye', count: 4 },
    work: 40
  })
})
// kubejsstudio custom: decursio_companion:quern_from_natures_spirit_bleeding_heart
ServerEvents.generateData('after_mods', e => {
  e.json('decursio_companion:recipe/quern_from_natures_spirit_bleeding_heart', {
    type: 'firstworks:quern_grinding',
    ingredient: { item: 'natures_spirit:bleeding_heart' },
    input_count: 1,
    result: { id: 'minecraft:pink_dye', count: 8 },
    work: 40
  })
})
// kubejsstudio custom: decursio_companion:quern_from_natures_spirit_hibiscus
ServerEvents.generateData('after_mods', e => {
  e.json('decursio_companion:recipe/quern_from_natures_spirit_hibiscus', {
    type: 'firstworks:quern_grinding',
    ingredient: { item: 'natures_spirit:hibiscus' },
    input_count: 1,
    result: { id: 'minecraft:red_dye', count: 4 },
    work: 40
  })
})
// kubejsstudio custom: decursio_companion:quern_from_natures_spirit_helvola_flower
ServerEvents.generateData('after_mods', e => {
  e.json('decursio_companion:recipe/quern_from_natures_spirit_helvola_flower', {
    type: 'firstworks:quern_grinding',
    ingredient: { item: 'natures_spirit:helvola_flower' },
    input_count: 1,
    result: { id: 'minecraft:white_dye', count: 4 },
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
    result: { id: 'minecraft:red_dye', count: 4 },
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
      result: { id: 'minecraft:purple_dye', count: 4 },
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
    result: { id: 'minecraft:red_dye', count: 8 },
    work: 40
  })
})
// kubejsstudio custom: decursio_companion:quern_from_natures_spirit_black_iris
ServerEvents.generateData('after_mods', e => {
  e.json('decursio_companion:recipe/quern_from_natures_spirit_black_iris', {
    type: 'firstworks:quern_grinding',
    ingredient: { item: 'natures_spirit:black_iris' },
    input_count: 1,
    result: { id: 'minecraft:black_dye', count: 4 },
    work: 40
  })
})
// kubejsstudio custom: decursio_companion:quern_from_natures_spirit_protea
ServerEvents.generateData('after_mods', e => {
  e.json('decursio_companion:recipe/quern_from_natures_spirit_protea', {
    type: 'firstworks:quern_grinding',
    ingredient: { item: 'natures_spirit:protea' },
    input_count: 1,
    result: { id: 'minecraft:pink_dye', count: 4 },
    work: 40
  })
})
// kubejsstudio custom: decursio_companion:quern_from_natures_spirit_begonia
ServerEvents.generateData('after_mods', e => {
  e.json('decursio_companion:recipe/quern_from_natures_spirit_begonia', {
    type: 'firstworks:quern_grinding',
    ingredient: { item: 'natures_spirit:begonia' },
    input_count: 1,
    result: { id: 'minecraft:orange_dye', count: 4 },
    work: 40
  })
})
// kubejsstudio custom: decursio_companion:quern_from_natures_spirit_white_heather
ServerEvents.generateData('after_mods', e => {
  e.json('decursio_companion:recipe/quern_from_natures_spirit_white_heather', {
    type: 'firstworks:quern_grinding',
    ingredient: { item: 'natures_spirit:white_heather' },
    input_count: 1,
    result: { id: 'minecraft:white_dye', count: 4 },
    work: 40
  })
})
// kubejsstudio custom: decursio_companion:quern_from_natures_spirit_lotus_flower
ServerEvents.generateData('after_mods', e => {
  e.json('decursio_companion:recipe/quern_from_natures_spirit_lotus_flower', {
    type: 'firstworks:quern_grinding',
    ingredient: { item: 'natures_spirit:lotus_flower' },
    input_count: 1,
    result: { id: 'minecraft:pink_dye', count: 4 },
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
    result: { id: 'minecraft:light_blue_dye', count: 4 },
    work: 40
  })
})
// kubejsstudio custom: decursio_companion:quern_from_undergarden_butterbunch
ServerEvents.generateData('after_mods', e => {
  e.json('decursio_companion:recipe/quern_from_undergarden_butterbunch', {
    type: 'firstworks:quern_grinding',
    ingredient: { item: 'undergarden:butterbunch' },
    input_count: 1,
    result: { id: 'minecraft:yellow_dye', count: 4 },
    work: 40
  })
})
// kubejsstudio custom: decursio_companion:quern_from_twilightforest_thorn_rose
ServerEvents.generateData('after_mods', e => {
  e.json('decursio_companion:recipe/quern_from_twilightforest_thorn_rose', {
    type: 'firstworks:quern_grinding',
    ingredient: { item: 'twilightforest:thorn_rose' },
    input_count: 1,
    result: { id: 'minecraft:red_dye', count: 4 },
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
      result: { id: 'overgeared:heated_copper_ingot', count: 1 },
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
      result: { id: 'overgeared:heated_copper_ingot', count: 1 },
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
      result: { id: 'overgeared:heated_copper_ingot', count: 1 },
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
      result: { id: 'overgeared:heated_copper_ingot', count: 1 },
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
      result: { id: 'overgeared:heated_lead_ingot', count: 1 },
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
      result: { id: 'overgeared:heated_lead_ingot', count: 1 },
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
      result: { id: 'overgeared:heated_lead_ingot', count: 1 },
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
      result: { id: 'overgeared:heated_lead_ingot', count: 1 },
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
      result: { id: 'overgeared:heated_silver_ingot', count: 1 },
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
      result: { id: 'overgeared:heated_silver_ingot', count: 1 },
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
      result: { id: 'overgeared:heated_silver_ingot', count: 1 },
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
      result: { id: 'overgeared:heated_silver_ingot', count: 1 },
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
      result: { id: 'overgeared:heated_gold_ingot', count: 1 },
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
      result: { id: 'overgeared:heated_gold_ingot', count: 1 },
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
      result: { id: 'overgeared:heated_gold_ingot', count: 1 },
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
      result: { id: 'overgeared:heated_gold_ingot', count: 1 },
      experience: 0.7,
      cookingtime: 200,
      min_temperature: 1085
    }
  )
})
// kubejsstudio custom: decursio_companion:caminite_kiln/bronze_ingot_from_nuggets
ServerEvents.generateData('after_mods', event => {
  event.json(
    'decursio_companion:recipe/caminite_kiln/bronze_ingot_from_nuggets',
    {
      type: 'mazusfurnaces:bloomery',
      ingredients: [
        { ingredient: [{ tag: 'c:nuggets/copper' }], count: 9 },
        { ingredient: [{ tag: 'c:nuggets/copper' }], count: 9 },
        { ingredient: [{ tag: 'c:nuggets/copper' }], count: 9 },
        { ingredient: [{ tag: 'c:nuggets/tin' }], count: 9 }
      ],
      result: { id: 'overgeared:heated_bronze_ingot', count: 4 },
      experience: 0.7,
      cookingtime: 80,
      min_temperature: 1250
    }
  )
})
// kubejsstudio custom: decursio_companion:caminite_kiln/bronze_ingot_from_ingots
ServerEvents.generateData('after_mods', event => {
  event.json(
    'decursio_companion:recipe/caminite_kiln/bronze_ingot_from_ingots',
    {
      type: 'mazusfurnaces:bloomery',
      ingredients: [
        { ingredient: [{ tag: 'c:ingots/copper' }], count: 1 },
        { ingredient: [{ tag: 'c:ingots/copper' }], count: 1 },
        { ingredient: [{ tag: 'c:ingots/copper' }], count: 1 },
        { ingredient: [{ tag: 'c:ingots/tin' }], count: 1 }
      ],
      result: { id: 'overgeared:heated_bronze_ingot', count: 4 },
      experience: 0.7,
      cookingtime: 200,
      min_temperature: 1250
    }
  )
})
// kubejsstudio custom: decursio_companion:caminite_kiln/bronze_ingot_from_raw
ServerEvents.generateData('after_mods', event => {
  event.json(
    'decursio_companion:recipe/caminite_kiln/bronze_ingot_from_raw',
    {
      type: 'mazusfurnaces:bloomery',
      ingredients: [
        { ingredient: [{ tag: 'c:raw_materials/copper' }], count: 1 },
        { ingredient: [{ tag: 'c:raw_materials/copper' }], count: 1 },
        { ingredient: [{ tag: 'c:raw_materials/copper' }], count: 1 },
        { ingredient: [{ tag: 'c:raw_materials/tin' }], count: 1 }
      ],
      result: { id: 'overgeared:heated_bronze_ingot', count: 4 },
      experience: 0.7,
      cookingtime: 200,
      min_temperature: 1250
    }
  )
})
// kubejsstudio custom: decursio_companion:dwarven_bloomery/bronze_ingot_from_nuggets
ServerEvents.generateData('after_mods', event => {
  event.json(
    'decursio_companion:recipe/dwarven_bloomery/bronze_ingot_from_nuggets',
    {
      type: 'mazusfurnaces:iron_furnace',
      ingredients: [
        { ingredient: [{ tag: 'c:nuggets/copper' }], count: 9 },
        { ingredient: [{ tag: 'c:nuggets/copper' }], count: 9 },
        { ingredient: [{ tag: 'c:nuggets/copper' }], count: 9 },
        { ingredient: [{ tag: 'c:nuggets/tin' }], count: 9 }
      ],
      result: { id: 'overgeared:heated_bronze_ingot', count: 4 },
      experience: 0.7,
      cookingtime: 40,
      min_temperature: 1200
    }
  )
})
// kubejsstudio custom: decursio_companion:dwarven_bloomery/bronze_ingot_from_ingots
ServerEvents.generateData('after_mods', event => {
  event.json(
    'decursio_companion:recipe/dwarven_bloomery/bronze_ingot_from_ingots',
    {
      type: 'mazusfurnaces:iron_furnace',
      ingredients: [
        { ingredient: [{ tag: 'c:ingots/copper' }], count: 1 },
        { ingredient: [{ tag: 'c:ingots/copper' }], count: 1 },
        { ingredient: [{ tag: 'c:ingots/copper' }], count: 1 },
        { ingredient: [{ tag: 'c:ingots/tin' }], count: 1 }
      ],
      result: { id: 'overgeared:heated_bronze_ingot', count: 4 },
      experience: 0.7,
      cookingtime: 100,
      min_temperature: 1200
    }
  )
})
// kubejsstudio custom: decursio_companion:dwarven_bloomery/bronze_ingot_from_raw
ServerEvents.generateData('after_mods', event => {
  event.json(
    'decursio_companion:recipe/dwarven_bloomery/bronze_ingot_from_raw',
    {
      type: 'mazusfurnaces:iron_furnace',
      ingredients: [
        { ingredient: [{ tag: 'c:raw_materials/copper' }], count: 1 },
        { ingredient: [{ tag: 'c:raw_materials/copper' }], count: 1 },
        { ingredient: [{ tag: 'c:raw_materials/copper' }], count: 1 },
        { ingredient: [{ tag: 'c:raw_materials/tin' }], count: 1 }
      ],
      result: { id: 'overgeared:heated_bronze_ingot', count: 4 },
      experience: 0.7,
      cookingtime: 100,
      min_temperature: 1200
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
      result: { id: 'overgeared:heated_gold_ingot', count: 1 },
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
      result: { id: 'overgeared:heated_copper_ingot', count: 1 },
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
      result: { id: 'overgeared:heated_lead_ingot', count: 1 },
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
      result: { id: 'overgeared:heated_silver_ingot', count: 1 },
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
    result: { id: 'firstworks:grog', count: 2 },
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
  event.json(
    'decursio_companion:recipe/wheel_clay_jar',
    {
      "type": "firstworks:workshop_processing",
      "result": { "id": "witchery:clay_jar", "count": 2 },
      "ingredient": { "item": "minecraft:clay_ball" },
      "station": "pottery_wheel",
      "input_count": 1,
      "work": 40
    }
  )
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
// kubejsstudio custom: decursio_companion:iron_bells
ServerEvents.recipes(event => {
  event
    .shaped('totemic:iron_bells', [' # ', '#A#', ' # '], {
      '#': '#c:plates/copper',
      A: '#c:nuggets/copper'
    })
    .id('decursio_companion:iron_bells')
})
// kubejsstudio custom: decursio_companion:recipe/caminite_kiln/recycle_gold
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/caminite_kiln/recycle_bronze', {
    type: 'mazusfurnaces:recycling',
    furnace: 'bloomery',
    pieces: [
      { ingredient: { item: 'techreborn:bronze_pickaxe' }, units: 27 },
      { ingredient: { item: 'techreborn:bronze_axe' }, units: 27 },
      { ingredient: { item: 'techreborn:bronze_sword' }, units: 18 },
      { ingredient: { item: 'techreborn:bronze_hoe' }, units: 18 },
      { ingredient: { item: 'techreborn:bronze_spade' }, units: 9 },
      { ingredient: { item: 'techreborn:bronze_helmet' }, units: 45 },
      { ingredient: { item: 'techreborn:bronze_chestplate' }, units: 72 },
      { ingredient: { item: 'techreborn:bronze_leggings' }, units: 63 },
      { ingredient: { item: 'techreborn:bronze_boots' }, units: 36 },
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
    min_temperature: 1064
  })
})
// kubejsstudio custom: decursio_companion:recipe/dwarven_bloomery/recycle_bronze
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/dwarven_bloomery/recycle_bronze', {
    type: 'mazusfurnaces:recycling',
    furnace: 'iron_furnace',
    pieces: [
      { ingredient: { item: 'techreborn:bronze_pickaxe' }, units: 27 },
      { ingredient: { item: 'techreborn:bronze_axe' }, units: 27 },
      { ingredient: { item: 'techreborn:bronze_sword' }, units: 18 },
      { ingredient: { item: 'techreborn:bronze_hoe' }, units: 18 },
      { ingredient: { item: 'techreborn:bronze_spade' }, units: 9 },
      { ingredient: { item: 'techreborn:bronze_helmet' }, units: 45 },
      { ingredient: { item: 'techreborn:bronze_chestplate' }, units: 72 },
      { ingredient: { item: 'techreborn:bronze_leggings' }, units: 63 },
      { ingredient: { item: 'techreborn:bronze_boots' }, units: 36 },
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
      "ingredient": { "item": 'undergarden:unfired_clay_jug' },
      "result": { "id": 'undergarden:cloggrum_bucket' },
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
      "cookingtime": 100,
      "min_temperature": 600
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
// kubejsstudio custom: decursio_companion:coal_block_horse_press
ServerEvents.generateData('after_mods', event => {
  event.json(
    'decursio_companion:recipe/coal_block_horse_press',
    {
      "type": "horsepowered:pressing",
      "ingredient": { "item": "minecraft:coal" },
      "inputCount": 9,
      "result": { "count": 1, "id": "emendatusenigmatica:coal_block" }
    }
  )
})
// kubejsstudio custom: decursio_companion:flint_and_tinder
ServerEvents.generateData('after_mods', event => {
  event.json(
    'decursio_companion:recipe/flint_and_tinder',
    {
      "type": "kubejs:shaped",
      "result": { "id": "horsepowered:flint_and_tinder", "count": 1 },
      "pattern": ["#B", "A "],
      "key": {
        "A": { "item": "minecraft:flint" },
        "B": { "item": "overgeared:knappable_rock" },
        "#": { "item": "farmersdelight:straw" }
      },
      "_kubejs_changed_marker": {
        "source": "server_scripts:kubejsstudio/recipes.js",
        "line": 1531
      }
    }
  )
})
// kubejsstudio custom: embers:fluid_pipe
ServerEvents.generateData('after_mods', event => {
  event.json(
    'embers:recipe/fluid_pipe',
    {
      "type": "minecraft:crafting_shaped",
      "category": "misc",
      "pattern": ["#A#"],
      "key": { "#": { "tag": "c:ingots/iron" }, "A": { "tag": "c:plates/silver" } },
      "result": { "id": "embers:fluid_pipe", "count": 16 }
    }
  )
})
// kubejsstudio custom: decursio_companion:fluid_pipe
ServerEvents.recipes(event => {
  event.shaped(
    Item.of('embers:fluid_pipe', 8),
    ['#A#'],
    { '#': '#c:ingots/silver', 'A': '#c:plates/silver' }
  ).id('decursio_companion:fluid_pipe')
})
// kubejsstudio custom: decursio_companion:item_pipe
ServerEvents.recipes(event => {
  event.shaped(
    Item.of('embers:item_pipe', 16),
    ['#A#'],
    { '#': '#c:ingots/iron', 'A': '#c:plates/lead' }
  ).id('decursio_companion:item_pipe')
})
// kubejsstudio custom: decursio_companion:stone_aqueduct
ServerEvents.generateData('after_mods', event => {
  event.json(
    'decursio_companion:recipe/mudbrick_aqueduct',
    {
      "type": "kubejs:shaped",
      "result": { "id": "ytech:stone_aqueduct", "count": 3 },
      "pattern": ["B B", "B B", "BAB"],
      "key": {
        "A": { "item": "minecraft:stone_brick_slab" },
        "B": { "item": "minecraft:stone_bricks" }
      }
    }
  )
})
// kubejsstudio custom: decursio_companion:mudbrick_aqueduct
ServerEvents.generateData('after_mods', event => {
  event.json(
    'decursio_companion:recipe/mudbrick_aqueduct',
    {
      "type": "kubejs:shaped",
      "result": { "id": "ytech:mudbrick_aqueduct", "count": 3 },
      "pattern": ["B B", "B B", "BAB"],
      "key": {
        "A": { "item": "minecraft:mud_brick_slab" },
        "B": { "item": "minecraft:mud_bricks" }
      }
    }
  )
})
// kubejsstudio custom: decursio_companion:terracota_aqueduct
ServerEvents.generateData('after_mods', event => {
  event.json(
    'decursio_companion:recipe/terracota_aqueduct',
    {
      "type": "kubejs:shaped",
      "result": { "id": "ytech:terracotta_aqueduct", "count": 3 },
      "pattern": ["B B", "B B", "BAB"],
      "key": {
        "A": { "item": "ytech:terracotta_brick_slab" },
        "B": { "item": "ytech:terracotta_bricks" }
      }
    }
  )
})
// kubejsstudio custom: immersiveengineering:crafting/torch
ServerEvents.generateData('after_mods', event => {
  event.json(
    'immersiveengineering:recipe/crafting/torch',
    {
      "type": "immersiveengineering:shaped_fluid",
      "category": "misc",
      "key": {
        "c": {
          "type": "immersiveengineering:fluid_stack",
          "amount": 1000,
          "tag": "c:creosote"
        },
        "s": { "tag": "c:rods/wooden" },
        "w": { "tag": "minecraft:wool" }
      },
      "pattern": ["wc ", "sss"],
      "result": { "count": 64, "id": "minecraft:torch" }
    }
  )
})
// kubejsstudio custom: embers:char_instiller
ServerEvents.generateData('after_mods', event => {
  event.json(
    'embers:recipe/char_instiller',
    {
      "type": "minecraft:crafting_shaped",
      "category": "misc",
      "pattern": ["###", "A A", "###"],
      "key": {
        "#": { "item": "embers:sealed_planks" },
        "A": { "tag": "c:plates/bronze" }
      },
      "result": { "id": "embers:char_instiller", "count": 1 }
    }
  )
})
// kubejsstudio custom: embers:fluid_vessel
ServerEvents.generateData('after_mods', event => {
  event.json(
    'embers:recipe/fluid_vessel',
    {
      "type": "minecraft:crafting_shaped",
      "category": "misc",
      "pattern": ["# #", "A A", "#B#"],
      "key": {
        "#": { "item": "embers:caminite_brick" },
        "A": { "tag": "c:plates/silver" },
        "B": { "tag": "c:ingots/silver" }
      },
      "result": { "id": "embers:fluid_vessel", "count": 1 }
    }
  )
})
// kubejsstudio custom: embers:pressure_refinery
ServerEvents.generateData('after_mods', event => {
  event.json(
    'embers:recipe/pressure_refinery',
    {
      "type": "minecraft:crafting_shaped",
      "category": "misc",
      "pattern": ["###", "ABA", "ACA"],
      "key": {
        "#": { "tag": "c:ingots/copper" },
        "A": { "tag": "c:ingots/bronze" },
        "B": { "tag": "c:ingots/dawnstone" },
        "C": { "tag": "c:storage_blocks/copper" }
      },
      "result": { "id": "embers:pressure_refinery", "count": 1 }
    }
  )
})
// kubejsstudio custom: embers:mechanical_pump
ServerEvents.generateData('after_mods', event => {
  event.json(
    'embers:recipe/mechanical_pump',
    {
      "type": "minecraft:crafting_shaped",
      "category": "misc",
      "pattern": ["#A#", "AAA", "BCB"],
      "key": {
        "#": { "item": "embers:fluid_pipe" },
        "A": { "tag": "c:plates/silver" },
        "B": { "item": "embers:caminite_brick" },
        "C": { "item": "embers:fluid_extractor" }
      },
      "result": { "id": "embers:mechanical_pump", "count": 1 }
    }
  )
})
// kubejsstudio custom: embers:mini_boiler
ServerEvents.generateData('after_mods', event => {
  event.json(
    'embers:recipe/mini_boiler',
    {
      "type": "minecraft:crafting_shaped",
      "category": "misc",
      "pattern": ["###", "A #", "###"],
      "key": { "#": { "tag": "c:plates/bronze" }, "A": { "tag": "c:ingots/copper" } },
      "result": { "id": "embers:mini_boiler", "count": 1 }
    }
  )
})
// kubejsstudio custom: embers:copper_charger
ServerEvents.generateData('after_mods', event => {
  event.json(
    'embers:recipe/copper_charger',
    {
      "type": "minecraft:crafting_shaped",
      "category": "misc",
      "pattern": [" # ", "ABA", "CDC"],
      "key": {
        "#": { "tag": "c:plates/bronze" },
        "A": { "tag": "c:ingots/dawnstone" },
        "B": { "tag": "c:ingots/copper" },
        "C": { "tag": "c:ingots/bronze" },
        "D": { "tag": "c:plates/copper" }
      },
      "result": { "id": "embers:copper_charger", "count": 1 }
    }
  )
})
// kubejsstudio custom: embers:copper_cell
ServerEvents.generateData('after_mods', event => {
  event.json(
    'embers:recipe/copper_cell',
    {
      "type": "minecraft:crafting_shaped",
      "category": "misc",
      "pattern": ["#A#", "ABA", "#A#"],
      "key": {
        "#": { "item": "embers:caminite_bricks" },
        "A": { "tag": "c:ingots/silver" },
        "B": { "tag": "c:storage_blocks/copper" }
      },
      "result": { "id": "embers:copper_cell", "count": 1 }
    }
  )
})
// kubejsstudio custom: embers:ember_ejector
ServerEvents.generateData('after_mods', event => {
  event.json(
    'embers:recipe/ember_ejector',
    {
      "type": "minecraft:crafting_shaped",
      "category": "misc",
      "pattern": ["#", "A", "B"],
      "key": {
        "#": { "tag": "c:plates/dawnstone" },
        "A": { "item": "embers:ember_emitter" },
        "B": { "tag": "c:ingots/bronze" }
      },
      "result": { "id": "embers:ember_ejector", "count": 1 }
    }
  )
})
// kubejsstudio custom: embers:beam_splitter
ServerEvents.generateData('after_mods', event => {
  event.json(
    'embers:recipe/beam_splitter',
    {
      "type": "minecraft:crafting_shaped",
      "category": "misc",
      "pattern": [" # ", "ABA", " C "],
      "key": {
        "#": { "tag": "c:ingots/dawnstone" },
        "A": { "tag": "c:ingots/copper" },
        "B": { "tag": "c:plates/bronze" },
        "C": { "tag": "c:ingots/bronze" }
      },
      "result": { "id": "embers:beam_splitter", "count": 1 }
    }
  )
})
// kubejsstudio custom: embers:ember_jar
ServerEvents.generateData('after_mods', event => {
  event.json(
    'embers:recipe/ember_jar',
    {
      "type": "minecraft:crafting_shaped",
      "category": "equipment",
      "pattern": [" # ", "ABA", " C "],
      "key": {
        "#": { "tag": "c:ingots/copper" },
        "A": { "tag": "c:ingots/bronze" },
        "B": { "item": "embers:ember_shard" },
        "C": { "tag": "c:glass/silica" }
      },
      "result": { "id": "embers:ember_jar", "count": 1 }
    }
  )
})
// kubejsstudio custom: embers:ember_cartridge
ServerEvents.generateData('after_mods', event => {
  event.json(
    'embers:recipe/ember_cartridge',
    {
      "type": "minecraft:crafting_shaped",
      "category": "equipment",
      "pattern": ["#A#", "BCB", " B "],
      "key": {
        "#": { "tag": "c:ingots/bronze" },
        "A": { "tag": "c:ingots/copper" },
        "B": { "tag": "c:glass/silica" },
        "C": { "item": "embers:ember_crystal" }
      },
      "result": { "id": "embers:ember_cartridge", "count": 1 }
    }
  )
})
// kubejsstudio custom: embers:tinker_lens
ServerEvents.generateData('after_mods', event => {
  event.json(
    'embers:recipe/tinker_lens',
    {
      "type": "minecraft:crafting_shaped",
      "category": "equipment",
      "pattern": ["#A ", "BCA", "#A "],
      "key": {
        "#": { "tag": "c:ingots/lead" },
        "A": { "tag": "c:nuggets/lead" },
        "B": { "tag": "c:plates/lead" },
        "C": { "tag": "c:glass/silica" }
      },
      "result": { "id": "embers:tinker_lens", "count": 1 }
    }
  )
})
// kubejsstudio custom: embers:atmospheric_gauge
ServerEvents.generateData('after_mods', event => {
  event.json(
    'embers:recipe/atmospheric_gauge',
    {
      "type": "minecraft:crafting_shaped",
      "category": "equipment",
      "pattern": [" # ", "ABA", "A#A"],
      "key": {
        "#": { "tag": "c:ingots/bronze" },
        "A": { "tag": "c:ingots/copper" },
        "B": { "tag": "c:dusts/redstone" }
      },
      "result": { "id": "embers:atmospheric_gauge", "count": 1 }
    }
  )
})
// kubejsstudio custom: embers:blazing_ray
ServerEvents.generateData('after_mods', event => {
  event.json(
    'embers:recipe/blazing_ray',
    {
      "type": "minecraft:crafting_shaped",
      "category": "equipment",
      "pattern": [" #A", "#AB", "CD "],
      "key": {
        "#": { "tag": "c:ingots/dawnstone" },
        "A": { "tag": "c:plates/dawnstone" },
        "B": { "tag": "c:ingots/silver" },
        "C": { "item": "embers:ember_shard" },
        "D": { "tag": "c:rods/wooden" }
      },
      "result": { "id": "embers:blazing_ray", "count": 1 }
    }
  )
})
// kubejsstudio custom: embers:glimmer_lamp
ServerEvents.generateData('after_mods', event => {
  event.json(
    'embers:recipe/glimmer_lamp',
    {
      "type": "minecraft:crafting_shaped",
      "category": "misc",
      "pattern": [" # ", "ABA", " # "],
      "key": {
        "#": { "tag": "c:plates/silver" },
        "A": { "tag": "c:ingots/silver" },
        "B": { "item": "embers:glimmer_crystal" }
      },
      "result": { "id": "embers:glimmer_lamp", "count": 1 }
    }
  )
})
// kubejsstudio custom: embers:fluid_dial
ServerEvents.generateData('after_mods', event => {
  event.json(
    'embers:recipe/fluid_dial',
    {
      "type": "minecraft:crafting_shaped",
      "category": "misc",
      "pattern": ["#", "A"],
      "key": { "#": { "item": "minecraft:paper" }, "A": { "tag": "c:plates/silver" } },
      "result": { "id": "embers:fluid_dial", "count": 1 }
    }
  )
})
// kubejsstudio custom: embers:fluid_transfer
ServerEvents.generateData('after_mods', event => {
  event.json(
    'embers:recipe/fluid_transfer',
    {
      "type": "minecraft:crafting_shaped",
      "category": "misc",
      "pattern": ["#A#", "BAB", "B B"],
      "key": {
        "#": { "tag": "c:plates/silver" },
        "A": { "item": "embers:fluid_pipe" },
        "B": { "tag": "c:ingots/silver" }
      },
      "result": { "id": "embers:fluid_transfer", "count": 3 }
    }
  )
})
// kubejsstudio custom: embers:automatic_hammer
ServerEvents.generateData('after_mods', event => {
  event.json(
    'embers:recipe/automatic_hammer',
    {
      "type": "minecraft:crafting_shaped",
      "category": "misc",
      "pattern": ["## ", "ABC", "## "],
      "key": {
        "#": { "item": "embers:caminite_bricks" },
        "A": { "tag": "c:storage_blocks/copper" },
        "B": { "tag": "c:ingots/lead" },
        "C": { "tag": "c:storage_blocks/lead" }
      },
      "result": { "id": "embers:automatic_hammer", "count": 1 }
    }
  )
})
// kubejsstudio custom: embers:inferno_forge
ServerEvents.generateData('after_mods', event => {
  event.json(
    'embers:recipe/inferno_forge',
    {
      "type": "minecraft:crafting_shaped",
      "category": "misc",
      "pattern": ["#A#", "BCB", "DED"],
      "key": {
        "#": { "tag": "c:storage_blocks/dawnstone" },
        "A": { "tag": "c:plates/silver" },
        "B": { "tag": "c:ingots/dawnstone" },
        "C": { "tag": "c:storage_blocks/copper" },
        "D": { "item": "embers:caminite_bricks" },
        "E": { "item": "embers:wildfire_core" }
      },
      "result": { "id": "embers:inferno_forge", "count": 1 }
    }
  )
})
// kubejsstudio custom: embers:excavation_buckets
ServerEvents.generateData('after_mods', event => {
  event.json(
    'embers:recipe/excavation_buckets',
    {
      "type": "minecraft:crafting_shaped",
      "category": "misc",
      "pattern": ["###", "AB#", "###"],
      "key": {
        "#": { "tag": "c:plates/lead" },
        "A": { "tag": "c:storage_blocks/lead" },
        "B": { "tag": "c:ingots/silver" }
      },
      "result": { "id": "embers:excavation_buckets", "count": 1 }
    }
  )
})
// kubejsstudio custom: embers:cinder_jet
ServerEvents.generateData('after_mods', event => {
  event.json(
    'embers:recipe/cinder_jet',
    {
      "type": "minecraft:crafting_shaped",
      "category": "misc",
      "pattern": ["## ", "ABC", "## "],
      "key": {
        "#": { "tag": "c:plates/dawnstone" },
        "A": { "tag": "c:ingots/silver" },
        "B": { "item": "embers:ember_shard" },
        "C": { "tag": "c:ingots/dawnstone" }
      },
      "result": { "id": "embers:cinder_jet", "count": 1 }
    }
  )
})
// kubejsstudio custom: embers:diffraction_barrel
ServerEvents.generateData('after_mods', event => {
  event.json(
    'embers:recipe/diffraction_barrel',
    {
      "type": "minecraft:crafting_shaped",
      "category": "misc",
      "pattern": ["#AB"],
      "key": {
        "#": { "tag": "c:ingots/silver" },
        "A": { "tag": "c:plates/silver" },
        "B": { "item": "embers:superheater" }
      },
      "result": { "id": "embers:diffraction_barrel", "count": 1 }
    }
  )
})
// kubejsstudio custom: embers:resonating_bell
ServerEvents.generateData('after_mods', event => {
  event.json(
    'embers:recipe/resonating_bell',
    {
      "type": "minecraft:crafting_shaped",
      "category": "misc",
      "pattern": ["##A", " B#", "C #"],
      "key": {
        "#": { "tag": "c:ingots/lead" },
        "A": { "tag": "c:plates/lead" },
        "B": { "tag": "c:ingots/silver" },
        "C": { "tag": "c:plates/silver" }
      },
      "result": { "id": "embers:resonating_bell", "count": 1 }
    }
  )
})
// kubejsstudio custom: embers:alchemy/blasting_core
ServerEvents.generateData('after_mods', event => {
  event.json(
    'embers:recipe/alchemy/blasting_core',
    {
      "type": "embers:alchemy",
      "aspects": [
        { "tag": "embers:aspectus/copper" },
        { "tag": "embers:aspectus/iron" }
      ],
      "inputs": [
        { "tag": "c:plates/bronze" },
        { "tag": "c:plates/bronze" },
        { "tag": "c:plates/bronze" },
        { "tag": "c:ingots/copper" }
      ],
      "output": { "id": "embers:blasting_core" },
      "tablet": { "tag": "c:gunpowder" }
    }
  )
})
// kubejsstudio custom: embers:alchemy/isolated_materia
ServerEvents.generateData('after_mods', event => {
  event.json(
    'decursio_companion:recipe/alchemy/isolated_materia_iron',
    {
      "type": "embers:alchemy",
      "aspects": [
        { "tag": "embers:aspectus/copper" },
        { "tag": "embers:aspectus/iron" },
        { "tag": "embers:aspectus/lead" },
        { "tag": "embers:aspectus/silver" }
      ],
      "inputs": [
        { "tag": "c:gems/quartz" },
        { "item": "minecraft:clay_ball" },
        { "tag": "c:gems/lapis" },
        { "tag": "c:ingots/iron" }
      ],
      "output": { "count": 1, "id": "embers:isolated_materia" },
      "tablet": { "tag": "decursio_companion:diamond_equivalent" }
    }
  )
})
// kubejsstudio custom: totemic:medicine_bag
ServerEvents.generateData('after_mods', event => {
  event.json(
    'totemic:recipe/medicine_bag',
    {
      "type": "minecraft:crafting_shaped",
      "category": "misc",
      "pattern": ["#AB", "CDC", " C "],
      "key": {
        "#": { "item": "totemic:cedar_planks" },
        "A": { "tag": "c:strings" },
        "B": { "item": "totemic:buffalo_tooth" },
        "C": { "item": "totemic:buffalo_hide" },
        "D": { "tag": "decursio_companion:diamond_equivalent" }
      },
      "result": { "id": "totemic:medicine_bag", "count": 1 }
    }
  )
})
// kubejsstudio custom: embers:alchemy/ashen_fabric
ServerEvents.generateData('after_mods', event => {
  event.json(
    'embers:recipe/alchemy/ashen_fabric',
    {
      "type": "embers:alchemy",
      "aspects": [
        { "tag": "embers:aspectus/iron" },
        { "tag": "embers:aspectus/lead" },
        { "tag": "embers:aspectus/dawnstone" }
      ],
      "inputs": [
        { "tag": "c:leathers" },
        { "tag": "c:dusts/ash" },
        { "tag": "c:string" },
        { "tag": "c:string" }
      ],
      "output": { "id": "embers:ashen_fabric" },
      "tablet": { "tag": "minecraft:wool" }
    }
  )
})
// kubejsstudio custom: decursio_companion:stamping/tin_aspectus
ServerEvents.generateData('after_mods', event => {
  event.json(
    'decursio_companion:recipe/stamping/tin_aspectus',
    {
      "type": "embers:stamping",
      "fluid": { "amount": 90, "tag": "c:molten_tin" },
      "input": { "item": "embers:ember_shard" },
      "output": { "id": "embers:tin_aspectus" },
      "stamp": { "item": "embers:ingot_stamp" }
    }
  )
})
// kubejsstudio custom: embers:alchemy/inflictor_gem
ServerEvents.generateData('after_mods', event => {
  event.json(
    'embers:recipe/alchemy/inflictor_gem',
    {
      "type": "embers:alchemy",
      "aspects": [
        { "tag": "embers:aspectus/dawnstone" },
        { "tag": "embers:aspectus/silver" },
        { "tag": "embers:aspectus/lead" }
      ],
      "inputs": [
        { "tag": "c:ingots/dawnstone" },
        { "tag": "minecraft:coals" },
        { "tag": "minecraft:coals" },
        { "tag": "minecraft:coals" }
      ],
      "output": { "id": "embers:inflictor_gem" },
      "tablet": { "tag": "decursio_companion:diamond_equivalent" }
    }
  )
})
// kubejsstudio custom: decursio_companion:glass_from_quartz
ServerEvents.generateData('after_mods', event => {
  event.json(
    'decursio_companion:recipe/glass_from_quartz',
    {
      "type": "minecraft:smelting",
      "category": "blocks",
      "ingredient": { "item": "minecraft:quartz" },
      "result": { "id": "minecraft:glass" },
      "experience": 0.1,
      "cookingtime": 200
    }
  )
})
// kubejsstudio custom: decursio_companion:gold_ingot_from_cooling
ServerEvents.generateData('after_mods', event => {
  event.json(
    'decursio_companion:recipe/gold_ingot_from_cooling',
    {
      "type": "overgeared:cooling",
      "output": { "id": "minecraft:gold_ingot" },
      "input": { "item": "overgeared:heated_gold_ingot" }
    }
  )
})
// kubejsstudio custom: decursio_companion:alchemy/belladonna_seed
ServerEvents.generateData('after_mods', event => {
  event.json(
    'decursio_companion:recipe/alchemy/belladonna_seed',
    {
      "type": "embers:alchemy",
      "aspects": [
        { "tag": "embers:aspectus/iron" },
        { "tag": "embers:aspectus/lead" }
      ],
      "inputs": [
        { "item": "minecraft:lily_of_the_valley" },
        { "item": "minecraft:purple_dye" },
        { "item": "minecraft:fermented_spider_eye" }
      ],
      "output": { "id": "witchery:belladonna_seeds" },
      "tablet": { "item": "minecraft:wheat_seeds" }
    }
  )
})
// kubejsstudio custom: decursio_companion:alchemy/mandrake_seed
ServerEvents.generateData('after_mods', event => {
  event.json(
    'decursio_companion:recipe/alchemy/mandrake_seed',
    {
      "type": "embers:alchemy",
      "aspects": [
        { "tag": "embers:aspectus/dawnstone" },
        { "tag": "embers:aspectus/lead" }
      ],
      "inputs": [
        { "item": "witchery:belladonna_flower" },
        { "item": "minecraft:brown_dye" },
        { "item": "minecraft:packed_mud" }
      ],
      "output": { "id": "witchery:mandrake_seeds" },
      "tablet": { "item": "minecraft:poisonous_potato" }
    }
  )
})
// kubejsstudio custom: decursio_companion:alchemy/snowbell_seed
ServerEvents.generateData('after_mods', event => {
  event.json(
    'decursio_companion:recipe/alchemy/snowbell_seed',
    {
      "type": "embers:alchemy",
      "aspects": [
        { "tag": "embers:aspectus/iron" },
        { "tag": "embers:aspectus/silver" },
        { "tag": "embers:aspectus/lead" }
      ],
      "inputs": [
        { "item": "minecraft:snowball" },
        { "item": "minecraft:white_dye" },
        { "item": "totemic:iron_bells" }
      ],
      "output": { "id": "witchery:snowbell_seeds" },
      "tablet": { "item": "farmersdelight:rice" }
    }
  )
})
// kubejsstudio custom: decursio_companion:alchemy/water_artichoke_seed
ServerEvents.generateData('after_mods', event => {
  event.json(
    'decursio_companion:recipe/alchemy/water_artichoke_seed',
    {
      "type": "embers:alchemy",
      "aspects": [
        { "tag": "embers:aspectus/silver" },
        { "tag": "embers:aspectus/copper" }
      ],
      "inputs": [
        { "item": "minecraft:lily_pad" },
        { "item": "minecraft:cyan_dye" },
        { "item": "minecraft:seagrass" }
      ],
      "output": { "id": "witchery:water_artichoke_seeds" },
      "tablet": { "item": "minecraft:kelp" }
    }
  )
})
// kubejsstudio custom: decursio_companion:alchemy/wolfsbane_seed
ServerEvents.generateData('after_mods', event => {
  event.json(
    'decursio_companion:recipe/alchemy/wolfsbane_seed',
    {
      "type": "embers:alchemy",
      "aspects": [
        { "item": "embers:iron_aspectus" },
        { "tag": "embers:aspectus/silver" }
      ],
      "inputs": [
        { "tag": "c:nuggets/silver" },
        { "item": "minecraft:yellow_dye" },
        { "tag": "c:gems/moonstone" }
      ],
      "output": { "id": "witchery:wolfsbane_seeds" },
      "tablet": { "item": "farmersdelight:rice_panicle" }
    }
  )
})
// kubejsstudio custom: decursio_companion:alchemy/garlic
ServerEvents.generateData('after_mods', event => {
  event.json(
    'decursio_companion:recipe/alchemy/garlic',
    {
      "type": "embers:alchemy",
      "aspects": [
        { "item": "embers:iron_aspectus" },
        { "tag": "embers:aspectus/silver" },
        { "tag": "embers:aspectus/lead" }
      ],
      "inputs": [
        { "item": "minecraft:allium" },
        { "item": "minecraft:fermented_spider_eye" },
        { "item": "embers:ember_grit" }
      ],
      "output": { "id": "witchery:garlic" },
      "tablet": { "item": "farmersdelight:onion" }
    }
  )
})
// kubejsstudio custom: decursio_companion:kiln/flower_pot
ServerEvents.generateData('after_mods', event => {
  event.json(
    'decursio_companion:recipe/kiln/flower_pot',
    {
      "type": "mazusfurnaces:kiln",
      "category": "misc",
      "ingredient": { "item": "ytech:unfired_flower_pot" },
      "result": { "id": "minecraft:flower_pot" },
      "experience": 0.3,
      "cookingtime": 300,
      "min_temperature": 600
    }
  )
})
// kubejsstudio custom: decursio_companion:flower_pot
ServerEvents.generateData('after_mods', event => {
  event.json(
    'decursio_companion:recipe/flower_pot',
    {
      "type": "minecraft:smelting",
      "category": "misc",
      "ingredient": { "item": "ytech:unfired_flower_pot" },
      "result": { "id": "minecraft:flower_pot" },
      "experience": 0.3,
      "cookingtime": 200
    }
  )
})
// kubejsstudio custom: witchery:cauldron_crafting/golden_chalk
ServerEvents.generateData('after_mods', event => {
  event.json(
    'witchery:recipe/cauldron_crafting/golden_chalk',
    {
      "type": "witchery:cauldron_crafting",
      "altarPower": 500,
      "inputItems": [
        {
          "color": -10210766,
          "itemStack": { "count": 1, "id": "witchery:mandrake_root" },
          "order": 0
        },
        {
          "color": -206,
          "itemStack": { "count": 1, "id": "emendatusenigmatica:gold_nugget" },
          "order": 1
        },
        {
          "color": -1,
          "itemStack": { "count": 1, "id": "witchery:ritual_chalk" },
          "order": 2
        }
      ],
      "outputItems": [{ "count": 1, "id": "witchery:golden_ritual_chalk" }]
    }
  )
})
// kubejsstudio custom: witchery:ritual/summon_spectral_pig
ServerEvents.generateData('after_mods', event => {
  event.json(
    'witchery:recipe/ritual/summon_spectral_pig',
    {
      "type": "witchery:ritual",
      "altar_power": 2000,
      "block_mapping": {
        "G": "witchery:golden_ritual_chalk",
        "S": "witchery:ritual_chalk"
      },
      "pattern": [
        "__SSS__",
        "_S___S_",
        "S_____S",
        "S__G__S",
        "S_____S",
        "_S___S_",
        "__SSS__"
      ],
      "ritual_events": [
        {
          "type": "witchery:consume_items",
          "items": [
            { "item": { "item": "witchery:drop_of_luck" } },
            { "item": { "item": "minecraft:porkchop" } },
            { "item": { "item": "emendatusenigmatica:gold_nugget" } },
            { "item": { "item": "witchery:arthana" } }
          ]
        },
        {
          "type": "witchery:summon_entities",
          "entities": ["witchery:spectral_pig"]
        }
      ]
    }
  )
})
// kubejsstudio custom: witchery:coffin
ServerEvents.generateData('after_mods', event => {
  event.json(
    'witchery:recipe/coffin',
    {
      "type": "minecraft:crafting_shaped",
      "category": "misc",
      "pattern": ["###", "ABA", "AAA"],
      "key": {
        "#": { "tag": "minecraft:wooden_slabs" },
        "A": { "tag": "minecraft:logs" },
        "B": { "item": "witchery:blood_stained_wool" }
      },
      "result": { "id": "witchery:coffin", "count": 1 }
    }
  )
})
// kubejsstudio custom: decursio_companion:brazier_summoning/wraith
ServerEvents.generateData('after_mods', event => {
  event.json(
    'decursio_companion:recipe/brazier_summoning/wraith',
    {
      "type": "witchery:brazier_summoning",
      "altarPower": 500,
      "inputItems": [
        { "count": 1, "id": "witchery:wormwood" },
        { "count": 1, "id": "witchery:refined_evil" },
        { "count": 1, "id": "witchery:spectral_dust" }
      ],
      "outputEntities": ["goety:wraith"]
    }
  )
})
// kubejsstudio custom: decursio_companion:ritual/totem_of_roots
ServerEvents.generateData('after_mods', event => {
  event.json(
    'decursio_companion:recipe/ritual/totem_of_roots',
    {
      "type": "witchery:ritual",
      "altar_power": 10000,
      "block_mapping": {
        "G": "witchery:golden_ritual_chalk",
        "M": "witchery:otherwhere_chalk",
        "S": "witchery:ritual_chalk"
      },
      "celestial_conditions": ["night"],
      "pattern": [
        "___MMMMM___",
        "__M_____M__",
        "_M__SSS__M_",
        "M__S___S__M",
        "M_S_____S_M",
        "M_S__G__S_M",
        "M_S_____S_M",
        "M__S___S__M",
        "_M__SSS__M_",
        "__M_____M__",
        "___MMMMM___"
      ],
      "require_cat": true,
      "ritual_events": [
        {
          "type": "witchery:consume_items",
          "items": [
            { "item": { "item": "witchery:poppet" } },
            { "item": { "item": "witchery:mutating_sprig" } },
            { "item": { "item": "minecraft:lapis_lazuli" } },
            { "item": { "item": "goety:ectoplasm" } }
          ]
        },
        {
          "type": "witchery:particle_sphere_inward",
          "particle": { "type": "minecraft:dust", "color": [0.75, 0.9, 1.0], "scale": 1.0 },
          "time": 120
        },
        {
          "type": "witchery:play_sound",
          "pitch": 0.5,
          "sound": "minecraft:block.enchantment_table.use"
        },
        {
          "type": "witchery:summon_item",
          "items": [{ "count": 1, "id": "goety:totem_of_roots" }]
        }
      ]
    }
  )
})
// kubejsstudio custom: decursio_companion:stamping/chalk_powder
ServerEvents.generateData('after_mods', event => {
  event.json(
    'decursio_companion:recipe/stamping/chalk_powder',
    {
      "type": "embers:stamping",
      "input": { "item": "witchery:gypsum" },
      "output": { "count": 16, "id": "natures_spirit:chalk_powder" },
      "stamp": { "item": "embers:flat_stamp" }
    }
  )
})
// kubejsstudio custom: witchery:cane_sword
ServerEvents.generateData('after_mods', event => {
  event.json(
    'witchery:recipe/cane_sword',
    {
      "type": "minecraft:crafting_shaped",
      "category": "misc",
      "pattern": [" #A", "#B#", "C# "],
      "key": {
        "#": { "item": "witchery:woven_cruor" },
        "A": { "tag": "c:ingots/gold" },
        "B": { "item": "minecraft:iron_sword" },
        "C": { "item": "minecraft:glass_bottle" }
      },
      "result": { "id": "witchery:cane_sword", "count": 1 }
    }
  )
})
// kubejsstudio custom: goety:cursed_infuser
ServerEvents.generateData('after_mods', event => {
  event.json(
    'goety:recipe/cursed_infuser',
    {
      "type": "minecraft:crafting_shaped",
      "pattern": ["#A#", "BCB"],
      "key": {
        "#": { "tag": "c:gems/lapis" },
        "A": { "tag": "c:storage_blocks/coal" },
        "B": { "tag": "goety:shade_stone" },
        "C": { "item": "minecraft:cauldron" }
      },
      "result": { "id": "goety:cursed_infuser", "count": 1 }
    }
  )
})
// kubejsstudio custom: witchery:ritual/mirror_pair
ServerEvents.generateData('after_mods', event => {
  event.json(
    'witchery:recipe/ritual/mirror_pair',
    {
      "type": "witchery:ritual",
      "altar_power": 6000,
      "block_mapping": {
        "G": "witchery:golden_ritual_chalk",
        "L": "witchery:infernal_chalk"
      },
      "pattern": [
        "_____LLLLL_____",
        "___LL_____LL___",
        "__L_________L__",
        "_L___________L_",
        "_L___________L_",
        "L_____________L",
        "L_____________L",
        "L______G______L",
        "L_____________L",
        "L_____________L",
        "_L___________L_",
        "_L___________L_",
        "__L_________L__",
        "___LL_____LL___",
        "_____LLLLL_____"
      ],
      "ritual_events": [
        {
          "type": "witchery:consume_items",
          "items": [
            { "item": { "item": "minecraft:glass_pane" } },
            { "item": { "item": "minecraft:glass_pane" } },
            { "item": { "item": "witchery:whiff_of_magic" } },
            { "item": { "item": "witchery:brew_of_the_depths" } },
            { "item": { "item": "witchery:bear_trap" } },
            { "item": { "item": "minecraft:paper" } }
          ]
        },
        {
          "type": "witchery:consume_sacrifice",
          "entities": ["witchery:demon"]
        },
        {
          "type": "witchery:pair_mirrors",
          "delay": 20,
          "items": [{ "count": 1, "id": "witchery:mirror" }]
        },
        {
          "type": "witchery:run_command",
          "command": "witchery hunter increaseChance {owner} 5",
          "delay": 20
        }
      ]
    }
  )
})
// kubejsstudio custom: decursio_companion:spinning/chill_fabric
ServerEvents.generateData('after_mods', event => {
  event.json(
    'decursio_companion:recipe/spinning/chill_fabric',
    {
      "type": "witchery:spinning_wheel",
      "altar_power": 5,
      "cooking_time": 100,
      "input_items": [
        { "count": 1, "id": "minecraft:white_wool" },
        { "count": 1, "id": "minecraft:blue_ice" },
        { "count": 1, "id": "witchery:odor_of_purity" },
        { "count": 1, "id": "goety:ectoplasm" }
      ],
      "output_item": { "count": 2, "id": "goety:chill_fabric" }
    }
  )
})
// kubejsstudio custom: decursio_companion:spinning/dark_fabric
ServerEvents.generateData('after_mods', event => {
  event.json(
    'decursio_companion:recipe/spinning/dark_fabric',
    {
      "type": "witchery:spinning_wheel",
      "altar_power": 5,
      "cooking_time": 100,
      "input_items": [
        { "count": 1, "id": "minecraft:white_wool" },
        { "count": 1, "id": "goety:grave_dust" },
        { "count": 1, "id": "witchery:reek_of_misfortune" },
        { "count": 1, "id": "goety:ectoplasm" }
      ],
      "output_item": { "count": 2, "id": "goety:dark_fabric" }
    }
  )
})
// kubejsstudio custom: decursio_companion:spinning/gale_fabric
ServerEvents.generateData('after_mods', event => {
  event.json(
    'decursio_companion:recipe/spinning/gale_fabric',
    {
      "type": "witchery:spinning_wheel",
      "altar_power": 5,
      "cooking_time": 100,
      "input_items": [
        { "count": 1, "id": "minecraft:white_wool" },
        { "count": 1, "id": "goety:jade" },
        { "count": 1, "id": "witchery:whiff_of_magic" },
        { "count": 1, "id": "goety:ectoplasm" }
      ],
      "output_item": { "count": 2, "id": "goety:gale_fabric" }
    }
  )
})
// kubejsstudio custom: decursio_companion:spinning/magic_fabric
ServerEvents.generateData('after_mods', event => {
  event.json(
    'decursio_companion:recipe/spinning/magic_fabric',
    {
      "type": "witchery:spinning_wheel",
      "altar_power": 5,
      "cooking_time": 100,
      "input_items": [
        { "count": 1, "id": "minecraft:white_wool" },
        { "count": 1, "id": "emendatusenigmatica:dawnstone_ingot" },
        { "count": 1, "id": "witchery:whiff_of_magic" },
        { "count": 1, "id": "goety:ectoplasm" }
      ],
      "output_item": { "count": 2, "id": "goety:magic_fabric" }
    }
  )
})
// kubejsstudio custom: decursio_companion:spinning/occult_fabric
ServerEvents.generateData('after_mods', event => {
  event.json(
    'decursio_companion:recipe/spinning/occult_fabric',
    {
      "type": "witchery:spinning_wheel",
      "altar_power": 5,
      "cooking_time": 100,
      "input_items": [
        { "count": 1, "id": "minecraft:white_wool" },
        { "count": 1, "id": "witchery:attuned_stone" },
        { "count": 1, "id": "witchery:whiff_of_magic" },
        { "count": 1, "id": "goety:ectoplasm" }
      ],
      "output_item": { "count": 2, "id": "goety:occult_fabric" }
    }
  )
})
// kubejsstudio custom: decursio_companion:spinning/spirit_fabric
ServerEvents.generateData('after_mods', event => {
  event.json(
    'decursio_companion:recipe/spinning/spirit_fabric',
    {
      "type": "witchery:spinning_wheel",
      "altar_power": 5,
      "cooking_time": 100,
      "input_items": [
        { "count": 1, "id": "minecraft:white_wool" },
        { "count": 1, "id": "goety:cursed_ingot" },
        { "count": 1, "id": "witchery:phantom_vapor" },
        { "count": 1, "id": "goety:ectoplasm" }
      ],
      "output_item": { "count": 2, "id": "goety:spirit_fabric" }
    }
  )
})
// kubejsstudio custom: goety:cauldron/flying_ointment
ServerEvents.generateData('after_mods', event => {
  event.json(
    'goety:recipe/cauldron/flying_ointment',
    {
      "type": "goety:cauldron",
      "soulCost": 2000,
      "color": 15002780,
      "levelLeft": 1,
      "take_with": { "item": "minecraft:glass_bottle" },
      "ingredients": [
        { "item": "goety:henbane_flower" },
        { "item": "minecraft:poppy" },
        { "item": "minecraft:rotten_flesh" },
        { "tag": "c:crops/wheat" },
        { "tag": "c:gems/jade" },
        { "item": "goety:wind_core" },
        { "item": "witchery:flying_ointment" }
      ],
      "result": { "id": "goety:flying_ointment", "count": 1 },
      "neoforge:conditions": [
        {
          "type": "almostunified:conditional",
          "conditions_met": true,
          "original_conditions": [
            {
              "type": "neoforge:not",
              "value": { "type": "neoforge:mod_loaded", "modid": "goety_revelation" }
            }
          ]
        }
      ],
      "id": "goety:cauldron/flying_ointment"
    }
  )
})
// kubejsstudio custom: witchery:cauldron_brewing/infernal_animus
ServerEvents.generateData('after_mods', event => {
  event.json(
    'witchery:recipe/cauldron_brewing/infernal_animus',
    {
      "type": "witchery:cauldron_brewing",
      "altarPower": 4000,
      "dimensionKey": [""],
      "inputItems": [
        {
          "color": -52686,
          "itemStack": { "count": 1, "id": "witchery:redstone_soup" },
          "order": 0
        },
        {
          "color": -1989326,
          "itemStack": {
            "components": {
              "minecraft:potion_contents": { "potion": "minecraft:strong_harming" }
            },
            "count": 1,
            "id": "minecraft:potion"
          },
          "order": 1
        },
        {
          "color": -52716,
          "itemStack": { "count": 1, "id": "witchery:demon_heart" },
          "order": 2
        },
        {
          "color": -6580726,
          "itemStack": { "count": 1, "id": "minecraft:fermented_spider_eye" },
          "order": 3
        },
        {
          "color": -39926,
          "itemStack": { "count": 1, "id": "witchery:refined_evil" },
          "order": 4
        },
        {
          "color": -52726,
          "itemStack": { "count": 1, "id": "minecraft:blaze_rod" },
          "order": 5
        }
      ],
      "outputItem": { "count": 1, "id": "witchery:infernal_animus" }
    }
  )
})
// kubejsstudio custom: goety:pale_crystal_ball
ServerEvents.generateData('after_mods', event => {
  event.json(
    'goety:recipe/pale_crystal_ball',
    {
      "type": "goety:ritual",
      "ritual_type": "goety:craft",
      "activation_item": { "item": "witchery:seer_stone" },
      "craftType": "magic",
      "soulCost": 1,
      "duration": 10,
      "ingredients": [
        { "item": "goety:ectoplasm" },
        { "tag": "goety:ominous_metal_ingot" },
        { "item": "minecraft:ghast_tear" },
        { "tag": "c:ender_pearls" }
      ],
      "result": { "id": "goety:pale_crystal_ball" }
    }
  )
})
// kubejsstudio custom: goety:summon_apostle
ServerEvents.generateData('after_mods', event => {
  event.json(
    'goety:recipe/summon_apostle',
    {
      "type": "goety:ritual",
      "ritual_type": "goety:summon",
      "activation_item": { "tag": "c:ingots/netherite" },
      "craftType": "sabbath",
      "entity_to_summon": "goety:summon_apostle",
      "soulCost": 1,
      "duration": 30,
      "ingredients": [
        { "item": "goety:crone_hat" },
        { "item": "goety:malefic_helm" },
        { "item": "goety:withered_manuscript" },
        { "item": "goety:infernal_tome" }
      ],
      "result": { "id": "goety:jei_dummy/none" }
    }
  )
})
// kubejsstudio custom: decursio_companion:cauldron_crafting/mutandis_extremis
ServerEvents.generateData('after_mods', event => {
  event.json(
    'decursio_companion:recipe/cauldron_crafting/mutandis_extremis',
    {
      "type": "witchery:cauldron_crafting",
      "altarPower": 500,
      "inputItems": [
        {
          "color": -6580686,
          "itemStack": { "count": 1, "id": "witchery:spanish_moss" },
          "order": 0
        },
        {
          "color": -52686,
          "itemStack": { "count": 1, "id": "thaumaturge:vishroom" },
          "order": 1
        },
        {
          "color": -52686,
          "itemStack": { "count": 1, "id": "undergarden:ink_mushroom" },
          "order": 2
        },
        {
          "color": -52686,
          "itemStack": { "count": 1, "id": "minecraft:red_mushroom" },
          "order": 3
        },
        {
          "color": -52686,
          "itemStack": { "count": 1, "id": "undergarden:puff_mushroom" },
          "order": 4
        }
      ],
      "outputItems": [{ "count": 5, "id": "witchery:mutandis_extremis" }]
    }
  )
})
// kubejsstudio custom: witchery:cauldron_crafting/infernal_chalk
ServerEvents.generateData('after_mods', event => {
  event.json(
    'witchery:recipe/cauldron_crafting/infernal_chalk',
    {
      "type": "witchery:cauldron_crafting",
      "altarPower": 500,
      "inputItems": [
        {
          "color": -52686,
          "itemStack": { "count": 1, "id": "witchery:foul_fume" },
          "order": 0
        },
        {
          "color": -3291126,
          "itemStack": { "count": 1, "id": "minecraft:blaze_powder" },
          "order": 1
        },
        {
          "color": -3618616,
          "itemStack": { "count": 1, "id": "witchery:ritual_chalk" },
          "order": 2
        }
      ],
      "outputItems": [{ "count": 1, "id": "witchery:infernal_chalk" }]
    }
  )
})
// kubejsstudio custom: decursio_companion:distilling/refined_evil_from_isignia
ServerEvents.generateData('after_mods', event => {
  event.json(
    'decursio_companion:recipe/distilling/refined_evil_from_isignia',
    {
      "type": "witchery:distilling",
      "altar_power": 5,
      "cooking_time": 100,
      "inputs": [
        { "item": "witchery:phantom_vapor" },
        { "item": "embers:eldritch_insignia" }
      ],
      "jar_consumption": 1,
      "outputs": [
        { "count": 1, "id": "witchery:foul_fume" },
        { "count": 1, "id": "witchery:refined_evil" }
      ]
    }
  )
})
// kubejsstudio custom: decursio_companion:ritual/nether_demonic_pass
ServerEvents.generateData('after_mods', event => {
  event.json(
    'decursio_companion:recipe/ritual/nether_demonic_pass',
    {
      "type": "witchery:ritual",
      "altar_power": 1000,
      "block_mapping": {
        "G": "witchery:golden_ritual_chalk",
        "R": "witchery:infernal_chalk",
        "L": "witchery:ritual_chalk"
      },
      "pattern": [
        "____LLLLL____",
        "__LL__R__LL__",
        "_L____R____L_",
        "_L___R_R___L_",
        "L_RRRRRRRRR_L",
        "L__RR___RR__L",
        "L___RRGRR___L",
        "L___R_R_R___L",
        "L__R_RRR_R__L",
        "_L_RR___RR_L_",
        "_L_R_____R_L_",
        "__LL_____LL__",
        "____LLLLL____"
      ],
      "ritual_events": [
        {
          "type": "witchery:consume_items",
          "items": [
            { "item": { "item": "witchery:golden_thread" } },
            { "item": { "item": "witchery:demons_blood" } },
            { "item": { "item": "undergarden:utherium_crystal" } },
            { "item": { "item": "witchery:brew_of_frost" } },
            { "item": { "item": "minecraft:ender_pearl" } }
          ]
        },
        {
          "type": "witchery:summon_item",
          "delay": 40,
          "items": [
            {
              "count": 1,
              "id": "decursio_companion:nether_demonic_pass"
            }
          ]
        },
        {
          "type": "witchery:run_command",
          "command": "witchery hunter increaseChance {owner} 4",
          "delay": 20
        }
      ]
    }
  )
})

// kubejsstudio custom: decursio_companion:ritual/nether_demonic_pass_east
ServerEvents.generateData('after_mods', event => {
  event.json(
    'decursio_companion:recipe/ritual/nether_demonic_pass_east',
    {
      "type": "witchery:ritual",
      "altar_power": 1000,
      "block_mapping": {
        "G": "witchery:golden_ritual_chalk",
        "R": "witchery:infernal_chalk",
        "L": "witchery:ritual_chalk"
      },
      "pattern": [
        "____LLLLL____",
        "__LL_____LL__",
        "_L______R__L_",
        "_LRRR__RR__L_",
        "L__R_RRRR___L",
        "L___R_R_RR__L",
        "L___RRG_R_RRL",
        "L___R_R_RR__L",
        "L__R_RRRR___L",
        "_LRRR__RR__L_",
        "_L______R__L_",
        "__LL_____LL__",
        "____LLLLL____"
      ],
      "ritual_events": [
        {
          "type": "witchery:consume_items",
          "items": [
            { "item": { "item": "witchery:golden_thread" } },
            { "item": { "item": "witchery:demons_blood" } },
            { "item": { "item": "undergarden:utherium_crystal" } },
            { "item": { "item": "witchery:brew_of_frost" } },
            { "item": { "item": "minecraft:ender_pearl" } }
          ]
        },
        {
          "type": "witchery:summon_item",
          "delay": 40,
          "items": [
            {
              "count": 1,
              "id": "decursio_companion:nether_demonic_pass"
            }
          ]
        },
        {
          "type": "witchery:run_command",
          "command": "witchery hunter increaseChance {owner} 4",
          "delay": 20
        }
      ]
    }
  )
})
// kubejsstudio custom: decursio_companion:ritual/nether_demonic_pass_south
ServerEvents.generateData('after_mods', event => {
  event.json(
    'decursio_companion:recipe/ritual/nether_demonic_pass_south',
    {
      "type": "witchery:ritual",
      "altar_power": 1000,
      "block_mapping": {
        "G": "witchery:golden_ritual_chalk",
        "R": "witchery:infernal_chalk",
        "L": "witchery:ritual_chalk"
      },
      "pattern": [
        "____LLLLL____",
        "__LL_____LL__",
        "_L_R_____R_L_",
        "_L_RR___RR_L_",
        "L__R_RRR_R__L",
        "L___R_R_R___L",
        "L___RRGRR___L",
        "L__RR___RR__L",
        "L_RRRRRRRRR_L",
        "_L___R_R___L_",
        "_L____R____L_",
        "__LL__R__LL__",
        "____LLLLL____"
      ],
      "ritual_events": [
        {
          "type": "witchery:consume_items",
          "items": [
            { "item": { "item": "witchery:golden_thread" } },
            { "item": { "item": "witchery:demons_blood" } },
            { "item": { "item": "undergarden:utherium_crystal" } },
            { "item": { "item": "witchery:brew_of_frost" } },
            { "item": { "item": "minecraft:ender_pearl" } }
          ]
        },
        {
          "type": "witchery:summon_item",
          "delay": 40,
          "items": [
            {
              "count": 1,
              "id": "decursio_companion:nether_demonic_pass"
            }
          ]
        },
        {
          "type": "witchery:run_command",
          "command": "witchery hunter increaseChance {owner} 4",
          "delay": 20
        }
      ]
    }
  )
})
// kubejsstudio custom: decursio_companion:ritual/nether_demonic_pass_west
ServerEvents.generateData('after_mods', event => {
  event.json(
    'decursio_companion:recipe/ritual/nether_demonic_pass_west',
    {
      "type": "witchery:ritual",
      "altar_power": 1000,
      "block_mapping": {
        "G": "witchery:golden_ritual_chalk",
        "R": "witchery:infernal_chalk",
        "L": "witchery:ritual_chalk"
      },
      "pattern": [
        "____LLLLL____",
        "__LL_____LL__",
        "_L__R______L_",
        "_L__RR__RRRL_",
        "L___RRRR_R__L",
        "L__RR_R_R___L",
        "LRR_R_GRR___L",
        "L__RR_R_R___L",
        "L___RRRR_R__L",
        "_L__RR__RRRL_",
        "_L__R______L_",
        "__LL_____LL__",
        "____LLLLL____"
      ],
      "ritual_events": [
        {
          "type": "witchery:consume_items",
          "items": [
            { "item": { "item": "witchery:golden_thread" } },
            { "item": { "item": "witchery:demons_blood" } },
            { "item": { "item": "undergarden:utherium_crystal" } },
            { "item": { "item": "witchery:brew_of_frost" } },
            { "item": { "item": "minecraft:ender_pearl" } }
          ]
        },
        {
          "type": "witchery:summon_item",
          "delay": 40,
          "items": [
            {
              "count": 1,
              "id": "decursio_companion:nether_demonic_pass"
            }
          ]
        },
        {
          "type": "witchery:run_command",
          "command": "witchery hunter increaseChance {owner} 4",
          "delay": 20
        }
      ]
    }
  )
})
// kubejsstudio custom: goety:dark/dark_ingot
ServerEvents.generateData('after_mods', event => {
  event.json(
    'goety:recipe/dark/dark_ingot',
    {
      "type": "goety:brazier",
      "soulCost": 2000,
      "ingredients": [
        { "item": "minecraft:ghast_tear" },
        { "item": "minecraft:sculk" },
        { "tag": "c:ingots/steel" }
      ],
      "result": { "id": "goety:dark_ingot" }
    }
  )
})
// kubejsstudio custom: goety:dark/dark_ingot_2
ServerEvents.generateData('after_mods', event => {
  event.json(
    'goety:recipe/dark/dark_ingot_2',
    {
      "type": "goety:brazier",
      "soulCost": 500,
      "ingredients": [
        { "item": "goety:shadow_essence" },
        { "item": "minecraft:sculk" },
        { "tag": "c:ingots/steel" }
      ],
      "result": { "id": "goety:dark_ingot" }
    }
  )
})
// kubejsstudio custom: witchery:spinning/golden_thread
ServerEvents.generateData('after_mods', event => {
  event.json(
    'witchery:recipe/spinning/golden_thread',
    {
      "type": "witchery:spinning_wheel",
      "altar_power": 5,
      "cooking_time": 100,
      "input_items": [
        { "count": 1, "id": "minecraft:hay_block" },
        { "count": 1, "id": "witchery:whiff_of_magic" },
        { "count": 1, "id": "emendatusenigmatica:dawnstone_ingot" }
      ],
      "output_item": { "count": 1, "id": "witchery:golden_thread" }
    }
  )
})
// kubejsstudio custom: thaumaturge:dust_trigger/cauldron_to_crucible
ServerEvents.generateData('after_mods', event => {
  event.json(
    'thaumaturge:recipe/dust_trigger/cauldron_to_crucible',
    {
      "type": "thaumaturge:dust_trigger_simple",
      "research": { "entry": "thaumaturge:unlock_alchemy", "stage": 0 },
      "result": { "count": 1, "id": "thaumaturge:crucible" },
      "target": "witchery:cauldron"
    }
  )
})
// kubejsstudio custom: witchery:cauldron_crafting/mutating_sprig
ServerEvents.generateData('after_mods', event => {
  event.json(
    'witchery:recipe/cauldron_crafting/mutating_sprig',
    {
      "type": "witchery:cauldron_crafting",
      "altarPower": 500,
      "inputItems": [
        {
          "color": -51406,
          "itemStack": { "count": 1, "id": "witchery:whiff_of_magic" },
          "order": 0
        },
        {
          "color": -39935,
          "itemStack": { "count": 1, "id": "witchery:ent_twig" },
          "order": 1
        },
        {
          "color": -65279,
          "itemStack": { "count": 1, "id": "witchery:mutandis_extremis" },
          "order": 2
        }
      ],
      "outputItems": [{ "count": 1, "id": "witchery:mutating_sprig" }]
    }
  )
})
// kubejsstudio custom: decursio_companion:ritual/thaumonomicon
ServerEvents.generateData('after_mods', event => {
  event.json(
    'decursio_companion:recipe/goety_ritual/thaumonomicon',
    {
      "type": "goety:ritual",
      "ritual_type": "goety:craft",
      "activation_item": { "item": "goety:forbidden_scroll" },
      "craftType": "magic",
      "soulCost": 50,
      "duration": 80,
      "ingredients": [
        {
          "type": "neoforge:components",
          "items": "thaumaturge:essentia_crystal",
          "components": { "thaumaturge:crystal_aspect": { "aspect": "thaumaturge:aer" } }
        },
        {
          "type": "neoforge:components",
          "items": "thaumaturge:essentia_crystal",
          "components": {
            "thaumaturge:crystal_aspect": { "aspect": "thaumaturge:terra" }
          }
        },
        {
          "type": "neoforge:components",
          "items": "thaumaturge:essentia_crystal",
          "components": {
            "thaumaturge:crystal_aspect": { "aspect": "thaumaturge:ignis" }
          }
        },
        {
          "type": "neoforge:components",
          "items": "thaumaturge:essentia_crystal",
          "components": { "thaumaturge:crystal_aspect": { "aspect": "thaumaturge:aqua" } }
        },
        {
          "type": "neoforge:components",
          "items": "thaumaturge:essentia_crystal",
          "components": { "thaumaturge:crystal_aspect": { "aspect": "thaumaturge:ordo" } }
        },
        {
          "type": "neoforge:components",
          "items": "thaumaturge:essentia_crystal",
          "components": {
            "thaumaturge:crystal_aspect": { "aspect": "thaumaturge:perditio" }
          }
        },
        { "item": "minecraft:book" },
        { "item": "thaumaturge:scribing_tools" }
      ],
      "result": { "id": "thaumaturge:thaumonomicon" }
    }
  )
})
// kubejsstudio custom: decursio_companion:thaumonomicon_duplication
ServerEvents.recipes(event => {
  event.shapeless(
    Item.of('thaumaturge:thaumonomicon'),
    [
      'thaumaturge:thaumonomicon',
      'thaumaturge:salis_mundus',
      'thaumaturge:scribing_tools'
    ]
  ).id('decursio_companion:thaumonomicon_duplication').keepIngredient('thaumaturge:thaumonomicon').damageIngredient('thaumaturge:scribing_tools', 1)
})
// kubejsstudio custom: decursio_companion:perditio_vis_crystal
ServerEvents.generateData('after_mods', event => {
  event.json(
    'decursio_companion:recipe/perditio_vis_crystal',
    {
      "type": "goety:ritual",
      "ritual_type": "goety:craft",
      "activation_item": { "item": "goety:ashen_unguent" },
      "craftType": "magic",
      "soulCost": 50,
      "duration": 80,
      "ingredients": [
        { "tag": "c:nuggets/quartz" },
        { "item": "embers:silver_aspectus" },
        { "tag": "c:nuggets/quartz" },
        { "item": "embers:silver_aspectus" }
      ],
      "result": {
        "id": "thaumaturge:essentia_crystal",
        "count": 2,
        "components": {
          "thaumaturge:crystal_aspect": { "aspect": "thaumaturge:perditio" }
        }
      }
    }
  )
})
// kubejsstudio custom: decursio_companion:aer_vis_crystal
ServerEvents.generateData('after_mods', event => {
  event.json(
    'decursio_companion:recipe/aer_vis_crystal',
    {
      "type": "goety:ritual",
      "ritual_type": "goety:craft",
      "activation_item": { "item": "goety:flying_ointment" },
      "craftType": "sky",
      "soulCost": 50,
      "duration": 80,
      "ingredients": [
        { "tag": "c:nuggets/quartz" },
        { "item": "embers:copper_aspectus" },
        { "tag": "c:nuggets/quartz" },
        { "item": "embers:copper_aspectus" }
      ],
      "result": {
        "id": "thaumaturge:essentia_crystal",
        "count": 2,
        "components": { "thaumaturge:crystal_aspect": { "aspect": "thaumaturge:aer" } }
      }
    }
  )
})
// kubejsstudio custom: decursio_companion:terra_vis_crystal
ServerEvents.generateData('after_mods', event => {
  event.json(
    'decursio_companion:recipe/terra_vis_crystal',
    {
      "type": "goety:ritual",
      "ritual_type": "goety:craft",
      "activation_item": { "item": "goety:aging_cream" },
      "craftType": "geoturgy",
      "soulCost": 50,
      "duration": 80,
      "ingredients": [
        { "tag": "c:nuggets/quartz" },
        { "item": "embers:dawnstone_aspectus" },
        { "tag": "c:nuggets/quartz" },
        { "item": "embers:dawnstone_aspectus" }
      ],
      "result": {
        "id": "thaumaturge:essentia_crystal",
        "count": 2,
        "components": {
          "thaumaturge:crystal_aspect": { "aspect": "thaumaturge:terra" }
        }
      }
    }
  )
})
// kubejsstudio custom: decursio_companion:ignis_vis_crystal
ServerEvents.generateData('after_mods', event => {
  event.json(
    'decursio_companion:recipe/ignis_vis_crystal',
    {
      "type": "goety:ritual",
      "ritual_type": "goety:craft",
      "activation_item": { "item": "goety:ember_balm" },
      "craftType": "forge",
      "soulCost": 50,
      "duration": 80,
      "ingredients": [
        { "tag": "c:nuggets/quartz" },
        { "item": "embers:tin_aspectus" },
        { "tag": "c:nuggets/quartz" },
        { "item": "embers:tin_aspectus" }
      ],
      "result": {
        "id": "thaumaturge:essentia_crystal",
        "count": 2,
        "components": {
          "thaumaturge:crystal_aspect": { "aspect": "thaumaturge:ignis" }
        }
      }
    }
  )
})
// kubejsstudio custom: decursio_companion:aqua_vis_crystal
ServerEvents.generateData('after_mods', event => {
  event.json(
    'decursio_companion:recipe/aqua_vis_crystal',
    {
      "type": "goety:ritual",
      "ritual_type": "goety:craft",
      "activation_item": { "item": "goety:resilience_lotion" },
      "craftType": "deep",
      "soulCost": 50,
      "duration": 80,
      "ingredients": [
        { "tag": "c:nuggets/quartz" },
        { "item": "embers:iron_aspectus" },
        { "tag": "c:nuggets/quartz" },
        { "item": "embers:iron_aspectus" }
      ],
      "result": {
        "id": "thaumaturge:essentia_crystal",
        "count": 2,
        "components": { "thaumaturge:crystal_aspect": { "aspect": "thaumaturge:aqua" } }
      }
    }
  )
})
// kubejsstudio custom: decursio_companion:ordo_vis_crystal
ServerEvents.generateData('after_mods', event => {
  event.json(
    'decursio_companion:recipe/ordo_vis_crystal',
    {
      "type": "goety:ritual",
      "ritual_type": "goety:craft",
      "activation_item": { "item": "goety:concord_paste" },
      "craftType": "magic",
      "soulCost": 50,
      "duration": 80,
      "ingredients": [
        { "tag": "c:nuggets/quartz" },
        { "item": "embers:lead_aspectus" },
        { "tag": "c:nuggets/quartz" },
        { "item": "embers:lead_aspectus" }
      ],
      "result": {
        "id": "thaumaturge:essentia_crystal",
        "count": 2,
        "components": { "thaumaturge:crystal_aspect": { "aspect": "thaumaturge:ordo" } }
      }
    }
  )
})
// kubejsstudio custom: decursio_companion:alchemy/isolated_materia_steel
ServerEvents.generateData('after_mods', event => {
  event.json(
    'decursio_companion:recipe/alchemy/isolated_materia_steel',
    {
      "type": "embers:alchemy",
      "aspects": [
        { "tag": "embers:aspectus/copper" },
        { "tag": "embers:aspectus/iron" },
        { "tag": "embers:aspectus/lead" },
        { "tag": "embers:aspectus/silver" }
      ],
      "inputs": [
        { "tag": "c:gems/quartz" },
        { "item": "minecraft:clay_ball" },
        { "tag": "c:gems/lapis" },
        { "tag": "c:ingots/steel" }
      ],
      "output": { "count": 4, "id": "embers:isolated_materia" },
      "tablet": { "tag": "decursio_companion:diamond_equivalent" }
    }
  )
})
// kubejsstudio custom: decursio_companion:forbidden_scroll_crafting
ServerEvents.recipes(event => {
  event.shaped(
    'goety:forbidden_scroll',
    ['#AA', 'ABA', 'AAC'],
    {
      '#': 'thaumaturge:scribing_tools',
      'A': 'goety:forbidden_fragment',
      'B': 'goety:unholy_blood',
      'C': 'farmersdelight:canvas'
    }
  ).id('decursio_companion:forbidden_scroll_crafting').damageIngredient('thaumaturge:scribing_tools', 4)
})
// kubejsstudio custom: witchery:ritual/apply_ointment
ServerEvents.generateData('after_mods', event => {
  event.json(
    'witchery:recipe/ritual/apply_ointment',
    {
      "type": "witchery:ritual",
      "altar_power": 3000,
      "block_mapping": {
        "G": "witchery:golden_ritual_chalk",
        "M": "witchery:ritual_chalk",
        "S": "witchery:ritual_chalk"
      },
      "celestial_conditions": ["full_moon"],
      "pattern": [
        "___MMMMM___",
        "__M_____M__",
        "_M__SSS__M_",
        "M__S___S__M",
        "M_S_____S_M",
        "M_S__G__S_M",
        "M_S_____S_M",
        "M__S___S__M",
        "_M__SSS__M_",
        "__M_____M__",
        "___MMMMM___"
      ],
      "ritual_events": [
        {
          "type": "witchery:consume_items",
          "items": [
            {
              "item": [
                { "item": "witchery:flying_ointment" },
                { "item": "goety:flying_ointment" }
              ]
            },
            { "item": { "item": "witchery:broom" } }
          ]
        },
        {
          "type": "witchery:particle_sphere_inward",
          "particle": { "type": "minecraft:dust", "color": [1.0, 0.9, 0.5], "scale": 1.0 },
          "time": 120
        },
        {
          "type": "witchery:play_sound",
          "pitch": 0.5,
          "sound": "minecraft:block.enchantment_table.use"
        },
        {
          "type": "witchery:summon_item",
          "items": [
            {
              "components": { "witchery:has_ointment": true },
              "count": 1,
              "id": "witchery:broom"
            }
          ]
        }
      ]
    }
  )
})
// kubejsstudio custom: decursio_companion:cauldron_infusion/goety_flying_ointment_feather_falling
ServerEvents.generateData('after_mods', event => {
  event.json(
    'decursio_companion:recipe/cauldron_infusion/goety_flying_ointment_feather_falling',
    {
      "type": "witchery:cauldron_infusion",
      "altar_power": 2500,
      "brew_input": { "count": 1, "id": "goety:flying_ointment" },
      "enchantment": "minecraft:feather_falling",
      "enchantment_level": 4,
      "infusion_item": { "tag": "minecraft:enchantable/foot_armor" }
    }
  )
})
// kubejsstudio custom: decursio_companion:alloysmelter/pale_steel
ServerEvents.generateData('after_mods', event => {
  event.json(
    'decursio_companion:recipe/alloysmelter/pale_steel',
    {
      "type": "immersiveengineering:alloy",
      "input0": { "item": "goety:cursed_ingot" },
      "input1": { "tag": "c:ingots/steel" },
      "result": {
        "basePredicate": { "item": "goety:pale_steel_ingot" },
        "count": 2
      }
    }
  )
})
// kubejsstudio custom: goety:witch_cauldron
ServerEvents.generateData('after_mods', event => {
  event.json(
    'goety:recipe/witch_cauldron',
    {
      "type": "minecraft:crafting_shaped",
      "pattern": ["# #", "# #", "###"],
      "key": { "#": { "item": "goety:pale_steel_ingot" } },
      "result": { "id": "goety:witch_cauldron", "count": 1 }
    }
  )
})
// kubejsstudio custom: decursio_companion:empty_focus_burner
ServerEvents.generateData('after_mods', event => {
  event.json(
    'decursio_companion:recipe/empty_focus_burner',
    {
      "type": "goety:cursed_infuser_recipes",
      "ingredient": { "item": "witchery:necromantic_stone" },
      "result": { "id": "goety:empty_focus", "count": 8 },
      "cookingTime": 120
    }
  )
})
// kubejsstudio custom: goety:empty_focus_burner
ServerEvents.generateData('after_mods', event => {
  event.json(
    'goety:recipe/empty_focus_burner',
    {
      "type": "goety:cursed_infuser_recipes",
      "ingredient": { "item": "witchery:attuned_stone" },
      "result": { "id": "goety:empty_focus", "count": 1 },
      "cookingTime": 60
    }
  )
})
// kubejsstudio custom: goety:focus/biting_focus
ServerEvents.generateData('after_mods', event => {
  event.json(
    'decursio_companion:recipe/focus/biting_focus',
    {
      "type": "goety:ritual",
      "ritual_type": "goety:craft",
      "activation_item": { "item": "goety:empty_focus" },
      "craftType": "magic",
      "soulCost": 1,
      "duration": 10,
      "ingredients": [
        { "item": "goety:magic_emerald" },
        { "item": "goety:magic_emerald" },
        { "item": "goety:magic_emerald" },
        { "item": "goety:magic_emerald" },
        { "item": "goety:savage_tooth" },
        { "item": "goety:savage_tooth" },
        { "item": "goety:savage_tooth" },
        { "item": "goety:savage_tooth" }
      ],
      "result": { "id": "goety:biting_focus" }
    }
  )
})
// kubejsstudio custom: goety:focus/bombardment_focus
ServerEvents.generateData('after_mods', event => {
  event.json(
    'decursio_companion:recipe/focus/bombardment_focus',
    {
      "type": "goety:ritual",
      "ritual_type": "goety:craft",
      "activation_item": { "item": "goety:fireball_focus" },
      "craftType": "adept_nether",
      "soulCost": 5,
      "duration": 20,
      "ingredients": [
        { "tag": "c:rods/blaze" },
        { "tag": "c:rods/blaze" },
        { "tag": "c:rods/blaze" },
        { "tag": "c:rods/blaze" },
        { "item": "goety:wind_core" },
        { "item": "minecraft:dispenser" },
        { "item": "minecraft:dispenser" },
        { "item": "minecraft:dispenser" }
      ],
      "result": { "id": "goety:bombardment_focus" }
    }
  )
})
// kubejsstudio custom: goety:focus/burrowing_focus
ServerEvents.generateData('after_mods', event => {
  event.json(
    'decursio_companion:recipe/focus/burrowing_focus',
    {
      "type": "goety:ritual",
      "ritual_type": "goety:craft",
      "activation_item": { "item": "goety:empty_focus" },
      "craftType": "geoturgy",
      "soulCost": 1,
      "duration": 10,
      "ingredients": [
        { "tag": "c:gems/emerald" },
        { "tag": "c:gems/emerald" },
        { "tag": "c:gems/quartz" },
        { "tag": "c:gems/quartz" },
        { "tag": "c:gems/quartz" },
        { "tag": "c:gems/quartz" },
        { "tag": "c:ingots/iron" },
        { "tag": "c:ingots/iron" }
      ],
      "result": { "id": "goety:burrowing_focus" }
    }
  )
})
// kubejsstudio custom: goety:focus/charge_focus
ServerEvents.generateData('after_mods', event => {
  event.json(
    'decursio_companion:recipe/focus/charge_focus',
    {
      "type": "goety:ritual",
      "ritual_type": "goety:craft",
      "activation_item": { "item": "goety:empty_focus" },
      "craftType": "sky",
      "soulCost": 1,
      "duration": 10,
      "ingredients": [
        { "tag": "c:ingots/copper" },
        { "tag": "c:ingots/copper" },
        { "tag": "c:ingots/copper" },
        { "tag": "c:ingots/copper" },
        { "tag": "minecraft:wool_carpets" },
        { "tag": "minecraft:wool_carpets" },
        { "tag": "minecraft:wool_carpets" },
        { "tag": "minecraft:wool_carpets" }
      ],
      "result": { "id": "goety:charge_focus" }
    }
  )
})
// kubejsstudio custom: goety:focus/chilling_focus
ServerEvents.generateData('after_mods', event => {
  event.json(
    'decursio_companion:recipe/focus/chilling_focus',
    {
      "type": "goety:ritual",
      "ritual_type": "goety:craft",
      "activation_item": { "item": "goety:iron_hide_focus" },
      "craftType": "frost",
      "soulCost": 5,
      "duration": 20,
      "ingredients": [
        { "item": "minecraft:blue_ice" },
        { "item": "minecraft:blue_ice" },
        { "item": "minecraft:blue_ice" },
        { "item": "minecraft:blue_ice" },
        { "item": "minecraft:powder_snow_bucket" },
        { "item": "minecraft:powder_snow_bucket" },
        { "item": "minecraft:powder_snow_bucket" },
        { "item": "minecraft:powder_snow_bucket" }
      ],
      "result": { "id": "goety:chilling_focus" }
    }
  )
})
// kubejsstudio custom: goety:focus/command_focus
ServerEvents.generateData('after_mods', event => {
  event.json(
    'decursio_companion:recipe/focus/command_focus',
    {
      "type": "goety:ritual",
      "ritual_type": "goety:craft",
      "activation_item": { "item": "goety:empty_focus" },
      "craftType": "magic",
      "soulCost": 1,
      "duration": 10,
      "ingredients": [
        { "item": "goety:waystone" },
        { "item": "goety:waystone" },
        { "item": "goety:waystone" },
        { "item": "goety:waystone" },
        { "item": "minecraft:note_block" },
        { "item": "minecraft:note_block" },
        { "item": "minecraft:note_block" },
        { "item": "minecraft:note_block" }
      ],
      "result": { "id": "goety:command_focus" }
    }
  )
})
// kubejsstudio custom: goety:focus/crafting_focus
ServerEvents.generateData('after_mods', event => {
  event.json(
    'decursio_companion:recipe/focus/crafting_focus',
    {
      "type": "goety:ritual",
      "ritual_type": "goety:craft",
      "activation_item": { "item": "goety:empty_focus" },
      "craftType": "magic",
      "soulCost": 1,
      "duration": 10,
      "ingredients": [
        { "tag": "minecraft:planks" },
        { "tag": "minecraft:planks" },
        { "tag": "minecraft:planks" },
        { "tag": "minecraft:planks" }
      ],
      "result": { "id": "goety:crafting_focus" }
    }
  )
})
// kubejsstudio custom: goety:focus/cushion_focus
ServerEvents.generateData('after_mods', event => {
  event.json(
    'decursio_companion:recipe/focus/cushion_focus',
    {
      "type": "goety:ritual",
      "ritual_type": "goety:craft",
      "activation_item": { "item": "goety:empty_focus" },
      "craftType": "sky",
      "soulCost": 1,
      "duration": 10,
      "ingredients": [
        { "tag": "minecraft:wool" },
        { "tag": "minecraft:wool" },
        { "tag": "minecraft:wool" },
        { "tag": "minecraft:wool" },
        { "item": "minecraft:hay_block" },
        { "item": "minecraft:hay_block" },
        { "item": "minecraft:hay_block" },
        { "item": "minecraft:hay_block" }
      ],
      "result": { "id": "goety:cushion_focus" }
    }
  )
})
// kubejsstudio custom: goety:focus/earth_punch_focus
ServerEvents.generateData('after_mods', event => {
  event.json(
    'decursio_companion:recipe/focus/earth_punch_focus',
    {
      "type": "goety:ritual",
      "ritual_type": "goety:craft",
      "activation_item": { "item": "goety:empty_focus" },
      "craftType": "geoturgy",
      "soulCost": 1,
      "duration": 10,
      "ingredients": [
        { "tag": "c:gunpowder" },
        { "tag": "c:stone" },
        { "tag": "c:stone" },
        { "item": "goety:magic_emerald" },
        { "item": "goety:magic_emerald" },
        { "item": "goety:magic_emerald" },
        { "item": "goety:magic_emerald" },
        { "item": "minecraft:piston" }
      ],
      "result": { "id": "goety:earth_punch_focus" }
    }
  )
})
// kubejsstudio custom: goety:focus/electrocute_focus
ServerEvents.generateData('after_mods', event => {
  event.json(
    'decursio_companion:recipe/focus/electrocute_focus',
    {
      "type": "goety:ritual",
      "ritual_type": "goety:craft",
      "activation_item": { "item": "goety:shocking_focus" },
      "craftType": "storm",
      "soulCost": 5,
      "duration": 20,
      "ingredients": [
        { "item": "minecraft:lightning_rod" },
        { "item": "minecraft:lightning_rod" },
        { "item": "minecraft:lightning_rod" },
        { "item": "minecraft:lightning_rod" }
      ],
      "result": { "id": "goety:electrocute_focus" }
    }
  )
})
// kubejsstudio custom: goety:focus/fire_breath_focus
ServerEvents.generateData('after_mods', event => {
  event.json(
    'decursio_companion:recipe/focus/fire_breath_focus',
    {
      "type": "goety:ritual",
      "ritual_type": "goety:craft",
      "activation_item": { "item": "goety:empty_focus" },
      "craftType": "forge",
      "soulCost": 1,
      "duration": 10,
      "ingredients": [
        { "tag": "minecraft:coals" },
        { "tag": "minecraft:coals" },
        { "tag": "minecraft:coals" },
        { "tag": "minecraft:coals" },
        { "item": "minecraft:gunpowder" },
        { "item": "minecraft:gunpowder" },
        { "item": "minecraft:gunpowder" },
        { "item": "minecraft:gunpowder" }
      ],
      "result": { "id": "goety:fire_breath_focus" }
    }
  )
})
// kubejsstudio custom: goety:focus/fireball_focus
ServerEvents.generateData('after_mods', event => {
  event.json(
    'decursio_companion:recipe/focus/fireball_focus',
    {
      "type": "goety:ritual",
      "ritual_type": "goety:craft",
      "activation_item": { "item": "goety:ignite_focus" },
      "craftType": "forge",
      "soulCost": 5,
      "duration": 20,
      "ingredients": [
        { "tag": "c:gunpowder" },
        { "tag": "c:gunpowder" },
        { "tag": "c:rods/blaze" },
        { "tag": "c:rods/blaze" },
        { "tag": "c:storage_blocks/coal" },
        { "tag": "c:storage_blocks/coal" },
        { "item": "minecraft:dispenser" },
        { "item": "minecraft:dispenser" }
      ],
      "result": { "id": "goety:fireball_focus" }
    }
  )
})
// kubejsstudio custom: goety:focus/frost_breath_focus
ServerEvents.generateData('after_mods', event => {
  event.json(
    'decursio_companion:recipe/focus/frost_breath_focus',
    {
      "type": "goety:ritual",
      "ritual_type": "goety:craft",
      "activation_item": { "item": "goety:empty_focus" },
      "craftType": "frost",
      "soulCost": 1,
      "duration": 10,
      "ingredients": [
        { "item": "minecraft:paper" },
        { "item": "minecraft:paper" },
        { "item": "minecraft:paper" },
        { "item": "minecraft:paper" },
        { "item": "minecraft:snowball" },
        { "item": "minecraft:snowball" },
        { "item": "minecraft:snowball" },
        { "item": "minecraft:snowball" }
      ],
      "result": { "id": "goety:frost_breath_focus" }
    }
  )
})
// kubejsstudio custom: goety:focus/glow_light_focus
ServerEvents.generateData('after_mods', event => {
  event.json(
    'decursio_companion:recipe/focus/glow_light_focus',
    {
      "type": "goety:ritual",
      "ritual_type": "goety:craft",
      "activation_item": { "item": "goety:soul_light_focus" },
      "craftType": "magic",
      "soulCost": 5,
      "duration": 20,
      "ingredients": [
        { "tag": "c:dusts/glowstone" },
        { "tag": "c:dusts/glowstone" },
        { "tag": "c:dusts/glowstone" },
        { "tag": "c:dusts/glowstone" },
        { "tag": "c:netherrack" },
        { "tag": "c:netherrack" },
        { "tag": "c:netherrack" },
        { "tag": "c:netherrack" }
      ],
      "result": { "id": "goety:glow_light_focus" }
    }
  )
})
// kubejsstudio custom: goety:focus/hunting_focus
ServerEvents.generateData('after_mods', event => {
  event.json(
    'decursio_companion:recipe/focus/hunting_focus',
    {
      "type": "goety:ritual",
      "ritual_type": "goety:craft",
      "activation_item": { "item": "goety:hunger_core" },
      "craftType": "overgrown",
      "soulCost": 1,
      "duration": 10,
      "ingredients": [
        { "tag": "c:bones" },
        { "tag": "c:bones" },
        { "tag": "c:bones" },
        { "tag": "c:bones" },
        { "tag": "goety:meat" },
        { "tag": "goety:meat" },
        { "tag": "goety:meat" },
        { "tag": "goety:meat" }
      ],
      "result": { "id": "goety:hunting_focus" }
    }
  )
})
// kubejsstudio custom: goety:focus/ice_spike_focus
ServerEvents.generateData('after_mods', event => {
  event.json(
    'decursio_companion:recipe/focus/ice_spike_focus',
    {
      "type": "goety:ritual",
      "ritual_type": "goety:craft",
      "activation_item": { "item": "goety:frost_breath_focus" },
      "craftType": "frost",
      "soulCost": 5,
      "duration": 20,
      "ingredients": [
        { "item": "minecraft:arrow" },
        { "item": "minecraft:arrow" },
        { "item": "minecraft:arrow" },
        { "item": "minecraft:arrow" },
        { "item": "minecraft:blue_ice" },
        { "item": "minecraft:blue_ice" },
        { "item": "minecraft:blue_ice" },
        { "item": "minecraft:blue_ice" }
      ],
      "result": { "id": "goety:ice_spike_focus" }
    }
  )
})
// kubejsstudio custom: goety:focus/ignite_focus
ServerEvents.generateData('after_mods', event => {
  event.json(
    'decursio_companion:recipe/focus/ignite_focus',
    {
      "type": "goety:ritual",
      "ritual_type": "goety:craft",
      "activation_item": { "item": "goety:empty_focus" },
      "craftType": "magic",
      "soulCost": 1,
      "duration": 10,
      "ingredients": [
        { "tag": "c:ingots/iron" },
        { "tag": "c:ingots/iron" },
        { "item": "minecraft:flint" },
        { "item": "minecraft:flint" }
      ],
      "result": { "id": "goety:ignite_focus" }
    }
  )
})
// kubejsstudio custom: goety:focus/illuminate_focus
ServerEvents.generateData('after_mods', event => {
  event.json(
    'decursio_companion:recipe/focus/illuminate_focus',
    {
      "type": "goety:ritual",
      "ritual_type": "goety:craft",
      "activation_item": { "item": "goety:glow_light_focus" },
      "craftType": "magic",
      "soulCost": 5,
      "duration": 20,
      "ingredients": [
        { "tag": "c:ender_pearls" },
        { "tag": "c:ender_pearls" },
        { "tag": "c:slimeballs" },
        { "tag": "c:slimeballs" },
        { "item": "minecraft:glowstone" },
        { "item": "minecraft:glowstone" },
        { "item": "minecraft:glowstone" },
        { "item": "minecraft:glowstone" }
      ],
      "result": { "id": "goety:illuminate_focus" }
    }
  )
})
// kubejsstudio custom: goety:focus/iron_hide_focus
ServerEvents.generateData('after_mods', event => {
  event.json(
    'decursio_companion:recipe/focus/iron_hide_focus',
    {
      "type": "goety:ritual",
      "ritual_type": "goety:craft",
      "activation_item": { "item": "goety:empty_focus" },
      "craftType": "magic",
      "soulCost": 1,
      "duration": 10,
      "ingredients": [
        { "tag": "c:ingots/iron" },
        { "tag": "c:ingots/iron" },
        { "tag": "c:ingots/iron" },
        { "tag": "c:ingots/iron" },
        { "item": "goety:magic_emerald" },
        { "item": "goety:magic_emerald" },
        { "item": "goety:magic_emerald" },
        { "item": "goety:magic_emerald" }
      ],
      "result": { "id": "goety:iron_hide_focus" }
    }
  )
})
// kubejsstudio custom: goety:focus/mauling_focus
ServerEvents.generateData('after_mods', event => {
  event.json(
    'decursio_companion:recipe/focus/mauling_focus',
    {
      "type": "goety:ritual",
      "ritual_type": "goety:craft",
      "activation_item": { "item": "goety:hunting_focus" },
      "craftType": "overgrown",
      "soulCost": 5,
      "duration": 20,
      "ingredients": [
        { "tag": "minecraft:fishes" },
        { "tag": "minecraft:fishes" },
        { "tag": "minecraft:fishes" },
        { "tag": "minecraft:fishes" },
        { "item": "minecraft:honeycomb" },
        { "item": "minecraft:sweet_berries" },
        { "item": "minecraft:sweet_berries" },
        { "item": "minecraft:sweet_berries" }
      ],
      "result": { "id": "goety:mauling_focus" }
    }
  )
})
// kubejsstudio custom: goety:focus/ministrous_focus
ServerEvents.generateData('after_mods', event => {
  event.json(
    'decursio_companion:recipe/focus/ministrous_focus',
    {
      "type": "goety:ritual",
      "ritual_type": "goety:craft",
      "activation_item": { "item": "goety:animation_core" },
      "craftType": "geoturgy",
      "soulCost": 1,
      "duration": 10,
      "ingredients": [
        { "tag": "c:stone" },
        { "tag": "c:stone" },
        { "tag": "c:stone" },
        { "tag": "c:stone" },
        { "tag": "c:storage_blocks/amethyst" },
        { "tag": "c:storage_blocks/amethyst" },
        { "item": "minecraft:lava_bucket" },
        { "item": "minecraft:lava_bucket" }
      ],
      "result": { "id": "goety:ministrous_focus" }
    }
  )
})
// kubejsstudio custom: goety:focus/poison_dart_focus
ServerEvents.generateData('after_mods', event => {
  event.json(
    'decursio_companion:recipe/focus/poison_dart_focus',
    {
      "type": "goety:ritual",
      "ritual_type": "goety:craft",
      "activation_item": { "item": "goety:swarm_focus" },
      "craftType": "overgrown",
      "soulCost": 5,
      "duration": 20,
      "ingredients": [
        { "item": "goety:venomous_fang" },
        { "item": "goety:venomous_fang" },
        { "item": "goety:venomous_fang" },
        { "item": "goety:venomous_fang" },
        { "item": "minecraft:arrow" },
        { "item": "minecraft:arrow" },
        { "item": "minecraft:arrow" },
        { "item": "minecraft:arrow" }
      ],
      "result": { "id": "goety:poison_dart_focus" }
    }
  )
})
// kubejsstudio custom: goety:focus/prisma_beam_focus
ServerEvents.generateData('after_mods', event => {
  event.json(
    'decursio_companion:recipe/focus/prisma_beam_focus',
    {
      "type": "goety:ritual",
      "ritual_type": "goety:craft",
      "activation_item": { "item": "goety:empty_focus" },
      "craftType": "deep",
      "soulCost": 1,
      "duration": 10,
      "ingredients": [
        { "tag": "c:dusts/prismarine" },
        { "tag": "c:dusts/prismarine" },
        { "tag": "c:dusts/prismarine" },
        { "tag": "c:dusts/prismarine" },
        { "tag": "c:gems/prismarine" },
        { "tag": "c:gems/prismarine" },
        { "tag": "c:gems/prismarine" },
        { "tag": "c:gems/prismarine" }
      ],
      "result": { "id": "goety:prisma_beam_focus" }
    }
  )
})
// kubejsstudio custom: goety:focus/pulverize_focus
ServerEvents.generateData('after_mods', event => {
  event.json(
    'decursio_companion:recipe/focus/pulverize_focus',
    {
      "type": "goety:ritual",
      "ritual_type": "goety:craft",
      "activation_item": { "item": "goety:empty_focus" },
      "craftType": "geoturgy",
      "soulCost": 1,
      "duration": 10,
      "ingredients": [
        { "tag": "c:storage_blocks/iron" },
        { "tag": "c:storage_blocks/iron" },
        { "tag": "c:storage_blocks/iron" },
        { "tag": "minecraft:logs" }
      ],
      "result": { "id": "goety:pulverize_focus" }
    }
  )
})
// kubejsstudio custom: goety:focus/quaking_focus
ServerEvents.generateData('after_mods', event => {
  event.json(
    'decursio_companion:recipe/focus/quaking_focus',
    {
      "type": "goety:ritual",
      "ritual_type": "goety:craft",
      "activation_item": { "item": "goety:empty_focus" },
      "craftType": "geoturgy",
      "soulCost": 1,
      "duration": 10,
      "ingredients": [
        { "tag": "c:stone" },
        { "tag": "c:stone" },
        { "tag": "c:stone" },
        { "tag": "c:stone" },
        { "item": "goety:magic_emerald" },
        { "item": "goety:magic_emerald" },
        { "item": "goety:magic_emerald" },
        { "item": "goety:magic_emerald" }
      ],
      "result": { "id": "goety:quaking_focus" }
    }
  )
})
// kubejsstudio custom: goety:focus/rotation_focus
ServerEvents.generateData('after_mods', event => {
  event.json(
    'decursio_companion:recipe/focus/rotation_focus',
    {
      "type": "goety:ritual",
      "ritual_type": "goety:craft",
      "activation_item": { "item": "goety:empty_focus" },
      "craftType": "geoturgy",
      "soulCost": 1,
      "duration": 10,
      "ingredients": [
        { "tag": "c:ingots/iron" },
        { "tag": "c:ingots/iron" },
        { "tag": "minecraft:planks" },
        { "tag": "minecraft:planks" }
      ],
      "result": { "id": "goety:rotation_focus" }
    }
  )
})
// kubejsstudio custom: goety:focus/scatter_focus
ServerEvents.generateData('after_mods', event => {
  event.json(
    'decursio_companion:recipe/focus/scatter_focus',
    {
      "type": "goety:ritual",
      "ritual_type": "goety:craft",
      "activation_item": { "item": "goety:empty_focus" },
      "craftType": "geoturgy",
      "soulCost": 1,
      "duration": 10,
      "ingredients": [
        { "tag": "c:gunpowder" },
        { "tag": "c:gunpowder" },
        { "tag": "c:gunpowder" },
        { "tag": "c:gunpowder" },
        { "tag": "c:storage_blocks/redstone" },
        { "tag": "c:storage_blocks/redstone" },
        { "tag": "c:storage_blocks/redstone" },
        { "tag": "c:storage_blocks/redstone" }
      ],
      "result": { "id": "goety:scatter_focus" }
    }
  )
})
// kubejsstudio custom: goety:focus/sensing_focus
ServerEvents.generateData('after_mods', event => {
  event.json(
    'decursio_companion:recipe/focus/sensing_focus',
    {
      "type": "goety:ritual",
      "ritual_type": "goety:craft",
      "activation_item": { "item": "goety:empty_focus" },
      "craftType": "geoturgy",
      "soulCost": 1,
      "duration": 10,
      "ingredients": [
        { "tag": "c:dusts/redstone" },
        { "tag": "c:dusts/redstone" },
        { "tag": "c:dusts/redstone" },
        { "tag": "c:dusts/redstone" },
        { "tag": "c:gems/amethyst" },
        { "tag": "c:gems/amethyst" },
        { "tag": "c:gems/amethyst" },
        { "tag": "c:gems/amethyst" }
      ],
      "result": { "id": "goety:sensing_focus" }
    }
  )
})
// kubejsstudio custom: goety:focus/shocking_focus
ServerEvents.generateData('after_mods', event => {
  event.json(
    'decursio_companion:recipe/focus/shocking_focus',
    {
      "type": "goety:ritual",
      "ritual_type": "goety:craft",
      "activation_item": { "item": "goety:empty_focus" },
      "craftType": "sky",
      "soulCost": 1,
      "duration": 10,
      "ingredients": [
        { "tag": "c:gems/quartz" },
        { "tag": "c:gems/quartz" },
        { "tag": "c:gems/quartz" },
        { "tag": "c:gems/quartz" },
        { "tag": "c:ingots/copper" },
        { "tag": "c:ingots/copper" },
        { "tag": "c:ingots/copper" },
        { "tag": "c:ingots/copper" }
      ],
      "result": { "id": "goety:shocking_focus" }
    }
  )
})
// kubejsstudio custom: goety:focus/shredding_focus
ServerEvents.generateData('after_mods', event => {
  event.json(
    'decursio_companion:recipe/focus/shredding_focus',
    {
      "type": "goety:ritual",
      "ritual_type": "goety:craft",
      "activation_item": { "item": "goety:biting_focus" },
      "craftType": "magic",
      "soulCost": 5,
      "duration": 20,
      "ingredients": [
        { "item": "goety:magic_emerald" },
        { "item": "goety:magic_emerald" },
        { "item": "goety:magic_emerald" },
        { "item": "goety:savage_tooth" },
        { "item": "goety:savage_tooth" },
        { "item": "goety:savage_tooth" },
        { "item": "goety:savage_tooth" },
        { "item": "goety:soul_ruby" }
      ],
      "result": { "id": "goety:shredding_focus" }
    }
  )
})
// kubejsstudio custom: goety:focus/smack_stone_focus
ServerEvents.generateData('after_mods', event => {
  event.json(
    'decursio_companion:recipe/focus/smack_stone_focus',
    {
      "type": "goety:ritual",
      "ritual_type": "goety:craft",
      "activation_item": { "item": "goety:empty_focus" },
      "craftType": "geoturgy",
      "soulCost": 1,
      "duration": 10,
      "ingredients": [
        { "tag": "c:gunpowder" },
        { "tag": "c:gunpowder" },
        { "tag": "c:gunpowder" },
        { "tag": "c:gunpowder" },
        { "tag": "c:stone" },
        { "tag": "c:stone" },
        { "item": "minecraft:dispenser" },
        { "item": "minecraft:dispenser" }
      ],
      "result": { "id": "goety:smack_stone_focus" }
    }
  )
})
// kubejsstudio custom: goety:focus/soul_bolt_focus
ServerEvents.generateData('after_mods', event => {
  event.json(
    'decursio_companion:recipe/focus/soul_bolt_focus',
    {
      "type": "goety:ritual",
      "ritual_type": "goety:craft",
      "activation_item": { "item": "goety:soul_light_focus" },
      "craftType": "magic",
      "soulCost": 5,
      "duration": 20,
      "ingredients": [
        { "tag": "minecraft:arrows" },
        { "tag": "minecraft:arrows" },
        { "tag": "minecraft:arrows" },
        { "item": "goety:ectoplasm" }
      ],
      "result": { "id": "goety:soul_bolt_focus" }
    }
  )
})
// kubejsstudio custom: goety:focus/soul_light_focus
ServerEvents.generateData('after_mods', event => {
  event.json(
    'decursio_companion:recipe/focus/soul_light_focus',
    {
      "type": "goety:ritual",
      "ritual_type": "goety:craft",
      "activation_item": { "item": "goety:empty_focus" },
      "craftType": "magic",
      "soulCost": 1,
      "duration": 10,
      "ingredients": [
        { "tag": "c:rods/wooden" },
        { "tag": "c:rods/wooden" },
        { "tag": "c:rods/wooden" },
        { "tag": "c:rods/wooden" },
        { "tag": "minecraft:coals" },
        { "tag": "minecraft:coals" },
        { "tag": "minecraft:coals" },
        { "tag": "minecraft:coals" }
      ],
      "result": { "id": "goety:soul_light_focus" }
    }
  )
})
// kubejsstudio custom: goety:focus/sprightly_focus
ServerEvents.generateData('after_mods', event => {
  event.json(
    'decursio_companion:recipe/focus/sprightly_focus',
    {
      "type": "goety:ritual",
      "ritual_type": "goety:craft",
      "activation_item": { "item": "goety:electrocute_focus" },
      "craftType": "storm",
      "soulCost": 5,
      "duration": 20,
      "ingredients": [
        { "tag": "c:glass" },
        { "tag": "c:glass" },
        { "item": "goety:animation_core" },
        { "item": "goety:ectoplasm" },
        { "item": "goety:ectoplasm" },
        { "item": "goety:ectoplasm" },
        { "item": "goety:ectoplasm" },
        { "item": "goety:glow_light_focus" }
      ],
      "result": { "id": "goety:sprightly_focus" }
    }
  )
})
// kubejsstudio custom: goety:focus/steaming_focus
ServerEvents.generateData('after_mods', event => {
  event.json(
    'decursio_companion:recipe/focus/steaming_focus',
    {
      "type": "goety:ritual",
      "ritual_type": "goety:craft",
      "activation_item": { "item": "goety:water_jet_focus" },
      "craftType": "deep",
      "soulCost": 5,
      "duration": 20,
      "ingredients": [
        { "item": "goety:ectoplasm" },
        { "item": "goety:soul_bolt_focus" },
        { "item": "minecraft:lava_bucket" },
        { "item": "minecraft:water_bucket" }
      ],
      "result": { "id": "goety:steaming_focus" }
    }
  )
})
// kubejsstudio custom: goety:focus/surging_focus
ServerEvents.generateData('after_mods', event => {
  event.json(
    'decursio_companion:recipe/focus/surging_focus',
    {
      "type": "goety:ritual",
      "ritual_type": "goety:craft",
      "activation_item": { "item": "goety:electrocute_focus" },
      "craftType": "storm",
      "soulCost": 5,
      "duration": 20,
      "ingredients": [
        { "tag": "c:rods/blaze" },
        { "tag": "c:rods/blaze" },
        { "item": "goety:wind_core" },
        { "item": "minecraft:comparator" },
        { "item": "minecraft:comparator" },
        { "item": "minecraft:crossbow" },
        { "item": "minecraft:dispenser" },
        { "item": "minecraft:dispenser" }
      ],
      "result": { "id": "goety:surging_focus" }
    }
  )
})
// kubejsstudio custom: goety:focus/swarm_focus
ServerEvents.generateData('after_mods', event => {
  event.json(
    'decursio_companion:recipe/focus/swarm_focus',
    {
      "type": "goety:ritual",
      "ritual_type": "goety:craft",
      "activation_item": { "item": "goety:empty_focus" },
      "craftType": "overgrown",
      "soulCost": 1,
      "duration": 10,
      "ingredients": [
        { "item": "goety:corpse_blossom" },
        { "item": "goety:corpse_blossom" },
        { "item": "goety:corpse_blossom" },
        { "item": "goety:corpse_blossom" },
        { "item": "minecraft:rotten_flesh" },
        { "item": "minecraft:rotten_flesh" },
        { "item": "minecraft:rotten_flesh" },
        { "item": "minecraft:rotten_flesh" }
      ],
      "result": { "id": "goety:swarm_focus" }
    }
  )
})
// kubejsstudio custom: goety:focus/teeth_focus
ServerEvents.generateData('after_mods', event => {
  event.json(
    'decursio_companion:recipe/focus/teeth_focus',
    {
      "type": "goety:ritual",
      "ritual_type": "goety:craft",
      "activation_item": { "item": "goety:mystic_core" },
      "craftType": "magic",
      "soulCost": 1,
      "duration": 10,
      "ingredients": [
        { "item": "goety:magic_emerald" },
        { "item": "goety:magic_emerald" },
        { "item": "goety:magic_emerald" },
        { "item": "goety:savage_tooth" },
        { "item": "goety:savage_tooth" },
        { "item": "minecraft:bone_block" },
        { "item": "minecraft:bone_block" },
        { "item": "minecraft:bone_block" }
      ],
      "result": { "id": "goety:teeth_focus" }
    }
  )
})
// kubejsstudio custom: goety:focus/thunderbolt_focus
ServerEvents.generateData('after_mods', event => {
  event.json(
    'decursio_companion:recipe/focus/thunderbolt_focus',
    {
      "type": "goety:ritual",
      "ritual_type": "goety:craft",
      "activation_item": { "item": "goety:shocking_focus" },
      "craftType": "storm",
      "soulCost": 5,
      "duration": 20,
      "ingredients": [
        { "tag": "c:gems/diamond" },
        { "tag": "c:gems/diamond" },
        { "tag": "c:gems/diamond" },
        { "tag": "c:gems/diamond" },
        { "tag": "c:storage_blocks/redstone" },
        { "tag": "c:storage_blocks/redstone" },
        { "tag": "c:storage_blocks/redstone" },
        { "tag": "c:storage_blocks/redstone" }
      ],
      "result": { "id": "goety:thunderbolt_focus" }
    }
  )
})
// kubejsstudio custom: goety:focus/updraft_focus
ServerEvents.generateData('after_mods', event => {
  event.json(
    'decursio_companion:recipe/focus/updraft_focus',
    {
      "type": "goety:ritual",
      "ritual_type": "goety:craft",
      "activation_item": { "item": "goety:empty_focus" },
      "craftType": "sky",
      "soulCost": 1,
      "duration": 10,
      "ingredients": [
        { "tag": "c:gems/jade" },
        { "tag": "c:gems/jade" },
        { "tag": "c:gems/jade" },
        { "tag": "c:gems/jade" },
        { "item": "goety:savage_tooth" },
        { "item": "goety:savage_tooth" },
        { "item": "goety:savage_tooth" },
        { "item": "goety:savage_tooth" }
      ],
      "result": { "id": "goety:updraft_focus" }
    }
  )
})
// kubejsstudio custom: goety:focus/water_jet_focus
ServerEvents.generateData('after_mods', event => {
  event.json(
    'decursio_companion:recipe/focus/water_jet_focus',
    {
      "type": "goety:ritual",
      "ritual_type": "goety:craft",
      "activation_item": { "item": "goety:empty_focus" },
      "craftType": "deep",
      "soulCost": 1,
      "duration": 10,
      "ingredients": [
        { "item": "minecraft:magma_block" },
        { "item": "minecraft:magma_block" },
        { "item": "minecraft:soul_sand" },
        { "item": "minecraft:soul_sand" },
        { "item": "minecraft:water_bucket" },
        { "item": "minecraft:water_bucket" },
        { "item": "minecraft:water_bucket" },
        { "item": "minecraft:water_bucket" }
      ],
      "result": { "id": "goety:water_jet_focus" }
    }
  )
})
// kubejsstudio custom: goety:focus/water_whip_focus
ServerEvents.generateData('after_mods', event => {
  event.json(
    'decursio_companion:recipe/focus/water_whip_focus',
    {
      "type": "goety:ritual",
      "ritual_type": "goety:craft",
      "activation_item": { "item": "goety:empty_focus" },
      "craftType": "deep",
      "soulCost": 1,
      "duration": 10,
      "ingredients": [
        { "item": "minecraft:glow_ink_sac" },
        { "item": "minecraft:glow_ink_sac" },
        { "item": "minecraft:glow_ink_sac" },
        { "item": "minecraft:glow_ink_sac" },
        { "item": "minecraft:ink_sac" },
        { "item": "minecraft:ink_sac" },
        { "item": "minecraft:ink_sac" },
        { "item": "minecraft:ink_sac" }
      ],
      "result": { "id": "goety:water_whip_focus" }
    }
  )
})
// kubejsstudio custom: goety:focus/wind_blast_focus
ServerEvents.generateData('after_mods', event => {
  event.json(
    'decursio_companion:recipe/focus/wind_blast_focus',
    {
      "type": "goety:ritual",
      "ritual_type": "goety:craft",
      "activation_item": { "item": "goety:wind_core" },
      "craftType": "sky",
      "soulCost": 1,
      "duration": 10,
      "ingredients": [
        { "tag": "minecraft:wool" },
        { "tag": "minecraft:wool" },
        { "tag": "minecraft:wool" },
        { "tag": "minecraft:wool" }
      ],
      "result": { "id": "goety:wind_blast_focus" }
    }
  )
})
// kubejsstudio custom: decursio_companion:ritual/natures_compass
ServerEvents.generateData('after_mods', event => {
  event.json(
    'witchery:recipe/ritual/summon_spectral_pig',
    {
      "type": "witchery:ritual",
      "altar_power": 2000,
      "block_mapping": {
        "G": "witchery:golden_ritual_chalk",
        "S": "witchery:ritual_chalk"
      },
      "pattern": [
        "__SSS__",
        "_S___S_",
        "S_____S",
        "S__G__S",
        "S_____S",
        "_S___S_",
        "__SSS__"
      ],
      "ritual_events": [
        {
          "type": "witchery:consume_items",
          "items": [
            { "item": { "item": "witchery:rowan_sapling" } },
            { "item": { "item": "witchery:alder_sapling" } },
            { "item": { "item": "witchery:hawthorn_sapling" } },
            { "item": { "item": "witchery:biome_note" } },
            { "item": { "item": "minecraft:compass" } }
          ]
        },
        {
          "type": "witchery:summon_item",
          "delay": 40,
          "items": [
            {
              "count": 1,
              "id": "naturescompass:naturescompass"
            }
          ]
        },
      ]
    }
  )
})
// kubejsstudio custom: goety:cauldron/resilience_lotion
ServerEvents.generateData('after_mods', event => {
  event.json(
    'goety:recipe/cauldron/resilience_lotion',
    {
      "type": "goety:cauldron",
      "soulCost": 2000,
      "color": 3815994,
      "levelLeft": 1,
      "take_with": { "item": "minecraft:glass_bottle" },
      "ingredients": [
        { "item": "goety:henbane_flower" },
        { "item": "minecraft:heart_of_the_sea" },
        { "item": "minecraft:nautilus_shell" },
        { "tag": "c:gems/sapphire" },
        { "item": "minecraft:prismarine_shard" },
        { "item": "minecraft:kelp" },
        { "item": "witchery:brew_of_the_depths" }
      ],
      "result": { "id": "goety:resilience_lotion", "count": 1 },
      "neoforge:conditions": [
        {
          "type": "almostunified:conditional",
          "conditions_met": true,
          "original_conditions": [
            {
              "type": "neoforge:not",
              "value": { "type": "neoforge:mod_loaded", "modid": "goety_revelation" }
            }
          ]
        }
      ],
      "id": "goety:cauldron/resilience_lotion"
    }
  )
})
// kubejsstudio custom: goety:cauldron/aging_cream
ServerEvents.generateData('after_mods', event => {
  event.json(
    'goety:recipe/cauldron/aging_cream',
    {
      "type": "goety:cauldron",
      "soulCost": 2000,
      "color": 3815994,
      "levelLeft": 1,
      "take_with": { "item": "minecraft:glass_bottle" },
      "ingredients": [
        { "item": "goety:henbane_flower" },
        { "item": "embers:shifting_scales" },
        { "item": "minecraft:ancient_debris" },
        { "tag": "c:gems/peridot" },
        { "item": "goety:rotten_sapling" },
        { "item": "goety:snap_warts" },
        { "item": "witchery:soul_of_the_world" }
      ],
      "result": { "id": "goety:aging_cream", "count": 1 },
      "neoforge:conditions": [
        {
          "type": "almostunified:conditional",
          "conditions_met": true,
          "original_conditions": [
            {
              "type": "almostunified:conditional",
              "conditions_met": true,
              "original_conditions": [
                {
                  "type": "almostunified:conditional",
                  "conditions_met": true,
                  "original_conditions": [
                    {
                      "type": "neoforge:not",
                      "value": { "type": "neoforge:mod_loaded", "modid": "goety_revelation" }
                    }
                  ]
                }
              ]
            }
          ]
        }
      ],
      "id": "goety:cauldron/aging_cream"
    }
  )
})
// kubejsstudio custom: decursio_companion:cauldron/concord_paste
ServerEvents.generateData('after_mods', event => {
  event.json(
    'decursio_companion:recipe/cauldron/concord_paste',
    {
      "type": "goety:cauldron",
      "soulCost": 2000,
      "color": 3815994,
      "levelLeft": 1,
      "take_with": { "item": "minecraft:glass_bottle" },
      "ingredients": [
        { "item": "goety:henbane_flower" },
        { "item": "natures_spirit:chalk_powder" },
        { "item": "minecraft:quartz_block" },
        { "tag": "c:gems/moonstone" },
        { "tag": "c:ingots/tin" },
        { "item": "embers:isolated_materia" },
        { "item": "witchery:ghost_of_the_light" }
      ],
      "result": { "id": "goety:concord_paste", "count": 1 },
      "id": "decursio_companion:cauldron/concord_paste"
    }
  )
})
// kubejsstudio custom: decursio_companion:cauldron/ember_balm
ServerEvents.generateData('after_mods', event => {
  event.json(
    'decursio_companion:recipe/cauldron/ember_balm',
    {
      "type": "goety:cauldron",
      "soulCost": 2000,
      "color": 3815994,
      "levelLeft": 1,
      "take_with": { "item": "minecraft:glass_bottle" },
      "ingredients": [
        { "item": "goety:henbane_flower" },
        { "item": "embers:ember_crystal_cluster" },
        { "item": "minecraft:redstone_block" },
        { "tag": "c:gems/ruby" },
        { "item": "minecraft:nether_brick" },
        { "item": "minecraft:blaze_powder" },
        { "item": "witchery:infernal_animus" }
      ],
      "result": { "id": "goety:ember_balm", "count": 1 },
      "id": "decursio_companion:cauldron/ember_balm"
    }
  )
})
// kubejsstudio custom: decursio_companion:cauldron/ashen_unguent
ServerEvents.generateData('after_mods', event => {
  event.json(
    'decursio_companion:recipe/cauldron/ashen_unguent',
    {
      "type": "goety:cauldron",
      "soulCost": 2000,
      "color": 3815994,
      "levelLeft": 1,
      "take_with": { "item": "minecraft:glass_bottle" },
      "ingredients": [
        { "item": "goety:henbane_flower" },
        { "item": "embers:ashen_fabric" },
        { "item": "goety:shade_stone" },
        { "tag": "c:gems/onyx" },
        { "item": "goety:dark_ingot" },
        { "item": "minecraft:wither_rose" },
        { "item": "witchery:happenstance_oil" }
      ],
      "result": { "id": "goety:ashen_unguent", "count": 1 },
      "id": "decursio_companion:cauldron/ashen_unguent"
    }
  )
})
// kubejsstudio custom: decursio_companion:boring/undergarden/ember_shard
ServerEvents.generateData('after_mods', event => {
  event.json(
    'decursio_companion:recipe/boring/undergarden/ember_shard',
    {
      "type": "embers:boring",
      "dimensions": ["undergarden:undergarden"],
      "max_height": -57,
      "output": { "id": "embers:ember_shard" },
      "required_block": { "amount": 3, "block_tag": "embers:world_bottom" },
      "weight": 70
    }
  )
})
// kubejsstudio custom: decursio_companion:boring/undergarden/ember_crystal
ServerEvents.generateData('after_mods', event => {
  event.json(
    'decursio_companion:recipe/boring/undergarden/ember_crystal',
    {
      "type": "embers:boring",
      "dimensions": ["undergarden:undergarden"],
      "max_height": -57,
      "output": { "id": "embers:ember_crystal" },
      "required_block": { "amount": 3, "block_tag": "embers:world_bottom" },
      "weight": 20
    }
  )
})
// kubejsstudio custom: decursio_companion:boring/undergarden/ember_grit
ServerEvents.generateData('after_mods', event => {
  event.json(
    'decursio_companion:recipe/boring/undergarden/ember_grit',
    {
      "type": "embers:boring",
      "dimensions": ["undergarden:undergarden"],
      "max_height": -57,
      "output": { "id": "embers:ember_grit" },
      "required_block": { "amount": 3, "block_tag": "embers:world_bottom" },
      "weight": 10
    }
  )
})
// kubejsstudio custom: embers:boring/nether/ember_crystal
ServerEvents.generateData('after_mods', event => {
  event.json(
    'embers:recipe/boring/nether/ember_crystal',
    {
      "type": "embers:boring",
      "dimensions": ["minecraft:the_nether"],
      "max_height": 10,
      "output": { "id": "embers:ember_crystal" },
      "required_block": { "amount": 3, "block_tag": "embers:world_bottom" },
      "weight": 40
    }
  )
})
// kubejsstudio custom: embers:boring/ember_shard
ServerEvents.generateData('after_mods', event => {
  event.json(
    'embers:recipe/boring/ember_shard',
    {
      "type": "embers:boring",
      "dimensions": ["minecraft:overworld"],
      "max_height": 128,
      "output": { "id": "embers:ember_shard" },
      "required_block": { "amount": 3, "block_tag": "embers:world_bottom" },
      "weight": 60
    }
  )
})
// kubejsstudio custom: immersiveengineering:crafting/blastbrick
ServerEvents.generateData('after_mods', event => {
  event.json(
    'immersiveengineering:recipe/crafting/blastbrick',
    {
      "type": "minecraft:crafting_shaped",
      "category": "misc",
      "pattern": ["#A#", "ABA", "#A#"],
      "key": {
        "#": { "tag": "botanypots:soil/soul_sand" },
        "A": { "tag": "c:bricks" },
        "B": { "item": "minecraft:magma_block" }
      },
      "result": { "id": "immersiveengineering:blastbrick", "count": 3 }
    }
  )
})
// kubejsstudio custom: techreborn:grinder/sphalerite_dust
ServerEvents.generateData('after_mods', event => {
  event.json(
    'techreborn:recipe/grinder/sphalerite_dust',
    {
      "type": "techreborn:grinder",
      "ingredients": [{ "tag": "c:ores/zinc" }],
      "outputs": [{ "count": 2, "id": "techreborn:sphalerite_dust" }],
      "power": 2,
      "time": 220
    }
  )
})
// kubejsstudio custom: techreborn:industrial_grinder/sphalerite_dust_from_sphalerite_ore_with_sodium_persulfate
ServerEvents.generateData('after_mods', event => {
  event.json(
    'techreborn:recipe/industrial_grinder/sphalerite_dust_from_sphalerite_ore_with_sodium_persulfate',
    {
      "type": "techreborn:industrial_grinder",
      "fluid": {
        "amount": { "value": 1000 },
        "fluid": "techreborn:sodium_persulfate"
      },
      "ingredients": [{ "tag": "c:ores/zinc" }],
      "outputs": [
        { "count": 5, "id": "techreborn:sphalerite_dust" },
        { "count": 3, "id": "emendatusenigmatica:zinc_dust" },
        { "count": 1, "id": "techreborn:yellow_garnet_dust" }
      ],
      "power": 64,
      "time": 100
    }
  )
})
// kubejsstudio custom: techreborn:industrial_grinder/sphalerite_dust_from_sphalerite_ore_with_water
ServerEvents.generateData('after_mods', event => {
  event.json(
    'techreborn:recipe/industrial_grinder/sphalerite_dust_from_sphalerite_ore_with_water',
    {
      "type": "techreborn:industrial_grinder",
      "fluid": { "amount": { "value": 1000 }, "fluid": "minecraft:water" },
      "ingredients": [{ "tag": "c:ores/zinc" }],
      "outputs": [
        { "count": 5, "id": "techreborn:sphalerite_dust" },
        { "count": 1, "id": "emendatusenigmatica:zinc_dust" },
        { "count": 1, "id": "techreborn:yellow_garnet_small_dust" }
      ],
      "power": 64,
      "time": 100
    }
  )
})
// kubejsstudio custom: emendatusenigmatica:block/from_dust/sulfur
ServerEvents.recipes(event => {
  event.shaped(
    'emendatusenigmatica:sulfur_block',
    ['###', '###', '###'],
    { '#': 'emendatusenigmatica:sulfur_dust' }
  ).id('emendatusenigmatica:block/from_dust/sulfur')
})
// kubejsstudio custom: emendatusenigmatica:dust/from_block/sulfur
ServerEvents.recipes(event => {
  event.shapeless(
    Item.of('emendatusenigmatica:sulfur_dust', 9),
    ['emendatusenigmatica:sulfur_block']
  ).id('emendatusenigmatica:dust/from_block/sulfur')
})
// kubejsstudio custom: kubejsstudio:bulk/type_railcraft_coking_25279558
ServerEvents.recipes(event => {
  event.remove({ type: 'railcraft:coking' })
})
// kubejsstudio custom: kubejsstudio:bulk/type_railcraft_blasting_628304ff
ServerEvents.recipes(event => {
  event.remove({ type: 'railcraft:blasting' })
})
// kubejsstudio custom: railcraft:steel_shears
ServerEvents.generateData('after_mods', event => {
  event.json(
    'railcraft:recipe/steel_shears',
    {
      "type": "minecraft:crafting_shaped",
      "category": "misc",
      "pattern": [" # ", "A #", "AA "],
      "key": {
        "A": { "item": "emendatusenigmatica:steel_ingot" },
        "#": { "tag": "c:plates/steel" }
      },
      "result": { "id": "railcraft:steel_shears", "count": 1 }
    }
  )
})
// ============================================================================
// Immersive Engineering Crusher recipes ported from Railcraft Rock Crusher
// (Only recipes missing from IE Crusher)
// ============================================================================

// --- Group 1: Ores, Gems, Dusts & Core Materials ---

// kubejsstudio custom: decursio_companion:ie_crusher/firestone_ore
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_crusher/firestone_ore', {
    type: 'immersiveengineering:crusher',
    energy: 6000,
    input: [
      { item: 'railcraft:firestone_ore' },
      { tag: 'c:ores/firestone' }
    ],
    result: { id: 'railcraft:raw_firestone' }
  })
})

// kubejsstudio custom: decursio_companion:ie_crusher/ore_saltpeter
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_crusher/ore_saltpeter', {
    type: 'immersiveengineering:crusher',
    energy: 6000,
    input: { tag: 'c:ores/saltpeter' },
    result: { basePredicate: { tag: 'c:dusts/saltpeter' }, count: 3 },
    secondaries: [
      { chance: 0.85, output: { tag: 'c:dusts/saltpeter' } },
      { chance: 0.35, output: { tag: 'c:dusts/saltpeter' } }
    ]
  })
})

// kubejsstudio custom: decursio_companion:ie_crusher/obsidian
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_crusher/obsidian', {
    type: 'immersiveengineering:crusher',
    energy: 6000,
    input: { item: 'minecraft:obsidian' },
    result: { id: 'railcraft:crushed_obsidian' },
    secondaries: [
      { chance: 0.25, output: { tag: 'c:dusts/obsidian' } }
    ]
  })
})

// kubejsstudio custom: decursio_companion:ie_crusher/crushed_obsidian
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_crusher/crushed_obsidian', {
    type: 'immersiveengineering:crusher',
    energy: 3200,
    input: { item: 'railcraft:crushed_obsidian' },
    result: { tag: 'c:dusts/obsidian' },
    secondaries: [
      { chance: 0.25, output: { tag: 'c:dusts/obsidian' } }
    ]
  })
})

// kubejsstudio custom: decursio_companion:ie_crusher/ender_pearl
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_crusher/ender_pearl', {
    type: 'immersiveengineering:crusher',
    energy: 2400,
    input: { item: 'minecraft:ender_pearl' },
    result: { tag: 'c:dusts/ender_pearl' }
  })
})

// kubejsstudio custom: decursio_companion:ie_crusher/gem_diamond
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_crusher/gem_diamond', {
    type: 'immersiveengineering:crusher',
    energy: 3200,
    input: { tag: 'c:gems/diamond' },
    result: { tag: 'c:dusts/diamond' }
  })
})

// kubejsstudio custom: decursio_companion:ie_crusher/gem_emerald
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_crusher/gem_emerald', {
    type: 'immersiveengineering:crusher',
    energy: 3200,
    input: { tag: 'c:gems/emerald' },
    result: { tag: 'c:dusts/emerald' }
  })
})

// kubejsstudio custom: decursio_companion:ie_crusher/gem_quartz
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_crusher/gem_quartz', {
    type: 'immersiveengineering:crusher',
    energy: 2400,
    input: { tag: 'c:gems/quartz' },
    result: { tag: 'c:dusts/quartz' }
  })
})

// kubejsstudio custom: decursio_companion:ie_crusher/ingot_netherite
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_crusher/ingot_netherite', {
    type: 'immersiveengineering:crusher',
    energy: 6000,
    input: { tag: 'c:ingots/netherite' },
    result: { tag: 'c:dusts/netherite' }
  })
})

// --- Group 2: Vanilla Blocks, Ice & Uncrafting ---

// kubejsstudio custom: decursio_companion:ie_crusher/ice
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_crusher/ice', {
    type: 'immersiveengineering:crusher',
    energy: 1600,
    input: { item: 'minecraft:ice' },
    result: { id: 'minecraft:snow_block' },
    secondaries: [
      { chance: 0.25, output: { id: 'minecraft:snowball' } }
    ]
  })
})

// kubejsstudio custom: decursio_companion:ie_crusher/redstone_lamp
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_crusher/redstone_lamp', {
    type: 'immersiveengineering:crusher',
    energy: 3200,
    input: { item: 'minecraft:redstone_lamp' },
    result: { id: 'minecraft:glowstone_dust', count: 3 },
    secondaries: [
      { chance: 0.75, output: { id: 'minecraft:glowstone_dust' } },
      { chance: 1.0, output: { id: 'minecraft:redstone', count: 3 } },
      { chance: 0.75, output: { id: 'minecraft:redstone' } }
    ]
  })
})

// kubejsstudio custom: decursio_companion:ie_crusher/bricks
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_crusher/bricks', {
    type: 'immersiveengineering:crusher',
    energy: 3200,
    input: { item: 'minecraft:bricks' },
    result: { id: 'minecraft:brick', count: 3 },
    secondaries: [
      { chance: 0.5, output: { id: 'minecraft:brick' } }
    ]
  })
})

// kubejsstudio custom: decursio_companion:ie_crusher/brick_slab
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_crusher/brick_slab', {
    type: 'immersiveengineering:crusher',
    energy: 1600,
    input: { item: 'minecraft:brick_slab' },
    result: { id: 'minecraft:brick' },
    secondaries: [
      { chance: 0.75, output: { id: 'minecraft:brick' } }
    ]
  })
})

// kubejsstudio custom: decursio_companion:ie_crusher/brick_stairs
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_crusher/brick_stairs', {
    type: 'immersiveengineering:crusher',
    energy: 3200,
    input: { item: 'minecraft:brick_stairs' },
    result: { id: 'minecraft:brick', count: 4 },
    secondaries: [
      { chance: 0.5, output: { id: 'minecraft:brick' } },
      { chance: 0.5, output: { id: 'minecraft:brick' } }
    ]
  })
})

// kubejsstudio custom: decursio_companion:ie_crusher/nether_brick_fence
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_crusher/nether_brick_fence', {
    type: 'immersiveengineering:crusher',
    energy: 1600,
    input: { item: 'minecraft:nether_brick_fence' },
    result: { id: 'minecraft:nether_brick' }
  })
})

// kubejsstudio custom: decursio_companion:ie_crusher/nether_brick_stairs
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_crusher/nether_brick_stairs', {
    type: 'immersiveengineering:crusher',
    energy: 1600,
    input: { item: 'minecraft:nether_brick_stairs' },
    result: { id: 'minecraft:nether_brick' }
  })
})

// kubejsstudio custom: decursio_companion:ie_crusher/stone_bricks
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_crusher/stone_bricks', {
    type: 'immersiveengineering:crusher',
    energy: 3200,
    input: { tag: 'minecraft:stone_bricks' },
    result: { id: 'minecraft:cobblestone' }
  })
})

// kubejsstudio custom: decursio_companion:ie_crusher/stone_brick_stairs
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_crusher/stone_brick_stairs', {
    type: 'immersiveengineering:crusher',
    energy: 3200,
    input: { item: 'minecraft:stone_brick_stairs' },
    result: { id: 'minecraft:cobblestone' }
  })
})

// kubejsstudio custom: decursio_companion:ie_crusher/cobblestone_stairs
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_crusher/cobblestone_stairs', {
    type: 'immersiveengineering:crusher',
    energy: 3200,
    input: { item: 'minecraft:cobblestone_stairs' },
    result: { id: 'minecraft:gravel' }
  })
})

// kubejsstudio custom: decursio_companion:ie_crusher/sandstone_slab
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_crusher/sandstone_slab', {
    type: 'immersiveengineering:crusher',
    energy: 1600,
    input: { item: 'minecraft:sandstone_slab' },
    result: { id: 'minecraft:sand' }
  })
})

// --- Group 3: Railcraft Stone & Machine/Battery Recycling ---

// kubejsstudio custom: decursio_companion:ie_crusher/abyssal_stone
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_crusher/abyssal_stone', {
    type: 'immersiveengineering:crusher',
    energy: 3200,
    input: [
      { item: 'railcraft:abyssal_stone' },
      { item: 'railcraft:polished_abyssal_stone' },
      { item: 'railcraft:chiseled_abyssal_stone' },
      { item: 'railcraft:etched_abyssal_stone' },
      { item: 'railcraft:abyssal_bricks' },
      { item: 'railcraft:abyssal_paver' }
    ],
    result: { id: 'railcraft:abyssal_cobblestone' }
  })
})

// kubejsstudio custom: decursio_companion:ie_crusher/abyssal_stairs
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_crusher/abyssal_stairs', {
    type: 'immersiveengineering:crusher',
    energy: 2400,
    input: [
      { item: 'railcraft:abyssal_brick_stairs' },
      { item: 'railcraft:abyssal_paver_stairs' }
    ],
    result: { id: 'railcraft:abyssal_cobblestone' }
  })
})

// kubejsstudio custom: decursio_companion:ie_crusher/quarried_stone
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_crusher/quarried_stone', {
    type: 'immersiveengineering:crusher',
    energy: 3200,
    input: [
      { item: 'railcraft:quarried_stone' },
      { item: 'railcraft:polished_quarried_stone' },
      { item: 'railcraft:chiseled_quarried_stone' },
      { item: 'railcraft:etched_quarried_stone' },
      { item: 'railcraft:quarried_bricks' },
      { item: 'railcraft:quarried_paver' }
    ],
    result: { id: 'railcraft:quarried_cobblestone' }
  })
})

// kubejsstudio custom: decursio_companion:ie_crusher/quarried_stairs
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_crusher/quarried_stairs', {
    type: 'immersiveengineering:crusher',
    energy: 2400,
    input: [
      { item: 'railcraft:quarried_brick_stairs' },
      { item: 'railcraft:quarried_paver_stairs' }
    ],
    result: { id: 'railcraft:quarried_cobblestone' }
  })
})

// kubejsstudio custom: decursio_companion:ie_crusher/world_spike
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_crusher/world_spike', {
    type: 'immersiveengineering:crusher',
    energy: 6000,
    input: [
      { item: 'railcraft:personal_world_spike' },
      { item: 'railcraft:world_spike' }
    ],
    result: { id: 'railcraft:crushed_obsidian' },
    secondaries: [
      { chance: 0.25, output: { tag: 'c:dusts/obsidian' } },
      { chance: 1.0, output: { id: 'minecraft:gold_nugget', count: 16 } },
      { chance: 0.5, output: { id: 'minecraft:emerald' } }
    ]
  })
})

// kubejsstudio custom: decursio_companion:ie_crusher/zinc_battery_empty
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_crusher/zinc_battery_empty', {
    type: 'immersiveengineering:crusher',
    energy: 4800,
    input: [
      { item: 'railcraft:zinc_silver_battery_empty' },
      { item: 'railcraft:zinc_carbon_battery_empty' }
    ],
    result: { id: 'railcraft:charge_terminal', count: 2 },
    secondaries: [
      { chance: 1.0, output: { id: 'railcraft:charge_spool_medium' } },
      { chance: 1.0, output: { basePredicate: { tag: 'c:slag' }, count: 4 } },
      { chance: 0.5, output: { basePredicate: { tag: 'c:slag' }, count: 2 } }
    ]
  })
})
// kubejsstudio custom: kubejsstudio:bulk/type_railcraft_crushing_29e50d5c
ServerEvents.recipes(event => {
  event.remove({ type: 'railcraft:crushing' })
})
// kubejsstudio custom: immersiveengineering:crusher/coke_block
ServerEvents.generateData('after_mods', event => {
  event.json(
    'immersiveengineering:recipe/crusher/coke_block',
    {
      "type": "immersiveengineering:crusher",
      "energy": 4800,
      "input": { "tag": "c:storage_blocks/coke" },
      "result": { "basePredicate": { "tag": "c:dusts/coal_coke" }, "count": 9 }
    }
  )
})
// kubejsstudio custom: oritech:compat/immersiveengineering/arcalloying/biosteel
ServerEvents.generateData('after_mods', event => {
  event.json(
    'oritech:recipe/compat/immersiveengineering/arcalloying/biosteel',
    {
      "neoforge:conditions": [
        {
          "type": "almostunified:conditional",
          "conditions_met": true,
          "original_conditions": [
            {
              "type": "neoforge:mod_loaded",
              "modid": "immersiveengineering"
            }
          ]
        }
      ],
      "type": "immersiveengineering:arc_furnace",
      "additives": [{ "item": "oritech:raw_biopolymer" }],
      "energy": 51200,
      "input": { "tag": "c:ingots/iron" },
      "results": [{ "item": "emendatusenigmatica:biosteel_ingot" }],
      "time": 100
    }
  )
})
// kubejsstudio custom: decursio_companion:wire_copper
ServerEvents.recipes(event => {
  event.shaped(
    'immersiveengineering:wire_copper',
    ['###', ' A '],
    {
      '#': '#c:plates/copper',
      'A': 'immersiveengineering:wirecutter'
    }
  ).id('decursio_companion:wire_copper').damageIngredient('immersiveengineering:wirecutter')
})
// kubejsstudio custom: decursio_companion:wire_lead
ServerEvents.recipes(event => {
  event.shaped(
    'immersiveengineering:wire_lead',
    ['###', ' A '],
    {
      '#': '#c:plates/lead',
      'A': 'immersiveengineering:wirecutter'
    }
  ).id('decursio_companion:wire_lead').damageIngredient('immersiveengineering:wirecutter')
})
// kubejsstudio custom: decursio_companion:wire_steel
ServerEvents.recipes(event => {
  event.shaped(
    'immersiveengineering:wire_steel',
    ['###', ' A '],
    {
      '#': '#c:plates/steel',
      'A': 'immersiveengineering:wirecutter'
    }
  ).id('decursio_companion:wire_steel').damageIngredient('immersiveengineering:wirecutter')
})
// kubejsstudio custom: decursio_companion:wire_electrum
ServerEvents.recipes(event => {
  event.shaped(
    'immersiveengineering:wire_electrum',
    ['###', ' A '],
    {
      '#': '#c:plates/electrum',
      'A': 'immersiveengineering:wirecutter'
    }
  ).id('decursio_companion:wire_electrum').damageIngredient('immersiveengineering:wirecutter')
})
// kubejsstudio custom: decursio_ccompanion:wire_aluminum
ServerEvents.recipes(event => {
  event.shaped(
    'immersiveengineering:wire_aluminum',
    ['###', ' A '],
    {
      '#': '#c:plates/aluminum',
      'A': 'immersiveengineering:wirecutter'
    }
  ).id('decursio_ccompanion:wire_aluminum').damageIngredient('immersiveengineering:wirecutter')
})
// kubejsstudio custom: railcraft:rolling/copper_plate
ServerEvents.generateData('after_mods', event => {
  event.json(
    'railcraft:recipe/rolling/copper_plate',
    {
      "type": "railcraft:rolling",
      "key": { "a": { "tag": "c:ingots/copper" } },
      "pattern": ["aa"],
      "result": { "count": 1, "id": "emendatusenigmatica:copper_plate" }
    }
  )
})
// kubejsstudio custom: railcraft:rolling/brass_plate
ServerEvents.generateData('after_mods', event => {
  event.json(
    'railcraft:recipe/rolling/brass_plate',
    {
      "type": "railcraft:rolling",
      "key": { "a": { "tag": "c:ingots/brass" } },
      "pattern": ["aa"],
      "result": { "count": 1, "id": "emendatusenigmatica:brass_plate" }
    }
  )
})
// kubejsstudio custom: railcraft:rolling/bronze_plate
ServerEvents.generateData('after_mods', event => {
  event.json(
    'railcraft:recipe/rolling/bronze_plate',
    {
      "type": "railcraft:rolling",
      "key": { "a": { "tag": "c:ingots/bronze" } },
      "pattern": ["aa"],
      "result": { "count": 1, "id": "emendatusenigmatica:bronze_plate" }
    }
  )
})
// kubejsstudio custom: railcraft:rolling/gold_plate
ServerEvents.generateData('after_mods', event => {
  event.json(
    'railcraft:recipe/rolling/gold_plate',
    {
      "type": "railcraft:rolling",
      "key": { "a": { "tag": "c:ingots/gold" } },
      "pattern": ["aa"],
      "result": { "count": 1, "id": "emendatusenigmatica:gold_plate" }
    }
  )
})
// kubejsstudio custom: railcraft:rolling/invar_plate
ServerEvents.generateData('after_mods', event => {
  event.json(
    'railcraft:recipe/rolling/invar_plate',
    {
      "type": "railcraft:rolling",
      "key": { "a": { "tag": "c:ingots/invar" } },
      "pattern": ["aa"],
      "result": { "count": 1, "id": "emendatusenigmatica:invar_plate" }
    }
  )
})
// kubejsstudio custom: railcraft:rolling/iron_plate
ServerEvents.generateData('after_mods', event => {
  event.json(
    'railcraft:recipe/rolling/iron_plate',
    {
      "type": "railcraft:rolling",
      "key": { "a": { "tag": "c:ingots/iron" } },
      "pattern": ["aa"],
      "result": { "count": 1, "id": "emendatusenigmatica:iron_plate" }
    }
  )
})
// kubejsstudio custom: railcraft:rolling/lead_plate
ServerEvents.generateData('after_mods', event => {
  event.json(
    'railcraft:recipe/rolling/lead_plate',
    {
      "type": "railcraft:rolling",
      "key": { "a": { "tag": "c:ingots/lead" } },
      "pattern": ["aa"],
      "result": { "count": 1, "id": "emendatusenigmatica:lead_plate" }
    }
  )
})
// kubejsstudio custom: railcraft:rolling/nickel_plate
ServerEvents.generateData('after_mods', event => {
  event.json(
    'railcraft:recipe/rolling/nickel_plate',
    {
      "type": "railcraft:rolling",
      "key": { "a": { "tag": "c:ingots/nickel" } },
      "pattern": ["aa"],
      "result": { "count": 1, "id": "emendatusenigmatica:nickel_plate" }
    }
  )
})
// kubejsstudio custom: railcraft:rolling/silver_plate
ServerEvents.generateData('after_mods', event => {
  event.json(
    'railcraft:recipe/rolling/silver_plate',
    {
      "type": "railcraft:rolling",
      "key": { "a": { "tag": "c:ingots/silver" } },
      "pattern": ["aa"],
      "result": { "count": 1, "id": "emendatusenigmatica:silver_plate" }
    }
  )
})
// kubejsstudio custom: railcraft:rolling/steel_plate
ServerEvents.generateData('after_mods', event => {
  event.json(
    'railcraft:recipe/rolling/steel_plate',
    {
      "type": "railcraft:rolling",
      "key": { "a": { "tag": "c:ingots/steel" } },
      "pattern": ["aa"],
      "result": { "count": 1, "id": "emendatusenigmatica:steel_plate" }
    }
  )
})
// kubejsstudio custom: railcraft:rolling/tin_plate
ServerEvents.generateData('after_mods', event => {
  event.json(
    'railcraft:recipe/rolling/tin_plate',
    {
      "type": "railcraft:rolling",
      "key": { "a": { "tag": "c:ingots/tin" } },
      "pattern": ["aa"],
      "result": { "count": 1, "id": "emendatusenigmatica:tin_plate" }
    }
  )
})
// kubejsstudio custom: railcraft:rolling/zinc_plate
ServerEvents.generateData('after_mods', event => {
  event.json(
    'railcraft:recipe/rolling/zinc_plate',
    {
      "type": "railcraft:rolling",
      "key": { "a": { "tag": "c:ingots/zinc" } },
      "pattern": ["aa"],
      "result": { "count": 1, "id": "emendatusenigmatica:zinc_plate" }
    }
  )
})
// kubejsstudio custom: embers:stamping/plates/brass
ServerEvents.generateData('after_mods', event => {
  event.json(
    'embers:recipe/stamping/plates/brass',
    {
      "type": "embers:stamping",
      "neoforge:conditions": [
        {
          "type": "almostunified:conditional",
          "conditions_met": true,
          "original_conditions": [
            {
              "type": "neoforge:not",
              "value": { "type": "neoforge:tag_empty", "tag": "c:plates/brass" }
            }
          ]
        }
      ],
      "fluid": { "amount": 180, "tag": "c:molten_brass" },
      "output": { "item": "emendatusenigmatica:brass_plate" },
      "stamp": { "item": "embers:plate_stamp" }
    }
  )
})
// kubejsstudio custom: embers:stamping/plates/bronze
ServerEvents.generateData('after_mods', event => {
  event.json(
    'embers:recipe/stamping/plates/bronze',
    {
      "type": "embers:stamping",
      "neoforge:conditions": [
        {
          "type": "almostunified:conditional",
          "conditions_met": true,
          "original_conditions": [
            {
              "type": "neoforge:not",
              "value": { "type": "neoforge:tag_empty", "tag": "c:plates/bronze" }
            }
          ]
        }
      ],
      "fluid": { "amount": 180, "tag": "c:molten_bronze" },
      "output": { "item": "emendatusenigmatica:bronze_plate" },
      "stamp": { "item": "embers:plate_stamp" }
    }
  )
})
// kubejsstudio custom: embers:stamping/plates/constantan
ServerEvents.generateData('after_mods', event => {
  event.json(
    'embers:recipe/stamping/plates/constantan',
    {
      "type": "embers:stamping",
      "neoforge:conditions": [
        {
          "type": "almostunified:conditional",
          "conditions_met": true,
          "original_conditions": [
            {
              "type": "neoforge:not",
              "value": { "type": "neoforge:tag_empty", "tag": "c:plates/constantan" }
            }
          ]
        }
      ],
      "fluid": { "amount": 180, "tag": "c:molten_constantan" },
      "output": { "item": "emendatusenigmatica:constantan_plate" },
      "stamp": { "item": "embers:plate_stamp" }
    }
  )
})
// kubejsstudio custom: embers:stamping/plates/copper
ServerEvents.generateData('after_mods', event => {
  event.json(
    'embers:recipe/stamping/plates/copper',
    {
      "type": "embers:stamping",
      "neoforge:conditions": [
        {
          "type": "almostunified:conditional",
          "conditions_met": true,
          "original_conditions": [
            {
              "type": "neoforge:not",
              "value": { "type": "neoforge:tag_empty", "tag": "c:plates/copper" }
            }
          ]
        }
      ],
      "fluid": { "amount": 180, "tag": "c:molten_copper" },
      "output": { "item": "emendatusenigmatica:copper_plate" },
      "stamp": { "item": "embers:plate_stamp" }
    }
  )
})
// kubejsstudio custom: embers:stamping/plates/dawnstone
ServerEvents.generateData('after_mods', event => {
  event.json(
    'embers:recipe/stamping/plates/dawnstone',
    {
      "type": "embers:stamping",
      "neoforge:conditions": [
        {
          "type": "almostunified:conditional",
          "conditions_met": true,
          "original_conditions": [
            {
              "type": "neoforge:not",
              "value": { "type": "neoforge:tag_empty", "tag": "c:plates/dawnstone" }
            }
          ]
        }
      ],
      "fluid": { "amount": 180, "tag": "c:molten_dawnstone" },
      "output": { "item": "emendatusenigmatica:dawnstone_plate" },
      "stamp": { "item": "embers:plate_stamp" }
    }
  )
})
// kubejsstudio custom: embers:stamping/plates/electrum
ServerEvents.generateData('after_mods', event => {
  event.json(
    'embers:recipe/stamping/plates/electrum',
    {
      "type": "embers:stamping",
      "neoforge:conditions": [
        {
          "type": "almostunified:conditional",
          "conditions_met": true,
          "original_conditions": [
            {
              "type": "neoforge:not",
              "value": { "type": "neoforge:tag_empty", "tag": "c:plates/electrum" }
            }
          ]
        }
      ],
      "fluid": { "amount": 180, "tag": "c:molten_electrum" },
      "output": { "item": "emendatusenigmatica:electrum_plate" },
      "stamp": { "item": "embers:plate_stamp" }
    }
  )
})
// kubejsstudio custom: embers:stamping/plates/gold
ServerEvents.generateData('after_mods', event => {
  event.json(
    'embers:recipe/stamping/plates/gold',
    {
      "type": "embers:stamping",
      "neoforge:conditions": [
        {
          "type": "almostunified:conditional",
          "conditions_met": true,
          "original_conditions": [
            {
              "type": "neoforge:not",
              "value": { "type": "neoforge:tag_empty", "tag": "c:plates/gold" }
            }
          ]
        }
      ],
      "fluid": { "amount": 180, "tag": "c:molten_gold" },
      "output": { "item": "emendatusenigmatica:gold_plate" },
      "stamp": { "item": "embers:plate_stamp" }
    }
  )
})
// kubejsstudio custom: embers:stamping/plates/invar
ServerEvents.generateData('after_mods', event => {
  event.json(
    'embers:recipe/stamping/plates/invar',
    {
      "type": "embers:stamping",
      "neoforge:conditions": [
        {
          "type": "almostunified:conditional",
          "conditions_met": true,
          "original_conditions": [
            {
              "type": "neoforge:not",
              "value": { "type": "neoforge:tag_empty", "tag": "c:plates/invar" }
            }
          ]
        }
      ],
      "fluid": { "amount": 180, "tag": "c:molten_invar" },
      "output": { "item": "emendatusenigmatica:invar_plate" },
      "stamp": { "item": "embers:plate_stamp" }
    }
  )
})
// kubejsstudio custom: embers:stamping/plates/iron
ServerEvents.generateData('after_mods', event => {
  event.json(
    'embers:recipe/stamping/plates/iron',
    {
      "type": "embers:stamping",
      "neoforge:conditions": [
        {
          "type": "almostunified:conditional",
          "conditions_met": true,
          "original_conditions": [
            {
              "type": "neoforge:not",
              "value": { "type": "neoforge:tag_empty", "tag": "c:plates/iron" }
            }
          ]
        }
      ],
      "fluid": { "amount": 180, "tag": "c:molten_iron" },
      "output": { "item": "emendatusenigmatica:iron_plate" },
      "stamp": { "item": "embers:plate_stamp" }
    }
  )
})
// kubejsstudio custom: embers:stamping/plates/lead
ServerEvents.generateData('after_mods', event => {
  event.json(
    'embers:recipe/stamping/plates/lead',
    {
      "type": "embers:stamping",
      "neoforge:conditions": [
        {
          "type": "almostunified:conditional",
          "conditions_met": true,
          "original_conditions": [
            {
              "type": "neoforge:not",
              "value": { "type": "neoforge:tag_empty", "tag": "c:plates/lead" }
            }
          ]
        }
      ],
      "fluid": { "amount": 180, "tag": "c:molten_lead" },
      "output": { "item": "emendatusenigmatica:lead_plate" },
      "stamp": { "item": "embers:plate_stamp" }
    }
  )
})
// kubejsstudio custom: embers:stamping/plates/nickel
ServerEvents.generateData('after_mods', event => {
  event.json(
    'embers:recipe/stamping/plates/nickel',
    {
      "type": "embers:stamping",
      "neoforge:conditions": [
        {
          "type": "almostunified:conditional",
          "conditions_met": true,
          "original_conditions": [
            {
              "type": "neoforge:not",
              "value": { "type": "neoforge:tag_empty", "tag": "c:plates/nickel" }
            }
          ]
        }
      ],
      "fluid": { "amount": 180, "tag": "c:molten_nickel" },
      "output": { "item": "emendatusenigmatica:nickel_plate" },
      "stamp": { "item": "embers:plate_stamp" }
    }
  )
})
// kubejsstudio custom: embers:stamping/plates/platinum
ServerEvents.generateData('after_mods', event => {
  event.json(
    'embers:recipe/stamping/plates/platinum',
    {
      "type": "embers:stamping",
      "neoforge:conditions": [
        {
          "type": "almostunified:conditional",
          "conditions_met": true,
          "original_conditions": [
            {
              "type": "neoforge:not",
              "value": { "type": "neoforge:tag_empty", "tag": "c:plates/platinum" }
            }
          ]
        }
      ],
      "fluid": { "amount": 180, "tag": "c:molten_platinum" },
      "output": { "item": "emendatusenigmatica:platinum_plate" },
      "stamp": { "item": "embers:plate_stamp" }
    }
  )
})
// kubejsstudio custom: embers:stamping/plates/silver
ServerEvents.generateData('after_mods', event => {
  event.json(
    'embers:recipe/stamping/plates/silver',
    {
      "type": "embers:stamping",
      "neoforge:conditions": [
        {
          "type": "almostunified:conditional",
          "conditions_met": true,
          "original_conditions": [
            {
              "type": "neoforge:not",
              "value": { "type": "neoforge:tag_empty", "tag": "c:plates/silver" }
            }
          ]
        }
      ],
      "fluid": { "amount": 180, "tag": "c:molten_silver" },
      "output": { "item": "emendatusenigmatica:silver_plate" },
      "stamp": { "item": "embers:plate_stamp" }
    }
  )
})
// kubejsstudio custom: embers:stamping/plates/tin
ServerEvents.generateData('after_mods', event => {
  event.json(
    'embers:recipe/stamping/plates/tin',
    {
      "type": "embers:stamping",
      "neoforge:conditions": [
        {
          "type": "almostunified:conditional",
          "conditions_met": true,
          "original_conditions": [
            {
              "type": "neoforge:not",
              "value": { "type": "neoforge:tag_empty", "tag": "c:plates/tin" }
            }
          ]
        }
      ],
      "fluid": { "amount": 180, "tag": "c:molten_tin" },
      "output": { "item": "emendatusenigmatica:tin_plate" },
      "stamp": { "item": "embers:plate_stamp" }
    }
  )
})
// kubejsstudio custom: embers:stamping/plates/zinc
ServerEvents.generateData('after_mods', event => {
  event.json(
    'embers:recipe/stamping/plates/zinc',
    {
      "type": "embers:stamping",
      "neoforge:conditions": [
        {
          "type": "almostunified:conditional",
          "conditions_met": true,
          "original_conditions": [
            {
              "type": "neoforge:not",
              "value": { "type": "neoforge:tag_empty", "tag": "c:plates/zinc" }
            }
          ]
        }
      ],
      "fluid": { "amount": 180, "tag": "c:molten_zinc" },
      "output": { "item": "emendatusenigmatica:zinc_plate" },
      "stamp": { "item": "embers:plate_stamp" }
    }
  )
})
// kubejsstudio custom: decursio_companion:rolling/sheetmetal_copper
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/rolling/sheetmetal_copper', {
    type: 'railcraft:rolling',
    pattern: [' a ', 'a a', ' a '],
    key: { a: { tag: 'c:plates/copper' } },
    result: { id: 'immersiveengineering:sheetmetal_copper', count: 4 }
  })
})
// kubejsstudio custom: decursio_companion:rolling/sheetmetal_aluminum
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/rolling/sheetmetal_aluminum', {
    type: 'railcraft:rolling',
    pattern: [' a ', 'a a', ' a '],
    key: { a: { tag: 'c:plates/aluminum' } },
    result: { id: 'immersiveengineering:sheetmetal_aluminum', count: 4 }
  })
})
// kubejsstudio custom: decursio_companion:rolling/sheetmetal_lead
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/rolling/sheetmetal_lead', {
    type: 'railcraft:rolling',
    pattern: [' a ', 'a a', ' a '],
    key: { a: { tag: 'c:plates/lead' } },
    result: { id: 'immersiveengineering:sheetmetal_lead', count: 4 }
  })
})
// kubejsstudio custom: decursio_companion:rolling/sheetmetal_silver
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/rolling/sheetmetal_silver', {
    type: 'railcraft:rolling',
    pattern: [' a ', 'a a', ' a '],
    key: { a: { tag: 'c:plates/silver' } },
    result: { id: 'immersiveengineering:sheetmetal_silver', count: 4 }
  })
})
// kubejsstudio custom: decursio_companion:rolling/sheetmetal_uranium
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/rolling/sheetmetal_uranium', {
    type: 'railcraft:rolling',
    pattern: [' a ', 'a a', ' a '],
    key: { a: { tag: 'c:plates/uranium' } },
    result: { id: 'immersiveengineering:sheetmetal_uranium', count: 4 }
  })
})
// kubejsstudio custom: decursio_companion:rolling/sheetmetal_constantan
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/rolling/sheetmetal_constantan', {
    type: 'railcraft:rolling',
    pattern: [' a ', 'a a', ' a '],
    key: { a: { tag: 'c:plates/constantan' } },
    result: { id: 'immersiveengineering:sheetmetal_constantan', count: 4 }
  })
})
// kubejsstudio custom: decursio_companion:rolling/sheetmetal_electrum
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/rolling/sheetmetal_electrum', {
    type: 'railcraft:rolling',
    pattern: [' a ', 'a a', ' a '],
    key: { a: { tag: 'c:plates/electrum' } },
    result: { id: 'immersiveengineering:sheetmetal_electrum', count: 4 }
  })
})
// kubejsstudio custom: decursio_companion:rolling/sheetmetal_steel
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/rolling/sheetmetal_steel', {
    type: 'railcraft:rolling',
    pattern: [' a ', 'a a', ' a '],
    key: { a: { tag: 'c:plates/steel' } },
    result: { id: 'immersiveengineering:sheetmetal_steel', count: 4 }
  })
})
// kubejsstudio custom: decursio_companion:rolling/sheetmetal_iron
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/rolling/sheetmetal_iron', {
    type: 'railcraft:rolling',
    pattern: [' a ', 'a a', ' a '],
    key: { a: { tag: 'c:plates/iron' } },
    result: { id: 'immersiveengineering:sheetmetal_iron', count: 4 }
  })
})
// kubejsstudio custom: decursio_companion:rolling/sheetmetal_gold
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/rolling/sheetmetal_gold', {
    type: 'railcraft:rolling',
    pattern: [' a ', 'a a', ' a '],
    key: { a: { tag: 'c:plates/gold' } },
    result: { id: 'immersiveengineering:sheetmetal_gold', count: 4 }
  })
})
// kubejsstudio custom: decursio_companion:arcfurnace/refined_iron_from_silicone
ServerEvents.generateData('after_mods', event => {
  event.json(
    'decursio_companion:recipe/arcfurnace/refined_iron_from_silicone',
    {
      "type": "immersiveengineering:arc_furnace",
      "additives": [
        { "tag": "decursio_companion:flux_sources" },
        { "tag": "c:dusts/saltpeter" },
        { "tag": "c:silicon" }
      ],
      "energy": 204800,
      "input": { "tag": "c:ingots/steel" },
      "results": [
        {
          "basePredicate": { "item": "emendatusenigmatica:refined_iron_ingot" },
          "count": 1
        }
      ],
      "time": 400
    }
  )
})
// kubejsstudio custom: decursio_companion:arcfurnace/refined_iron_from_aluminum
ServerEvents.generateData('after_mods', event => {
  event.json(
    'decursio_companion:recipe/arcfurnace/refined_iron_from_aluminum',
    {
      "type": "immersiveengineering:arc_furnace",
      "additives": [
        { "tag": "decursio_companion:flux_sources" },
        { "tag": "c:dusts/saltpeter" },
        { "tag": "c:dusts/aluminum" }
      ],
      "energy": 204800,
      "input": { "tag": "c:ingots/steel" },
      "results": [
        {
          "basePredicate": { "item": "emendatusenigmatica:refined_iron_ingot" },
          "count": 3
        }
      ],
      "time": 200
    }
  )
})
// kubejsstudio custom: decursio_companion:grinder/limestone_dust
ServerEvents.generateData('after_mods', event => {
  event.json(
    'decursio_companion:recipe/grinder/limestone_dust',
    {
      "type": "techreborn:grinder",
      "ingredients": [{ "tag": "techreborn:limestone_dust_material" }],
      "outputs": [{ "count": 1, "id": "techreborn:limestone_dust" }],
      "power": 2,
      "time": 400
    }
  )
})
// kubejsstudio custom: decursio_companion:sag_milling/limestone_dust
ServerEvents.generateData('after_mods', event => {
  event.json(
    'decursio_companion:recipe/sag_milling/limestone_dust',
    {
      "type": "enderio:sag_milling",
      "bonus": "chance_only",
      "energy": 2400,
      "input": { "tag": "techreborn:limestone_dust_material" },
      "outputs": [
        { "item": { "count": 1, "id": "techreborn:limestone_dust" } },
        {
          "chance": 0.1,
          "item": { "count": 1, "id": "techreborn:limestone_dust" }
        }
      ]
    }
  )
})
// kubejsstudio custom: decursiocompanion:ie_crusher/limestone_dust
ServerEvents.generateData('after_mods', event => {
  event.json(
    'decursiocompanion:recipe/ie_crusher/limestone_dust',
    {
      "type": "immersiveengineering:crusher",
      "energy": 2400,
      "input": { "tag": "techreborn:limestone_dust_material" },
      "result": { "item": "techreborn:limestone_dust" }
    }
  )
})
// kubejsstudio custom: embers:stamping/gears/brass
ServerEvents.generateData('after_mods', event => {
  event.json(
    'embers:recipe/stamping/gears/brass',
    {
      "type": "embers:stamping",
      "neoforge:conditions": [
        {
          "type": "almostunified:conditional",
          "conditions_met": true,
          "original_conditions": [
            {
              "type": "neoforge:not",
              "value": { "type": "neoforge:tag_empty", "tag": "c:gears/brass" }
            }
          ]
        }
      ],
      "fluid": { "amount": 360, "tag": "c:molten_brass" },
      "output": { "item": "emendatusenigmatica:brass_gear" },
      "stamp": { "item": "embers:gear_stamp" }
    }
  )
})
// kubejsstudio custom: embers:stamping/gears/bronze
ServerEvents.generateData('after_mods', event => {
  event.json(
    'embers:recipe/stamping/gears/bronze',
    {
      "type": "embers:stamping",
      "neoforge:conditions": [
        {
          "type": "almostunified:conditional",
          "conditions_met": true,
          "original_conditions": [
            {
              "type": "neoforge:not",
              "value": { "type": "neoforge:tag_empty", "tag": "c:gears/bronze" }
            }
          ]
        }
      ],
      "fluid": { "amount": 360, "tag": "c:molten_bronze" },
      "output": { "item": "emendatusenigmatica:bronze_gear" },
      "stamp": { "item": "embers:gear_stamp" }
    }
  )
})
// kubejsstudio custom: embers:stamping/gears/copper
ServerEvents.generateData('after_mods', event => {
  event.json(
    'embers:recipe/stamping/gears/copper',
    {
      "type": "embers:stamping",
      "neoforge:conditions": [
        {
          "type": "almostunified:conditional",
          "conditions_met": true,
          "original_conditions": [
            {
              "type": "neoforge:not",
              "value": { "type": "neoforge:tag_empty", "tag": "c:gears/copper" }
            }
          ]
        }
      ],
      "fluid": { "amount": 360, "tag": "c:molten_copper" },
      "output": { "item": "emendatusenigmatica:copper_gear" },
      "stamp": { "item": "embers:gear_stamp" }
    }
  )
})
// kubejsstudio custom: embers:stamping/gears/gold
ServerEvents.generateData('after_mods', event => {
  event.json(
    'embers:recipe/stamping/gears/gold',
    {
      "type": "embers:stamping",
      "neoforge:conditions": [
        {
          "type": "almostunified:conditional",
          "conditions_met": true,
          "original_conditions": [
            {
              "type": "neoforge:not",
              "value": { "type": "neoforge:tag_empty", "tag": "c:gears/gold" }
            }
          ]
        }
      ],
      "fluid": { "amount": 360, "tag": "c:molten_gold" },
      "output": { "item": "emendatusenigmatica:gold_gear" },
      "stamp": { "item": "embers:gear_stamp" }
    }
  )
})
// kubejsstudio custom: embers:stamping/gears/invar
ServerEvents.generateData('after_mods', event => {
  event.json(
    'embers:recipe/stamping/gears/invar',
    {
      "type": "embers:stamping",
      "neoforge:conditions": [
        {
          "type": "almostunified:conditional",
          "conditions_met": true,
          "original_conditions": [
            {
              "type": "neoforge:not",
              "value": { "type": "neoforge:tag_empty", "tag": "c:gears/invar" }
            }
          ]
        }
      ],
      "fluid": { "amount": 360, "tag": "c:molten_invar" },
      "output": { "item": "emendatusenigmatica:invar_gear" },
      "stamp": { "item": "embers:gear_stamp" }
    }
  )
})
// kubejsstudio custom: embers:stamping/gears/iron
ServerEvents.generateData('after_mods', event => {
  event.json(
    'embers:recipe/stamping/gears/iron',
    {
      "type": "embers:stamping",
      "neoforge:conditions": [
        {
          "type": "almostunified:conditional",
          "conditions_met": true,
          "original_conditions": [
            {
              "type": "neoforge:not",
              "value": { "type": "neoforge:tag_empty", "tag": "c:gears/iron" }
            }
          ]
        }
      ],
      "fluid": { "amount": 360, "tag": "c:molten_iron" },
      "output": { "item": "emendatusenigmatica:iron_gear" },
      "stamp": { "item": "embers:gear_stamp" }
    }
  )
})
// kubejsstudio custom: embers:stamping/gears/lead
ServerEvents.generateData('after_mods', event => {
  event.json(
    'embers:recipe/stamping/gears/lead',
    {
      "type": "embers:stamping",
      "neoforge:conditions": [
        {
          "type": "almostunified:conditional",
          "conditions_met": true,
          "original_conditions": [
            {
              "type": "neoforge:not",
              "value": { "type": "neoforge:tag_empty", "tag": "c:gears/lead" }
            }
          ]
        }
      ],
      "fluid": { "amount": 360, "tag": "c:molten_lead" },
      "output": { "item": "emendatusenigmatica:lead_gear" },
      "stamp": { "item": "embers:gear_stamp" }
    }
  )
})
// kubejsstudio custom: embers:stamping/gears/nickel
ServerEvents.generateData('after_mods', event => {
  event.json(
    'embers:recipe/stamping/gears/nickel',
    {
      "type": "embers:stamping",
      "neoforge:conditions": [
        {
          "type": "almostunified:conditional",
          "conditions_met": true,
          "original_conditions": [
            {
              "type": "neoforge:not",
              "value": { "type": "neoforge:tag_empty", "tag": "c:gears/nickel" }
            }
          ]
        }
      ],
      "fluid": { "amount": 360, "tag": "c:molten_nickel" },
      "output": { "item": "emendatusenigmatica:nickel_gear" },
      "stamp": { "item": "embers:gear_stamp" }
    }
  )
})
// kubejsstudio custom: embers:stamping/gears/silver
ServerEvents.generateData('after_mods', event => {
  event.json(
    'embers:recipe/stamping/gears/silver',
    {
      "type": "embers:stamping",
      "neoforge:conditions": [
        {
          "type": "almostunified:conditional",
          "conditions_met": true,
          "original_conditions": [
            {
              "type": "neoforge:not",
              "value": { "type": "neoforge:tag_empty", "tag": "c:gears/silver" }
            }
          ]
        }
      ],
      "fluid": { "amount": 360, "tag": "c:molten_silver" },
      "output": { "item": "emendatusenigmatica:silver_gear" },
      "stamp": { "item": "embers:gear_stamp" }
    }
  )
})
// kubejsstudio custom: embers:stamping/gears/tin
ServerEvents.generateData('after_mods', event => {
  event.json(
    'embers:recipe/stamping/gears/tin',
    {
      "type": "embers:stamping",
      "neoforge:conditions": [
        {
          "type": "almostunified:conditional",
          "conditions_met": true,
          "original_conditions": [
            {
              "type": "neoforge:not",
              "value": { "type": "neoforge:tag_empty", "tag": "c:gears/tin" }
            }
          ]
        }
      ],
      "fluid": { "amount": 360, "tag": "c:molten_tin" },
      "output": { "item": "emendatusenigmatica:tin_gear" },
      "stamp": { "item": "embers:gear_stamp" }
    }
  )
})
// kubejsstudio custom: embers:stamping/gears/zinc
ServerEvents.generateData('after_mods', event => {
  event.json(
    'embers:recipe/stamping/gears/zinc',
    {
      "type": "embers:stamping",
      "neoforge:conditions": [
        {
          "type": "almostunified:conditional",
          "conditions_met": true,
          "original_conditions": [
            {
              "type": "neoforge:not",
              "value": { "type": "neoforge:tag_empty", "tag": "c:gears/zinc" }
            }
          ]
        }
      ],
      "fluid": { "amount": 360, "tag": "c:molten_zinc" },
      "output": { "item": "railcraft:zinc_gear" },
      "stamp": { "item": "embers:gear_stamp" }
    }
  )
})
// kubejsstudio custom: immersiveengineering:metalpress/gear_aluminum
ServerEvents.generateData('after_mods', event => {
  event.json(
    'immersiveengineering:recipe/metalpress/gear_aluminum',
    {
      "neoforge:conditions": [
        {
          "type": "almostunified:conditional",
          "conditions_met": true,
          "original_conditions": [
            {
              "type": "neoforge:not",
              "value": { "type": "neoforge:tag_empty", "tag": "c:gears/aluminum" }
            }
          ]
        }
      ],
      "type": "immersiveengineering:metal_press",
      "energy": 2400,
      "input": { "basePredicate": { "tag": "c:ingots/aluminum" }, "count": 3 },
      "mold": "immersiveengineering:mold_gear",
      "result": { "item": "emendatusenigmatica:aluminum_gear" }
    }
  )
})
// kubejsstudio custom: immersiveengineering:metalpress/gear_brass
ServerEvents.generateData('after_mods', event => {
  event.json(
    'immersiveengineering:recipe/metalpress/gear_brass',
    {
      "neoforge:conditions": [
        {
          "type": "almostunified:conditional",
          "conditions_met": true,
          "original_conditions": [
            {
              "type": "neoforge:not",
              "value": { "type": "neoforge:tag_empty", "tag": "c:ingots/brass" }
            },
            {
              "type": "neoforge:not",
              "value": { "type": "neoforge:tag_empty", "tag": "c:gears/brass" }
            }
          ]
        }
      ],
      "type": "immersiveengineering:metal_press",
      "energy": 2400,
      "input": { "basePredicate": { "tag": "c:ingots/brass" }, "count": 3 },
      "mold": "immersiveengineering:mold_gear",
      "result": { "item": "emendatusenigmatica:brass_gear" }
    }
  )
})
// kubejsstudio custom: immersiveengineering:metalpress/gear_bronze
ServerEvents.generateData('after_mods', event => {
  event.json(
    'immersiveengineering:recipe/metalpress/gear_bronze',
    {
      "neoforge:conditions": [
        {
          "type": "almostunified:conditional",
          "conditions_met": true,
          "original_conditions": [
            {
              "type": "neoforge:not",
              "value": { "type": "neoforge:tag_empty", "tag": "c:ingots/bronze" }
            },
            {
              "type": "neoforge:not",
              "value": { "type": "neoforge:tag_empty", "tag": "c:gears/bronze" }
            }
          ]
        }
      ],
      "type": "immersiveengineering:metal_press",
      "energy": 2400,
      "input": { "basePredicate": { "tag": "c:ingots/bronze" }, "count": 3 },
      "mold": "immersiveengineering:mold_gear",
      "result": { "item": "emendatusenigmatica:bronze_gear" }
    }
  )
})
// kubejsstudio custom: immersiveengineering:metalpress/gear_copper
ServerEvents.generateData('after_mods', event => {
  event.json(
    'immersiveengineering:recipe/metalpress/gear_copper',
    {
      "neoforge:conditions": [
        {
          "type": "almostunified:conditional",
          "conditions_met": true,
          "original_conditions": [
            {
              "type": "neoforge:not",
              "value": { "type": "neoforge:tag_empty", "tag": "c:gears/copper" }
            }
          ]
        }
      ],
      "type": "immersiveengineering:metal_press",
      "energy": 2400,
      "input": { "basePredicate": { "tag": "c:ingots/copper" }, "count": 3 },
      "mold": "immersiveengineering:mold_gear",
      "result": { "item": "emendatusenigmatica:copper_gear" }
    }
  )
})
// kubejsstudio custom: immersiveengineering:metalpress/gear_gold
ServerEvents.generateData('after_mods', event => {
  event.json(
    'immersiveengineering:recipe/metalpress/gear_gold',
    {
      "neoforge:conditions": [
        {
          "type": "almostunified:conditional",
          "conditions_met": true,
          "original_conditions": [
            {
              "type": "neoforge:not",
              "value": { "type": "neoforge:tag_empty", "tag": "c:gears/gold" }
            }
          ]
        }
      ],
      "type": "immersiveengineering:metal_press",
      "energy": 2400,
      "input": { "basePredicate": { "tag": "c:ingots/gold" }, "count": 3 },
      "mold": "immersiveengineering:mold_gear",
      "result": { "item": "emendatusenigmatica:gold_gear" }
    }
  )
})
// kubejsstudio custom: immersiveengineering:metalpress/gear_invar
ServerEvents.generateData('after_mods', event => {
  event.json(
    'immersiveengineering:recipe/metalpress/gear_invar',
    {
      "neoforge:conditions": [
        {
          "type": "almostunified:conditional",
          "conditions_met": true,
          "original_conditions": [
            {
              "type": "neoforge:not",
              "value": { "type": "neoforge:tag_empty", "tag": "c:ingots/invar" }
            },
            {
              "type": "neoforge:not",
              "value": { "type": "neoforge:tag_empty", "tag": "c:gears/invar" }
            }
          ]
        }
      ],
      "type": "immersiveengineering:metal_press",
      "energy": 2400,
      "input": { "basePredicate": { "tag": "c:ingots/invar" }, "count": 3 },
      "mold": "immersiveengineering:mold_gear",
      "result": { "item": "emendatusenigmatica:invar_gear" }
    }
  )
})
// kubejsstudio custom: immersiveengineering:metalpress/gear_iron
ServerEvents.generateData('after_mods', event => {
  event.json(
    'immersiveengineering:recipe/metalpress/gear_iron',
    {
      "neoforge:conditions": [
        {
          "type": "almostunified:conditional",
          "conditions_met": true,
          "original_conditions": [
            {
              "type": "neoforge:not",
              "value": { "type": "neoforge:tag_empty", "tag": "c:gears/iron" }
            }
          ]
        }
      ],
      "type": "immersiveengineering:metal_press",
      "energy": 2400,
      "input": { "basePredicate": { "tag": "c:ingots/iron" }, "count": 3 },
      "mold": "immersiveengineering:mold_gear",
      "result": { "item": "emendatusenigmatica:iron_gear" }
    }
  )
})
// kubejsstudio custom: immersiveengineering:metalpress/gear_lead
ServerEvents.generateData('after_mods', event => {
  event.json(
    'immersiveengineering:recipe/metalpress/gear_lead',
    {
      "neoforge:conditions": [
        {
          "type": "almostunified:conditional",
          "conditions_met": true,
          "original_conditions": [
            {
              "type": "neoforge:not",
              "value": { "type": "neoforge:tag_empty", "tag": "c:gears/lead" }
            }
          ]
        }
      ],
      "type": "immersiveengineering:metal_press",
      "energy": 2400,
      "input": { "basePredicate": { "tag": "c:ingots/lead" }, "count": 3 },
      "mold": "immersiveengineering:mold_gear",
      "result": { "item": "emendatusenigmatica:lead_gear" }
    }
  )
})
// kubejsstudio custom: immersiveengineering:metalpress/gear_nickel
ServerEvents.generateData('after_mods', event => {
  event.json(
    'immersiveengineering:recipe/metalpress/gear_nickel',
    {
      "neoforge:conditions": [
        {
          "type": "almostunified:conditional",
          "conditions_met": true,
          "original_conditions": [
            {
              "type": "neoforge:not",
              "value": { "type": "neoforge:tag_empty", "tag": "c:gears/nickel" }
            }
          ]
        }
      ],
      "type": "immersiveengineering:metal_press",
      "energy": 2400,
      "input": { "basePredicate": { "tag": "c:ingots/nickel" }, "count": 3 },
      "mold": "immersiveengineering:mold_gear",
      "result": { "item": "emendatusenigmatica:nickel_gear" }
    }
  )
})
// kubejsstudio custom: immersiveengineering:metalpress/gear_osmium
ServerEvents.generateData('after_mods', event => {
  event.json(
    'immersiveengineering:recipe/metalpress/gear_osmium',
    {
      "neoforge:conditions": [
        {
          "type": "almostunified:conditional",
          "conditions_met": true,
          "original_conditions": [
            {
              "type": "neoforge:not",
              "value": { "type": "neoforge:tag_empty", "tag": "c:ingots/osmium" }
            },
            {
              "type": "neoforge:not",
              "value": { "type": "neoforge:tag_empty", "tag": "c:gears/osmium" }
            }
          ]
        }
      ],
      "type": "immersiveengineering:metal_press",
      "energy": 2400,
      "input": { "basePredicate": { "tag": "c:ingots/osmium" }, "count": 3 },
      "mold": "immersiveengineering:mold_gear",
      "result": { "item": "emendatusenigmatica:osmium_gear" }
    }
  )
})
// kubejsstudio custom: immersiveengineering:metalpress/gear_silver
ServerEvents.generateData('after_mods', event => {
  event.json(
    'immersiveengineering:recipe/metalpress/gear_silver',
    {
      "neoforge:conditions": [
        {
          "type": "almostunified:conditional",
          "conditions_met": true,
          "original_conditions": [
            {
              "type": "neoforge:not",
              "value": { "type": "neoforge:tag_empty", "tag": "c:gears/silver" }
            }
          ]
        }
      ],
      "type": "immersiveengineering:metal_press",
      "energy": 2400,
      "input": { "basePredicate": { "tag": "c:ingots/silver" }, "count": 3 },
      "mold": "immersiveengineering:mold_gear",
      "result": { "item": "emendatusenigmatica:silver_gear" }
    }
  )
})
// kubejsstudio custom: immersiveengineering:metalpress/gear_steel
ServerEvents.generateData('after_mods', event => {
  event.json(
    'immersiveengineering:recipe/metalpress/gear_steel',
    {
      "neoforge:conditions": [
        {
          "type": "almostunified:conditional",
          "conditions_met": true,
          "original_conditions": [
            {
              "type": "neoforge:not",
              "value": { "type": "neoforge:tag_empty", "tag": "c:gears/steel" }
            }
          ]
        }
      ],
      "type": "immersiveengineering:metal_press",
      "energy": 2400,
      "input": { "basePredicate": { "tag": "c:ingots/steel" }, "count": 3 },
      "mold": "immersiveengineering:mold_gear",
      "result": { "item": "emendatusenigmatica:steel_gear" }
    }
  )
})
// kubejsstudio custom: immersiveengineering:metalpress/gear_tin
ServerEvents.generateData('after_mods', event => {
  event.json(
    'immersiveengineering:recipe/metalpress/gear_tin',
    {
      "neoforge:conditions": [
        {
          "type": "almostunified:conditional",
          "conditions_met": true,
          "original_conditions": [
            {
              "type": "neoforge:not",
              "value": { "type": "neoforge:tag_empty", "tag": "c:ingots/tin" }
            },
            {
              "type": "neoforge:not",
              "value": { "type": "neoforge:tag_empty", "tag": "c:gears/tin" }
            }
          ]
        }
      ],
      "type": "immersiveengineering:metal_press",
      "energy": 2400,
      "input": { "basePredicate": { "tag": "c:ingots/tin" }, "count": 3 },
      "mold": "immersiveengineering:mold_gear",
      "result": { "item": "emendatusenigmatica:tin_gear" }
    }
  )
})
// kubejsstudio custom: immersiveengineering:metalpress/gear_zinc
ServerEvents.generateData('after_mods', event => {
  event.json(
    'immersiveengineering:recipe/metalpress/gear_zinc',
    {
      "neoforge:conditions": [
        {
          "type": "almostunified:conditional",
          "conditions_met": true,
          "original_conditions": [
            {
              "type": "neoforge:not",
              "value": { "type": "neoforge:tag_empty", "tag": "c:ingots/zinc" }
            },
            {
              "type": "neoforge:not",
              "value": { "type": "neoforge:tag_empty", "tag": "c:gears/zinc" }
            }
          ]
        }
      ],
      "type": "immersiveengineering:metal_press",
      "energy": 2400,
      "input": { "basePredicate": { "tag": "c:ingots/zinc" }, "count": 3 },
      "mold": "immersiveengineering:mold_gear",
      "result": { "item": "railcraft:zinc_gear" }
    }
  )
})
// kubejsstudio custom: thaumaturge:infusion/eldritch_eye
ServerEvents.generateData('after_mods', event => {
  event.json(
    'thaumaturge:recipe/infusion/eldritch_eye',
    {
      "type": "thaumaturge:infusion",
      "aspects": [
        { "amount": 64, "aspect": "thaumaturge:alienis" },
        { "amount": 16, "aspect": "thaumaturge:vacuos" },
        { "amount": 16, "aspect": "thaumaturge:tenebrae" },
        { "amount": 16, "aspect": "thaumaturge:motus" }
      ],
      "catalyst": { "item": "minecraft:ender_eye" },
      "components": [
        { "item": "thaumaturge:void_seed" },
        { "item": "embers:eldritch_insignia" },
        { "tag": "c:ingots/gold" },
        { "item": "embers:eldritch_insignia" }
      ],
      "instability": 5,
      "research": { "entry": "thaumaturge:oculus" },
      "result": { "count": 1, "id": "thaumaturge:eldritch_eye" }
    }
  )
})
// kubejsstudio custom: immersiveengineering:crafting/workbench
ServerEvents.generateData('after_mods', event => {
  event.json(
    'immersiveengineering:recipe/crafting/workbench',
    {
      "type": "minecraft:crafting_shaped",
      "category": "misc",
      "pattern": ["#AA", "B C"],
      "key": {
        "#": { "tag": "c:ingots/brass" },
        "A": { "tag": "immersiveengineering:treated_wood_slab" },
        "B": { "item": "immersiveengineering:craftingtable" },
        "C": { "item": "immersiveengineering:treated_fence" }
      },
      "result": { "id": "immersiveengineering:workbench", "count": 1 }
    }
  )
})
// kubejsstudio custom: thaumaturge:crucible/everfull_urn
ServerEvents.generateData('after_mods', event => {
  event.json(
    'thaumaturge:recipe/crucible/everfull_urn',
    {
      "type": "thaumaturge:crucible",
      "aspects": [
        { "amount": 30, "aspect": "thaumaturge:aqua" },
        { "amount": 10, "aspect": "thaumaturge:fabrico" },
        { "amount": 10, "aspect": "thaumaturge:terra" }
      ],
      "catalyst": { "item": "railcraft:water_tank_siding" },
      "research": { "entry": "thaumaturge:everfull_urn" },
      "result": { "count": 1, "id": "thaumaturge:everfull_urn" }
    }
  )
})
// kubejsstudio custom: decursio_companion:orange_wool_from_crafting
ServerEvents.generateData('after_mods', event => {
  event.json(
    'decursio_companion:recipe/orange_wool_from_crafting',
    {
      "type": "minecraft:crafting_shaped",
      "pattern": ["#"],
      "key": {
        "#": {
          "type": "neoforge:components",
          "items": "firstworks:raw_fleece",
          "components": { "firstworks:fleece_color": "orange" }
        }
      },
      "result": { "id": "minecraft:orange_wool", "count": 1 }
    }
  )
})
// kubejsstudio custom: decursio_companion:magenta_wool_from_crafting
ServerEvents.generateData('after_mods', event => {
  event.json(
    'decursio_companion:recipe/magenta_wool_from_crafting',
    {
      "type": "minecraft:crafting_shaped",
      "pattern": ["#"],
      "key": {
        "#": {
          "type": "neoforge:components",
          "items": "firstworks:raw_fleece",
          "components": { "firstworks:fleece_color": "magenta" }
        }
      },
      "result": { "id": "minecraft:magenta_wool", "count": 1 }
    }
  )
})
// kubejsstudio custom: decursio_companion:light_blue_wool_from_crafting
ServerEvents.generateData('after_mods', event => {
  event.json(
    'decursio_companion:recipe/light_blue_wool_from_crafting',
    {
      "type": "minecraft:crafting_shaped",
      "pattern": ["#"],
      "key": {
        "#": {
          "type": "neoforge:components",
          "items": "firstworks:raw_fleece",
          "components": { "firstworks:fleece_color": "light_blue" }
        }
      },
      "result": { "id": "minecraft:light_blue_wool", "count": 1 }
    }
  )
})
// kubejsstudio custom: decursio_companion:yellow_wool_from_crafting
ServerEvents.generateData('after_mods', event => {
  event.json(
    'decursio_companion:recipe/yellow_wool_from_crafting',
    {
      "type": "minecraft:crafting_shaped",
      "pattern": ["#"],
      "key": {
        "#": {
          "type": "neoforge:components",
          "items": "firstworks:raw_fleece",
          "components": { "firstworks:fleece_color": "yellow" }
        }
      },
      "result": { "id": "minecraft:yellow_wool", "count": 1 }
    }
  )
})
// kubejsstudio custom: decursio_companion:lime_wool_from_crafting
ServerEvents.generateData('after_mods', event => {
  event.json(
    'decursio_companion:recipe/lime_wool_from_crafting',
    {
      "type": "minecraft:crafting_shaped",
      "pattern": ["#"],
      "key": {
        "#": {
          "type": "neoforge:components",
          "items": "firstworks:raw_fleece",
          "components": { "firstworks:fleece_color": "lime" }
        }
      },
      "result": { "id": "minecraft:lime_wool", "count": 1 }
    }
  )
})
// kubejsstudio custom: decursio_companion:pink_wool_from_crafting
ServerEvents.generateData('after_mods', event => {
  event.json(
    'decursio_companion:recipe/pink_wool_from_crafting',
    {
      "type": "minecraft:crafting_shaped",
      "pattern": ["#"],
      "key": {
        "#": {
          "type": "neoforge:components",
          "items": "firstworks:raw_fleece",
          "components": { "firstworks:fleece_color": "pink" }
        }
      },
      "result": { "id": "minecraft:pink_wool", "count": 1 }
    }
  )
})
// kubejsstudio custom: decursio_companion:gray_wool_from_crafting
ServerEvents.generateData('after_mods', event => {
  event.json(
    'decursio_companion:recipe/gray_wool_from_crafting',
    {
      "type": "minecraft:crafting_shaped",
      "pattern": ["#"],
      "key": {
        "#": {
          "type": "neoforge:components",
          "items": "firstworks:raw_fleece",
          "components": { "firstworks:fleece_color": "gray" }
        }
      },
      "result": { "id": "minecraft:gray_wool", "count": 1 }
    }
  )
})
// kubejsstudio custom: decursio_companion:light_gray_wool_from_crafting
ServerEvents.generateData('after_mods', event => {
  event.json(
    'decursio_companion:recipe/light_gray_wool_from_crafting',
    {
      "type": "minecraft:crafting_shaped",
      "pattern": ["#"],
      "key": {
        "#": {
          "type": "neoforge:components",
          "items": "firstworks:raw_fleece",
          "components": { "firstworks:fleece_color": "light_gray" }
        }
      },
      "result": { "id": "minecraft:light_gray_wool", "count": 1 }
    }
  )
})
// kubejsstudio custom: decursio_companion:cyan_wool_from_crafting
ServerEvents.generateData('after_mods', event => {
  event.json(
    'decursio_companion:recipe/cyan_wool_from_crafting',
    {
      "type": "minecraft:crafting_shaped",
      "pattern": ["#"],
      "key": {
        "#": {
          "type": "neoforge:components",
          "items": "firstworks:raw_fleece",
          "components": { "firstworks:fleece_color": "cyan" }
        }
      },
      "result": { "id": "minecraft:cyan_wool", "count": 1 }
    }
  )
})
// kubejsstudio custom: kubejsstudio:purple_wool_from_crafting
ServerEvents.generateData('after_mods', event => {
  event.json(
    'kubejsstudio:recipe/purple_wool_from_crafting',
    {
      "type": "minecraft:crafting_shaped",
      "pattern": ["#"],
      "key": {
        "#": {
          "type": "neoforge:components",
          "items": "firstworks:raw_fleece",
          "components": { "firstworks:fleece_color": "purple" }
        }
      },
      "result": { "id": "minecraft:purple_wool", "count": 1 }
    }
  )
})
// kubejsstudio custom: decursio_companion:blue_wool_from_crafting
ServerEvents.generateData('after_mods', event => {
  event.json(
    'decursio_companion:recipe/blue_wool_from_crafting',
    {
      "type": "minecraft:crafting_shaped",
      "pattern": ["#"],
      "key": {
        "#": {
          "type": "neoforge:components",
          "items": "firstworks:raw_fleece",
          "components": { "firstworks:fleece_color": "blue" }
        }
      },
      "result": { "id": "minecraft:blue_wool", "count": 1 }
    }
  )
})
// kubejsstudio custom: decursio_companion:brown_wool_from_crafting
ServerEvents.generateData('after_mods', event => {
  event.json(
    'decursio_companion:recipe/brown_wool_from_crafting',
    {
      "type": "minecraft:crafting_shaped",
      "pattern": ["#"],
      "key": {
        "#": {
          "type": "neoforge:components",
          "items": "firstworks:raw_fleece",
          "components": { "firstworks:fleece_color": "brown" }
        }
      },
      "result": { "id": "minecraft:brown_wool", "count": 1 }
    }
  )
})
// kubejsstudio custom: decursio_companion:green_wool_from_crafting
ServerEvents.generateData('after_mods', event => {
  event.json(
    'decursio_companion:recipe/green_wool_from_crafting',
    {
      "type": "minecraft:crafting_shaped",
      "pattern": ["#"],
      "key": {
        "#": {
          "type": "neoforge:components",
          "items": "firstworks:raw_fleece",
          "components": { "firstworks:fleece_color": "green" }
        }
      },
      "result": { "id": "minecraft:green_wool", "count": 1 }
    }
  )
})
// kubejsstudio custom: decursio_companion:red_wool_from_crafting
ServerEvents.generateData('after_mods', event => {
  event.json(
    'decursio_companion:recipe/red_wool_from_crafting',
    {
      "type": "minecraft:crafting_shaped",
      "pattern": ["#"],
      "key": {
        "#": {
          "type": "neoforge:components",
          "items": "firstworks:raw_fleece",
          "components": { "firstworks:fleece_color": "red" }
        }
      },
      "result": { "id": "minecraft:red_wool", "count": 1 }
    }
  )
})
// kubejsstudio custom: decursio_companion:black_wool_from_crafting
ServerEvents.generateData('after_mods', event => {
  event.json(
    'decursio_companion:recipe/black_wool_from_crafting',
    {
      "type": "minecraft:crafting_shaped",
      "pattern": ["#"],
      "key": {
        "#": {
          "type": "neoforge:components",
          "items": "firstworks:raw_fleece",
          "components": { "firstworks:fleece_color": "black" }
        }
      },
      "result": { "id": "minecraft:black_wool", "count": 1 }
    }
  )
})
// kubejsstudio custom: decursio_companion:ie_fermenter/minecraft_carrot
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_fermenter/minecraft_carrot', { "type": "immersiveengineering:fermenter", "energy": 6400, "fluid": { "id": "immersiveengineering:ethanol", "amount": 60 }, "input": { "item": "minecraft:carrot" } })
})
// kubejsstudio custom: decursio_companion:ie_fermenter/minecraft_wheat
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_fermenter/minecraft_wheat', { "type": "immersiveengineering:fermenter", "energy": 6400, "fluid": { "id": "immersiveengineering:ethanol", "amount": 60 }, "input": { "item": "minecraft:wheat" } })
})
// kubejsstudio custom: decursio_companion:ie_fermenter/minecraft_chorus_fruit
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_fermenter/minecraft_chorus_fruit', { "type": "immersiveengineering:fermenter", "energy": 6400, "fluid": { "id": "immersiveengineering:ethanol", "amount": 100 }, "input": { "item": "minecraft:chorus_fruit" } })
})
// kubejsstudio custom: decursio_companion:ie_fermenter/minecraft_cactus
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_fermenter/minecraft_cactus', { "type": "immersiveengineering:fermenter", "energy": 6400, "fluid": { "id": "immersiveengineering:ethanol", "amount": 40 }, "input": { "item": "minecraft:cactus" } })
})
// kubejsstudio custom: decursio_companion:ie_fermenter/minecraft_sugar
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_fermenter/minecraft_sugar', { "type": "immersiveengineering:fermenter", "energy": 6400, "fluid": { "id": "immersiveengineering:ethanol", "amount": 80 }, "input": { "item": "minecraft:sugar" } })
})
// kubejsstudio custom: decursio_companion:ie_fermenter/minecraft_baked_potato
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_fermenter/minecraft_baked_potato', { "type": "immersiveengineering:fermenter", "energy": 6400, "fluid": { "id": "immersiveengineering:ethanol", "amount": 80 }, "input": { "item": "minecraft:baked_potato" } })
})
// kubejsstudio custom: decursio_companion:ie_fermenter/minecraft_pumpkin
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_fermenter/minecraft_pumpkin', { "type": "immersiveengineering:fermenter", "energy": 6400, "fluid": { "id": "immersiveengineering:ethanol", "amount": 60 }, "input": { "item": "minecraft:pumpkin" } })
})
// kubejsstudio custom: decursio_companion:ie_fermenter/minecraft_melon
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_fermenter/minecraft_melon', { "type": "immersiveengineering:fermenter", "energy": 6400, "fluid": { "id": "immersiveengineering:ethanol", "amount": 180 }, "input": { "item": "minecraft:melon" } })
})
// kubejsstudio custom: decursio_companion:ie_fermenter/farmersdelight_cabbage
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_fermenter/farmersdelight_cabbage', { "type": "immersiveengineering:fermenter", "energy": 6400, "fluid": { "id": "immersiveengineering:ethanol", "amount": 60 }, "input": { "item": "farmersdelight:cabbage" } })
})
// kubejsstudio custom: decursio_companion:ie_fermenter/farmersdelight_cabbage_leaf
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_fermenter/farmersdelight_cabbage_leaf', { "type": "immersiveengineering:fermenter", "energy": 6400, "fluid": { "id": "immersiveengineering:ethanol", "amount": 30 }, "input": { "item": "farmersdelight:cabbage_leaf" } })
})
// kubejsstudio custom: decursio_companion:ie_fermenter/farmersdelight_onion
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_fermenter/farmersdelight_onion', { "type": "immersiveengineering:fermenter", "energy": 6400, "fluid": { "id": "immersiveengineering:ethanol", "amount": 60 }, "input": { "item": "farmersdelight:onion" } })
})
// kubejsstudio custom: decursio_companion:ie_fermenter/farmersdelight_rice
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_fermenter/farmersdelight_rice', { "type": "immersiveengineering:fermenter", "energy": 6400, "fluid": { "id": "immersiveengineering:ethanol", "amount": 60 }, "input": { "item": "farmersdelight:rice" } })
})
// kubejsstudio custom: decursio_companion:ie_fermenter/farmersdelight_rice_panicle
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_fermenter/farmersdelight_rice_panicle', { "type": "immersiveengineering:fermenter", "energy": 6400, "fluid": { "id": "immersiveengineering:ethanol", "amount": 60 }, "input": { "item": "farmersdelight:rice_panicle" } })
})
// kubejsstudio custom: decursio_companion:ie_fermenter/farmersdelight_pumpkin_slice
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_fermenter/farmersdelight_pumpkin_slice', { "type": "immersiveengineering:fermenter", "energy": 6400, "fluid": { "id": "immersiveengineering:ethanol", "amount": 20 }, "input": { "item": "farmersdelight:pumpkin_slice" } })
})
// kubejsstudio custom: decursio_companion:ie_fermenter/farmersdelight_rotten_tomato
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_fermenter/farmersdelight_rotten_tomato', { "type": "immersiveengineering:fermenter", "energy": 6400, "fluid": { "id": "immersiveengineering:ethanol", "amount": 100 }, "input": { "item": "farmersdelight:rotten_tomato" } })
})
// kubejsstudio custom: decursio_companion:ie_fermenter/natures_spirit_coconut_half
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_fermenter/natures_spirit_coconut_half', { "type": "immersiveengineering:fermenter", "energy": 6400, "fluid": { "id": "immersiveengineering:ethanol", "amount": 60 }, "input": { "item": "natures_spirit:coconut_half" } })
})
// kubejsstudio custom: decursio_companion:ie_fermenter/natures_spirit_desert_turnip
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_fermenter/natures_spirit_desert_turnip', { "type": "immersiveengineering:fermenter", "energy": 6400, "fluid": { "id": "immersiveengineering:ethanol", "amount": 60 }, "input": { "item": "natures_spirit:desert_turnip" } })
})
// kubejsstudio custom: decursio_companion:ie_fermenter/natures_spirit_green_bearberries
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_fermenter/natures_spirit_green_bearberries', { "type": "immersiveengineering:fermenter", "energy": 6400, "fluid": { "id": "immersiveengineering:ethanol", "amount": 50 }, "input": { "item": "natures_spirit:green_bearberries" } })
})
// kubejsstudio custom: decursio_companion:ie_fermenter/natures_spirit_purple_bearberries
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_fermenter/natures_spirit_purple_bearberries', { "type": "immersiveengineering:fermenter", "energy": 6400, "fluid": { "id": "immersiveengineering:ethanol", "amount": 50 }, "input": { "item": "natures_spirit:purple_bearberries" } })
})
// kubejsstudio custom: decursio_companion:ie_fermenter/natures_spirit_red_bearberries
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_fermenter/natures_spirit_red_bearberries', { "type": "immersiveengineering:fermenter", "energy": 6400, "fluid": { "id": "immersiveengineering:ethanol", "amount": 50 }, "input": { "item": "natures_spirit:red_bearberries" } })
})
// kubejsstudio custom: decursio_companion:ie_fermenter/eternal_starlight_abyssal_fruit
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_fermenter/eternal_starlight_abyssal_fruit', { "type": "immersiveengineering:fermenter", "energy": 6400, "fluid": { "id": "immersiveengineering:ethanol", "amount": 100 }, "input": { "item": "eternal_starlight:abyssal_fruit" } })
})
// kubejsstudio custom: decursio_companion:ie_fermenter/eternal_starlight_lunar_berries
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_fermenter/eternal_starlight_lunar_berries', { "type": "immersiveengineering:fermenter", "energy": 6400, "fluid": { "id": "immersiveengineering:ethanol", "amount": 80 }, "input": { "item": "eternal_starlight:lunar_berries" } })
})
// kubejsstudio custom: decursio_companion:ie_fermenter/eternal_starlight_lunaris_cactus_fruit
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_fermenter/eternal_starlight_lunaris_cactus_fruit', { "type": "immersiveengineering:fermenter", "energy": 6400, "fluid": { "id": "immersiveengineering:ethanol", "amount": 80 }, "input": { "item": "eternal_starlight:lunaris_cactus_fruit" } })
})
// kubejsstudio custom: decursio_companion:ie_fermenter/eternal_starlight_pungency_fruit
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_fermenter/eternal_starlight_pungency_fruit', { "type": "immersiveengineering:fermenter", "energy": 6400, "fluid": { "id": "immersiveengineering:ethanol", "amount": 90 }, "input": { "item": "eternal_starlight:pungency_fruit" } })
})
// kubejsstudio custom: decursio_companion:ie_fermenter/eternal_starlight_crinoa
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_fermenter/eternal_starlight_crinoa', { "type": "immersiveengineering:fermenter", "energy": 6400, "fluid": { "id": "immersiveengineering:ethanol", "amount": 60 }, "input": { "item": "eternal_starlight:crinoa" } })
})
// kubejsstudio custom: decursio_companion:ie_fermenter/eternal_starlight_nocturnal_millet
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_fermenter/eternal_starlight_nocturnal_millet', { "type": "immersiveengineering:fermenter", "energy": 6400, "fluid": { "id": "immersiveengineering:ethanol", "amount": 60 }, "input": { "item": "eternal_starlight:nocturnal_millet" } })
})
// kubejsstudio custom: decursio_companion:ie_fermenter/undergarden_blisterberry
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_fermenter/undergarden_blisterberry', { "type": "immersiveengineering:fermenter", "energy": 6400, "fluid": { "id": "immersiveengineering:ethanol", "amount": 70 }, "input": { "item": "undergarden:blisterberry" } })
})
// kubejsstudio custom: decursio_companion:ie_fermenter/undergarden_underbeans
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_fermenter/undergarden_underbeans', { "type": "immersiveengineering:fermenter", "energy": 6400, "fluid": { "id": "immersiveengineering:ethanol", "amount": 60 }, "input": { "item": "undergarden:underbeans" } })
})
// kubejsstudio custom: decursio_companion:ie_fermenter/undergarden_gloomgourd
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_fermenter/undergarden_gloomgourd', { "type": "immersiveengineering:fermenter", "energy": 6400, "fluid": { "id": "immersiveengineering:ethanol", "amount": 80 }, "input": { "item": "undergarden:gloomgourd" } })
})
// kubejsstudio custom: decursio_companion:ie_fermenter/twilightforest_blackberry
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_fermenter/twilightforest_blackberry', { "type": "immersiveengineering:fermenter", "energy": 6400, "fluid": { "id": "immersiveengineering:ethanol", "amount": 50 }, "input": { "item": "twilightforest:blackberry" } })
})
// kubejsstudio custom: decursio_companion:ie_fermenter/twilightforest_blueberry
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_fermenter/twilightforest_blueberry', { "type": "immersiveengineering:fermenter", "energy": 6400, "fluid": { "id": "immersiveengineering:ethanol", "amount": 50 }, "input": { "item": "twilightforest:blueberry" } })
})
// kubejsstudio custom: decursio_companion:ie_fermenter/twilightforest_raspberry
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_fermenter/twilightforest_raspberry', { "type": "immersiveengineering:fermenter", "energy": 6400, "fluid": { "id": "immersiveengineering:ethanol", "amount": 50 }, "input": { "item": "twilightforest:raspberry" } })
})
// kubejsstudio custom: decursio_companion:ie_fermenter/twilightforest_maloberry
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_fermenter/twilightforest_maloberry', { "type": "immersiveengineering:fermenter", "energy": 6400, "fluid": { "id": "immersiveengineering:ethanol", "amount": 50 }, "input": { "item": "twilightforest:maloberry" } })
})
// kubejsstudio custom: decursio_companion:ie_fermenter/twilightforest_duskberry
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_fermenter/twilightforest_duskberry', { "type": "immersiveengineering:fermenter", "energy": 6400, "fluid": { "id": "immersiveengineering:ethanol", "amount": 50 }, "input": { "item": "twilightforest:duskberry" } })
})
// kubejsstudio custom: decursio_companion:ie_fermenter/twilightforest_skyberry
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_fermenter/twilightforest_skyberry', { "type": "immersiveengineering:fermenter", "energy": 6400, "fluid": { "id": "immersiveengineering:ethanol", "amount": 50 }, "input": { "item": "twilightforest:skyberry" } })
})
// kubejsstudio custom: decursio_companion:ie_fermenter/twilightforest_blightberry
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_fermenter/twilightforest_blightberry', { "type": "immersiveengineering:fermenter", "energy": 6400, "fluid": { "id": "immersiveengineering:ethanol", "amount": 50 }, "input": { "item": "twilightforest:blightberry" } })
})
// kubejsstudio custom: decursio_companion:ie_fermenter/twilightforest_stingberry
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_fermenter/twilightforest_stingberry', { "type": "immersiveengineering:fermenter", "energy": 6400, "fluid": { "id": "immersiveengineering:ethanol", "amount": 50 }, "input": { "item": "twilightforest:stingberry" } })
})
// kubejsstudio custom: decursio_companion:ie_fermenter/twilightforest_torchberries
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_fermenter/twilightforest_torchberries', { "type": "immersiveengineering:fermenter", "energy": 6400, "fluid": { "id": "immersiveengineering:ethanol", "amount": 80 }, "input": { "item": "twilightforest:torchberries" } })
})
// kubejsstudio custom: decursio_companion:ie_fermenter/twilightforest_mayapple
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_fermenter/twilightforest_mayapple', { "type": "immersiveengineering:fermenter", "energy": 6400, "fluid": { "id": "immersiveengineering:ethanol", "amount": 80 }, "input": { "item": "twilightforest:mayapple" } })
})
// kubejsstudio custom: decursio_companion:ie_fermenter/goety_firethorn_berries
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_fermenter/goety_firethorn_berries', { "type": "immersiveengineering:fermenter", "energy": 6400, "fluid": { "id": "immersiveengineering:ethanol", "amount": 80 }, "input": { "item": "goety:firethorn_berries" } })
})
// kubejsstudio custom: decursio_companion:ie_fermenter/witchery_rowan_berries
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_fermenter/witchery_rowan_berries', { "type": "immersiveengineering:fermenter", "energy": 6400, "fluid": { "id": "immersiveengineering:ethanol", "amount": 80 }, "input": { "item": "witchery:rowan_berries" } })
})
// kubejsstudio custom: decursio_companion:ie_fermenter/witchery_garlic
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_fermenter/witchery_garlic', { "type": "immersiveengineering:fermenter", "energy": 6400, "fluid": { "id": "immersiveengineering:ethanol", "amount": 40 }, "input": { "item": "witchery:garlic" } })
})
// kubejsstudio custom: decursio_companion:ie_fermenter/integrateddynamics_menril_berries
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_fermenter/integrateddynamics_menril_berries', { "type": "immersiveengineering:fermenter", "energy": 6400, "fluid": { "id": "immersiveengineering:ethanol", "amount": 80 }, "input": { "item": "integrateddynamics:menril_berries" } })
})
// kubejsstudio custom: decursio_companion:ie_fermenter/oritech_banana
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_fermenter/oritech_banana', { "type": "immersiveengineering:fermenter", "energy": 6400, "fluid": { "id": "immersiveengineering:ethanol", "amount": 100 }, "input": { "item": "oritech:banana" } })
})
// kubejsstudio custom: decursio_companion:ie_fermenter/undergarden_rotten_blisterberry
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_fermenter/undergarden_rotten_blisterberry', { "type": "immersiveengineering:fermenter", "energy": 6400, "fluid": { "id": "undergarden:virulent_mix_source", "amount": 250 }, "input": { "item": "undergarden:rotten_blisterberry" } })
})
// kubejsstudio custom: decursio_companion:ie_sawmill/ad_astra_aeronos_stem
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_sawmill/ad_astra_aeronos_stem', { "type": "immersiveengineering:sawmill", "energy": 800, "input": { "item": "ad_astra:aeronos_stem" }, "result": { "id": "ad_astra:aeronos_planks", "count": 6 }, "secondaryOutputs": [{ "tag": "c:dusts/wood" }], "strippingSecondaries": [] })
})
// kubejsstudio custom: decursio_companion:ie_sawmill/ad_astra_strophar_stem
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_sawmill/ad_astra_strophar_stem', { "type": "immersiveengineering:sawmill", "energy": 800, "input": { "item": "ad_astra:strophar_stem" }, "result": { "id": "ad_astra:strophar_planks", "count": 6 }, "secondaryOutputs": [{ "tag": "c:dusts/wood" }], "strippingSecondaries": [] })
})
// kubejsstudio custom: decursio_companion:ie_sawmill/ad_astra_glacian_log
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_sawmill/ad_astra_glacian_log', { "type": "immersiveengineering:sawmill", "energy": 1600, "input": { "item": "ad_astra:glacian_log" }, "result": { "id": "ad_astra:glacian_planks", "count": 6 }, "secondaryOutputs": [{ "tag": "c:dusts/wood" }], "stripped": { "id": "ad_astra:stripped_glacian_log" }, "strippingSecondaries": [{ "tag": "c:dusts/wood" }] })
})
// kubejsstudio custom: decursio_companion:ie_sawmill/stripped_ad_astra_glacian_log
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_sawmill/stripped_ad_astra_glacian_log', { "type": "immersiveengineering:sawmill", "energy": 800, "input": { "item": "ad_astra:stripped_glacian_log" }, "result": { "id": "ad_astra:glacian_planks", "count": 6 }, "secondaryOutputs": [{ "tag": "c:dusts/wood" }], "strippingSecondaries": [] })
})
// kubejsstudio custom: decursio_companion:ie_sawmill/astralsorcery_infused_wood
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_sawmill/astralsorcery_infused_wood', { "type": "immersiveengineering:sawmill", "energy": 800, "input": { "item": "astralsorcery:infused_wood" }, "result": { "id": "astralsorcery:infused_wood_planks", "count": 6 }, "secondaryOutputs": [{ "tag": "c:dusts/wood" }], "strippingSecondaries": [] })
})
// kubejsstudio custom: decursio_companion:ie_sawmill/born_in_chaos_v1_scorched_log
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_sawmill/born_in_chaos_v1_scorched_log', { "type": "immersiveengineering:sawmill", "energy": 1600, "input": { "item": "born_in_chaos_v1:scorched_log" }, "result": { "id": "born_in_chaos_v1:scorched_planks", "count": 6 }, "secondaryOutputs": [{ "tag": "c:dusts/wood" }], "stripped": { "id": "born_in_chaos_v1:stripped_scorched_log" }, "strippingSecondaries": [{ "tag": "c:dusts/wood" }] })
})
// kubejsstudio custom: decursio_companion:ie_sawmill/born_in_chaos_v1_scorched_wood
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_sawmill/born_in_chaos_v1_scorched_wood', { "type": "immersiveengineering:sawmill", "energy": 1600, "input": { "item": "born_in_chaos_v1:scorched_wood" }, "result": { "id": "born_in_chaos_v1:scorched_planks", "count": 6 }, "secondaryOutputs": [{ "tag": "c:dusts/wood" }], "stripped": { "id": "born_in_chaos_v1:stripped_scorched_wood" }, "strippingSecondaries": [{ "tag": "c:dusts/wood" }] })
})
// kubejsstudio custom: decursio_companion:ie_sawmill/stripped_born_in_chaos_v1_scorched_log
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_sawmill/stripped_born_in_chaos_v1_scorched_log', { "type": "immersiveengineering:sawmill", "energy": 800, "input": [{ "item": "born_in_chaos_v1:stripped_scorched_log" }, { "item": "born_in_chaos_v1:stripped_scorched_wood" }], "result": { "id": "born_in_chaos_v1:scorched_planks", "count": 6 }, "secondaryOutputs": [{ "tag": "c:dusts/wood" }], "strippingSecondaries": [] })
})
// kubejsstudio custom: decursio_companion:ie_sawmill/born_in_chaos_v1_smoldering_scorched_log
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_sawmill/born_in_chaos_v1_smoldering_scorched_log', { "type": "immersiveengineering:sawmill", "energy": 800, "input": { "item": "born_in_chaos_v1:smoldering_scorched_log" }, "result": { "id": "born_in_chaos_v1:scorched_planks", "count": 6 }, "secondaryOutputs": [{ "tag": "c:dusts/wood" }], "strippingSecondaries": [] })
})
// kubejsstudio custom: decursio_companion:ie_sawmill/born_in_chaos_v1_smoldering_scorched_wood
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_sawmill/born_in_chaos_v1_smoldering_scorched_wood', { "type": "immersiveengineering:sawmill", "energy": 800, "input": { "item": "born_in_chaos_v1:smoldering_scorched_wood" }, "result": { "id": "born_in_chaos_v1:scorched_planks", "count": 6 }, "secondaryOutputs": [{ "tag": "c:dusts/wood" }], "strippingSecondaries": [] })
})
// kubejsstudio custom: decursio_companion:ie_sawmill/cataclysm_chorus_stem
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_sawmill/cataclysm_chorus_stem', { "type": "immersiveengineering:sawmill", "energy": 800, "input": { "item": "cataclysm:chorus_stem" }, "result": { "id": "cataclysm:chorus_planks", "count": 6 }, "secondaryOutputs": [{ "tag": "c:dusts/wood" }], "strippingSecondaries": [] })
})
// kubejsstudio custom: decursio_companion:ie_sawmill/eternal_starlight_banyin_log
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_sawmill/eternal_starlight_banyin_log', { "type": "immersiveengineering:sawmill", "energy": 1600, "input": { "item": "eternal_starlight:banyin_log" }, "result": { "id": "eternal_starlight:banyin_planks", "count": 6 }, "secondaryOutputs": [{ "tag": "c:dusts/wood" }], "stripped": { "id": "eternal_starlight:stripped_banyin_log" }, "strippingSecondaries": [{ "tag": "c:dusts/wood" }] })
})
// kubejsstudio custom: decursio_companion:ie_sawmill/eternal_starlight_banyin_wood
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_sawmill/eternal_starlight_banyin_wood', { "type": "immersiveengineering:sawmill", "energy": 1600, "input": { "item": "eternal_starlight:banyin_wood" }, "result": { "id": "eternal_starlight:banyin_planks", "count": 6 }, "secondaryOutputs": [{ "tag": "c:dusts/wood" }], "stripped": { "id": "eternal_starlight:stripped_banyin_wood" }, "strippingSecondaries": [{ "tag": "c:dusts/wood" }] })
})
// kubejsstudio custom: decursio_companion:ie_sawmill/stripped_eternal_starlight_banyin_log
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_sawmill/stripped_eternal_starlight_banyin_log', { "type": "immersiveengineering:sawmill", "energy": 800, "input": [{ "item": "eternal_starlight:stripped_banyin_log" }, { "item": "eternal_starlight:stripped_banyin_wood" }], "result": { "id": "eternal_starlight:banyin_planks", "count": 6 }, "secondaryOutputs": [{ "tag": "c:dusts/wood" }], "strippingSecondaries": [] })
})
// kubejsstudio custom: decursio_companion:ie_sawmill/eternal_starlight_cradlewood_log
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_sawmill/eternal_starlight_cradlewood_log', { "type": "immersiveengineering:sawmill", "energy": 1600, "input": { "item": "eternal_starlight:cradlewood_log" }, "result": { "id": "eternal_starlight:cradlewood_planks", "count": 6 }, "secondaryOutputs": [{ "tag": "c:dusts/wood" }], "stripped": { "id": "eternal_starlight:stripped_cradlewood_log" }, "strippingSecondaries": [{ "tag": "c:dusts/wood" }] })
})
// kubejsstudio custom: decursio_companion:ie_sawmill/eternal_starlight_cradlewood_wood
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_sawmill/eternal_starlight_cradlewood_wood', { "type": "immersiveengineering:sawmill", "energy": 1600, "input": { "item": "eternal_starlight:cradlewood_wood" }, "result": { "id": "eternal_starlight:cradlewood_planks", "count": 6 }, "secondaryOutputs": [{ "tag": "c:dusts/wood" }], "stripped": { "id": "eternal_starlight:stripped_cradlewood_wood" }, "strippingSecondaries": [{ "tag": "c:dusts/wood" }] })
})
// kubejsstudio custom: decursio_companion:ie_sawmill/stripped_eternal_starlight_cradlewood_log
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_sawmill/stripped_eternal_starlight_cradlewood_log', { "type": "immersiveengineering:sawmill", "energy": 800, "input": [{ "item": "eternal_starlight:stripped_cradlewood_log" }, { "item": "eternal_starlight:stripped_cradlewood_wood" }], "result": { "id": "eternal_starlight:cradlewood_planks", "count": 6 }, "secondaryOutputs": [{ "tag": "c:dusts/wood" }], "strippingSecondaries": [] })
})
// kubejsstudio custom: decursio_companion:ie_sawmill/eternal_starlight_jinglestem_log
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_sawmill/eternal_starlight_jinglestem_log', { "type": "immersiveengineering:sawmill", "energy": 1600, "input": { "item": "eternal_starlight:jinglestem_log" }, "result": { "id": "eternal_starlight:jinglestem_planks", "count": 6 }, "secondaryOutputs": [{ "tag": "c:dusts/wood" }], "stripped": { "id": "eternal_starlight:stripped_jinglestem_log" }, "strippingSecondaries": [{ "tag": "c:dusts/wood" }] })
})
// kubejsstudio custom: decursio_companion:ie_sawmill/eternal_starlight_jinglestem_wood
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_sawmill/eternal_starlight_jinglestem_wood', { "type": "immersiveengineering:sawmill", "energy": 1600, "input": { "item": "eternal_starlight:jinglestem_wood" }, "result": { "id": "eternal_starlight:jinglestem_planks", "count": 6 }, "secondaryOutputs": [{ "tag": "c:dusts/wood" }], "stripped": { "id": "eternal_starlight:stripped_jinglestem_wood" }, "strippingSecondaries": [{ "tag": "c:dusts/wood" }] })
})
// kubejsstudio custom: decursio_companion:ie_sawmill/stripped_eternal_starlight_jinglestem_log
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_sawmill/stripped_eternal_starlight_jinglestem_log', { "type": "immersiveengineering:sawmill", "energy": 800, "input": [{ "item": "eternal_starlight:stripped_jinglestem_log" }, { "item": "eternal_starlight:stripped_jinglestem_wood" }], "result": { "id": "eternal_starlight:jinglestem_planks", "count": 6 }, "secondaryOutputs": [{ "tag": "c:dusts/wood" }], "strippingSecondaries": [] })
})
// kubejsstudio custom: decursio_companion:ie_sawmill/eternal_starlight_lunar_log
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_sawmill/eternal_starlight_lunar_log', { "type": "immersiveengineering:sawmill", "energy": 1600, "input": { "item": "eternal_starlight:lunar_log" }, "result": { "id": "eternal_starlight:lunar_planks", "count": 6 }, "secondaryOutputs": [{ "tag": "c:dusts/wood" }], "stripped": { "id": "eternal_starlight:stripped_lunar_log" }, "strippingSecondaries": [{ "tag": "c:dusts/wood" }] })
})
// kubejsstudio custom: decursio_companion:ie_sawmill/eternal_starlight_lunar_wood
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_sawmill/eternal_starlight_lunar_wood', { "type": "immersiveengineering:sawmill", "energy": 1600, "input": { "item": "eternal_starlight:lunar_wood" }, "result": { "id": "eternal_starlight:lunar_planks", "count": 6 }, "secondaryOutputs": [{ "tag": "c:dusts/wood" }], "stripped": { "id": "eternal_starlight:stripped_lunar_wood" }, "strippingSecondaries": [{ "tag": "c:dusts/wood" }] })
})
// kubejsstudio custom: decursio_companion:ie_sawmill/stripped_eternal_starlight_lunar_log
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_sawmill/stripped_eternal_starlight_lunar_log', { "type": "immersiveengineering:sawmill", "energy": 800, "input": [{ "item": "eternal_starlight:stripped_lunar_log" }, { "item": "eternal_starlight:stripped_lunar_wood" }], "result": { "id": "eternal_starlight:lunar_planks", "count": 6 }, "secondaryOutputs": [{ "tag": "c:dusts/wood" }], "strippingSecondaries": [] })
})
// kubejsstudio custom: decursio_companion:ie_sawmill/eternal_starlight_northland_log
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_sawmill/eternal_starlight_northland_log', { "type": "immersiveengineering:sawmill", "energy": 1600, "input": { "item": "eternal_starlight:northland_log" }, "result": { "id": "eternal_starlight:northland_planks", "count": 6 }, "secondaryOutputs": [{ "tag": "c:dusts/wood" }], "stripped": { "id": "eternal_starlight:stripped_northland_log" }, "strippingSecondaries": [{ "tag": "c:dusts/wood" }] })
})
// kubejsstudio custom: decursio_companion:ie_sawmill/eternal_starlight_northland_wood
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_sawmill/eternal_starlight_northland_wood', { "type": "immersiveengineering:sawmill", "energy": 1600, "input": { "item": "eternal_starlight:northland_wood" }, "result": { "id": "eternal_starlight:northland_planks", "count": 6 }, "secondaryOutputs": [{ "tag": "c:dusts/wood" }], "stripped": { "id": "eternal_starlight:stripped_northland_wood" }, "strippingSecondaries": [{ "tag": "c:dusts/wood" }] })
})
// kubejsstudio custom: decursio_companion:ie_sawmill/stripped_eternal_starlight_northland_log
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_sawmill/stripped_eternal_starlight_northland_log', { "type": "immersiveengineering:sawmill", "energy": 800, "input": [{ "item": "eternal_starlight:stripped_northland_log" }, { "item": "eternal_starlight:stripped_northland_wood" }], "result": { "id": "eternal_starlight:northland_planks", "count": 6 }, "secondaryOutputs": [{ "tag": "c:dusts/wood" }], "strippingSecondaries": [] })
})
// kubejsstudio custom: decursio_companion:ie_sawmill/eternal_starlight_scarlet_log
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_sawmill/eternal_starlight_scarlet_log', { "type": "immersiveengineering:sawmill", "energy": 1600, "input": { "item": "eternal_starlight:scarlet_log" }, "result": { "id": "eternal_starlight:scarlet_planks", "count": 6 }, "secondaryOutputs": [{ "tag": "c:dusts/wood" }], "stripped": { "id": "eternal_starlight:stripped_scarlet_log" }, "strippingSecondaries": [{ "tag": "c:dusts/wood" }] })
})
// kubejsstudio custom: decursio_companion:ie_sawmill/eternal_starlight_scarlet_wood
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_sawmill/eternal_starlight_scarlet_wood', { "type": "immersiveengineering:sawmill", "energy": 1600, "input": { "item": "eternal_starlight:scarlet_wood" }, "result": { "id": "eternal_starlight:scarlet_planks", "count": 6 }, "secondaryOutputs": [{ "tag": "c:dusts/wood" }], "stripped": { "id": "eternal_starlight:stripped_scarlet_wood" }, "strippingSecondaries": [{ "tag": "c:dusts/wood" }] })
})
// kubejsstudio custom: decursio_companion:ie_sawmill/stripped_eternal_starlight_scarlet_log
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_sawmill/stripped_eternal_starlight_scarlet_log', { "type": "immersiveengineering:sawmill", "energy": 800, "input": [{ "item": "eternal_starlight:stripped_scarlet_log" }, { "item": "eternal_starlight:stripped_scarlet_wood" }], "result": { "id": "eternal_starlight:scarlet_planks", "count": 6 }, "secondaryOutputs": [{ "tag": "c:dusts/wood" }], "strippingSecondaries": [] })
})
// kubejsstudio custom: decursio_companion:ie_sawmill/eternal_starlight_torreya_log
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_sawmill/eternal_starlight_torreya_log', { "type": "immersiveengineering:sawmill", "energy": 1600, "input": { "item": "eternal_starlight:torreya_log" }, "result": { "id": "eternal_starlight:torreya_planks", "count": 6 }, "secondaryOutputs": [{ "tag": "c:dusts/wood" }], "stripped": { "id": "eternal_starlight:stripped_torreya_log" }, "strippingSecondaries": [{ "tag": "c:dusts/wood" }] })
})
// kubejsstudio custom: decursio_companion:ie_sawmill/eternal_starlight_torreya_wood
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_sawmill/eternal_starlight_torreya_wood', { "type": "immersiveengineering:sawmill", "energy": 1600, "input": { "item": "eternal_starlight:torreya_wood" }, "result": { "id": "eternal_starlight:torreya_planks", "count": 6 }, "secondaryOutputs": [{ "tag": "c:dusts/wood" }], "stripped": { "id": "eternal_starlight:stripped_torreya_wood" }, "strippingSecondaries": [{ "tag": "c:dusts/wood" }] })
})
// kubejsstudio custom: decursio_companion:ie_sawmill/stripped_eternal_starlight_torreya_log
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_sawmill/stripped_eternal_starlight_torreya_log', { "type": "immersiveengineering:sawmill", "energy": 800, "input": [{ "item": "eternal_starlight:stripped_torreya_log" }, { "item": "eternal_starlight:stripped_torreya_wood" }], "result": { "id": "eternal_starlight:torreya_planks", "count": 6 }, "secondaryOutputs": [{ "tag": "c:dusts/wood" }], "strippingSecondaries": [] })
})
// kubejsstudio custom: decursio_companion:ie_sawmill/eternal_starlight_dead_lunar_log
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_sawmill/eternal_starlight_dead_lunar_log', { "type": "immersiveengineering:sawmill", "energy": 800, "input": { "item": "eternal_starlight:dead_lunar_log" }, "result": { "id": "eternal_starlight:lunar_planks", "count": 6 }, "secondaryOutputs": [{ "tag": "c:dusts/wood" }], "strippingSecondaries": [] })
})
// kubejsstudio custom: decursio_companion:ie_sawmill/eternal_starlight_blue_crystallized_lunar_log
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_sawmill/eternal_starlight_blue_crystallized_lunar_log', { "type": "immersiveengineering:sawmill", "energy": 800, "input": { "item": "eternal_starlight:blue_crystallized_lunar_log" }, "result": { "id": "eternal_starlight:lunar_planks", "count": 6 }, "secondaryOutputs": [{ "tag": "c:dusts/wood" }], "strippingSecondaries": [] })
})
// kubejsstudio custom: decursio_companion:ie_sawmill/eternal_starlight_red_crystallized_lunar_log
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_sawmill/eternal_starlight_red_crystallized_lunar_log', { "type": "immersiveengineering:sawmill", "energy": 800, "input": { "item": "eternal_starlight:red_crystallized_lunar_log" }, "result": { "id": "eternal_starlight:lunar_planks", "count": 6 }, "secondaryOutputs": [{ "tag": "c:dusts/wood" }], "strippingSecondaries": [] })
})
// kubejsstudio custom: decursio_companion:ie_sawmill/goety_haunted_log
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_sawmill/goety_haunted_log', { "type": "immersiveengineering:sawmill", "energy": 1600, "input": { "item": "goety:haunted_log" }, "result": { "id": "goety:haunted_planks", "count": 6 }, "secondaryOutputs": [{ "tag": "c:dusts/wood" }], "stripped": { "id": "goety:stripped_haunted_log" }, "strippingSecondaries": [{ "tag": "c:dusts/wood" }] })
})
// kubejsstudio custom: decursio_companion:ie_sawmill/goety_haunted_wood
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_sawmill/goety_haunted_wood', { "type": "immersiveengineering:sawmill", "energy": 1600, "input": { "item": "goety:haunted_wood" }, "result": { "id": "goety:haunted_planks", "count": 6 }, "secondaryOutputs": [{ "tag": "c:dusts/wood" }], "stripped": { "id": "goety:stripped_haunted_wood" }, "strippingSecondaries": [{ "tag": "c:dusts/wood" }] })
})
// kubejsstudio custom: decursio_companion:ie_sawmill/stripped_goety_haunted_log
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_sawmill/stripped_goety_haunted_log', { "type": "immersiveengineering:sawmill", "energy": 800, "input": [{ "item": "goety:stripped_haunted_log" }, { "item": "goety:stripped_haunted_wood" }], "result": { "id": "goety:haunted_planks", "count": 6 }, "secondaryOutputs": [{ "tag": "c:dusts/wood" }], "strippingSecondaries": [] })
})
// kubejsstudio custom: decursio_companion:ie_sawmill/goety_marsh_log
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_sawmill/goety_marsh_log', { "type": "immersiveengineering:sawmill", "energy": 1600, "input": { "item": "goety:marsh_log" }, "result": { "id": "goety:marsh_planks", "count": 6 }, "secondaryOutputs": [{ "tag": "c:dusts/wood" }], "stripped": { "id": "goety:stripped_marsh_log" }, "strippingSecondaries": [{ "tag": "c:dusts/wood" }] })
})
// kubejsstudio custom: decursio_companion:ie_sawmill/goety_marsh_wood
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_sawmill/goety_marsh_wood', { "type": "immersiveengineering:sawmill", "energy": 1600, "input": { "item": "goety:marsh_wood" }, "result": { "id": "goety:marsh_planks", "count": 6 }, "secondaryOutputs": [{ "tag": "c:dusts/wood" }], "stripped": { "id": "goety:stripped_marsh_wood" }, "strippingSecondaries": [{ "tag": "c:dusts/wood" }] })
})
// kubejsstudio custom: decursio_companion:ie_sawmill/stripped_goety_marsh_log
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_sawmill/stripped_goety_marsh_log', { "type": "immersiveengineering:sawmill", "energy": 800, "input": [{ "item": "goety:stripped_marsh_log" }, { "item": "goety:stripped_marsh_wood" }], "result": { "id": "goety:marsh_planks", "count": 6 }, "secondaryOutputs": [{ "tag": "c:dusts/wood" }], "strippingSecondaries": [] })
})
// kubejsstudio custom: decursio_companion:ie_sawmill/goety_pine_log
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_sawmill/goety_pine_log', { "type": "immersiveengineering:sawmill", "energy": 1600, "input": { "item": "goety:pine_log" }, "result": { "id": "goety:pine_planks", "count": 6 }, "secondaryOutputs": [{ "tag": "c:dusts/wood" }], "stripped": { "id": "goety:stripped_pine_log" }, "strippingSecondaries": [{ "tag": "c:dusts/wood" }] })
})
// kubejsstudio custom: decursio_companion:ie_sawmill/goety_pine_wood
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_sawmill/goety_pine_wood', { "type": "immersiveengineering:sawmill", "energy": 1600, "input": { "item": "goety:pine_wood" }, "result": { "id": "goety:pine_planks", "count": 6 }, "secondaryOutputs": [{ "tag": "c:dusts/wood" }], "stripped": { "id": "goety:stripped_pine_wood" }, "strippingSecondaries": [{ "tag": "c:dusts/wood" }] })
})
// kubejsstudio custom: decursio_companion:ie_sawmill/stripped_goety_pine_log
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_sawmill/stripped_goety_pine_log', { "type": "immersiveengineering:sawmill", "energy": 800, "input": [{ "item": "goety:stripped_pine_log" }, { "item": "goety:stripped_pine_wood" }], "result": { "id": "goety:pine_planks", "count": 6 }, "secondaryOutputs": [{ "tag": "c:dusts/wood" }], "strippingSecondaries": [] })
})
// kubejsstudio custom: decursio_companion:ie_sawmill/goety_rotten_log
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_sawmill/goety_rotten_log', { "type": "immersiveengineering:sawmill", "energy": 1600, "input": { "item": "goety:rotten_log" }, "result": { "id": "goety:rotten_planks", "count": 6 }, "secondaryOutputs": [{ "tag": "c:dusts/wood" }], "stripped": { "id": "goety:stripped_rotten_log" }, "strippingSecondaries": [{ "tag": "c:dusts/wood" }] })
})
// kubejsstudio custom: decursio_companion:ie_sawmill/goety_rotten_wood
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_sawmill/goety_rotten_wood', { "type": "immersiveengineering:sawmill", "energy": 1600, "input": { "item": "goety:rotten_wood" }, "result": { "id": "goety:rotten_planks", "count": 6 }, "secondaryOutputs": [{ "tag": "c:dusts/wood" }], "stripped": { "id": "goety:stripped_rotten_wood" }, "strippingSecondaries": [{ "tag": "c:dusts/wood" }] })
})
// kubejsstudio custom: decursio_companion:ie_sawmill/stripped_goety_rotten_log
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_sawmill/stripped_goety_rotten_log', { "type": "immersiveengineering:sawmill", "energy": 800, "input": [{ "item": "goety:stripped_rotten_log" }, { "item": "goety:stripped_rotten_wood" }], "result": { "id": "goety:rotten_planks", "count": 6 }, "secondaryOutputs": [{ "tag": "c:dusts/wood" }], "strippingSecondaries": [] })
})
// kubejsstudio custom: decursio_companion:ie_sawmill/goety_windswept_log
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_sawmill/goety_windswept_log', { "type": "immersiveengineering:sawmill", "energy": 1600, "input": { "item": "goety:windswept_log" }, "result": { "id": "goety:windswept_planks", "count": 6 }, "secondaryOutputs": [{ "tag": "c:dusts/wood" }], "stripped": { "id": "goety:stripped_windswept_log" }, "strippingSecondaries": [{ "tag": "c:dusts/wood" }] })
})
// kubejsstudio custom: decursio_companion:ie_sawmill/goety_windswept_wood
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_sawmill/goety_windswept_wood', { "type": "immersiveengineering:sawmill", "energy": 1600, "input": { "item": "goety:windswept_wood" }, "result": { "id": "goety:windswept_planks", "count": 6 }, "secondaryOutputs": [{ "tag": "c:dusts/wood" }], "stripped": { "id": "goety:stripped_windswept_wood" }, "strippingSecondaries": [{ "tag": "c:dusts/wood" }] })
})
// kubejsstudio custom: decursio_companion:ie_sawmill/stripped_goety_windswept_log
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_sawmill/stripped_goety_windswept_log', { "type": "immersiveengineering:sawmill", "energy": 800, "input": [{ "item": "goety:stripped_windswept_log" }, { "item": "goety:stripped_windswept_wood" }], "result": { "id": "goety:windswept_planks", "count": 6 }, "secondaryOutputs": [{ "tag": "c:dusts/wood" }], "strippingSecondaries": [] })
})
// kubejsstudio custom: decursio_companion:ie_sawmill/goety_chorus_log
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_sawmill/goety_chorus_log', { "type": "immersiveengineering:sawmill", "energy": 800, "input": { "item": "goety:chorus_log" }, "result": { "id": "goety:chorus_planks", "count": 6 }, "secondaryOutputs": [{ "tag": "c:dusts/wood" }], "strippingSecondaries": [] })
})
// kubejsstudio custom: decursio_companion:ie_sawmill/goety_chorus_wood
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_sawmill/goety_chorus_wood', { "type": "immersiveengineering:sawmill", "energy": 800, "input": { "item": "goety:chorus_wood" }, "result": { "id": "goety:chorus_planks", "count": 6 }, "secondaryOutputs": [{ "tag": "c:dusts/wood" }], "strippingSecondaries": [] })
})
// kubejsstudio custom: decursio_companion:ie_sawmill/goety_corrupt_chorus_log
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_sawmill/goety_corrupt_chorus_log', { "type": "immersiveengineering:sawmill", "energy": 800, "input": { "item": "goety:corrupt_chorus_log" }, "result": { "id": "goety:corrupt_chorus_planks", "count": 6 }, "secondaryOutputs": [{ "tag": "c:dusts/wood" }], "strippingSecondaries": [] })
})
// kubejsstudio custom: decursio_companion:ie_sawmill/goety_corrupt_chorus_wood
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_sawmill/goety_corrupt_chorus_wood', { "type": "immersiveengineering:sawmill", "energy": 800, "input": { "item": "goety:corrupt_chorus_wood" }, "result": { "id": "goety:corrupt_chorus_planks", "count": 6 }, "secondaryOutputs": [{ "tag": "c:dusts/wood" }], "strippingSecondaries": [] })
})
// kubejsstudio custom: decursio_companion:ie_sawmill/goety_steep_wood
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_sawmill/goety_steep_wood', { "type": "immersiveengineering:sawmill", "energy": 800, "input": { "item": "goety:steep_wood" }, "result": { "id": "goety:steep_planks", "count": 6 }, "secondaryOutputs": [{ "tag": "c:dusts/wood" }], "strippingSecondaries": [] })
})
// kubejsstudio custom: decursio_companion:ie_sawmill/integrateddynamics_menril_log
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_sawmill/integrateddynamics_menril_log', { "type": "immersiveengineering:sawmill", "energy": 1600, "input": { "item": "integrateddynamics:menril_log" }, "result": { "id": "integrateddynamics:menril_planks", "count": 6 }, "secondaryOutputs": [{ "tag": "c:dusts/wood" }], "stripped": { "id": "integrateddynamics:menril_log_stripped" }, "strippingSecondaries": [{ "tag": "c:dusts/wood" }] })
})
// kubejsstudio custom: decursio_companion:ie_sawmill/integrateddynamics_menril_log_filled
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_sawmill/integrateddynamics_menril_log_filled', { "type": "immersiveengineering:sawmill", "energy": 1600, "input": { "item": "integrateddynamics:menril_log_filled" }, "result": { "id": "integrateddynamics:menril_planks", "count": 6 }, "secondaryOutputs": [{ "tag": "c:dusts/wood" }], "stripped": { "id": "integrateddynamics:menril_log_stripped" }, "strippingSecondaries": [{ "tag": "c:dusts/wood" }] })
})
// kubejsstudio custom: decursio_companion:ie_sawmill/integrateddynamics_menril_wood
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_sawmill/integrateddynamics_menril_wood', { "type": "immersiveengineering:sawmill", "energy": 1600, "input": { "item": "integrateddynamics:menril_wood" }, "result": { "id": "integrateddynamics:menril_planks", "count": 6 }, "secondaryOutputs": [{ "tag": "c:dusts/wood" }], "stripped": { "id": "integrateddynamics:menril_wood_stripped" }, "strippingSecondaries": [{ "tag": "c:dusts/wood" }] })
})
// kubejsstudio custom: decursio_companion:ie_sawmill/stripped_integrateddynamics_menril_log
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_sawmill/stripped_integrateddynamics_menril_log', { "type": "immersiveengineering:sawmill", "energy": 800, "input": [{ "item": "integrateddynamics:menril_log_stripped" }, { "item": "integrateddynamics:menril_wood_stripped" }], "result": { "id": "integrateddynamics:menril_planks", "count": 6 }, "secondaryOutputs": [{ "tag": "c:dusts/wood" }], "strippingSecondaries": [] })
})
// kubejsstudio custom: decursio_companion:ie_sawmill/natures_spirit_aspen_log
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_sawmill/natures_spirit_aspen_log', { "type": "immersiveengineering:sawmill", "energy": 1600, "input": { "item": "natures_spirit:aspen_log" }, "result": { "id": "natures_spirit:aspen_planks", "count": 6 }, "secondaryOutputs": [{ "tag": "c:dusts/wood" }], "stripped": { "id": "natures_spirit:stripped_aspen_log" }, "strippingSecondaries": [{ "tag": "c:dusts/wood" }] })
})
// kubejsstudio custom: decursio_companion:ie_sawmill/natures_spirit_aspen_wood
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_sawmill/natures_spirit_aspen_wood', { "type": "immersiveengineering:sawmill", "energy": 1600, "input": { "item": "natures_spirit:aspen_wood" }, "result": { "id": "natures_spirit:aspen_planks", "count": 6 }, "secondaryOutputs": [{ "tag": "c:dusts/wood" }], "stripped": { "id": "natures_spirit:stripped_aspen_wood" }, "strippingSecondaries": [{ "tag": "c:dusts/wood" }] })
})
// kubejsstudio custom: decursio_companion:ie_sawmill/stripped_natures_spirit_aspen_log
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_sawmill/stripped_natures_spirit_aspen_log', { "type": "immersiveengineering:sawmill", "energy": 800, "input": [{ "item": "natures_spirit:stripped_aspen_log" }, { "item": "natures_spirit:stripped_aspen_wood" }], "result": { "id": "natures_spirit:aspen_planks", "count": 6 }, "secondaryOutputs": [{ "tag": "c:dusts/wood" }], "strippingSecondaries": [] })
})
// kubejsstudio custom: decursio_companion:ie_sawmill/natures_spirit_cedar_log
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_sawmill/natures_spirit_cedar_log', { "type": "immersiveengineering:sawmill", "energy": 1600, "input": { "item": "natures_spirit:cedar_log" }, "result": { "id": "natures_spirit:cedar_planks", "count": 6 }, "secondaryOutputs": [{ "tag": "c:dusts/wood" }], "stripped": { "id": "natures_spirit:stripped_cedar_log" }, "strippingSecondaries": [{ "tag": "c:dusts/wood" }] })
})
// kubejsstudio custom: decursio_companion:ie_sawmill/natures_spirit_cedar_wood
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_sawmill/natures_spirit_cedar_wood', { "type": "immersiveengineering:sawmill", "energy": 1600, "input": { "item": "natures_spirit:cedar_wood" }, "result": { "id": "natures_spirit:cedar_planks", "count": 6 }, "secondaryOutputs": [{ "tag": "c:dusts/wood" }], "stripped": { "id": "natures_spirit:stripped_cedar_wood" }, "strippingSecondaries": [{ "tag": "c:dusts/wood" }] })
})
// kubejsstudio custom: decursio_companion:ie_sawmill/stripped_natures_spirit_cedar_log
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_sawmill/stripped_natures_spirit_cedar_log', { "type": "immersiveengineering:sawmill", "energy": 800, "input": [{ "item": "natures_spirit:stripped_cedar_log" }, { "item": "natures_spirit:stripped_cedar_wood" }], "result": { "id": "natures_spirit:cedar_planks", "count": 6 }, "secondaryOutputs": [{ "tag": "c:dusts/wood" }], "strippingSecondaries": [] })
})
// kubejsstudio custom: decursio_companion:ie_sawmill/natures_spirit_coconut_log
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_sawmill/natures_spirit_coconut_log', { "type": "immersiveengineering:sawmill", "energy": 1600, "input": { "item": "natures_spirit:coconut_log" }, "result": { "id": "natures_spirit:coconut_planks", "count": 6 }, "secondaryOutputs": [{ "tag": "c:dusts/wood" }], "stripped": { "id": "natures_spirit:stripped_coconut_log" }, "strippingSecondaries": [{ "tag": "c:dusts/wood" }] })
})
// kubejsstudio custom: decursio_companion:ie_sawmill/natures_spirit_coconut_wood
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_sawmill/natures_spirit_coconut_wood', { "type": "immersiveengineering:sawmill", "energy": 1600, "input": { "item": "natures_spirit:coconut_wood" }, "result": { "id": "natures_spirit:coconut_planks", "count": 6 }, "secondaryOutputs": [{ "tag": "c:dusts/wood" }], "stripped": { "id": "natures_spirit:stripped_coconut_wood" }, "strippingSecondaries": [{ "tag": "c:dusts/wood" }] })
})
// kubejsstudio custom: decursio_companion:ie_sawmill/stripped_natures_spirit_coconut_log
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_sawmill/stripped_natures_spirit_coconut_log', { "type": "immersiveengineering:sawmill", "energy": 800, "input": [{ "item": "natures_spirit:stripped_coconut_log" }, { "item": "natures_spirit:stripped_coconut_wood" }], "result": { "id": "natures_spirit:coconut_planks", "count": 6 }, "secondaryOutputs": [{ "tag": "c:dusts/wood" }], "strippingSecondaries": [] })
})
// kubejsstudio custom: decursio_companion:ie_sawmill/natures_spirit_cypress_log
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_sawmill/natures_spirit_cypress_log', { "type": "immersiveengineering:sawmill", "energy": 1600, "input": { "item": "natures_spirit:cypress_log" }, "result": { "id": "natures_spirit:cypress_planks", "count": 6 }, "secondaryOutputs": [{ "tag": "c:dusts/wood" }], "stripped": { "id": "natures_spirit:stripped_cypress_log" }, "strippingSecondaries": [{ "tag": "c:dusts/wood" }] })
})
// kubejsstudio custom: decursio_companion:ie_sawmill/natures_spirit_cypress_wood
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_sawmill/natures_spirit_cypress_wood', { "type": "immersiveengineering:sawmill", "energy": 1600, "input": { "item": "natures_spirit:cypress_wood" }, "result": { "id": "natures_spirit:cypress_planks", "count": 6 }, "secondaryOutputs": [{ "tag": "c:dusts/wood" }], "stripped": { "id": "natures_spirit:stripped_cypress_wood" }, "strippingSecondaries": [{ "tag": "c:dusts/wood" }] })
})
// kubejsstudio custom: decursio_companion:ie_sawmill/stripped_natures_spirit_cypress_log
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_sawmill/stripped_natures_spirit_cypress_log', { "type": "immersiveengineering:sawmill", "energy": 800, "input": [{ "item": "natures_spirit:stripped_cypress_log" }, { "item": "natures_spirit:stripped_cypress_wood" }], "result": { "id": "natures_spirit:cypress_planks", "count": 6 }, "secondaryOutputs": [{ "tag": "c:dusts/wood" }], "strippingSecondaries": [] })
})
// kubejsstudio custom: decursio_companion:ie_sawmill/natures_spirit_fir_log
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_sawmill/natures_spirit_fir_log', { "type": "immersiveengineering:sawmill", "energy": 1600, "input": { "item": "natures_spirit:fir_log" }, "result": { "id": "natures_spirit:fir_planks", "count": 6 }, "secondaryOutputs": [{ "tag": "c:dusts/wood" }], "stripped": { "id": "natures_spirit:stripped_fir_log" }, "strippingSecondaries": [{ "tag": "c:dusts/wood" }] })
})
// kubejsstudio custom: decursio_companion:ie_sawmill/natures_spirit_fir_wood
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_sawmill/natures_spirit_fir_wood', { "type": "immersiveengineering:sawmill", "energy": 1600, "input": { "item": "natures_spirit:fir_wood" }, "result": { "id": "natures_spirit:fir_planks", "count": 6 }, "secondaryOutputs": [{ "tag": "c:dusts/wood" }], "stripped": { "id": "natures_spirit:stripped_fir_wood" }, "strippingSecondaries": [{ "tag": "c:dusts/wood" }] })
})
// kubejsstudio custom: decursio_companion:ie_sawmill/stripped_natures_spirit_fir_log
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_sawmill/stripped_natures_spirit_fir_log', { "type": "immersiveengineering:sawmill", "energy": 800, "input": [{ "item": "natures_spirit:stripped_fir_log" }, { "item": "natures_spirit:stripped_fir_wood" }], "result": { "id": "natures_spirit:fir_planks", "count": 6 }, "secondaryOutputs": [{ "tag": "c:dusts/wood" }], "strippingSecondaries": [] })
})
// kubejsstudio custom: decursio_companion:ie_sawmill/natures_spirit_ghaf_log
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_sawmill/natures_spirit_ghaf_log', { "type": "immersiveengineering:sawmill", "energy": 1600, "input": { "item": "natures_spirit:ghaf_log" }, "result": { "id": "natures_spirit:ghaf_planks", "count": 6 }, "secondaryOutputs": [{ "tag": "c:dusts/wood" }], "stripped": { "id": "natures_spirit:stripped_ghaf_log" }, "strippingSecondaries": [{ "tag": "c:dusts/wood" }] })
})
// kubejsstudio custom: decursio_companion:ie_sawmill/natures_spirit_ghaf_wood
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_sawmill/natures_spirit_ghaf_wood', { "type": "immersiveengineering:sawmill", "energy": 1600, "input": { "item": "natures_spirit:ghaf_wood" }, "result": { "id": "natures_spirit:ghaf_planks", "count": 6 }, "secondaryOutputs": [{ "tag": "c:dusts/wood" }], "stripped": { "id": "natures_spirit:stripped_ghaf_wood" }, "strippingSecondaries": [{ "tag": "c:dusts/wood" }] })
})
// kubejsstudio custom: decursio_companion:ie_sawmill/stripped_natures_spirit_ghaf_log
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_sawmill/stripped_natures_spirit_ghaf_log', { "type": "immersiveengineering:sawmill", "energy": 800, "input": [{ "item": "natures_spirit:stripped_ghaf_log" }, { "item": "natures_spirit:stripped_ghaf_wood" }], "result": { "id": "natures_spirit:ghaf_planks", "count": 6 }, "secondaryOutputs": [{ "tag": "c:dusts/wood" }], "strippingSecondaries": [] })
})
// kubejsstudio custom: decursio_companion:ie_sawmill/natures_spirit_larch_log
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_sawmill/natures_spirit_larch_log', { "type": "immersiveengineering:sawmill", "energy": 1600, "input": { "item": "natures_spirit:larch_log" }, "result": { "id": "natures_spirit:larch_planks", "count": 6 }, "secondaryOutputs": [{ "tag": "c:dusts/wood" }], "stripped": { "id": "natures_spirit:stripped_larch_log" }, "strippingSecondaries": [{ "tag": "c:dusts/wood" }] })
})
// kubejsstudio custom: decursio_companion:ie_sawmill/natures_spirit_larch_wood
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_sawmill/natures_spirit_larch_wood', { "type": "immersiveengineering:sawmill", "energy": 1600, "input": { "item": "natures_spirit:larch_wood" }, "result": { "id": "natures_spirit:larch_planks", "count": 6 }, "secondaryOutputs": [{ "tag": "c:dusts/wood" }], "stripped": { "id": "natures_spirit:stripped_larch_wood" }, "strippingSecondaries": [{ "tag": "c:dusts/wood" }] })
})
// kubejsstudio custom: decursio_companion:ie_sawmill/stripped_natures_spirit_larch_log
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_sawmill/stripped_natures_spirit_larch_log', { "type": "immersiveengineering:sawmill", "energy": 800, "input": [{ "item": "natures_spirit:stripped_larch_log" }, { "item": "natures_spirit:stripped_larch_wood" }], "result": { "id": "natures_spirit:larch_planks", "count": 6 }, "secondaryOutputs": [{ "tag": "c:dusts/wood" }], "strippingSecondaries": [] })
})
// kubejsstudio custom: decursio_companion:ie_sawmill/natures_spirit_mahogany_log
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_sawmill/natures_spirit_mahogany_log', { "type": "immersiveengineering:sawmill", "energy": 1600, "input": { "item": "natures_spirit:mahogany_log" }, "result": { "id": "natures_spirit:mahogany_planks", "count": 6 }, "secondaryOutputs": [{ "tag": "c:dusts/wood" }], "stripped": { "id": "natures_spirit:stripped_mahogany_log" }, "strippingSecondaries": [{ "tag": "c:dusts/wood" }] })
})
// kubejsstudio custom: decursio_companion:ie_sawmill/natures_spirit_mahogany_wood
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_sawmill/natures_spirit_mahogany_wood', { "type": "immersiveengineering:sawmill", "energy": 1600, "input": { "item": "natures_spirit:mahogany_wood" }, "result": { "id": "natures_spirit:mahogany_planks", "count": 6 }, "secondaryOutputs": [{ "tag": "c:dusts/wood" }], "stripped": { "id": "natures_spirit:stripped_mahogany_wood" }, "strippingSecondaries": [{ "tag": "c:dusts/wood" }] })
})
// kubejsstudio custom: decursio_companion:ie_sawmill/stripped_natures_spirit_mahogany_log
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_sawmill/stripped_natures_spirit_mahogany_log', { "type": "immersiveengineering:sawmill", "energy": 800, "input": [{ "item": "natures_spirit:stripped_mahogany_log" }, { "item": "natures_spirit:stripped_mahogany_wood" }], "result": { "id": "natures_spirit:mahogany_planks", "count": 6 }, "secondaryOutputs": [{ "tag": "c:dusts/wood" }], "strippingSecondaries": [] })
})
// kubejsstudio custom: decursio_companion:ie_sawmill/natures_spirit_maple_log
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_sawmill/natures_spirit_maple_log', { "type": "immersiveengineering:sawmill", "energy": 1600, "input": { "item": "natures_spirit:maple_log" }, "result": { "id": "natures_spirit:maple_planks", "count": 6 }, "secondaryOutputs": [{ "tag": "c:dusts/wood" }], "stripped": { "id": "natures_spirit:stripped_maple_log" }, "strippingSecondaries": [{ "tag": "c:dusts/wood" }] })
})
// kubejsstudio custom: decursio_companion:ie_sawmill/natures_spirit_maple_wood
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_sawmill/natures_spirit_maple_wood', { "type": "immersiveengineering:sawmill", "energy": 1600, "input": { "item": "natures_spirit:maple_wood" }, "result": { "id": "natures_spirit:maple_planks", "count": 6 }, "secondaryOutputs": [{ "tag": "c:dusts/wood" }], "stripped": { "id": "natures_spirit:stripped_maple_wood" }, "strippingSecondaries": [{ "tag": "c:dusts/wood" }] })
})
// kubejsstudio custom: decursio_companion:ie_sawmill/stripped_natures_spirit_maple_log
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_sawmill/stripped_natures_spirit_maple_log', { "type": "immersiveengineering:sawmill", "energy": 800, "input": [{ "item": "natures_spirit:stripped_maple_log" }, { "item": "natures_spirit:stripped_maple_wood" }], "result": { "id": "natures_spirit:maple_planks", "count": 6 }, "secondaryOutputs": [{ "tag": "c:dusts/wood" }], "strippingSecondaries": [] })
})
// kubejsstudio custom: decursio_companion:ie_sawmill/natures_spirit_olive_log
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_sawmill/natures_spirit_olive_log', { "type": "immersiveengineering:sawmill", "energy": 1600, "input": { "item": "natures_spirit:olive_log" }, "result": { "id": "natures_spirit:olive_planks", "count": 6 }, "secondaryOutputs": [{ "tag": "c:dusts/wood" }], "stripped": { "id": "natures_spirit:stripped_olive_log" }, "strippingSecondaries": [{ "tag": "c:dusts/wood" }] })
})
// kubejsstudio custom: decursio_companion:ie_sawmill/natures_spirit_olive_wood
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_sawmill/natures_spirit_olive_wood', { "type": "immersiveengineering:sawmill", "energy": 1600, "input": { "item": "natures_spirit:olive_wood" }, "result": { "id": "natures_spirit:olive_planks", "count": 6 }, "secondaryOutputs": [{ "tag": "c:dusts/wood" }], "stripped": { "id": "natures_spirit:stripped_olive_wood" }, "strippingSecondaries": [{ "tag": "c:dusts/wood" }] })
})
// kubejsstudio custom: decursio_companion:ie_sawmill/stripped_natures_spirit_olive_log
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_sawmill/stripped_natures_spirit_olive_log', { "type": "immersiveengineering:sawmill", "energy": 800, "input": [{ "item": "natures_spirit:stripped_olive_log" }, { "item": "natures_spirit:stripped_olive_wood" }], "result": { "id": "natures_spirit:olive_planks", "count": 6 }, "secondaryOutputs": [{ "tag": "c:dusts/wood" }], "strippingSecondaries": [] })
})
// kubejsstudio custom: decursio_companion:ie_sawmill/natures_spirit_palo_verde_log
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_sawmill/natures_spirit_palo_verde_log', { "type": "immersiveengineering:sawmill", "energy": 1600, "input": { "item": "natures_spirit:palo_verde_log" }, "result": { "id": "natures_spirit:palo_verde_planks", "count": 6 }, "secondaryOutputs": [{ "tag": "c:dusts/wood" }], "stripped": { "id": "natures_spirit:stripped_palo_verde_log" }, "strippingSecondaries": [{ "tag": "c:dusts/wood" }] })
})
// kubejsstudio custom: decursio_companion:ie_sawmill/natures_spirit_palo_verde_wood
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_sawmill/natures_spirit_palo_verde_wood', { "type": "immersiveengineering:sawmill", "energy": 1600, "input": { "item": "natures_spirit:palo_verde_wood" }, "result": { "id": "natures_spirit:palo_verde_planks", "count": 6 }, "secondaryOutputs": [{ "tag": "c:dusts/wood" }], "stripped": { "id": "natures_spirit:stripped_palo_verde_wood" }, "strippingSecondaries": [{ "tag": "c:dusts/wood" }] })
})
// kubejsstudio custom: decursio_companion:ie_sawmill/stripped_natures_spirit_palo_verde_log
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_sawmill/stripped_natures_spirit_palo_verde_log', { "type": "immersiveengineering:sawmill", "energy": 800, "input": [{ "item": "natures_spirit:stripped_palo_verde_log" }, { "item": "natures_spirit:stripped_palo_verde_wood" }], "result": { "id": "natures_spirit:palo_verde_planks", "count": 6 }, "secondaryOutputs": [{ "tag": "c:dusts/wood" }], "strippingSecondaries": [] })
})
// kubejsstudio custom: decursio_companion:ie_sawmill/natures_spirit_redwood_log
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_sawmill/natures_spirit_redwood_log', { "type": "immersiveengineering:sawmill", "energy": 1600, "input": { "item": "natures_spirit:redwood_log" }, "result": { "id": "natures_spirit:redwood_planks", "count": 6 }, "secondaryOutputs": [{ "tag": "c:dusts/wood" }], "stripped": { "id": "natures_spirit:stripped_redwood_log" }, "strippingSecondaries": [{ "tag": "c:dusts/wood" }] })
})
// kubejsstudio custom: decursio_companion:ie_sawmill/natures_spirit_redwood_wood
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_sawmill/natures_spirit_redwood_wood', { "type": "immersiveengineering:sawmill", "energy": 1600, "input": { "item": "natures_spirit:redwood_wood" }, "result": { "id": "natures_spirit:redwood_planks", "count": 6 }, "secondaryOutputs": [{ "tag": "c:dusts/wood" }], "stripped": { "id": "natures_spirit:stripped_redwood_wood" }, "strippingSecondaries": [{ "tag": "c:dusts/wood" }] })
})
// kubejsstudio custom: decursio_companion:ie_sawmill/stripped_natures_spirit_redwood_log
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_sawmill/stripped_natures_spirit_redwood_log', { "type": "immersiveengineering:sawmill", "energy": 800, "input": [{ "item": "natures_spirit:stripped_redwood_log" }, { "item": "natures_spirit:stripped_redwood_wood" }], "result": { "id": "natures_spirit:redwood_planks", "count": 6 }, "secondaryOutputs": [{ "tag": "c:dusts/wood" }], "strippingSecondaries": [] })
})
// kubejsstudio custom: decursio_companion:ie_sawmill/natures_spirit_saxaul_log
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_sawmill/natures_spirit_saxaul_log', { "type": "immersiveengineering:sawmill", "energy": 1600, "input": { "item": "natures_spirit:saxaul_log" }, "result": { "id": "natures_spirit:saxaul_planks", "count": 6 }, "secondaryOutputs": [{ "tag": "c:dusts/wood" }], "stripped": { "id": "natures_spirit:stripped_saxaul_log" }, "strippingSecondaries": [{ "tag": "c:dusts/wood" }] })
})
// kubejsstudio custom: decursio_companion:ie_sawmill/natures_spirit_saxaul_wood
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_sawmill/natures_spirit_saxaul_wood', { "type": "immersiveengineering:sawmill", "energy": 1600, "input": { "item": "natures_spirit:saxaul_wood" }, "result": { "id": "natures_spirit:saxaul_planks", "count": 6 }, "secondaryOutputs": [{ "tag": "c:dusts/wood" }], "stripped": { "id": "natures_spirit:stripped_saxaul_wood" }, "strippingSecondaries": [{ "tag": "c:dusts/wood" }] })
})
// kubejsstudio custom: decursio_companion:ie_sawmill/stripped_natures_spirit_saxaul_log
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_sawmill/stripped_natures_spirit_saxaul_log', { "type": "immersiveengineering:sawmill", "energy": 800, "input": [{ "item": "natures_spirit:stripped_saxaul_log" }, { "item": "natures_spirit:stripped_saxaul_wood" }], "result": { "id": "natures_spirit:saxaul_planks", "count": 6 }, "secondaryOutputs": [{ "tag": "c:dusts/wood" }], "strippingSecondaries": [] })
})
// kubejsstudio custom: decursio_companion:ie_sawmill/natures_spirit_sugi_log
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_sawmill/natures_spirit_sugi_log', { "type": "immersiveengineering:sawmill", "energy": 1600, "input": { "item": "natures_spirit:sugi_log" }, "result": { "id": "natures_spirit:sugi_planks", "count": 6 }, "secondaryOutputs": [{ "tag": "c:dusts/wood" }], "stripped": { "id": "natures_spirit:stripped_sugi_log" }, "strippingSecondaries": [{ "tag": "c:dusts/wood" }] })
})
// kubejsstudio custom: decursio_companion:ie_sawmill/natures_spirit_sugi_wood
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_sawmill/natures_spirit_sugi_wood', { "type": "immersiveengineering:sawmill", "energy": 1600, "input": { "item": "natures_spirit:sugi_wood" }, "result": { "id": "natures_spirit:sugi_planks", "count": 6 }, "secondaryOutputs": [{ "tag": "c:dusts/wood" }], "stripped": { "id": "natures_spirit:stripped_sugi_wood" }, "strippingSecondaries": [{ "tag": "c:dusts/wood" }] })
})
// kubejsstudio custom: decursio_companion:ie_sawmill/stripped_natures_spirit_sugi_log
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_sawmill/stripped_natures_spirit_sugi_log', { "type": "immersiveengineering:sawmill", "energy": 800, "input": [{ "item": "natures_spirit:stripped_sugi_log" }, { "item": "natures_spirit:stripped_sugi_wood" }], "result": { "id": "natures_spirit:sugi_planks", "count": 6 }, "secondaryOutputs": [{ "tag": "c:dusts/wood" }], "strippingSecondaries": [] })
})
// kubejsstudio custom: decursio_companion:ie_sawmill/natures_spirit_willow_log
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_sawmill/natures_spirit_willow_log', { "type": "immersiveengineering:sawmill", "energy": 1600, "input": { "item": "natures_spirit:willow_log" }, "result": { "id": "natures_spirit:willow_planks", "count": 6 }, "secondaryOutputs": [{ "tag": "c:dusts/wood" }], "stripped": { "id": "natures_spirit:stripped_willow_log" }, "strippingSecondaries": [{ "tag": "c:dusts/wood" }] })
})
// kubejsstudio custom: decursio_companion:ie_sawmill/natures_spirit_willow_wood
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_sawmill/natures_spirit_willow_wood', { "type": "immersiveengineering:sawmill", "energy": 1600, "input": { "item": "natures_spirit:willow_wood" }, "result": { "id": "natures_spirit:willow_planks", "count": 6 }, "secondaryOutputs": [{ "tag": "c:dusts/wood" }], "stripped": { "id": "natures_spirit:stripped_willow_wood" }, "strippingSecondaries": [{ "tag": "c:dusts/wood" }] })
})
// kubejsstudio custom: decursio_companion:ie_sawmill/stripped_natures_spirit_willow_log
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_sawmill/stripped_natures_spirit_willow_log', { "type": "immersiveengineering:sawmill", "energy": 800, "input": [{ "item": "natures_spirit:stripped_willow_log" }, { "item": "natures_spirit:stripped_willow_wood" }], "result": { "id": "natures_spirit:willow_planks", "count": 6 }, "secondaryOutputs": [{ "tag": "c:dusts/wood" }], "strippingSecondaries": [] })
})
// kubejsstudio custom: decursio_companion:ie_sawmill/natures_spirit_wisteria_log
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_sawmill/natures_spirit_wisteria_log', { "type": "immersiveengineering:sawmill", "energy": 1600, "input": { "item": "natures_spirit:wisteria_log" }, "result": { "id": "natures_spirit:wisteria_planks", "count": 6 }, "secondaryOutputs": [{ "tag": "c:dusts/wood" }], "stripped": { "id": "natures_spirit:stripped_wisteria_log" }, "strippingSecondaries": [{ "tag": "c:dusts/wood" }] })
})
// kubejsstudio custom: decursio_companion:ie_sawmill/natures_spirit_wisteria_wood
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_sawmill/natures_spirit_wisteria_wood', { "type": "immersiveengineering:sawmill", "energy": 1600, "input": { "item": "natures_spirit:wisteria_wood" }, "result": { "id": "natures_spirit:wisteria_planks", "count": 6 }, "secondaryOutputs": [{ "tag": "c:dusts/wood" }], "stripped": { "id": "natures_spirit:stripped_wisteria_wood" }, "strippingSecondaries": [{ "tag": "c:dusts/wood" }] })
})
// kubejsstudio custom: decursio_companion:ie_sawmill/stripped_natures_spirit_wisteria_log
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_sawmill/stripped_natures_spirit_wisteria_log', { "type": "immersiveengineering:sawmill", "energy": 800, "input": [{ "item": "natures_spirit:stripped_wisteria_log" }, { "item": "natures_spirit:stripped_wisteria_wood" }], "result": { "id": "natures_spirit:wisteria_planks", "count": 6 }, "secondaryOutputs": [{ "tag": "c:dusts/wood" }], "strippingSecondaries": [] })
})
// kubejsstudio custom: decursio_companion:ie_sawmill/natures_spirit_joshua_log
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_sawmill/natures_spirit_joshua_log', { "type": "immersiveengineering:sawmill", "energy": 1600, "input": { "item": "natures_spirit:joshua_log" }, "result": { "id": "natures_spirit:joshua_planks", "count": 6 }, "secondaryOutputs": [{ "tag": "c:dusts/wood" }], "stripped": { "id": "natures_spirit:stripped_joshua_log" }, "strippingSecondaries": [{ "tag": "c:dusts/wood" }] })
})
// kubejsstudio custom: decursio_companion:ie_sawmill/stripped_natures_spirit_joshua_log
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_sawmill/stripped_natures_spirit_joshua_log', { "type": "immersiveengineering:sawmill", "energy": 800, "input": { "item": "natures_spirit:stripped_joshua_log" }, "result": { "id": "natures_spirit:joshua_planks", "count": 6 }, "secondaryOutputs": [{ "tag": "c:dusts/wood" }], "strippingSecondaries": [] })
})
// kubejsstudio custom: decursio_companion:ie_sawmill/techreborn_rubber_log
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_sawmill/techreborn_rubber_log', { "type": "immersiveengineering:sawmill", "energy": 1600, "input": { "item": "techreborn:rubber_log" }, "result": { "id": "techreborn:rubber_planks", "count": 6 }, "secondaryOutputs": [{ "tag": "c:dusts/wood" }], "stripped": { "id": "techreborn:rubber_log_stripped" }, "strippingSecondaries": [{ "tag": "c:dusts/wood" }] })
})
// kubejsstudio custom: decursio_companion:ie_sawmill/stripped_techreborn_rubber_log
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_sawmill/stripped_techreborn_rubber_log', { "type": "immersiveengineering:sawmill", "energy": 800, "input": { "item": "techreborn:rubber_log_stripped" }, "result": { "id": "techreborn:rubber_planks", "count": 6 }, "secondaryOutputs": [{ "tag": "c:dusts/wood" }], "strippingSecondaries": [] })
})
// kubejsstudio custom: decursio_companion:ie_sawmill/techreborn_rubber_wood_log
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_sawmill/techreborn_rubber_wood_log', { "type": "immersiveengineering:sawmill", "energy": 1600, "input": { "item": "techreborn:rubber_wood" }, "result": { "id": "techreborn:rubber_planks", "count": 6 }, "secondaryOutputs": [{ "tag": "c:dusts/wood" }], "stripped": { "id": "techreborn:stripped_rubber_wood" }, "strippingSecondaries": [{ "tag": "c:dusts/wood" }] })
})
// kubejsstudio custom: decursio_companion:ie_sawmill/stripped_techreborn_rubber_wood_log
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_sawmill/stripped_techreborn_rubber_wood_log', { "type": "immersiveengineering:sawmill", "energy": 800, "input": { "item": "techreborn:stripped_rubber_wood" }, "result": { "id": "techreborn:rubber_planks", "count": 6 }, "secondaryOutputs": [{ "tag": "c:dusts/wood" }], "strippingSecondaries": [] })
})
// kubejsstudio custom: decursio_companion:ie_sawmill/thaumaturge_greatwood_log
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_sawmill/thaumaturge_greatwood_log', { "type": "immersiveengineering:sawmill", "energy": 1600, "input": { "item": "thaumaturge:greatwood" }, "result": { "id": "thaumaturge:plank_greatwood", "count": 6 }, "secondaryOutputs": [{ "tag": "c:dusts/wood" }], "stripped": { "id": "thaumaturge:stripped_greatwood" }, "strippingSecondaries": [{ "tag": "c:dusts/wood" }] })
})
// kubejsstudio custom: decursio_companion:ie_sawmill/stripped_thaumaturge_greatwood_log
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_sawmill/stripped_thaumaturge_greatwood_log', { "type": "immersiveengineering:sawmill", "energy": 800, "input": { "item": "thaumaturge:stripped_greatwood" }, "result": { "id": "thaumaturge:plank_greatwood", "count": 6 }, "secondaryOutputs": [{ "tag": "c:dusts/wood" }], "strippingSecondaries": [] })
})
// kubejsstudio custom: decursio_companion:ie_sawmill/thaumaturge_silverwood_log
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_sawmill/thaumaturge_silverwood_log', { "type": "immersiveengineering:sawmill", "energy": 1600, "input": { "item": "thaumaturge:silverwood" }, "result": { "id": "thaumaturge:plank_silverwood", "count": 6 }, "secondaryOutputs": [{ "tag": "c:dusts/wood" }], "stripped": { "id": "thaumaturge:stripped_silverwood" }, "strippingSecondaries": [{ "tag": "c:dusts/wood" }] })
})
// kubejsstudio custom: decursio_companion:ie_sawmill/stripped_thaumaturge_silverwood_log
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_sawmill/stripped_thaumaturge_silverwood_log', { "type": "immersiveengineering:sawmill", "energy": 800, "input": { "item": "thaumaturge:stripped_silverwood" }, "result": { "id": "thaumaturge:plank_silverwood", "count": 6 }, "secondaryOutputs": [{ "tag": "c:dusts/wood" }], "strippingSecondaries": [] })
})
// kubejsstudio custom: decursio_companion:ie_sawmill/totemic_cedar_log
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_sawmill/totemic_cedar_log', { "type": "immersiveengineering:sawmill", "energy": 1600, "input": { "item": "totemic:cedar_log" }, "result": { "id": "totemic:cedar_planks", "count": 6 }, "secondaryOutputs": [{ "tag": "c:dusts/wood" }], "stripped": { "id": "totemic:stripped_cedar_log" }, "strippingSecondaries": [{ "tag": "c:dusts/wood" }] })
})
// kubejsstudio custom: decursio_companion:ie_sawmill/totemic_cedar_wood
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_sawmill/totemic_cedar_wood', { "type": "immersiveengineering:sawmill", "energy": 1600, "input": { "item": "totemic:cedar_wood" }, "result": { "id": "totemic:cedar_planks", "count": 6 }, "secondaryOutputs": [{ "tag": "c:dusts/wood" }], "stripped": { "id": "totemic:stripped_cedar_wood" }, "strippingSecondaries": [{ "tag": "c:dusts/wood" }] })
})
// kubejsstudio custom: decursio_companion:ie_sawmill/stripped_totemic_cedar_log
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_sawmill/stripped_totemic_cedar_log', { "type": "immersiveengineering:sawmill", "energy": 800, "input": [{ "item": "totemic:stripped_cedar_log" }, { "item": "totemic:stripped_cedar_wood" }], "result": { "id": "totemic:cedar_planks", "count": 6 }, "secondaryOutputs": [{ "tag": "c:dusts/wood" }], "strippingSecondaries": [] })
})
// kubejsstudio custom: decursio_companion:ie_sawmill/twilightforest_canopy_log
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_sawmill/twilightforest_canopy_log', { "type": "immersiveengineering:sawmill", "energy": 1600, "input": { "item": "twilightforest:canopy_log" }, "result": { "id": "twilightforest:canopy_planks", "count": 6 }, "secondaryOutputs": [{ "tag": "c:dusts/wood" }], "stripped": { "id": "twilightforest:stripped_canopy_log" }, "strippingSecondaries": [{ "tag": "c:dusts/wood" }] })
})
// kubejsstudio custom: decursio_companion:ie_sawmill/twilightforest_canopy_wood
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_sawmill/twilightforest_canopy_wood', { "type": "immersiveengineering:sawmill", "energy": 1600, "input": { "item": "twilightforest:canopy_wood" }, "result": { "id": "twilightforest:canopy_planks", "count": 6 }, "secondaryOutputs": [{ "tag": "c:dusts/wood" }], "stripped": { "id": "twilightforest:stripped_canopy_wood" }, "strippingSecondaries": [{ "tag": "c:dusts/wood" }] })
})
// kubejsstudio custom: decursio_companion:ie_sawmill/stripped_twilightforest_canopy_log
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_sawmill/stripped_twilightforest_canopy_log', { "type": "immersiveengineering:sawmill", "energy": 800, "input": [{ "item": "twilightforest:stripped_canopy_log" }, { "item": "twilightforest:stripped_canopy_wood" }], "result": { "id": "twilightforest:canopy_planks", "count": 6 }, "secondaryOutputs": [{ "tag": "c:dusts/wood" }], "strippingSecondaries": [] })
})
// kubejsstudio custom: decursio_companion:ie_sawmill/twilightforest_dark_log
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_sawmill/twilightforest_dark_log', { "type": "immersiveengineering:sawmill", "energy": 1600, "input": { "item": "twilightforest:dark_log" }, "result": { "id": "twilightforest:dark_planks", "count": 6 }, "secondaryOutputs": [{ "tag": "c:dusts/wood" }], "stripped": { "id": "twilightforest:stripped_dark_log" }, "strippingSecondaries": [{ "tag": "c:dusts/wood" }] })
})
// kubejsstudio custom: decursio_companion:ie_sawmill/twilightforest_dark_wood
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_sawmill/twilightforest_dark_wood', { "type": "immersiveengineering:sawmill", "energy": 1600, "input": { "item": "twilightforest:dark_wood" }, "result": { "id": "twilightforest:dark_planks", "count": 6 }, "secondaryOutputs": [{ "tag": "c:dusts/wood" }], "stripped": { "id": "twilightforest:stripped_dark_wood" }, "strippingSecondaries": [{ "tag": "c:dusts/wood" }] })
})
// kubejsstudio custom: decursio_companion:ie_sawmill/stripped_twilightforest_dark_log
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_sawmill/stripped_twilightforest_dark_log', { "type": "immersiveengineering:sawmill", "energy": 800, "input": [{ "item": "twilightforest:stripped_dark_log" }, { "item": "twilightforest:stripped_dark_wood" }], "result": { "id": "twilightforest:dark_planks", "count": 6 }, "secondaryOutputs": [{ "tag": "c:dusts/wood" }], "strippingSecondaries": [] })
})
// kubejsstudio custom: decursio_companion:ie_sawmill/twilightforest_mangrove_log
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_sawmill/twilightforest_mangrove_log', { "type": "immersiveengineering:sawmill", "energy": 1600, "input": { "item": "twilightforest:mangrove_log" }, "result": { "id": "twilightforest:mangrove_planks", "count": 6 }, "secondaryOutputs": [{ "tag": "c:dusts/wood" }], "stripped": { "id": "twilightforest:stripped_mangrove_log" }, "strippingSecondaries": [{ "tag": "c:dusts/wood" }] })
})
// kubejsstudio custom: decursio_companion:ie_sawmill/twilightforest_mangrove_wood
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_sawmill/twilightforest_mangrove_wood', { "type": "immersiveengineering:sawmill", "energy": 1600, "input": { "item": "twilightforest:mangrove_wood" }, "result": { "id": "twilightforest:mangrove_planks", "count": 6 }, "secondaryOutputs": [{ "tag": "c:dusts/wood" }], "stripped": { "id": "twilightforest:stripped_mangrove_wood" }, "strippingSecondaries": [{ "tag": "c:dusts/wood" }] })
})
// kubejsstudio custom: decursio_companion:ie_sawmill/stripped_twilightforest_mangrove_log
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_sawmill/stripped_twilightforest_mangrove_log', { "type": "immersiveengineering:sawmill", "energy": 800, "input": [{ "item": "twilightforest:stripped_mangrove_log" }, { "item": "twilightforest:stripped_mangrove_wood" }], "result": { "id": "twilightforest:mangrove_planks", "count": 6 }, "secondaryOutputs": [{ "tag": "c:dusts/wood" }], "strippingSecondaries": [] })
})
// kubejsstudio custom: decursio_companion:ie_sawmill/twilightforest_mining_log
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_sawmill/twilightforest_mining_log', { "type": "immersiveengineering:sawmill", "energy": 1600, "input": { "item": "twilightforest:mining_log" }, "result": { "id": "twilightforest:mining_planks", "count": 6 }, "secondaryOutputs": [{ "tag": "c:dusts/wood" }], "stripped": { "id": "twilightforest:stripped_mining_log" }, "strippingSecondaries": [{ "tag": "c:dusts/wood" }] })
})
// kubejsstudio custom: decursio_companion:ie_sawmill/twilightforest_mining_wood
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_sawmill/twilightforest_mining_wood', { "type": "immersiveengineering:sawmill", "energy": 1600, "input": { "item": "twilightforest:mining_wood" }, "result": { "id": "twilightforest:mining_planks", "count": 6 }, "secondaryOutputs": [{ "tag": "c:dusts/wood" }], "stripped": { "id": "twilightforest:stripped_mining_wood" }, "strippingSecondaries": [{ "tag": "c:dusts/wood" }] })
})
// kubejsstudio custom: decursio_companion:ie_sawmill/stripped_twilightforest_mining_log
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_sawmill/stripped_twilightforest_mining_log', { "type": "immersiveengineering:sawmill", "energy": 800, "input": [{ "item": "twilightforest:stripped_mining_log" }, { "item": "twilightforest:stripped_mining_wood" }], "result": { "id": "twilightforest:mining_planks", "count": 6 }, "secondaryOutputs": [{ "tag": "c:dusts/wood" }], "strippingSecondaries": [] })
})
// kubejsstudio custom: decursio_companion:ie_sawmill/twilightforest_sorting_log
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_sawmill/twilightforest_sorting_log', { "type": "immersiveengineering:sawmill", "energy": 1600, "input": { "item": "twilightforest:sorting_log" }, "result": { "id": "twilightforest:sorting_planks", "count": 6 }, "secondaryOutputs": [{ "tag": "c:dusts/wood" }], "stripped": { "id": "twilightforest:stripped_sorting_log" }, "strippingSecondaries": [{ "tag": "c:dusts/wood" }] })
})
// kubejsstudio custom: decursio_companion:ie_sawmill/twilightforest_sorting_wood
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_sawmill/twilightforest_sorting_wood', { "type": "immersiveengineering:sawmill", "energy": 1600, "input": { "item": "twilightforest:sorting_wood" }, "result": { "id": "twilightforest:sorting_planks", "count": 6 }, "secondaryOutputs": [{ "tag": "c:dusts/wood" }], "stripped": { "id": "twilightforest:stripped_sorting_wood" }, "strippingSecondaries": [{ "tag": "c:dusts/wood" }] })
})
// kubejsstudio custom: decursio_companion:ie_sawmill/stripped_twilightforest_sorting_log
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_sawmill/stripped_twilightforest_sorting_log', { "type": "immersiveengineering:sawmill", "energy": 800, "input": [{ "item": "twilightforest:stripped_sorting_log" }, { "item": "twilightforest:stripped_sorting_wood" }], "result": { "id": "twilightforest:sorting_planks", "count": 6 }, "secondaryOutputs": [{ "tag": "c:dusts/wood" }], "strippingSecondaries": [] })
})
// kubejsstudio custom: decursio_companion:ie_sawmill/twilightforest_time_log
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_sawmill/twilightforest_time_log', { "type": "immersiveengineering:sawmill", "energy": 1600, "input": { "item": "twilightforest:time_log" }, "result": { "id": "twilightforest:time_planks", "count": 6 }, "secondaryOutputs": [{ "tag": "c:dusts/wood" }], "stripped": { "id": "twilightforest:stripped_time_log" }, "strippingSecondaries": [{ "tag": "c:dusts/wood" }] })
})
// kubejsstudio custom: decursio_companion:ie_sawmill/twilightforest_time_wood
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_sawmill/twilightforest_time_wood', { "type": "immersiveengineering:sawmill", "energy": 1600, "input": { "item": "twilightforest:time_wood" }, "result": { "id": "twilightforest:time_planks", "count": 6 }, "secondaryOutputs": [{ "tag": "c:dusts/wood" }], "stripped": { "id": "twilightforest:stripped_time_wood" }, "strippingSecondaries": [{ "tag": "c:dusts/wood" }] })
})
// kubejsstudio custom: decursio_companion:ie_sawmill/stripped_twilightforest_time_log
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_sawmill/stripped_twilightforest_time_log', { "type": "immersiveengineering:sawmill", "energy": 800, "input": [{ "item": "twilightforest:stripped_time_log" }, { "item": "twilightforest:stripped_time_wood" }], "result": { "id": "twilightforest:time_planks", "count": 6 }, "secondaryOutputs": [{ "tag": "c:dusts/wood" }], "strippingSecondaries": [] })
})
// kubejsstudio custom: decursio_companion:ie_sawmill/twilightforest_transformation_log
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_sawmill/twilightforest_transformation_log', { "type": "immersiveengineering:sawmill", "energy": 1600, "input": { "item": "twilightforest:transformation_log" }, "result": { "id": "twilightforest:transformation_planks", "count": 6 }, "secondaryOutputs": [{ "tag": "c:dusts/wood" }], "stripped": { "id": "twilightforest:stripped_transformation_log" }, "strippingSecondaries": [{ "tag": "c:dusts/wood" }] })
})
// kubejsstudio custom: decursio_companion:ie_sawmill/twilightforest_transformation_wood
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_sawmill/twilightforest_transformation_wood', { "type": "immersiveengineering:sawmill", "energy": 1600, "input": { "item": "twilightforest:transformation_wood" }, "result": { "id": "twilightforest:transformation_planks", "count": 6 }, "secondaryOutputs": [{ "tag": "c:dusts/wood" }], "stripped": { "id": "twilightforest:stripped_transformation_wood" }, "strippingSecondaries": [{ "tag": "c:dusts/wood" }] })
})
// kubejsstudio custom: decursio_companion:ie_sawmill/stripped_twilightforest_transformation_log
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_sawmill/stripped_twilightforest_transformation_log', { "type": "immersiveengineering:sawmill", "energy": 800, "input": [{ "item": "twilightforest:stripped_transformation_log" }, { "item": "twilightforest:stripped_transformation_wood" }], "result": { "id": "twilightforest:transformation_planks", "count": 6 }, "secondaryOutputs": [{ "tag": "c:dusts/wood" }], "strippingSecondaries": [] })
})
// kubejsstudio custom: decursio_companion:ie_sawmill/twilightforest_twilight_oak_log
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_sawmill/twilightforest_twilight_oak_log', { "type": "immersiveengineering:sawmill", "energy": 1600, "input": { "item": "twilightforest:twilight_oak_log" }, "result": { "id": "twilightforest:twilight_oak_planks", "count": 6 }, "secondaryOutputs": [{ "tag": "c:dusts/wood" }], "stripped": { "id": "twilightforest:stripped_twilight_oak_log" }, "strippingSecondaries": [{ "tag": "c:dusts/wood" }] })
})
// kubejsstudio custom: decursio_companion:ie_sawmill/twilightforest_twilight_oak_wood
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_sawmill/twilightforest_twilight_oak_wood', { "type": "immersiveengineering:sawmill", "energy": 1600, "input": { "item": "twilightforest:twilight_oak_wood" }, "result": { "id": "twilightforest:twilight_oak_planks", "count": 6 }, "secondaryOutputs": [{ "tag": "c:dusts/wood" }], "stripped": { "id": "twilightforest:stripped_twilight_oak_wood" }, "strippingSecondaries": [{ "tag": "c:dusts/wood" }] })
})
// kubejsstudio custom: decursio_companion:ie_sawmill/stripped_twilightforest_twilight_oak_log
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_sawmill/stripped_twilightforest_twilight_oak_log', { "type": "immersiveengineering:sawmill", "energy": 800, "input": [{ "item": "twilightforest:stripped_twilight_oak_log" }, { "item": "twilightforest:stripped_twilight_oak_wood" }], "result": { "id": "twilightforest:twilight_oak_planks", "count": 6 }, "secondaryOutputs": [{ "tag": "c:dusts/wood" }], "strippingSecondaries": [] })
})
// kubejsstudio custom: decursio_companion:ie_sawmill/undergarden_grongle_log
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_sawmill/undergarden_grongle_log', { "type": "immersiveengineering:sawmill", "energy": 1600, "input": { "item": "undergarden:grongle_log" }, "result": { "id": "undergarden:grongle_planks", "count": 6 }, "secondaryOutputs": [{ "tag": "c:dusts/wood" }], "stripped": { "id": "undergarden:stripped_grongle_log" }, "strippingSecondaries": [{ "tag": "c:dusts/wood" }] })
})
// kubejsstudio custom: decursio_companion:ie_sawmill/undergarden_grongle_wood
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_sawmill/undergarden_grongle_wood', { "type": "immersiveengineering:sawmill", "energy": 1600, "input": { "item": "undergarden:grongle_wood" }, "result": { "id": "undergarden:grongle_planks", "count": 6 }, "secondaryOutputs": [{ "tag": "c:dusts/wood" }], "stripped": { "id": "undergarden:stripped_grongle_wood" }, "strippingSecondaries": [{ "tag": "c:dusts/wood" }] })
})
// kubejsstudio custom: decursio_companion:ie_sawmill/stripped_undergarden_grongle_log
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_sawmill/stripped_undergarden_grongle_log', { "type": "immersiveengineering:sawmill", "energy": 800, "input": [{ "item": "undergarden:stripped_grongle_log" }, { "item": "undergarden:stripped_grongle_wood" }], "result": { "id": "undergarden:grongle_planks", "count": 6 }, "secondaryOutputs": [{ "tag": "c:dusts/wood" }], "strippingSecondaries": [] })
})
// kubejsstudio custom: decursio_companion:ie_sawmill/undergarden_smogstem_log
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_sawmill/undergarden_smogstem_log', { "type": "immersiveengineering:sawmill", "energy": 1600, "input": { "item": "undergarden:smogstem_log" }, "result": { "id": "undergarden:smogstem_planks", "count": 6 }, "secondaryOutputs": [{ "tag": "c:dusts/wood" }], "stripped": { "id": "undergarden:stripped_smogstem_log" }, "strippingSecondaries": [{ "tag": "c:dusts/wood" }] })
})
// kubejsstudio custom: decursio_companion:ie_sawmill/undergarden_smogstem_wood
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_sawmill/undergarden_smogstem_wood', { "type": "immersiveengineering:sawmill", "energy": 1600, "input": { "item": "undergarden:smogstem_wood" }, "result": { "id": "undergarden:smogstem_planks", "count": 6 }, "secondaryOutputs": [{ "tag": "c:dusts/wood" }], "stripped": { "id": "undergarden:stripped_smogstem_wood" }, "strippingSecondaries": [{ "tag": "c:dusts/wood" }] })
})
// kubejsstudio custom: decursio_companion:ie_sawmill/stripped_undergarden_smogstem_log
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_sawmill/stripped_undergarden_smogstem_log', { "type": "immersiveengineering:sawmill", "energy": 800, "input": [{ "item": "undergarden:stripped_smogstem_log" }, { "item": "undergarden:stripped_smogstem_wood" }], "result": { "id": "undergarden:smogstem_planks", "count": 6 }, "secondaryOutputs": [{ "tag": "c:dusts/wood" }], "strippingSecondaries": [] })
})
// kubejsstudio custom: decursio_companion:ie_sawmill/undergarden_wigglewood_log
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_sawmill/undergarden_wigglewood_log', { "type": "immersiveengineering:sawmill", "energy": 1600, "input": { "item": "undergarden:wigglewood_log" }, "result": { "id": "undergarden:wigglewood_planks", "count": 6 }, "secondaryOutputs": [{ "tag": "c:dusts/wood" }], "stripped": { "id": "undergarden:stripped_wigglewood_log" }, "strippingSecondaries": [{ "tag": "c:dusts/wood" }] })
})
// kubejsstudio custom: decursio_companion:ie_sawmill/undergarden_wigglewood_wood
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_sawmill/undergarden_wigglewood_wood', { "type": "immersiveengineering:sawmill", "energy": 1600, "input": { "item": "undergarden:wigglewood_wood" }, "result": { "id": "undergarden:wigglewood_planks", "count": 6 }, "secondaryOutputs": [{ "tag": "c:dusts/wood" }], "stripped": { "id": "undergarden:stripped_wigglewood_wood" }, "strippingSecondaries": [{ "tag": "c:dusts/wood" }] })
})
// kubejsstudio custom: decursio_companion:ie_sawmill/stripped_undergarden_wigglewood_log
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_sawmill/stripped_undergarden_wigglewood_log', { "type": "immersiveengineering:sawmill", "energy": 800, "input": [{ "item": "undergarden:stripped_wigglewood_log" }, { "item": "undergarden:stripped_wigglewood_wood" }], "result": { "id": "undergarden:wigglewood_planks", "count": 6 }, "secondaryOutputs": [{ "tag": "c:dusts/wood" }], "strippingSecondaries": [] })
})
// kubejsstudio custom: decursio_companion:ie_sawmill/undergarden_ancient_root
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_sawmill/undergarden_ancient_root', { "type": "immersiveengineering:sawmill", "energy": 800, "input": { "item": "undergarden:ancient_root" }, "result": { "id": "undergarden:ancient_root_planks", "count": 6 }, "secondaryOutputs": [{ "tag": "c:dusts/wood" }], "strippingSecondaries": [] })
})
// kubejsstudio custom: decursio_companion:ie_sawmill/witchery_alder_log
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_sawmill/witchery_alder_log', { "type": "immersiveengineering:sawmill", "energy": 1600, "input": { "item": "witchery:alder_log" }, "result": { "id": "witchery:alder_planks", "count": 6 }, "secondaryOutputs": [{ "tag": "c:dusts/wood" }], "stripped": { "id": "witchery:stripped_alder_log" }, "strippingSecondaries": [{ "tag": "c:dusts/wood" }] })
})
// kubejsstudio custom: decursio_companion:ie_sawmill/witchery_alder_wood
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_sawmill/witchery_alder_wood', { "type": "immersiveengineering:sawmill", "energy": 1600, "input": { "item": "witchery:alder_wood" }, "result": { "id": "witchery:alder_planks", "count": 6 }, "secondaryOutputs": [{ "tag": "c:dusts/wood" }], "stripped": { "id": "witchery:stripped_alder_wood" }, "strippingSecondaries": [{ "tag": "c:dusts/wood" }] })
})
// kubejsstudio custom: decursio_companion:ie_sawmill/stripped_witchery_alder_log
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_sawmill/stripped_witchery_alder_log', { "type": "immersiveengineering:sawmill", "energy": 800, "input": [{ "item": "witchery:stripped_alder_log" }, { "item": "witchery:stripped_alder_wood" }], "result": { "id": "witchery:alder_planks", "count": 6 }, "secondaryOutputs": [{ "tag": "c:dusts/wood" }], "strippingSecondaries": [] })
})
// kubejsstudio custom: decursio_companion:ie_sawmill/witchery_hawthorn_log
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_sawmill/witchery_hawthorn_log', { "type": "immersiveengineering:sawmill", "energy": 1600, "input": { "item": "witchery:hawthorn_log" }, "result": { "id": "witchery:hawthorn_planks", "count": 6 }, "secondaryOutputs": [{ "tag": "c:dusts/wood" }], "stripped": { "id": "witchery:stripped_hawthorn_log" }, "strippingSecondaries": [{ "tag": "c:dusts/wood" }] })
})
// kubejsstudio custom: decursio_companion:ie_sawmill/witchery_hawthorn_wood
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_sawmill/witchery_hawthorn_wood', { "type": "immersiveengineering:sawmill", "energy": 1600, "input": { "item": "witchery:hawthorn_wood" }, "result": { "id": "witchery:hawthorn_planks", "count": 6 }, "secondaryOutputs": [{ "tag": "c:dusts/wood" }], "stripped": { "id": "witchery:stripped_hawthorn_wood" }, "strippingSecondaries": [{ "tag": "c:dusts/wood" }] })
})
// kubejsstudio custom: decursio_companion:ie_sawmill/stripped_witchery_hawthorn_log
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_sawmill/stripped_witchery_hawthorn_log', { "type": "immersiveengineering:sawmill", "energy": 800, "input": [{ "item": "witchery:stripped_hawthorn_log" }, { "item": "witchery:stripped_hawthorn_wood" }], "result": { "id": "witchery:hawthorn_planks", "count": 6 }, "secondaryOutputs": [{ "tag": "c:dusts/wood" }], "strippingSecondaries": [] })
})
// kubejsstudio custom: decursio_companion:ie_sawmill/witchery_rowan_log
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_sawmill/witchery_rowan_log', { "type": "immersiveengineering:sawmill", "energy": 1600, "input": { "item": "witchery:rowan_log" }, "result": { "id": "witchery:rowan_planks", "count": 6 }, "secondaryOutputs": [{ "tag": "c:dusts/wood" }], "stripped": { "id": "witchery:stripped_rowan_log" }, "strippingSecondaries": [{ "tag": "c:dusts/wood" }] })
})
// kubejsstudio custom: decursio_companion:ie_sawmill/witchery_rowan_wood
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_sawmill/witchery_rowan_wood', { "type": "immersiveengineering:sawmill", "energy": 1600, "input": { "item": "witchery:rowan_wood" }, "result": { "id": "witchery:rowan_planks", "count": 6 }, "secondaryOutputs": [{ "tag": "c:dusts/wood" }], "stripped": { "id": "witchery:stripped_rowan_wood" }, "strippingSecondaries": [{ "tag": "c:dusts/wood" }] })
})
// kubejsstudio custom: decursio_companion:ie_sawmill/stripped_witchery_rowan_log
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_sawmill/stripped_witchery_rowan_log', { "type": "immersiveengineering:sawmill", "energy": 800, "input": [{ "item": "witchery:stripped_rowan_log" }, { "item": "witchery:stripped_rowan_wood" }], "result": { "id": "witchery:rowan_planks", "count": 6 }, "secondaryOutputs": [{ "tag": "c:dusts/wood" }], "strippingSecondaries": [] })
})
// kubejsstudio custom: decursio_companion:ie_squeezer/minecraft_torchflower_seeds
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_squeezer/minecraft_torchflower_seeds', { "type": "immersiveengineering:squeezer", "energy": 6400, "fluid": { "id": "immersiveengineering:plantoil", "amount": 100 }, "input": { "item": "minecraft:torchflower_seeds" } })
})
// kubejsstudio custom: decursio_companion:ie_squeezer/minecraft_pitcher_pod
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_squeezer/minecraft_pitcher_pod', { "type": "immersiveengineering:squeezer", "energy": 6400, "fluid": { "id": "immersiveengineering:plantoil", "amount": 100 }, "input": { "item": "minecraft:pitcher_pod" } })
})
// kubejsstudio custom: decursio_companion:ie_squeezer/minecraft_cocoa_beans
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_squeezer/minecraft_cocoa_beans', { "type": "immersiveengineering:squeezer", "energy": 6400, "fluid": { "id": "immersiveengineering:plantoil", "amount": 80 }, "input": { "item": "minecraft:cocoa_beans" } })
})
// kubejsstudio custom: decursio_companion:ie_squeezer/minecraft_sunflower
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_squeezer/minecraft_sunflower', { "type": "immersiveengineering:squeezer", "energy": 6400, "fluid": { "id": "immersiveengineering:plantoil", "amount": 120 }, "input": { "item": "minecraft:sunflower" } })
})
// kubejsstudio custom: decursio_companion:ie_squeezer/natures_spirit_olives
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_squeezer/natures_spirit_olives', { "type": "immersiveengineering:squeezer", "energy": 6400, "fluid": { "id": "immersiveengineering:plantoil", "amount": 140 }, "input": { "item": "natures_spirit:olives" } })
})
// kubejsstudio custom: decursio_companion:ie_squeezer/natures_spirit_coconut
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_squeezer/natures_spirit_coconut', { "type": "immersiveengineering:squeezer", "energy": 6400, "fluid": { "id": "immersiveengineering:plantoil", "amount": 160 }, "input": { "item": "natures_spirit:coconut" } })
})
// kubejsstudio custom: decursio_companion:ie_squeezer/natures_spirit_coconut_half
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_squeezer/natures_spirit_coconut_half', { "type": "immersiveengineering:squeezer", "energy": 6400, "fluid": { "id": "immersiveengineering:plantoil", "amount": 80 }, "input": { "item": "natures_spirit:coconut_half" } })
})
// kubejsstudio custom: decursio_companion:ie_squeezer/farmersdelight_rice
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_squeezer/farmersdelight_rice', { "type": "immersiveengineering:squeezer", "energy": 6400, "fluid": { "id": "immersiveengineering:plantoil", "amount": 60 }, "input": { "item": "farmersdelight:rice" } })
})
// kubejsstudio custom: decursio_companion:ie_squeezer/eternal_starlight_crinoa_seeds
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_squeezer/eternal_starlight_crinoa_seeds', { "type": "immersiveengineering:squeezer", "energy": 6400, "fluid": { "id": "immersiveengineering:plantoil", "amount": 80 }, "input": { "item": "eternal_starlight:crinoa_seeds" } })
})
// kubejsstudio custom: decursio_companion:ie_squeezer/eternal_starlight_nocturnal_millet_seeds
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_squeezer/eternal_starlight_nocturnal_millet_seeds', { "type": "immersiveengineering:squeezer", "energy": 6400, "fluid": { "id": "immersiveengineering:plantoil", "amount": 80 }, "input": { "item": "eternal_starlight:nocturnal_millet_seeds" } })
})
// kubejsstudio custom: decursio_companion:ie_squeezer/eternal_starlight_pungency_fruit_seeds
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_squeezer/eternal_starlight_pungency_fruit_seeds', { "type": "immersiveengineering:squeezer", "energy": 6400, "fluid": { "id": "immersiveengineering:plantoil", "amount": 80 }, "input": { "item": "eternal_starlight:pungency_fruit_seeds" } })
})
// kubejsstudio custom: decursio_companion:ie_squeezer/undergarden_gloomgourd_seeds
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_squeezer/undergarden_gloomgourd_seeds', { "type": "immersiveengineering:squeezer", "energy": 6400, "fluid": { "id": "immersiveengineering:plantoil", "amount": 60 }, "input": { "item": "undergarden:gloomgourd_seeds" } })
})
// kubejsstudio custom: decursio_companion:ie_squeezer/undergarden_underbeans
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_squeezer/undergarden_underbeans', { "type": "immersiveengineering:squeezer", "energy": 6400, "fluid": { "id": "immersiveengineering:plantoil", "amount": 80 }, "input": { "item": "undergarden:underbeans" } })
})
// kubejsstudio custom: decursio_companion:ie_squeezer/goety_henbane_seeds
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_squeezer/goety_henbane_seeds', { "type": "immersiveengineering:squeezer", "energy": 6400, "fluid": { "id": "immersiveengineering:plantoil", "amount": 80 }, "input": { "item": "goety:henbane_seeds" } })
})
// kubejsstudio custom: decursio_companion:ie_squeezer/goety_nightshade_seeds
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_squeezer/goety_nightshade_seeds', { "type": "immersiveengineering:squeezer", "energy": 6400, "fluid": { "id": "immersiveengineering:plantoil", "amount": 80 }, "input": { "item": "goety:nightshade_seeds" } })
})
// kubejsstudio custom: decursio_companion:ie_squeezer/witchery_belladonna_seeds
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_squeezer/witchery_belladonna_seeds', { "type": "immersiveengineering:squeezer", "energy": 6400, "fluid": { "id": "immersiveengineering:plantoil", "amount": 80 }, "input": { "item": "witchery:belladonna_seeds" } })
})
// kubejsstudio custom: decursio_companion:ie_squeezer/witchery_mandrake_seeds
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_squeezer/witchery_mandrake_seeds', { "type": "immersiveengineering:squeezer", "energy": 6400, "fluid": { "id": "immersiveengineering:plantoil", "amount": 80 }, "input": { "item": "witchery:mandrake_seeds" } })
})
// kubejsstudio custom: decursio_companion:ie_squeezer/witchery_snowbell_seeds
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_squeezer/witchery_snowbell_seeds', { "type": "immersiveengineering:squeezer", "energy": 6400, "fluid": { "id": "immersiveengineering:plantoil", "amount": 80 }, "input": { "item": "witchery:snowbell_seeds" } })
})
// kubejsstudio custom: decursio_companion:ie_squeezer/witchery_water_artichoke_seeds
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_squeezer/witchery_water_artichoke_seeds', { "type": "immersiveengineering:squeezer", "energy": 6400, "fluid": { "id": "immersiveengineering:plantoil", "amount": 80 }, "input": { "item": "witchery:water_artichoke_seeds" } })
})
// kubejsstudio custom: decursio_companion:ie_squeezer/witchery_wolfsbane_seeds
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_squeezer/witchery_wolfsbane_seeds', { "type": "immersiveengineering:squeezer", "energy": 6400, "fluid": { "id": "immersiveengineering:plantoil", "amount": 80 }, "input": { "item": "witchery:wolfsbane_seeds" } })
})
// kubejsstudio custom: decursio_companion:ie_squeezer/witchery_wormwood_seeds
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_squeezer/witchery_wormwood_seeds', { "type": "immersiveengineering:squeezer", "energy": 6400, "fluid": { "id": "immersiveengineering:plantoil", "amount": 80 }, "input": { "item": "witchery:wormwood_seeds" } })
})
// kubejsstudio custom: decursio_companion:ie_squeezer/minecraft_wet_sponge
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_squeezer/minecraft_wet_sponge', { "type": "immersiveengineering:squeezer", "energy": 6400, "fluid": { "id": "minecraft:water", "amount": 1000 }, "input": { "item": "minecraft:wet_sponge" }, "result": { "id": "minecraft:sponge" } })
})
// kubejsstudio custom: decursio_companion:ie_squeezer/minecraft_ice
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_squeezer/minecraft_ice', { "type": "immersiveengineering:squeezer", "energy": 6400, "fluid": { "id": "minecraft:water", "amount": 1000 }, "input": { "item": "minecraft:ice" } })
})
// kubejsstudio custom: decursio_companion:ie_squeezer/minecraft_snow_block
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_squeezer/minecraft_snow_block', { "type": "immersiveengineering:squeezer", "energy": 6400, "fluid": { "id": "minecraft:water", "amount": 250 }, "input": { "item": "minecraft:snow_block" } })
})
// kubejsstudio custom: decursio_companion:ie_squeezer/minecraft_cactus
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_squeezer/minecraft_cactus', { "type": "immersiveengineering:squeezer", "energy": 6400, "fluid": { "id": "minecraft:water", "amount": 250 }, "input": { "item": "minecraft:cactus" }, "result": { "id": "minecraft:green_dye" } })
})
// kubejsstudio custom: decursio_companion:ie_squeezer/eternal_starlight_lunaris_cactus_gel
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/ie_squeezer/eternal_starlight_lunaris_cactus_gel', { "type": "immersiveengineering:squeezer", "energy": 6400, "fluid": { "id": "minecraft:water", "amount": 250 }, "input": { "item": "eternal_starlight:lunaris_cactus_gel" } })
})
// kubejsstudio custom: decursio_companion:rolling/adamant_rod
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/rolling/adamant_rod', {
    type: 'railcraft:rolling',
    pattern: ['a', 'a'],
    key: { a: { tag: 'c:ingots/adamant' } },
    result: { id: 'emendatusenigmatica:adamant_rod', count: 1 }
  })
})
// kubejsstudio custom: decursio_companion:rolling/aluminum_rod
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/rolling/aluminum_rod', {
    type: 'railcraft:rolling',
    pattern: ['a', 'a'],
    key: { a: { tag: 'c:ingots/aluminum' } },
    result: { id: 'emendatusenigmatica:aluminum_rod', count: 1 }
  })
})
// kubejsstudio custom: decursio_companion:rolling/bronze_rod
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/rolling/bronze_rod', {
    type: 'railcraft:rolling',
    pattern: ['a', 'a'],
    key: { a: { tag: 'c:ingots/bronze' } },
    result: { id: 'emendatusenigmatica:bronze_rod', count: 1 }
  })
})
// kubejsstudio custom: decursio_companion:rolling/copper_rod
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/rolling/copper_rod', {
    type: 'railcraft:rolling',
    pattern: ['a', 'a'],
    key: { a: { tag: 'c:ingots/copper' } },
    result: { id: 'emendatusenigmatica:copper_rod', count: 1 }
  })
})
// kubejsstudio custom: decursio_companion:rolling/gold_rod
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/rolling/gold_rod', {
    type: 'railcraft:rolling',
    pattern: ['a', 'a'],
    key: { a: { tag: 'c:ingots/gold' } },
    result: { id: 'emendatusenigmatica:gold_rod', count: 1 }
  })
})
// kubejsstudio custom: decursio_companion:rolling/invar_rod
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/rolling/invar_rod', {
    type: 'railcraft:rolling',
    pattern: ['a', 'a'],
    key: { a: { tag: 'c:ingots/invar' } },
    result: { id: 'emendatusenigmatica:invar_rod', count: 1 }
  })
})
// kubejsstudio custom: decursio_companion:rolling/iron_rod
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/rolling/iron_rod', {
    type: 'railcraft:rolling',
    pattern: ['a', 'a'],
    key: { a: { tag: 'c:ingots/iron' } },
    result: { id: 'emendatusenigmatica:iron_rod', count: 1 }
  })
})
// kubejsstudio custom: decursio_companion:rolling/netherite_rod
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/rolling/netherite_rod', {
    type: 'railcraft:rolling',
    pattern: ['a', 'a'],
    key: { a: { tag: 'c:ingots/netherite' } },
    result: { id: 'emendatusenigmatica:netherite_rod', count: 1 }
  })
})
// kubejsstudio custom: decursio_companion:rolling/osmium_rod
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/rolling/osmium_rod', {
    type: 'railcraft:rolling',
    pattern: ['a', 'a'],
    key: { a: { tag: 'c:ingots/osmium' } },
    result: { id: 'emendatusenigmatica:osmium_rod', count: 1 }
  })
})
// kubejsstudio custom: decursio_companion:rolling/steel_rod
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/rolling/steel_rod', {
    type: 'railcraft:rolling',
    pattern: ['a', 'a'],
    key: { a: { tag: 'c:ingots/steel' } },
    result: { id: 'emendatusenigmatica:steel_rod', count: 1 }
  })
})
// kubejsstudio custom: decursio_companion:rolling/uranium_rod
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/rolling/uranium_rod', {
    type: 'railcraft:rolling',
    pattern: ['a', 'a'],
    key: { a: { tag: 'c:ingots/uranium' } },
    result: { id: 'emendatusenigmatica:uranium_rod', count: 1 }
  })
})
// kubejsstudio custom: mazusfurnaces:kiln/sulfur_powder
ServerEvents.generateData('after_mods', event => {
  event.json(
    'mazusfurnaces:recipe/kiln/sulfur_powder',
    {
      "type": "mazusfurnaces:kiln",
      "category": "misc",
      "ingredient": { "item": "mazusfurnaces:sulfur_slag" },
      "result": { "id": "emendatusenigmatica:sulfur_dust" },
      "experience": 0.2,
      "cookingtime": 200,
      "min_temperature": 450,
      "chance": 0.5
    }
  )
})
// kubejsstudio custom: immersiveengineering:crusher/coal
ServerEvents.generateData('after_mods', event => {
  event.json(
    'immersiveengineering:recipe/crusher/coal',
    {
      "neoforge:conditions": [
        {
          "type": "almostunified:conditional",
          "conditions_met": true,
          "original_conditions": [
            {
              "type": "neoforge:not",
              "value": { "type": "neoforge:tag_empty", "tag": "c:dusts/coal" }
            }
          ]
        }
      ],
      "type": "immersiveengineering:crusher",
      "energy": 2400,
      "input": { "item": "minecraft:coal" },
      "result": { "item": "emendatusenigmatica:coal_dust" },
      "secondaries": [
        {
          "chance": 0.10,
          "conditions": [
            {
              "type": "neoforge:not",
              "value": { "type": "neoforge:tag_empty", "tag": "c:dusts/sulfur" }
            }
          ],
          "output": { "item": "emendatusenigmatica:sulfur_dust" }
        }
      ]
    }
  )
})
// kubejsstudio custom: immersiveengineering:crusher/raw_ore_lead
ServerEvents.generateData('after_mods', event => {
  event.json(
    'immersiveengineering:recipe/crusher/raw_ore_lead',
    {
      "type": "immersiveengineering:crusher",
      "energy": 6000,
      "input": { "tag": "c:raw_materials/lead" },
      "result": { "item": "emendatusenigmatica:lead_dust" },
      "secondaries": [
        {
          "chance": 0.33333334,
          "output": { "item": "emendatusenigmatica:lead_dust" }
        },
        {
          "chance": 0.036,
          "conditions": [
            {
              "type": "neoforge:not",
              "value": { "type": "neoforge:tag_empty", "tag": "c:dusts/sulfur" }
            }
          ],
          "output": { "item": "emendatusenigmatica:sulfur_dust" }
        }
      ]
    }
  )
})
// kubejsstudio custom: immersiveengineering:crusher/raw_ore_nickel
ServerEvents.generateData('after_mods', event => {
  event.json(
    'immersiveengineering:recipe/crusher/raw_ore_nickel',
    {
      "type": "immersiveengineering:crusher",
      "energy": 6000,
      "input": { "tag": "c:raw_materials/nickel" },
      "result": { "item": "emendatusenigmatica:nickel_dust" },
      "secondaries": [
        {
          "chance": 0.33333334,
          "output": { "item": "emendatusenigmatica:nickel_dust" }
        },
        {
          "chance": 0.036,
          "conditions": [
            {
              "type": "neoforge:not",
              "value": { "type": "neoforge:tag_empty", "tag": "c:dusts/sulfur" }
            }
          ],
          "output": { "item": "emendatusenigmatica:sulfur_dust" }
        }
      ]
    }
  )
})
// kubejsstudio custom: immersiveengineering:crusher/raw_block_lead
ServerEvents.generateData('after_mods', event => {
  event.json(
    'immersiveengineering:recipe/crusher/raw_block_lead',
    {
      "type": "immersiveengineering:crusher",
      "energy": 54000,
      "input": { "tag": "c:storage_blocks/raw_lead" },
      "result": {
        "basePredicate": { "item": "emendatusenigmatica:lead_dust" },
        "count": 12
      },
      "secondaries": [
        {
          "chance": 0.34,
          "conditions": [
            {
              "type": "neoforge:not",
              "value": { "type": "neoforge:tag_empty", "tag": "c:dusts/sulfur" }
            }
          ],
          "output": { "item": "emendatusenigmatica:sulfur_dust" }
        }
      ]
    }
  )
})
// kubejsstudio custom: immersiveengineering:crusher/raw_block_nickel
ServerEvents.generateData('after_mods', event => {
  event.json(
    'immersiveengineering:recipe/crusher/raw_block_nickel',
    {
      "type": "immersiveengineering:crusher",
      "energy": 54000,
      "input": { "tag": "c:storage_blocks/raw_nickel" },
      "result": {
        "basePredicate": { "item": "emendatusenigmatica:nickel_dust" },
        "count": 12
      },
      "secondaries": [
        {
          "chance": 0.34,
          "conditions": [
            {
              "type": "neoforge:not",
              "value": { "type": "neoforge:tag_empty", "tag": "c:dusts/sulfur" }
            }
          ],
          "output": { "item": "emendatusenigmatica:sulfur_dust" }
        }
      ]
    }
  )
})
// kubejsstudio custom: immersiveengineering:crusher/glowstone
ServerEvents.generateData('after_mods', event => {
  event.json(
    'immersiveengineering:recipe/crusher/glowstone',
    {
      "type": "immersiveengineering:crusher",
      "energy": 3200,
      "input": { "item": "minecraft:glowstone" },
      "result": { "count": 4, "id": "minecraft:glowstone_dust" },
      "secondaries": [
        {
          "chance": 0.5,
          "conditions": [
            {
              "type": "neoforge:not",
              "value": { "type": "neoforge:tag_empty", "tag": "c:dusts/sulfur" }
            }
          ],
          "output": { "item": "emendatusenigmatica:sulfur_dust" }
        }
      ]
    }
  )
})
// kubejsstudio custom: immersiveengineering:crusher/raw_ore_copper
ServerEvents.generateData('after_mods', event => {
  event.json(
    'immersiveengineering:recipe/crusher/raw_ore_copper',
    {
      "type": "immersiveengineering:crusher",
      "energy": 6000,
      "input": { "tag": "c:raw_materials/copper" },
      "result": { "item": "emendatusenigmatica:copper_dust" },
      "secondaries": [
        {
          "chance": 0.33333334,
          "output": { "item": "emendatusenigmatica:copper_dust" }
        },
        {
          "chance": 0.036,
          "conditions": [
            {
              "type": "neoforge:not",
              "value": { "type": "neoforge:tag_empty", "tag": "c:dusts/sulfur" }
            }
          ],
          "output": { "item": "emendatusenigmatica:sulfur_dust" }
        }
      ]
    }
  )
})
// kubejsstudio custom: immersiveengineering:crusher/raw_block_copper
ServerEvents.generateData('after_mods', event => {
  event.json(
    'immersiveengineering:recipe/crusher/raw_block_copper',
    {
      "type": "immersiveengineering:crusher",
      "energy": 54000,
      "input": { "tag": "c:storage_blocks/raw_copper" },
      "result": {
        "basePredicate": { "item": "emendatusenigmatica:copper_dust" },
        "count": 12
      },
      "secondaries": [
        {
          "chance": 0.34,
          "conditions": [
            {
              "type": "neoforge:not",
              "value": { "type": "neoforge:tag_empty", "tag": "c:dusts/sulfur" }
            }
          ],
          "output": { "item": "emendatusenigmatica:sulfur_dust" }
        }
      ]
    }
  )
})
// kubejsstudio custom: techreborn:extractor/rubber_from_rubber_sapling
ServerEvents.generateData('after_mods', event => {
  event.json(
    'techreborn:recipe/extractor/rubber_from_rubber_sapling',
    {
      "type": "techreborn:extractor",
      "ingredients": [{ "item": "techreborn:rubber_sapling" }],
      "outputs": [{ "count": 1, "id": "techreborn:sap" }],
      "power": 10,
      "time": 300
    }
  )
})
// kubejsstudio custom: techreborn:extractor/rubber_from_log
ServerEvents.generateData('after_mods', event => {
  event.json(
    'techreborn:recipe/extractor/rubber_from_log',
    {
      "type": "techreborn:extractor",
      "ingredients": [{ "tag": "techreborn:rubber_logs" }],
      "outputs": [{ "count": 1, "id": "techreborn:sap" }],
      "power": 10,
      "time": 300
    }
  )
})
// kubejsstudio custom: techreborn:extractor/rubber_from_slime_ball
ServerEvents.generateData('after_mods', event => {
  event.json(
    'techreborn:recipe/extractor/rubber_from_slime_ball',
    {
      "type": "techreborn:extractor",
      "ingredients": [{ "item": "minecraft:slime_ball" }],
      "outputs": [{ "count": 2, "id": "techreborn:sap" }],
      "power": 10,
      "time": 300
    }
  )
})
// kubejsstudio custom: decursio_companion:bottling/raw_rubber
ServerEvents.generateData('after_mods', event => {
  event.json(
    'decursio_companion:recipe/bottling/raw_rubber',
    {
      "type": "immersiveengineering:bottling_machine",
      "fluid": { "amount": 250, "fluid": "immersiveengineering:vinegar" },
      "input": { "item": "techreborn:sap" },
      "results": [{ "id": "techreborn:raw_rubber" }]
    }
  )
})
// kubejsstudio custom: decursio_companion:refinery/vinegar
ServerEvents.generateData('after_mods', event => {
  event.json(
    'decursio_companion:recipe/refinery/vinegar',
    {
      "type": "immersiveengineering:refinery",
      "energy": 120,
      "input0": { "amount": 4, "fluid": "immersiveengineering:acetaldehyde" },
      "input1": { "amount": 12, "fluid": "minecraft:water" },
      "result": { "amount": 16, "id": "immersiveengineering:vinegar" }
    }
  )
})
// kubejsstudio custom: techreborn:extractor/rubber_from_sap
ServerEvents.generateData('after_mods', event => {
  event.json(
    'techreborn:recipe/extractor/rubber_from_sap',
    {
      "type": "techreborn:extractor",
      "ingredients": [{ "item": "techreborn:sap" }],
      "outputs": [{ "count": 3, "id": "techreborn:raw_rubber" }],
      "power": 10,
      "time": 300
    }
  )
})
// kubejsstudio custom: techreborn:centrifuge/sap
ServerEvents.generateData('after_mods', event => {
  event.json(
    'techreborn:recipe/centrifuge/sap',
    {
      "type": "techreborn:centrifuge",
      "ingredients": [{ "count": 4, "item": "techreborn:sap" }],
      "outputs": [{ "count": 14, "id": "techreborn:raw_rubber" }],
      "power": 5,
      "time": 1300
    }
  )
})
// kubejsstudio custom: decursio_companion:alloy_furnace/rubber_from_sulfur_dust
ServerEvents.generateData('after_mods', event => {
  event.json(
    'decursio_companion:recipe/alloy_furnace/rubber_from_sulfur_dust',
    {
      "type": "immersiveengineering:alloy",
      "input0": { "basePredicate": { "item": "techreborn:raw_rubber" }, "count": 8 },
      "input1": { "basePredicate": { "tag": "c:dusts/sulfur" }, "count": 1 },
      "result": {
        "basePredicate": { "item": "techreborn:rubber" },
        "count": 8
      }
    }
  )
})
// kubejsstudio custom: decursio_companion:alloy_furnace/rubber_from_small_sulfur_dust
ServerEvents.generateData('after_mods', event => {
  event.json(
    'decursio_companion:recipe/alloy_furnace/rubber_from_small_sulfur_dust',
    {
      "type": "immersiveengineering:alloy",
      "input0": { "basePredicate": { "item": "techreborn:raw_rubber" }, "count": 2 },
      "input1": { "basePredicate": { "tag": "c:small_dusts/sulfur" }, "count": 1 },
      "result": {
        "basePredicate": { "item": "techreborn:rubber" },
        "count": 2
      }
    }
  )
})
// kubejsstudio custom: decursio_companion:arcfurnace/rubber_from_sulfur_dust
ServerEvents.generateData('after_mods', event => {
  event.json(
    'decursio_companion:recipe/arcfurnace/rubber_from_sulfur_dust',
    {
      "type": "immersiveengineering:arc_furnace",
      "additives": [{ "tag": "c:dusts/sulfur" }],
      "energy": 51200,
      "input": { "basePredicate": { "item": "techreborn:raw_rubber" }, "count": 8 },
      "results": [{ "basePredicate": { "item": "techreborn:rubber" }, "count": 8 }],
      "time": 200
    }
  )
})
// kubejsstudio custom: decursio_companion:arcfurnace/rubber_from_small_sulfur_dust
ServerEvents.generateData('after_mods', event => {
  event.json(
    'decursio_companion:recipe/arcfurnace/rubber_from_small_sulfur_dust',
    {
      "type": "immersiveengineering:arc_furnace",
      "additives": [{ "basePredicate": { "tag": "c:small_dusts/sulfur" }, "count": 1 }],
      "energy": 12800,
      "input": { "basePredicate": { "item": "techreborn:raw_rubber" }, "count": 2 },
      "results": [{ "basePredicate": { "item": "techreborn:rubber" }, "count": 2 }],
      "time": 200
    }
  )
})
// kubejsstudio custom: decursio_companion:crusher/raw_ore_bauxite
ServerEvents.generateData('after_mods', event => {
  event.json(
    'decursio_companion:recipe/crusher/raw_ore_bauxite',
    {
      "neoforge:conditions": [
        {
          "type": "almostunified:conditional",
          "conditions_met": true,
          "original_conditions": [
            {
              "type": "neoforge:not",
              "value": { "type": "neoforge:tag_empty", "tag": "c:dusts/bauxite" }
            },
            {
              "type": "neoforge:not",
              "value": {
                "type": "neoforge:tag_empty",
                "tag": "c:raw_materials/bauxite"
              }
            }
          ]
        }
      ],
      "type": "immersiveengineering:crusher",
      "energy": 6000,
      "input": { "tag": "c:raw_materials/bauxite" },
      "result": { "item": "emendatusenigmatica:bauxite_dust" },
      "secondaries": [
        {
          "chance": 0.33333334,
          "output": { "item": "emendatusenigmatica:bauxite_dust" }
        }
      ]
    }
  )
})
// kubejsstudio custom: decursio_companion:crusher/raw_block_bauxite
ServerEvents.generateData('after_mods', event => {
  event.json(
    'decursio_companion:recipe/crusher/raw_block_bauxite',
    {
      "neoforge:conditions": [
        {
          "type": "almostunified:conditional",
          "conditions_met": true,
          "original_conditions": [
            {
              "type": "neoforge:not",
              "value": { "type": "neoforge:tag_empty", "tag": "c:dusts/bauxite" }
            },
            {
              "type": "neoforge:not",
              "value": {
                "type": "neoforge:tag_empty",
                "tag": "c:storage_blocks/raw_bauxite"
              }
            }
          ]
        }
      ],
      "type": "immersiveengineering:crusher",
      "energy": 54000,
      "input": { "tag": "c:storage_blocks/raw_bauxite" },
      "result": {
        "basePredicate": { "item": "emendatusenigmatica:bauxite_dust" },
        "count": 12
      }
    }
  )
})
// kubejsstudio custom: decursio_companion:arcfurnace/aluminum
ServerEvents.generateData('after_mods', event => {
  event.json(
    'decursio_companion:recipe/arcfurnace/aluminum',
    {
      "type": "immersiveengineering:arc_furnace",
      "additives": [
        { "tag": "decursio_companion:flux_sources" },
        { "tag": "c:dusts/coke" }
      ],
      "energy": 204800,
      "input": {
        "basePredicate": { "tag": "c:dusts/bauxite" },
        "count": 4
      },
      "results": [
        {
          "basePredicate": { "item": "emendatusenigmatica:aluminum_ingot" },
          "count": 1
        }
      ],
      "slag": { "tag": "c:slag" },
      "time": 200
    }
  )
})
// kubejsstudio custom: decursio_companion:rolling/revolver_barrel
ServerEvents.generateData('after_mods', event => {
  event.json(
    'decursio_companion:recipe/rolling/revolver_barrel',
    {
      "type": "railcraft:rolling",
      "key": { "a": { "tag": "c:rods/steel" } },
      "pattern": ["  a", " a ", "a  "],
      "result": { "count": 1, "id": "immersiveengineering:gunpart_barrel" }
    }
  )
})
// kubejsstudio custom: decursio_companion:fusion_reactor/grains_of_infnity
ServerEvents.generateData('after_mods', event => {
    event.json(
      'decursio_companion:recipe/fusion_reactor/grains_of_infnity',
      {
        "type": "techreborn:fusion_reactor",
        "ingredients": [
          {"count":1,"item":"thaumaturge:void_seed"},
          {"count":1,"item":"ae2:singularity"}
        ],
        "minSize": 1,
        "outputs": [{"count":4,"id":"enderio:grains_of_infinity"}],
        "power": 1,
        "startEnergy": 90000000,
        "time": 512
      }
    )
})
// kubejsstudio custom: decursio_companion:grinder/iridium_dust
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/grinder/iridium_dust', {
    type: 'techreborn:grinder',
    ingredients: [{ tag: 'c:ingots/iridium' }],
    outputs: [{ count: 1, id: 'emendatusenigmatica:iridium_dust' }],
    power: 5,
    time: 200
  })
})
// kubejsstudio custom: decursio_companion:grinder/iridium_dust_from_block
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/grinder/iridium_dust_from_block', {
    type: 'techreborn:grinder',
    ingredients: [{ tag: 'c:storage_blocks/iridium' }],
    outputs: [{ count: 9, id: 'emendatusenigmatica:iridium_dust' }],
    power: 5,
    time: 1500
  })
})
// kubejsstudio custom: decursio_companion:grinder/iridium_dust_from_raw
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/grinder/iridium_dust_from_raw', {
    type: 'techreborn:grinder',
    ingredients: [{ tag: 'c:raw_materials/iridium' }],
    outputs: [{ count: 1, id: 'emendatusenigmatica:iridium_dust' }],
    power: 5,
    time: 270
  })
})

// --- ENDER IO SAG MILL ---
// kubejsstudio custom: decursio_companion:sag_milling/iridium_ingot
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/sag_milling/iridium_ingot', {
    type: 'enderio:sag_milling',
    bonus: 'none',
    energy: 2400,
    input: { tag: 'c:ingots/iridium' },
    outputs: [{ item: { count: 1, id: 'emendatusenigmatica:iridium_dust' } }]
  })
})
// kubejsstudio custom: decursio_companion:sag_milling/raw_iridium
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/sag_milling/raw_iridium', {
    type: 'enderio:sag_milling',
    energy: 2400,
    input: { tag: 'c:raw_materials/iridium' },
    outputs: [
      { item: { count: 1, id: 'emendatusenigmatica:iridium_dust' } },
      { chance: 0.33, item: { count: 1, id: 'emendatusenigmatica:iridium_dust' } }
    ]
  })
})

// --- MEKANISM CRUSHER & ENRICHMENT CHAMBER ---
// kubejsstudio custom: decursio_companion:mekanism/crushing/iridium_ingot
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/mekanism/crushing/iridium_ingot', {
    type: 'mekanism:crushing',
    input: { count: 1, tag: 'c:ingots/iridium' },
    output: { count: 1, id: 'emendatusenigmatica:iridium_dust' }
  })
})
// kubejsstudio custom: decursio_companion:mekanism/enriching/raw_iridium
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/mekanism/enriching/raw_iridium', {
    type: 'mekanism:enriching',
    input: { count: 3, tag: 'c:raw_materials/iridium' },
    output: { count: 4, id: 'emendatusenigmatica:iridium_dust' }
  })
})

// --- ORITECH PULVERIZER & FRAGMENT FORGE ---
// kubejsstudio custom: decursio_companion:oritech/pulverizer/iridium_ingot
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/oritech/pulverizer/iridium_ingot', {
    type: 'oritech:pulverizer',
    ingredients: [{ tag: 'c:ingots/iridium' }],
    results: [{ count: 1, id: 'emendatusenigmatica:iridium_dust' }],
    time: 100
  })
})
// kubejsstudio custom: decursio_companion:oritech/pulverizer/raw_iridium
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/oritech/pulverizer/raw_iridium', {
    type: 'oritech:pulverizer',
    ingredients: [{ tag: 'c:raw_materials/iridium' }],
    results: [{ count: 1, id: 'emendatusenigmatica:iridium_dust' }],
    time: 150
  })
})
// kubejsstudio custom: decursio_companion:oritech/grinder/iridium_ingot
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/oritech/grinder/iridium_ingot', {
    type: 'oritech:grinder',
    ingredients: [{ tag: 'c:ingots/iridium' }],
    results: [{ count: 1, id: 'emendatusenigmatica:iridium_dust' }],
    time: 40
  })
})
// --- TECH REBORN INDUSTRIAL BLAST FURNACE ---
// kubejsstudio custom: decursio_companion:blast_furnace/iridium_ingot_from_dust
ServerEvents.generateData('after_mods', event => {
  event.json('decursio_companion:recipe/blast_furnace/iridium_ingot_from_dust', {
    type: 'techreborn:blast_furnace',
    heat: 2000,
    ingredients: [{ tag: 'c:dusts/iridium' }],
    outputs: [{ count: 1, id: 'emendatusenigmatica:iridium_ingot' }],
    power: 128,
    time: 800
  })
})

// kubejsstudio custom: techreborn:fusion_reactor/raw_iridium
ServerEvents.generateData('after_mods', event => {
  event.json(
    'techreborn:recipe/fusion_reactor/raw_iridium',
    {
      "type": "techreborn:fusion_reactor",
      "ingredients": [
        {
          "type": "neoforge:components",
          "items": "techreborn:cell",
          "components": { "techreborn:fluid": "techreborn:wolframium" },
          "strict": false
        },
        {
          "type": "neoforge:components",
          "items": "techreborn:cell",
          "components": { "techreborn:fluid": "techreborn:lithium" },
          "strict": false
        }
      ],
      "minSize": 1,
      "outputs": [{ "count": 1, "id": "emendatusenigmatica:raw_iridium" }],
      "power": 1,
      "startEnergy": 90000000,
      "time": 4096
    }
  )
})
// kubejsstudio custom: techreborn:industrial_grinder/iridium_dust_from_raw_iridium_with_sodium_persulfate
ServerEvents.generateData('after_mods', event => {
  event.json(
    'techreborn:recipe/industrial_grinder/iridium_dust_from_raw_iridium_with_sodium_persulfate',
    {
      "type": "techreborn:industrial_grinder",
      "fluid": {
        "amount": { "value": 1000 },
        "fluid": "techreborn:sodium_persulfate"
      },
      "ingredients": [{ "tag": "c:raw_materials/iridium" }],
      "outputs": [
        { "count": 4, "id": "emendatusenigmatica:iridium_dust" },
        { "count": 3, "id": "techreborn:platinum_small_dust" }
      ],
      "power": 64,
      "time": 100
    }
  )
})
// kubejsstudio custom: techreborn:industrial_grinder/iridium_dust_from_raw_iridium_with_mercury
ServerEvents.generateData('after_mods', event => {
  event.json(
    'techreborn:recipe/industrial_grinder/iridium_dust_from_raw_iridium_with_mercury',
    {
      "type": "techreborn:industrial_grinder",
      "fluid": { "amount": { "value": 1000 }, "fluid": "techreborn:mercury" },
      "ingredients": [{ "tag": "c:raw_materials/iridium" }],
      "outputs": [
        { "count": 3, "id": "emendatusenigmatica:iridium_dust" },
        { "count": 2, "id": "techreborn:platinum_small_dust" }
      ],
      "power": 64,
      "time": 100
    }
  )
})
// kubejsstudio custom: techreborn:industrial_grinder/iridium_dust_from_raw_iridium_with_water
ServerEvents.generateData('after_mods', event => {
  event.json(
    'techreborn:recipe/industrial_grinder/iridium_dust_from_raw_iridium_with_water',
    {
      "type": "techreborn:industrial_grinder",
      "fluid": { "amount": { "value": 1000 }, "fluid": "minecraft:water" },
      "ingredients": [{ "tag": "c:raw_materials/iridium" }],
      "outputs": [
        { "count": 2, "id": "emendatusenigmatica:iridium_dust" },
        { "count": 1, "id": "techreborn:platinum_small_dust" }
      ],
      "power": 64,
      "time": 100
    }
  )
})
// kubejsstudio custom: techreborn:crafting_table/uu_matter/ore/raw_iridium
ServerEvents.generateData('after_mods', event => {
  event.json(
    'techreborn:recipe/crafting_table/uu_matter/ore/raw_iridium',
    {
      "type": "reborncore:padded",
      "pattern": ["UUU", "UU ", "US "],
      "key": {
        "S": { "item": "emendatusenigmatica:raw_platinum" },
        "U": { "item": "techreborn:uu_matter" }
      },
      "result": { "id": "emendatusenigmatica:raw_iridium" }
    }
  )
})
// kubejsstudio custom: techreborn:centrifuge/platinum_dust
ServerEvents.generateData('after_mods', event => {
    event.json(
      'techreborn:recipe/centrifuge/platinum_dust',
      {
        "type": "techreborn:centrifuge",
        "ingredients": [{"count":2,"tag":"c:dusts/platinum"}],
        "outputs": [
          {"count":1,"id":"emendatusenigmatica:iridium_dust"},
          {"count":2,"id":"techreborn:nickel_small_dust"}
        ],
        "power": 5,
        "time": 3000
      }
    )
})
// kubejsstudio custom: techreborn:fusion_reactor/platinum_dust
ServerEvents.generateData('after_mods', event => {
    event.json(
      'techreborn:recipe/fusion_reactor/platinum_dust',
      {
        "type": "techreborn:fusion_reactor",
        "ingredients": [
          {
            "type": "neoforge:components",
            "items": "techreborn:cell",
            "components": {"techreborn:fluid":"techreborn:wolframium"},
            "strict": false
          },
          {
            "type": "neoforge:components",
            "items": "techreborn:cell",
            "components": {"techreborn:fluid":"techreborn:beryllium"},
            "strict": false
          }
        ],
        "minSize": 1,
        "outputs": [{"count":1,"id":"emendatusenigmatica:platinum_dust"}],
        "power": 1,
        "startEnergy": 80000000,
        "time": 1024
      }
    )
})
// kubejsstudio custom: techreborn:chemical_reactor/synthetic_redstone_crystal
ServerEvents.generateData('after_mods', event => {
    event.json(
      'techreborn:recipe/chemical_reactor/synthetic_redstone_crystal',
      {
        "type": "techreborn:chemical_reactor",
        "ingredients": [
          {"count":32,"tag":"c:dusts/redstone"},
          {"tag":"decursio_companion:diamond_equivalent"}
        ],
        "outputs": [{"count":1,"id":"techreborn:synthetic_redstone_crystal"}],
        "power": 50,
        "time": 1200
      }
    )
})
// kubejsstudio custom: decursio_companion:chemical_reactor/certus_quartz_crystal
ServerEvents.generateData('after_mods', event => {
    event.json(
      'decursio_companion:recipe/chemical_reactor/certus_quartz_crystal',
      {
        "type": "techreborn:chemical_reactor",
        "ingredients": [
          {"count":1,"tag":"c:dusts/certus_quartz"},
          {"tag":"c:dusts/salt"}
        ],
        "outputs": [{"count":1,"id":"ae2:certus_quartz_crystal"}],
        "power": 50,
        "time": 1200
      }
    )
})
// kubejsstudio custom: mekanism:control_circuit/basic
ServerEvents.generateData('after_mods', event => {
    event.json(
      'mekanism:recipe/control_circuit/basic',
      {
        "type": "mekanism:metallurgic_infusing",
        "chemical_input": {"amount":20,"tag":"mekanism:redstone"},
        "item_input": {"count":1,"tag":"c:ingots/energetic_alloy"},
        "output": {"count":1,"id":"mekanism:basic_control_circuit"},
        "per_tick_usage": false
      }
    )
})
// kubejsstudio custom: astralsorcery:altar/astrolabe
ServerEvents.generateData('after_mods', event => {
    event.json(
      'astralsorcery:recipe/altar/astrolabe',
      {
        "type": "astralsorcery:altar_crafting",
        "base_focus_shatter_chance": 0.0,
        "duration": 100,
        "effects": [
          "astralsorcery:default_central_beam",
          "astralsorcery:default_lumen_input",
          "astralsorcery:default_relay_input"
        ],
        "grid": {
          "key": {
            "#": {
              "type": "item",
              "ingredient": { "tag": "c:ingots/brass" }
            },
            "A": {
              "type": "item",
              "ingredient": { "tag": "c:gems/aquamarine" }
            },
            "B": {
              "type": "item",
              "ingredient": { "item": "thaumaturge:thaumometer" }
            },
            "C": {
              "type": "item",
              "ingredient": { "item": "thaumaturge:mechanism_simple" }
            },
            "D": {
              "type": "item",
              "ingredient": { "item": "minecraft:spyglass" }
            }
          },
          "pattern": ["#A#","BCD","#A#"],
          "relay_pattern": ["     ","     ","     ","     ","     "]
        },
        "may_chain": true,
        "only_night": true,
        "output_modifiers": [],
        "outputs": [{"count":1,"id":"astralsorcery:astrolabe"}],
        "required_additional_inputs": [],
        "required_fluid": [],
        "required_lumen": [],
        "required_starlight": [],
        "required_type": "illumination"
      }
    )
})
// kubejsstudio custom: astralsorcery:focal_combine/starmetal_ore
ServerEvents.generateData('after_mods', event => {
    event.json(
      'astralsorcery:recipe/focal_combine/starmetal_ore',
      {
        "type": "astralsorcery:focal_combine",
        "color": -15269633,
        "duration": 500,
        "inputs": [{"tag":"c:ores/iron"}],
        "outputs": [{"count":1,"id":"astralsorcery:starmetal_ore"}]
      }
    )
})
// kubejsstudio custom: astralsorcery:altar/attunement_altar
ServerEvents.generateData('after_mods', event => {
    event.json(
      'astralsorcery:recipe/altar/attunement_altar',
      {
        "type": "astralsorcery:altar_crafting",
        "base_focus_shatter_chance": 0.0,
        "duration": 100,
        "effects": [
          "astralsorcery:default_altar_sparkle",
          "astralsorcery:default_central_beam",
          "astralsorcery:default_lumen_input",
          "astralsorcery:default_relay_input"
        ],
        "grid": {
          "key": {
            "C": {"type":"item","ingredient":{"tag":"astralsorcery:crystal"}},
            "F": {
              "type": "item",
              "ingredient": {"item":"astralsorcery:focus_relay"}
            },
            "G": {"type":"item","ingredient":{"tag":"c:ingots/gold"}},
            "M": {"type":"item","ingredient":{"tag":"c:ingots/starmetal"}},
            "R": {
              "type": "item",
              "ingredient": {"item":"astralsorcery:marble_runed"}
            },
            "S": {
              "type": "item",
              "ingredient": {"item":"astralsorcery:resonating_gem"}
            }
          },
          "pattern": [" C ","M M","RFR"],
          "relay_pattern": ["     ","S   S","S   S","GG GG","RRRRR"]
        },
        "may_chain": false,
        "only_night": true,
        "output_modifiers": [],
        "outputs": [{"count":1,"id":"astralsorcery:attunement_altar"}],
        "required_additional_inputs": [],
        "required_fluid": [],
        "required_lumen": [],
        "required_starlight": [],
        "required_type": "resonance"
      }
    )
})
// kubejsstudio custom: decursio_companion:cooking/cheese_from_milk_bottles
ServerEvents.generateData('after_mods', event => {
    event.json(
      'decursio_companion:recipe/cooking/cheese_from_milk_bottles',
      {
        "type": "farmersdelight:cooking",
        "cookingtime": 200,
        "experience": 1.0,
        "ingredients": [
          {"item":"farmersdelight:milk_bottle"},
          {"item":"farmersdelight:milk_bottle"},
          {"item":"farmersdelight:milk_bottle"},
          {"item":"farmersdelight:milk_bottle"},
          {"item":"immersiveengineering:vinegar_bucket"}
        ],
        "recipe_book_tab": "misc",
        "result": {"id":"ad_astra:cheese_block"}
      }
    )
})
// kubejsstudio custom: decursio_companion:cooking/cheese
ServerEvents.generateData('after_mods', event => {
    event.json(
      'decursio_companion:recipe/cooking/cheese',
      {
        "type": "farmersdelight:cooking",
        "cookingtime": 200,
        "experience": 1.0,
        "ingredients": [
          {"item":"minecraft:milk_bucket"},
          {"item":"immersiveengineering:vinegar_bucket"}
        ],
        "recipe_book_tab": "misc",
        "result": {"id":"ad_astra:cheese_block"}
      }
    )
})
// kubejsstudio custom: natures_spirit:pizza
ServerEvents.generateData('after_mods', event => {
    event.json(
      'natures_spirit:recipe/pizza',
      {
        "type": "minecraft:crafting_shapeless",
        "category": "misc",
        "ingredients": [
          {"item":"ad_astra:cheese"},
          {"item":"farmersdelight:tomato_sauce"},
          {"item":"farmersdelight:pie_crust"}
        ],
        "result": {"id":"natures_spirit:whole_pizza"},
        "show_notification": true
      }
    )
})
// kubejsstudio custom: natures_delight:cooking/manakish
ServerEvents.generateData('after_mods', event => {
    event.json(
      'natures_delight:recipe/cooking/manakish',
      {
        "type": "farmersdelight:cooking",
        "cookingtime": 200,
        "experience": 1.0,
        "ingredients": [
          {"tag":"c:doughs/wheat"},
          {"item":"ad_astra:cheese"},
          {"item":"farmersdelight:minced_beef"}
        ],
        "recipe_book_tab": "misc",
        "result": {"id":"natures_delight:manakish"}
      }
    )
})
// kubejsstudio custom: natures_delight:cooking/alfredo_pasta
ServerEvents.generateData('after_mods', event => {
    event.json(
      'natures_delight:recipe/cooking/alfredo_pasta',
      {
        "type": "farmersdelight:cooking",
        "cookingtime": 200,
        "experience": 1.0,
        "ingredients": [
          {"item":"farmersdelight:chicken_cuts"},
          {"tag":"c:foods/pasta"},
          {"item":"ad_astra:cheese"},
          {"item":"natures_spirit:olives"}
        ],
        "recipe_book_tab": "meals",
        "result": {"id":"natures_delight:alfredo_pasta"}
      }
    )
})
// kubejsstudio custom: natures_delight:cooking/turnip_tagine
ServerEvents.generateData('after_mods', event => {
    event.json(
      'natures_delight:recipe/cooking/turnip_tagine',
      {
        "type": "farmersdelight:cooking",
        "cookingtime": 200,
        "experience": 1.0,
        "ingredients": [
          {"item":"minecraft:carrot"},
          {"item":"farmersdelight:tomato_sauce"},
          {"item":"farmersdelight:onion"},
          {"item":"ad_astra:cheese"},
          {"item":"natures_spirit:desert_turnip"}
        ],
        "recipe_book_tab": "meals",
        "result": {"id":"natures_delight:turnip_tagine"}
      }
    )
})
