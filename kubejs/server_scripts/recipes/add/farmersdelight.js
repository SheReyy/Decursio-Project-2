// ============================================================================
// farmersdelight — Recipes (Ported from KubeJS Studio)
// ============================================================================

ServerEvents.recipes(e => {
  const SHAPED_RECIPES = [
    {
      id: 'shaped/pie_crust',
      output: 'farmersdelight:pie_crust',
      pattern: ['ABA', ' A '],
      key: { A: '#c:doughs', B: '#c:drinks/milk' }
    },
    {
      id: 'shaped/safety_net',
      output: Item.of('farmersdelight:safety_net', 3),
      pattern: ['ABA', 'BAB', 'ABA'],
      key: { A: '#firstworks:primitive_bindings', B: '#c:strings' }
    },
    {
      id: 'shaped/rope',
      output: Item.of('farmersdelight:rope', 3),
      pattern: [' AB', 'ABA', 'BA '],
      key: { A: '#c:strings', B: 'farmersdelight:straw' }
    },
    {
      id: 'shaped/golden_knife',
      output: 'farmersdelight:golden_knife',
      pattern: ['A', 'B'],
      key: { A: '#c:ingots/bronze', B: 'minecraft:stick' }
    },
    {
      id: 'shaped/straw_bale_stairs',
      output: Item.of('farmersdelight:straw_bale_stairs', 4),
      pattern: ['  A', ' AA', 'AAA'],
      key: { A: 'farmersdelight:straw_bale' }
    },
    {
      id: 'shaped/straw_bale_slab',
      output: Item.of('farmersdelight:straw_bale_slab', 6),
      pattern: ['AAA'],
      key: { A: 'farmersdelight:straw_bale' }
    }
  ]

  const SHAPELESS_RECIPES = [
    {
      id: 'shapeless/farmersdelight_straw',
      output: Item.of('farmersdelight:straw', 2),
      ingredients: ['minecraft:wheat', '#c:knives'],
      mods: [['damageIngredient', ['#c:knives']]]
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
    },
    {
      id: 'fw_barrel/compost_from_leaves',
      json: {
        type: 'firstworks:barrel_processing',
        ingredient: { tag: 'minecraft:leaves' },
        input_count: 4,
        fluid: 'minecraft:water',
        fluid_amount: 500,
        result: { id: 'farmersdelight:organic_compost', count: 1 },
        duration: 2400,
        sealed: true
      }
    },
    {
      id: 'fw_barrel/tanned_rope',
      json: {
        type: 'firstworks:barrel_processing',
        ingredient: { tag: 'c:strings' },
        input_count: 4,
        fluid: 'firstworks:tannin_solution',
        fluid_amount: 250,
        result: { id: 'farmersdelight:rope', count: 16 },
        duration: 1200,
        sealed: true
      }
    },

    // === Continuity & Industrial Continuity ===
    {
      id: "fw_spinning/string_from_vine",
      json: {
        "type": "firstworks:spinning",
        "ingredient": {
          "item": "minecraft:vine"
        },
        "input_count": 3,
        "result": {
          "id": "farmersdelight:rope",
          "count": 1
        },
        "duration": 40
      }
    },
    {
      id: "hp_chopping/farmersdelight_apple_pie_to_farmersdelight_apple_pie_slice",
      json: {
        "type": "horsepowered:chopping",
        "ingredient": {
          "item": "farmersdelight:apple_pie"
        },
        "result": {
          "id": "farmersdelight:apple_pie_slice",
          "count": 4
        },
        "time": 1,
        "tier": "horse_only"
      }
    },
    {
      id: "hp_chopping/farmersdelight_bamboo_basket_to_farmersdelight_canvas",
      json: {
        "type": "horsepowered:chopping",
        "ingredient": {
          "item": "farmersdelight:bamboo_basket"
        },
        "result": {
          "id": "farmersdelight:canvas",
          "count": 1
        },
        "time": 1,
        "tier": "horse_only"
      }
    },
    {
      id: "hp_chopping/minecraft_beef_to_farmersdelight_minced_beef",
      json: {
        "type": "horsepowered:chopping",
        "ingredient": {
          "item": "minecraft:beef"
        },
        "result": {
          "id": "farmersdelight:minced_beef",
          "count": 2
        },
        "time": 1,
        "tier": "horse_only"
      }
    },
    {
      id: "hp_chopping/minecraft_cake_to_farmersdelight_cake_slice",
      json: {
        "type": "horsepowered:chopping",
        "ingredient": {
          "item": "minecraft:cake"
        },
        "result": {
          "id": "farmersdelight:cake_slice",
          "count": 7
        },
        "time": 1,
        "tier": "horse_only"
      }
    },
    {
      id: "hp_chopping/minecraft_chicken_to_farmersdelight_chicken_cuts",
      json: {
        "type": "horsepowered:chopping",
        "ingredient": {
          "item": "minecraft:chicken"
        },
        "result": {
          "id": "farmersdelight:chicken_cuts",
          "count": 2
        },
        "time": 1,
        "tier": "horse_only"
      }
    },
    {
      id: "hp_chopping/farmersdelight_chocolate_pie_to_farmersdelight_chocolate_pie_slice",
      json: {
        "type": "horsepowered:chopping",
        "ingredient": {
          "item": "farmersdelight:chocolate_pie"
        },
        "result": {
          "id": "farmersdelight:chocolate_pie_slice",
          "count": 4
        },
        "time": 1,
        "tier": "horse_only"
      }
    },
    {
      id: "hp_chopping/minecraft_cod_to_farmersdelight_cod_slice",
      json: {
        "type": "horsepowered:chopping",
        "ingredient": {
          "item": "minecraft:cod"
        },
        "result": {
          "id": "farmersdelight:cod_slice",
          "count": 2
        },
        "time": 1,
        "tier": "horse_only"
      }
    },
    {
      id: "hp_chopping/minecraft_cooked_chicken_to_farmersdelight_cooked_chicken_cuts",
      json: {
        "type": "horsepowered:chopping",
        "ingredient": {
          "item": "minecraft:cooked_chicken"
        },
        "result": {
          "id": "farmersdelight:cooked_chicken_cuts",
          "count": 2
        },
        "time": 1,
        "tier": "horse_only"
      }
    },
    {
      id: "hp_chopping/minecraft_cooked_cod_to_farmersdelight_cooked_cod_slice",
      json: {
        "type": "horsepowered:chopping",
        "ingredient": {
          "item": "minecraft:cooked_cod"
        },
        "result": {
          "id": "farmersdelight:cooked_cod_slice",
          "count": 2
        },
        "time": 1,
        "tier": "horse_only"
      }
    },
    {
      id: "hp_chopping/minecraft_cooked_mutton_to_farmersdelight_cooked_mutton_chops",
      json: {
        "type": "horsepowered:chopping",
        "ingredient": {
          "item": "minecraft:cooked_mutton"
        },
        "result": {
          "id": "farmersdelight:cooked_mutton_chops",
          "count": 2
        },
        "time": 1,
        "tier": "horse_only"
      }
    },
    {
      id: "hp_chopping/minecraft_cooked_salmon_to_farmersdelight_cooked_salmon_slice",
      json: {
        "type": "horsepowered:chopping",
        "ingredient": {
          "item": "minecraft:cooked_salmon"
        },
        "result": {
          "id": "farmersdelight:cooked_salmon_slice",
          "count": 2
        },
        "time": 1,
        "tier": "horse_only"
      }
    },
    {
      id: "hp_chopping/farmersdelight_kelp_roll_to_farmersdelight_kelp_roll_slice",
      json: {
        "type": "horsepowered:chopping",
        "ingredient": {
          "item": "farmersdelight:kelp_roll"
        },
        "result": {
          "id": "farmersdelight:kelp_roll_slice",
          "count": 3
        },
        "time": 1,
        "tier": "horse_only"
      }
    },
    {
      id: "hp_chopping/minecraft_mutton_to_farmersdelight_mutton_chops",
      json: {
        "type": "horsepowered:chopping",
        "ingredient": {
          "item": "minecraft:mutton"
        },
        "result": {
          "id": "farmersdelight:mutton_chops",
          "count": 2
        },
        "time": 1,
        "tier": "horse_only"
      }
    },
    {
      id: "hp_chopping/minecraft_porkchop_to_farmersdelight_bacon",
      json: {
        "type": "horsepowered:chopping",
        "ingredient": {
          "item": "minecraft:porkchop"
        },
        "result": {
          "id": "farmersdelight:bacon",
          "count": 2
        },
        "time": 1,
        "tier": "horse_only"
      }
    },
    {
      id: "hp_chopping/minecraft_pumpkin_pie_to_farmersdelight_pumpkin_pie_slice",
      json: {
        "type": "horsepowered:chopping",
        "ingredient": {
          "item": "minecraft:pumpkin_pie"
        },
        "result": {
          "id": "farmersdelight:pumpkin_pie_slice",
          "count": 4
        },
        "time": 1,
        "tier": "horse_only"
      }
    },
    {
      id: "hp_chopping/farmersdelight_rice_panicle_to_farmersdelight_rice",
      json: {
        "type": "horsepowered:chopping",
        "ingredient": {
          "item": "farmersdelight:rice_panicle"
        },
        "result": {
          "id": "farmersdelight:rice",
          "count": 1
        },
        "time": 1,
        "tier": "horse_only"
      }
    },
    {
      id: "hp_chopping/minecraft_salmon_to_farmersdelight_salmon_slice",
      json: {
        "type": "horsepowered:chopping",
        "ingredient": {
          "item": "minecraft:salmon"
        },
        "result": {
          "id": "farmersdelight:salmon_slice",
          "count": 2
        },
        "time": 1,
        "tier": "horse_only"
      }
    },
    {
      id: "hp_chopping/farmersdelight_sweet_berry_cheesecake_to_farmersdelight_sweet_berry_cheesecake_slice",
      json: {
        "type": "horsepowered:chopping",
        "ingredient": {
          "item": "farmersdelight:sweet_berry_cheesecake"
        },
        "result": {
          "id": "farmersdelight:sweet_berry_cheesecake_slice",
          "count": 4
        },
        "time": 1,
        "tier": "horse_only"
      }
    },
    {
      id: "hp_chopping/c_foods_dough_to_farmersdelight_raw_pasta",
      json: {
        "type": "horsepowered:chopping",
        "ingredient": {
          "tag": "c:foods/dough"
        },
        "result": {
          "id": "farmersdelight:raw_pasta",
          "count": 1
        },
        "time": 1,
        "tier": "horse_only"
      }
    },
    {
      id: "hp_chopping/farmersdelight_wild_cabbages_to_farmersdelight_cabbage_seeds",
      json: {
        "type": "horsepowered:chopping",
        "ingredient": {
          "item": "farmersdelight:wild_cabbages"
        },
        "result": {
          "id": "farmersdelight:cabbage_seeds",
          "count": 1
        },
        "time": 1,
        "tier": "horse_only"
      }
    },
    {
      id: "hp_chopping/farmersdelight_wild_onions_to_farmersdelight_onion",
      json: {
        "type": "horsepowered:chopping",
        "ingredient": {
          "item": "farmersdelight:wild_onions"
        },
        "result": {
          "id": "farmersdelight:onion",
          "count": 1
        },
        "time": 1,
        "tier": "horse_only"
      }
    },
    {
      id: "hp_chopping/farmersdelight_wild_rice_to_farmersdelight_rice",
      json: {
        "type": "horsepowered:chopping",
        "ingredient": {
          "item": "farmersdelight:wild_rice"
        },
        "result": {
          "id": "farmersdelight:rice",
          "count": 1
        },
        "time": 1,
        "tier": "horse_only"
      }
    },
    {
      id: "hp_chopping/farmersdelight_wild_tomatoes_to_farmersdelight_tomato_seeds",
      json: {
        "type": "horsepowered:chopping",
        "ingredient": {
          "item": "farmersdelight:wild_tomatoes"
        },
        "result": {
          "id": "farmersdelight:tomato_seeds",
          "count": 1
        },
        "time": 1,
        "tier": "horse_only"
      }
    },
    {
      id: "hp_chopping/farmersdelight_wooden_basket_to_farmersdelight_canvas",
      json: {
        "type": "horsepowered:chopping",
        "ingredient": {
          "item": "farmersdelight:wooden_basket"
        },
        "result": {
          "id": "farmersdelight:canvas",
          "count": 1
        },
        "time": 1,
        "tier": "horse_only"
      }
    }
  ]

  SHAPED_RECIPES.forEach(r => {
    let rec = e
      .shaped(r.output, r.pattern, r.key)
      .id(`decursio_companion:${r.id}`)
    if (r.group) rec.group(r.group)
    if (r.mods)
      r.mods.forEach(mod => {
        let m = mod[0],
          a = mod[1]
        if (m == 'keepIngredient') rec.keepIngredient(a[0])
        else if (m == 'damageIngredient')
          a.length > 1
            ? rec.damageIngredient(a[0], a[1])
            : rec.damageIngredient(a[0])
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
    if (r.mods)
      r.mods.forEach(mod => {
        let m = mod[0],
          a = mod[1]
        if (m == 'keepIngredient') rec.keepIngredient(a[0])
        else if (m == 'damageIngredient')
          a.length > 1
            ? rec.damageIngredient(a[0], a[1])
            : rec.damageIngredient(a[0])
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
