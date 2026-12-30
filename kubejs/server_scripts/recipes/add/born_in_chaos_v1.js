// ============================================================================
// born_in_chaos_v1 — Recipes (Ported from KubeJS Studio)
// ============================================================================

ServerEvents.recipes(e => {
    const SHAPED_RECIPES = [
      {
        id: 'shaped/black_argillite_brick',
        output: Item.of('born_in_chaos_v1:black_argillite_brick', 10),
        pattern: ['#A#', 'A#A', '#A#'],
        key: {
          '#': 'born_in_chaos_v1:fired_black_argillite',
          A: 'firstworks:mortar'
        }
      }
    ]

    const CUSTOM_RECIPES = [
      {
        id: 'mazusfurnaces_kiln/fried_maggot',
        json: {
          type: 'mazusfurnaces:kiln',
          kiln: 'clay_kiln',
          category: 'food',
          ingredient: { item: 'born_in_chaos_v1:corpse_maggot' },
          result: { id: 'born_in_chaos_v1:fried_maggot' },
          experience: 1,
          cookingtime: 300,
          min_temperature: 600
        }
      },
      {
        id: 'mazusfurnaces_kiln/smoked_monster_flesh',
        json: {
          type: 'mazusfurnaces:kiln',
          kiln: 'clay_kiln',
          category: 'food',
          ingredient: { item: 'born_in_chaos_v1:monster_flesh' },
          result: { id: 'born_in_chaos_v1:smoked_monster_flesh' },
          experience: 2,
          cookingtime: 300,
          min_temperature: 600
        }
      },
      {
        id: 'immersiveengineering_sawmill/scorched_planks',
        json: {
          type: 'immersiveengineering:sawmill',
          energy: 1600,
          input: { item: 'born_in_chaos_v1:scorched_log' },
          result: { id: 'born_in_chaos_v1:scorched_planks', count: 6 },
          secondaryOutputs: [{ tag: 'c:dusts/wood' }],
          stripped: { id: 'born_in_chaos_v1:stripped_scorched_log' },
          strippingSecondaries: [{ tag: 'c:dusts/wood' }]
        }
      },
      {
        id: 'immersiveengineering_sawmill/scorched_planks_2',
        json: {
          type: 'immersiveengineering:sawmill',
          energy: 1600,
          input: { item: 'born_in_chaos_v1:scorched_wood' },
          result: { id: 'born_in_chaos_v1:scorched_planks', count: 6 },
          secondaryOutputs: [{ tag: 'c:dusts/wood' }],
          stripped: { id: 'born_in_chaos_v1:stripped_scorched_wood' },
          strippingSecondaries: [{ tag: 'c:dusts/wood' }]
        }
      },
      {
        id: 'immersiveengineering_sawmill/scorched_planks_3',
        json: {
          type: 'immersiveengineering:sawmill',
          energy: 800,
          input: [
            { item: 'born_in_chaos_v1:stripped_scorched_log' },
            { item: 'born_in_chaos_v1:stripped_scorched_wood' }
          ],
          result: { id: 'born_in_chaos_v1:scorched_planks', count: 6 },
          secondaryOutputs: [{ tag: 'c:dusts/wood' }],
          strippingSecondaries: []
        }
      },
      {
        id: 'immersiveengineering_sawmill/scorched_planks_4',
        json: {
          type: 'immersiveengineering:sawmill',
          energy: 800,
          input: { item: 'born_in_chaos_v1:smoldering_scorched_log' },
          result: { id: 'born_in_chaos_v1:scorched_planks', count: 6 },
          secondaryOutputs: [{ tag: 'c:dusts/wood' }],
          strippingSecondaries: []
        }
      },
      {
        id: 'immersiveengineering_sawmill/scorched_planks_5',
        json: {
          type: 'immersiveengineering:sawmill',
          energy: 800,
          input: { item: 'born_in_chaos_v1:smoldering_scorched_wood' },
          result: { id: 'born_in_chaos_v1:scorched_planks', count: 6 },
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
      id: 'born_in_chaos_v1_scorched_planks_from_minecraft_woodkr',
      ingredient: { tag: 'minecraft:woodkr' },
      result: 'born_in_chaos_v1:scorched_planks'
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
      id: 'born_in_chaos_v1_scorched_planks_slab_from_born_in_chaos_v1_scorched_planks',
      plank: 'born_in_chaos_v1:scorched_planks',
      slab: 'born_in_chaos_v1:scorched_planks_slab'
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
