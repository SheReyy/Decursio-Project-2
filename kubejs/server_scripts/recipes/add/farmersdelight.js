// ============================================================================
// farmersdelight — Recipes (Ported from KubeJS Studio)
// ============================================================================

ServerEvents.recipes(e => {
    const SHAPED_RECIPES = [
      {
        id: 'shaped/pie_crust',
        output: 'farmersdelight:pie_crust',
        pattern: ['#A#', ' # '],
        key: { '#': '#c:doughs', A: '#c:drinks/milk' }
      },
      {
        id: 'shaped/safety_net',
        output: Item.of('farmersdelight:safety_net', 3),
        pattern: ['#A#', 'A#A', '#A#'],
        key: { '#': '#firstworks:primitive_bindings', A: '#c:strings' }
      },
      {
        id: 'shaped/rope',
        output: Item.of('farmersdelight:rope', 3),
        pattern: [' #A', '#A#', 'A# '],
        key: { '#': '#c:strings', A: 'farmersdelight:straw' }
      },
      {
        id: 'shaped/golden_knife',
        output: 'farmersdelight:golden_knife',
        pattern: ['#', 'A'],
        key: { '#': '#c:ingots/bronze', A: 'minecraft:stick' }
      },
      {
        id: 'shaped/straw_bale_stairs',
        output: Item.of('farmersdelight:straw_bale_stairs', 4),
        pattern: ['  #', ' ##', '###'],
        key: { '#': 'farmersdelight:straw_bale' }
      },
      {
        id: 'shaped/straw_bale_slab',
        output: Item.of('farmersdelight:straw_bale_slab', 6),
        pattern: ['###'],
        key: { '#': 'farmersdelight:straw_bale' }
      }
    ]

    const CUSTOM_RECIPES = [
      {
        id: 'firstworks_loom_weaving/canvas',
        json: {
          type: 'firstworks:loom_weaving',
          ingredient: { tag: 'c:straws' },
          result: { id: 'farmersdelight:canvas' },
          input_count: 4,
          output_count: 4,
          strokes: 4
        }
      },
      {
        id: 'firstworks_spinning/rope',
        json: {
          type: 'firstworks:spinning',
          ingredient: { tag: 'c:straws' },
          result: { id: 'farmersdelight:rope' },
          input_count: 8,
          duration: 90
        }
      },
      {
        id: 'firstworks_quern_grinding/rice',
        json: {
          type: 'firstworks:quern_grinding',
          result: { id: 'farmersdelight:rice', count: 1 },
          ingredient: { item: 'farmersdelight:rice_panicle' },
          input_count: 1,
          work: 50
        }
      },
      {
        id: 'firstworks_barrel_processing/wheat_dough',
        json: {
          type: 'firstworks:barrel_processing',
          ingredient: { tag: 'c:flours/wheat' },
          result: { id: 'farmersdelight:wheat_dough', count: 1 },
          fluid: 'minecraft:water',
          fluid_amount: 250,
          input_count: 1,
          duration: 20,
          sealed: false
        }
      },
      {
        id: 'horsepowered_grinding/rice',
        json: {
          type: 'horsepowered:grinding',
          ingredient: { item: 'farmersdelight:rice_panicle' },
          result: { id: 'farmersdelight:rice', count: 1 },
          time: 8,
          tier: 'horse_only'
        }
      },
      {
        id: 'horsepowered_grinding/rice_2',
        json: {
          type: 'horsepowered:grinding',
          ingredient: { item: 'farmersdelight:rice_bale' },
          result: { id: 'farmersdelight:rice', count: 9 },
          time: 8,
          tier: 'horse_only'
        }
      },
      {
        id: 'mazusfurnaces_kiln/beef_patty',
        json: {
          type: 'mazusfurnaces:kiln',
          kiln: 'clay_kiln',
          category: 'food',
          ingredient: { item: 'farmersdelight:minced_beef' },
          result: { count: 1, id: 'farmersdelight:beef_patty' },
          experience: 0.35,
          cookingtime: 300,
          min_temperature: 600
        }
      },
      {
        id: 'mazusfurnaces_kiln/cooked_bacon',
        json: {
          type: 'mazusfurnaces:kiln',
          kiln: 'clay_kiln',
          category: 'food',
          ingredient: { item: 'farmersdelight:bacon' },
          result: { count: 1, id: 'farmersdelight:cooked_bacon' },
          experience: 0.35,
          cookingtime: 300,
          min_temperature: 600
        }
      },
      {
        id: 'mazusfurnaces_kiln/cooked_chicken_cuts',
        json: {
          type: 'mazusfurnaces:kiln',
          kiln: 'clay_kiln',
          category: 'food',
          ingredient: { item: 'farmersdelight:chicken_cuts' },
          result: { count: 1, id: 'farmersdelight:cooked_chicken_cuts' },
          experience: 0.35,
          cookingtime: 300,
          min_temperature: 600
        }
      },
      {
        id: 'mazusfurnaces_kiln/cooked_cod_slice',
        json: {
          type: 'mazusfurnaces:kiln',
          kiln: 'clay_kiln',
          category: 'food',
          ingredient: { item: 'farmersdelight:cod_slice' },
          result: { count: 1, id: 'farmersdelight:cooked_cod_slice' },
          experience: 0.35,
          cookingtime: 300,
          min_temperature: 600
        }
      },
      {
        id: 'mazusfurnaces_kiln/cooked_mutton_chops',
        json: {
          type: 'mazusfurnaces:kiln',
          kiln: 'clay_kiln',
          category: 'food',
          ingredient: { item: 'farmersdelight:mutton_chops' },
          result: { count: 1, id: 'farmersdelight:cooked_mutton_chops' },
          experience: 0.35,
          cookingtime: 300,
          min_temperature: 600
        }
      },
      {
        id: 'mazusfurnaces_kiln/cooked_salmon_slice',
        json: {
          type: 'mazusfurnaces:kiln',
          kiln: 'clay_kiln',
          category: 'food',
          ingredient: { item: 'farmersdelight:salmon_slice' },
          result: { count: 1, id: 'farmersdelight:cooked_salmon_slice' },
          experience: 0.35,
          cookingtime: 300,
          min_temperature: 600
        }
      },
      {
        id: 'mazusfurnaces_kiln/fried_egg',
        json: {
          type: 'mazusfurnaces:kiln',
          kiln: 'clay_kiln',
          category: 'food',
          ingredient: { item: 'minecraft:egg' },
          result: { count: 1, id: 'farmersdelight:fried_egg' },
          experience: 0.35,
          cookingtime: 300,
          min_temperature: 600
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
      id: 'farmersdelight_pumpkin_slice_from_pumpkin_chopping',
      ingredient: { item: 'farmersdelight:cabbage' },
      result: 'farmersdelight:pumpkin_slice'
    },
    {
      id: 'farmersdelight_cabbage_leaf_from_cabbage_chopping',
      ingredient: { item: 'minecraft:pumpkin' },
      result: 'farmersdelight:cabbage_leaf'
    }
  ]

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
