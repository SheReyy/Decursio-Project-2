// ============================================================================
// firstworks — Recipes (Ported from KubeJS Studio)
// ============================================================================

ServerEvents.recipes(e => {
    const SHAPED_RECIPES = [
      {
        id: 'shaped/bone_axe',
        output: 'firstworks:bone_axe',
        pattern: ['##', '#A', ' A'],
        key: { '#': 'minecraft:bone', A: 'minecraft:stick' }
      },
      {
        id: 'shaped/bone_hoe',
        output: 'firstworks:bone_hoe',
        pattern: ['##', ' A', ' A'],
        key: { '#': 'minecraft:bone', A: 'minecraft:stick' }
      },
      {
        id: 'shaped/bone_knife',
        output: 'firstworks:bone_knife',
        pattern: ['#', 'A'],
        key: { '#': 'minecraft:bone', A: 'minecraft:stick' }
      },
      {
        id: 'shaped/bone_shovel',
        output: 'firstworks:bone_shovel',
        pattern: ['#', 'A', 'A'],
        key: { '#': 'minecraft:bone', A: 'minecraft:stick' }
      },
      {
        id: 'shaped/bone_sword',
        output: 'firstworks:bone_sword',
        pattern: ['#', '#', 'A'],
        key: { '#': 'minecraft:bone', A: 'minecraft:stick' }
      },
      {
        id: 'shaped/hand_spindle',
        output: 'firstworks:hand_spindle',
        pattern: [' B ', ' A ', ' B '],
        key: { A: '#minecraft:slabs', B: '#c:rods/wooden' }
      },
      {
        id: 'shaped/bellows',
        output: 'firstworks:bellows',
        pattern: ['###', 'AAA', '###'],
        key: { A: '#c:leathers', '#': '#minecraft:planks' }
      },
      {
        id: 'shaped/quern',
        output: 'firstworks:quern',
        pattern: ['###', 'ABA', 'CCC'],
        key: {
          A: '#c:cobblestones',
          B: '#c:gears/wood',
          '#': '#c:stones',
          C: '#minecraft:wooden_slabs'
        }
      },
      {
        id: 'shaped/pottery_wheel',
        output: 'firstworks:pottery_wheel',
        pattern: ['###', 'ABA', 'C C'],
        key: {
          A: '#minecraft:wooden_slabs',
          B: 'emendatusenigmatica:wood_gear',
          '#': '#c:cobblestones',
          C: '#minecraft:logs'
        }
      },
      {
        id: 'shaped/raw_hide',
        output: 'firstworks:raw_hide',
        pattern: ['##', '##'],
        key: { '#': 'minecraft:rabbit_hide' },
        group: 'naturalist:leather'
      },
      {
        id: 'shaped/basket',
        output: 'firstworks:basket',
        pattern: ['# #', 'A A', 'BAB'],
        key: {
          '#': '#c:rods/wooden',
          A: 'farmersdelight:canvas',
          B: 'totemic:cedar_leaves'
        }
      },
      {
        id: 'shaped/loom',
        output: 'firstworks:loom',
        pattern: ['###', 'ABA', 'B B'],
        key: {
          '#': '#minecraft:wooden_slabs',
          A: 'emendatusenigmatica:wood_gear',
          B: '#minecraft:planks'
        }
      }
    ]

    const SHAPELESS_RECIPES = [
      {
        id: 'shapeless/raw_hide',
        output: Item.of('firstworks:raw_hide', 4),
        ingredients: ['totemic:buffalo_hide']
      },
      {
        id: 'shapeless/unfired_clay_brick',
        output: Item.of('firstworks:unfired_clay_brick', 2),
        ingredients: ['minecraft:clay_ball', 'minecraft:clay_ball']
      }
    ]

    const SMELTING_RECIPES = [
      {
        id: 'smelting/crucible',
        output: 'firstworks:crucible',
        input: 'firstworks:unfired_crucible',
        xp: 0.1,
        time: 200
      }
    ]

    const CUSTOM_RECIPES = [
      {
        id: 'firstworks_quern_grinding/grog',
        json: {
          type: 'firstworks:quern_grinding',
          result: { id: 'firstworks:grog', count: 2 },
          ingredient: { item: 'minecraft:brick' },
          input_count: 1,
          work: 40
        }
      },
      {
        id: 'firstworks_barrel_processing/tannin_solution',
        json: {
          type: 'firstworks:barrel_processing',
          ingredient: { tag: 'minecraft:logs' },
          input_count: 4,
          fluid: 'minecraft:water',
          fluid_amount: 1000,
          output_fluid: 'firstworks:tannin_solution',
          output_fluid_amount: 1000,
          duration: 6000,
          sealed: true
        }
      },
      {
        id: 'firstworks_quern_grinding/flour',
        json: {
          type: 'firstworks:quern_grinding',
          result: { id: 'firstworks:flour', count: 1 },
          ingredient: { tag: 'c:crops/wheat' },
          input_count: 2,
          work: 60
        }
      },
      {
        id: 'firstworks_workshop_processing/unfired_clay_brick',
        json: {
          type: 'firstworks:workshop_processing',
          result: { id: 'firstworks:unfired_clay_brick' },
          ingredient: { item: 'minecraft:clay_ball' },
          station: 'pottery_wheel',
          input_count: 4,
          work: 40
        }
      },
      {
        id: 'firstworks_barrel_processing/mortar',
        json: {
          type: 'firstworks:barrel_processing',
          ingredient: { tag: 'c:sands' },
          result: { id: 'firstworks:mortar', count: 4 },
          fluid: 'minecraft:water',
          fluid_amount: 250,
          input_count: 2,
          duration: 1200,
          sealed: true
        }
      },
      {
        id: 'firstworks_loom_weaving/cloth',
        json: {
          type: 'firstworks:loom_weaving',
          ingredient: { item: 'farmersdelight:canvas' },
          result: { id: 'firstworks:cloth' },
          input_count: 4,
          strokes: 12
        }
      },
      {
        id: 'horsepowered_grinding/grog',
        json: {
          type: 'horsepowered:grinding',
          ingredient: { item: 'minecraft:brick' },
          result: { id: 'firstworks:grog', count: 2 },
          time: 8,
          tier: 'horse_only'
        }
      },
      {
        id: 'horsepowered_grinding/flour',
        json: {
          type: 'horsepowered:grinding',
          ingredient: { tag: 'c:crops/wheat' },
          result: { id: 'firstworks:flour', count: 1 },
          time: 8,
          tier: 'horse_only'
        }
      },
      {
        id: 'horsepowered_grinding/flour_2',
        json: {
          type: 'horsepowered:grinding',
          ingredient: { item: 'minecraft:hay_block' },
          result: { id: 'firstworks:flour', count: 9 },
          time: 8,
          tier: 'horse_only'
        }
      },
      {
        id: 'firstworks_workshop_processing/unfired_crucible',
        json: {
          type: 'firstworks:workshop_processing',
          result: { id: 'firstworks:unfired_crucible' },
          ingredient: { item: 'embers:raw_caminite_block' },
          station: 'pottery_wheel',
          input_count: 4,
          work: 80
        }
      },
      {
        id: 'mazusfurnaces_kiln/crucible',
        json: {
          type: 'mazusfurnaces:kiln',
          category: 'misc',
          ingredient: { item: 'firstworks:unfired_crucible' },
          result: { id: 'firstworks:crucible' },
          experience: 0.3,
          cookingtime: 300,
          min_temperature: 1050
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
  SMELTING_RECIPES.forEach(r => {
    e.smelting(r.output, r.input)
      .xp(r.xp)
      .cookingTime(r.time)
      .id(`decursio_companion:${r.id}`)
  })
  CUSTOM_RECIPES.forEach(r => {
    e.custom(r.json).id(`decursio_companion:${r.id}`)
  })
})
