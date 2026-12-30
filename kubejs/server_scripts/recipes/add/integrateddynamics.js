// ============================================================================
// integrateddynamics — Recipes (Ported from KubeJS Studio)
// ============================================================================

ServerEvents.recipes(e => {
    const SHAPED_RECIPES = [
      {
        id: 'shaped/mechanical_squeezer',
        output: 'integrateddynamics:mechanical_squeezer',
        pattern: ['###', '#A#', 'BCB'],
        key: {
          '#': '#c:plates/carbon',
          A: 'techreborn:advanced_machine_frame',
          B: 'techreborn:electronic_circuit',
          C: 'techreborn:compressor'
        }
      },
      {
        id: 'shaped/crystalized_menril_brick',
        output: Item.of('integrateddynamics:crystalized_menril_brick', 10),
        pattern: ['#A#', 'A#A', '#A#'],
        key: {
          '#': 'integrateddynamics:crystalized_menril_block',
          A: 'firstworks:mortar'
        }
      },
      {
        id: 'shaped/crystalized_chorus_brick',
        output: Item.of('integrateddynamics:crystalized_chorus_brick', 10),
        pattern: ['#A#', 'A#A', '#A#'],
        key: {
          '#': 'integrateddynamics:crystalized_chorus_block',
          A: 'firstworks:mortar'
        }
      }
    ]

    const CUSTOM_RECIPES = [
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
        id: 'techreborn_chemical_reactor/crystalized_chorus_chunk',
        json: {
          type: 'techreborn:chemical_reactor',
          ingredients: [
            { count: 2, item: 'emendatusenigmatica:chorus_dust' },
            { item: 'undergarden:regalium_crystal' }
          ],
          outputs: [
            { count: 2, id: 'integrateddynamics:crystalized_chorus_chunk' }
          ],
          power: 50,
          time: 200
        }
      },
      {
        id: 'techreborn_chemical_reactor/crystalized_menril_chunk',
        json: {
          type: 'techreborn:chemical_reactor',
          ingredients: [
            { count: 2, item: 'emendatusenigmatica:menril_dust' },
            { item: 'undergarden:regalium_crystal' }
          ],
          outputs: [
            { count: 2, id: 'integrateddynamics:crystalized_menril_chunk' }
          ],
          power: 50,
          time: 200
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
      id: 'integrateddynamics_menril_planks_from_integrateddynamics_menril_logs',
      ingredient: { tag: 'integrateddynamics:menril_logs' },
      result: 'integrateddynamics:menril_planks'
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
      id: 'integrateddynamics_menril_slab_from_integrateddynamics_menril_planks',
      plank: 'integrateddynamics:menril_planks',
      slab: 'integrateddynamics:menril_slab'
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
