// ============================================================================
// undergarden — Recipes (Ported from KubeJS Studio)
// ============================================================================

ServerEvents.recipes(e => {
    const SHAPED_RECIPES = [
      {
        id: 'shaped/depthrock_bricks',
        output: Item.of('undergarden:depthrock_bricks', 10),
        pattern: ['ABA', 'BAB', 'ABA'],
        key: { A: 'undergarden:polished_depthrock', B: 'firstworks:mortar' }
      },
      {
        id: 'shaped/shiverstone_bricks',
        output: Item.of('undergarden:shiverstone_bricks', 10),
        pattern: ['ABA', 'BAB', 'ABA'],
        key: { A: 'undergarden:shiverstone', B: 'firstworks:mortar' }
      },
      {
        id: 'shaped/dreadrock_bricks',
        output: Item.of('undergarden:dreadrock_bricks', 10),
        pattern: ['ABA', 'BAB', 'ABA'],
        key: { A: 'undergarden:dreadrock', B: 'firstworks:mortar' }
      }
    ]

    const SMELTING_RECIPES = [
      {
        id: 'smelting/cloggrum_bucket',
        output: 'undergarden:cloggrum_bucket',
        input: 'undergarden:unfired_clay_jug',
        xp: 0.1,
        time: 200
      }
    ]

    const CUSTOM_RECIPES = [
      {
        id: 'firstworks_workshop_processing/unfired_clay_jug',
        json: {
          type: 'firstworks:workshop_processing',
          result: { id: 'undergarden:unfired_clay_jug' },
          ingredient: { item: 'minecraft:clay' },
          station: 'pottery_wheel',
          input_count: 1,
          work: 80
        }
      },
      {
        id: 'mazusfurnaces_kiln/cloggrum_bucket',
        json: {
          type: 'mazusfurnaces:kiln',
          category: 'misc',
          ingredient: { item: 'undergarden:unfired_clay_jug' },
          result: { id: 'undergarden:cloggrum_bucket' },
          experience: 0.35,
          cookingtime: 450,
          min_temperature: 700
        }
      },
      {
        id: 'mazusfurnaces_kiln/dweller_steak',
        json: {
          type: 'mazusfurnaces:kiln',
          kiln: 'clay_kiln',
          category: 'food',
          ingredient: { item: 'undergarden:raw_dweller_meat' },
          result: { count: 1, id: 'undergarden:dweller_steak' },
          experience: 0.35,
          cookingtime: 300,
          min_temperature: 600
        }
      },
      {
        id: 'mazusfurnaces_kiln/gloomper_leg',
        json: {
          type: 'mazusfurnaces:kiln',
          kiln: 'clay_kiln',
          category: 'food',
          ingredient: { item: 'undergarden:raw_gloomper_leg' },
          result: { count: 1, id: 'undergarden:gloomper_leg' },
          experience: 0.35,
          cookingtime: 300,
          min_temperature: 600
        }
      },
      {
        id: 'mazusfurnaces_kiln/cooked_gwibling',
        json: {
          type: 'mazusfurnaces:kiln',
          kiln: 'clay_kiln',
          category: 'food',
          ingredient: { item: 'undergarden:raw_gwibling' },
          result: { count: 1, id: 'undergarden:cooked_gwibling' },
          experience: 0.35,
          cookingtime: 300,
          min_temperature: 600
        }
      },
      {
        id: 'mazusfurnaces_kiln/roasted_underbeans',
        json: {
          type: 'mazusfurnaces:kiln',
          kiln: 'clay_kiln',
          category: 'food',
          ingredient: { item: 'undergarden:underbeans' },
          result: { count: 1, id: 'undergarden:roasted_underbeans' },
          experience: 0.35,
          cookingtime: 300,
          min_temperature: 600
        }
      },
      {
        id: 'immersiveengineering_fermenter/virulent_mix_source',
        json: {
          type: 'immersiveengineering:fermenter',
          energy: 6400,
          fluid: { id: 'undergarden:virulent_mix_source', amount: 250 },
          input: { item: 'undergarden:rotten_blisterberry' }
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


ServerEvents.recipes(e => {
  let slabs = [
    {
      id: 'undergarden_ancient_root_slab_from_undergarden_ancient_root_planks',
      plank: 'undergarden:ancient_root_planks',
      slab: 'undergarden:ancient_root_slab'
    },
    {
      id: 'undergarden_grongle_slab_from_undergarden_grongle_planks',
      plank: 'undergarden:grongle_planks',
      slab: 'undergarden:grongle_slab'
    },
    {
      id: 'undergarden_smogstem_slab_from_undergarden_smogstem_planks',
      plank: 'undergarden:smogstem_planks',
      slab: 'undergarden:smogstem_slab'
    },
    {
      id: 'undergarden_wigglewood_slab_from_undergarden_wigglewood_planks',
      plank: 'undergarden:wigglewood_planks',
      slab: 'undergarden:wigglewood_slab'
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
