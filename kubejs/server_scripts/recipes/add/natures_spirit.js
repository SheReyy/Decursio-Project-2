// ============================================================================
// natures_spirit — Recipes (Ported from KubeJS Studio)
// ============================================================================

ServerEvents.recipes(e => {
    const SHAPED_RECIPES = [
      {
        id: 'shaped/cheese_arrow',
        output: Item.of('natures_spirit:cheese_arrow', 4),
        pattern: [' A ', 'ABA', ' A '],
        key: { A: 'minecraft:arrow', B: 'ad_astra:cheese' }
      },
      {
        id: 'shaped/travertine_bricks',
        output: Item.of('natures_spirit:travertine_bricks', 10),
        pattern: ['ABA', 'BAB', 'ABA'],
        key: { A: 'natures_spirit:polished_travertine', B: 'firstworks:mortar' }
      },
      {
        id: 'shaped/chert_bricks',
        output: Item.of('natures_spirit:chert_bricks', 10),
        pattern: ['ABA', 'BAB', 'ABA'],
        key: { A: 'natures_spirit:polished_chert', B: 'firstworks:mortar' }
      },
      {
        id: 'shaped/kaolin_bricks',
        output: Item.of('natures_spirit:kaolin_bricks', 10),
        pattern: ['ABA', 'BAB', 'ABA'],
        key: { A: 'natures_spirit:kaolin', B: 'firstworks:mortar' }
      },
      {
        id: 'shaped/white_kaolin_bricks',
        output: Item.of('natures_spirit:white_kaolin_bricks', 10),
        pattern: ['ABA', 'BAB', 'ABA'],
        key: { A: 'natures_spirit:white_kaolin', B: 'firstworks:mortar' }
      },
      {
        id: 'shaped/light_gray_kaolin_bricks',
        output: Item.of('natures_spirit:light_gray_kaolin_bricks', 10),
        pattern: ['ABA', 'BAB', 'ABA'],
        key: { A: 'natures_spirit:light_gray_kaolin', B: 'firstworks:mortar' }
      },
      {
        id: 'shaped/gray_kaolin_bricks',
        output: Item.of('natures_spirit:gray_kaolin_bricks', 10),
        pattern: ['ABA', 'BAB', 'ABA'],
        key: { A: 'natures_spirit:gray_kaolin', B: 'firstworks:mortar' }
      },
      {
        id: 'shaped/black_kaolin_bricks',
        output: Item.of('natures_spirit:black_kaolin_bricks', 10),
        pattern: ['ABA', 'BAB', 'ABA'],
        key: { A: 'natures_spirit:black_kaolin', B: 'firstworks:mortar' }
      },
      {
        id: 'shaped/brown_kaolin_bricks',
        output: Item.of('natures_spirit:brown_kaolin_bricks', 10),
        pattern: ['ABA', 'BAB', 'ABA'],
        key: { A: 'natures_spirit:brown_kaolin', B: 'firstworks:mortar' }
      },
      {
        id: 'shaped/red_kaolin_bricks',
        output: Item.of('natures_spirit:red_kaolin_bricks', 10),
        pattern: ['ABA', 'BAB', 'ABA'],
        key: { A: 'natures_spirit:red_kaolin', B: 'firstworks:mortar' }
      },
      {
        id: 'shaped/orange_kaolin_bricks',
        output: Item.of('natures_spirit:orange_kaolin_bricks', 10),
        pattern: ['ABA', 'BAB', 'ABA'],
        key: { A: 'natures_spirit:orange_kaolin', B: 'firstworks:mortar' }
      },
      {
        id: 'shaped/yellow_kaolin_bricks',
        output: Item.of('natures_spirit:yellow_kaolin_bricks', 10),
        pattern: ['ABA', 'BAB', 'ABA'],
        key: { A: 'natures_spirit:yellow_kaolin', B: 'firstworks:mortar' }
      },
      {
        id: 'shaped/lime_kaolin_bricks',
        output: Item.of('natures_spirit:lime_kaolin_bricks', 10),
        pattern: ['ABA', 'BAB', 'ABA'],
        key: { A: 'natures_spirit:lime_kaolin', B: 'firstworks:mortar' }
      },
      {
        id: 'shaped/green_kaolin_bricks',
        output: Item.of('natures_spirit:green_kaolin_bricks', 10),
        pattern: ['ABA', 'BAB', 'ABA'],
        key: { A: 'natures_spirit:green_kaolin', B: 'firstworks:mortar' }
      },
      {
        id: 'shaped/cyan_kaolin_bricks',
        output: Item.of('natures_spirit:cyan_kaolin_bricks', 10),
        pattern: ['ABA', 'BAB', 'ABA'],
        key: { A: 'natures_spirit:cyan_kaolin', B: 'firstworks:mortar' }
      },
      {
        id: 'shaped/light_blue_kaolin_bricks',
        output: Item.of('natures_spirit:light_blue_kaolin_bricks', 10),
        pattern: ['ABA', 'BAB', 'ABA'],
        key: { A: 'natures_spirit:light_blue_kaolin', B: 'firstworks:mortar' }
      },
      {
        id: 'shaped/blue_kaolin_bricks',
        output: Item.of('natures_spirit:blue_kaolin_bricks', 10),
        pattern: ['ABA', 'BAB', 'ABA'],
        key: { A: 'natures_spirit:blue_kaolin', B: 'firstworks:mortar' }
      },
      {
        id: 'shaped/purple_kaolin_bricks',
        output: Item.of('natures_spirit:purple_kaolin_bricks', 10),
        pattern: ['ABA', 'BAB', 'ABA'],
        key: { A: 'natures_spirit:purple_kaolin', B: 'firstworks:mortar' }
      },
      {
        id: 'shaped/magenta_kaolin_bricks',
        output: Item.of('natures_spirit:magenta_kaolin_bricks', 10),
        pattern: ['ABA', 'BAB', 'ABA'],
        key: { A: 'natures_spirit:magenta_kaolin', B: 'firstworks:mortar' }
      },
      {
        id: 'shaped/pink_kaolin_bricks',
        output: Item.of('natures_spirit:pink_kaolin_bricks', 10),
        pattern: ['ABA', 'BAB', 'ABA'],
        key: { A: 'natures_spirit:pink_kaolin', B: 'firstworks:mortar' }
      }
    ]

    const SHAPELESS_RECIPES = [
      {
        id: 'shapeless/whole_pizza',
        output: 'natures_spirit:whole_pizza',
        ingredients: [
          'culturaldelights:cheese_wedge',
          'farmersdelight:tomato_sauce',
          'farmersdelight:pie_crust'
        ]
      },
      {
        id: 'shapeless/whole_pizza_2',
        output: 'natures_spirit:whole_pizza',
        ingredients: ['#c:doughs', 'farmersdelight:tomato_sauce', 'culturaldelights:cheese_wedge']
      }
    ]

    const CUSTOM_RECIPES = [
      {
        id: 'embers_stamping/chalk_powder',
        json: {
          type: 'embers:stamping',
          input: { item: 'witchery:gypsum' },
          output: { count: 16, id: 'natures_spirit:chalk_powder' },
          stamp: { item: 'embers:flat_stamp' }
        }
      },

  // === Continuity & Industrial Continuity ===
  {
    id: "continuity/hp_chopping/natures_spirit_travertine_to_natures_spirit_cobbled_travertine",
    json: {
      "type": "horsepowered:chopping",
      "ingredient": {
        "item": "natures_spirit:travertine"
      },
      "result": {
        "id": "natures_spirit:cobbled_travertine",
        "count": 1
      },
      "time": 1,
      "tier": "horse_only"
    }
  },
  {
    id: "continuity/hp_chopping/natures_spirit_coconut_to_natures_spirit_coconut_half",
    json: {
      "type": "horsepowered:chopping",
      "ingredient": {
        "item": "natures_spirit:coconut"
      },
      "result": {
        "id": "natures_spirit:coconut_half",
        "count": 2
      },
      "time": 1,
      "tier": "horse_only"
    }
  },
  {
    id: "continuity/hp_chopping/natures_spirit_desert_turnip_block_to_natures_spirit_desert_turnip",
    json: {
      "type": "horsepowered:chopping",
      "ingredient": {
        "item": "natures_spirit:desert_turnip_block"
      },
      "result": {
        "id": "natures_spirit:desert_turnip",
        "count": 9
      },
      "time": 1,
      "tier": "horse_only"
    }
  },
  {
    id: "continuity/hp_chopping/natures_spirit_white_chalk_to_natures_spirit_chalk_powder",
    json: {
      "type": "horsepowered:chopping",
      "ingredient": {
        "item": "natures_spirit:white_chalk"
      },
      "result": {
        "id": "natures_spirit:chalk_powder",
        "count": 4
      },
      "time": 1,
      "tier": "horse_only"
    }
  },
  {
    id: "continuity/hp_chopping/minecraft_calcite_to_natures_spirit_calcite_shard",
    json: {
      "type": "horsepowered:chopping",
      "ingredient": {
        "item": "minecraft:calcite"
      },
      "result": {
        "id": "natures_spirit:calcite_shard",
        "count": 4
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
  CUSTOM_RECIPES.forEach(r => {
    e.custom(r.json).id(`decursio_companion:${r.id}`)
  })
})


ServerEvents.recipes(e => {
  let slabs = [
    {
      id: 'natures_spirit_aspen_slab_from_natures_spirit_aspen_planks',
      plank: 'natures_spirit:aspen_planks',
      slab: 'natures_spirit:aspen_slab'
    },
    {
      id: 'natures_spirit_cedar_slab_from_natures_spirit_cedar_planks',
      plank: 'natures_spirit:cedar_planks',
      slab: 'natures_spirit:cedar_slab'
    },
    {
      id: 'natures_spirit_coconut_slab_from_natures_spirit_coconut_planks',
      plank: 'natures_spirit:coconut_planks',
      slab: 'natures_spirit:coconut_slab'
    },
    {
      id: 'natures_spirit_cypress_slab_from_natures_spirit_cypress_planks',
      plank: 'natures_spirit:cypress_planks',
      slab: 'natures_spirit:cypress_slab'
    },
    {
      id: 'natures_spirit_fir_slab_from_natures_spirit_fir_planks',
      plank: 'natures_spirit:fir_planks',
      slab: 'natures_spirit:fir_slab'
    },
    {
      id: 'natures_spirit_ghaf_slab_from_natures_spirit_ghaf_planks',
      plank: 'natures_spirit:ghaf_planks',
      slab: 'natures_spirit:ghaf_slab'
    },
    {
      id: 'natures_spirit_joshua_slab_from_natures_spirit_joshua_planks',
      plank: 'natures_spirit:joshua_planks',
      slab: 'natures_spirit:joshua_slab'
    },
    {
      id: 'natures_spirit_larch_slab_from_natures_spirit_larch_planks',
      plank: 'natures_spirit:larch_planks',
      slab: 'natures_spirit:larch_slab'
    },
    {
      id: 'natures_spirit_mahogany_slab_from_natures_spirit_mahogany_planks',
      plank: 'natures_spirit:mahogany_planks',
      slab: 'natures_spirit:mahogany_slab'
    },
    {
      id: 'natures_spirit_maple_slab_from_natures_spirit_maple_planks',
      plank: 'natures_spirit:maple_planks',
      slab: 'natures_spirit:maple_slab'
    },
    {
      id: 'natures_spirit_olive_slab_from_natures_spirit_olive_planks',
      plank: 'natures_spirit:olive_planks',
      slab: 'natures_spirit:olive_slab'
    },
    {
      id: 'natures_spirit_palo_verde_slab_from_natures_spirit_palo_verde_planks',
      plank: 'natures_spirit:palo_verde_planks',
      slab: 'natures_spirit:palo_verde_slab'
    },
    {
      id: 'natures_spirit_redwood_slab_from_natures_spirit_redwood_planks',
      plank: 'natures_spirit:redwood_planks',
      slab: 'natures_spirit:redwood_slab'
    },
    {
      id: 'natures_spirit_saxaul_slab_from_natures_spirit_saxaul_planks',
      plank: 'natures_spirit:saxaul_planks',
      slab: 'natures_spirit:saxaul_slab'
    },
    {
      id: 'natures_spirit_sugi_slab_from_natures_spirit_sugi_planks',
      plank: 'natures_spirit:sugi_planks',
      slab: 'natures_spirit:sugi_slab'
    },
    {
      id: 'natures_spirit_willow_slab_from_natures_spirit_willow_planks',
      plank: 'natures_spirit:willow_planks',
      slab: 'natures_spirit:willow_slab'
    },
    {
      id: 'natures_spirit_wisteria_slab_from_natures_spirit_wisteria_planks',
      plank: 'natures_spirit:wisteria_planks',
      slab: 'natures_spirit:wisteria_slab'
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
