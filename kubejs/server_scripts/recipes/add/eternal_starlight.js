// ============================================================================
// eternal_starlight — Recipes (Ported from KubeJS Studio)
// ============================================================================

ServerEvents.recipes(e => {
    const SHAPED_RECIPES = [
      {
        id: 'shaped/grimstone_bricks',
        output: Item.of('eternal_starlight:grimstone_bricks', 10),
        pattern: ['ABA', 'BAB', 'ABA'],
        key: { A: 'eternal_starlight:polished_grimstone', B: 'firstworks:mortar' }
      },
      {
        id: 'shaped/voidstone_bricks',
        output: Item.of('eternal_starlight:voidstone_bricks', 10),
        pattern: ['ABA', 'BAB', 'ABA'],
        key: { A: 'eternal_starlight:polished_voidstone', B: 'firstworks:mortar' }
      },
      {
        id: 'shaped/eternal_ice_bricks',
        output: Item.of('eternal_starlight:eternal_ice_bricks', 10),
        pattern: ['ABA', 'BAB', 'ABA'],
        key: { A: 'eternal_starlight:eternal_ice', B: 'firstworks:mortar' }
      },
      {
        id: 'shaped/haze_ice_bricks',
        output: Item.of('eternal_starlight:haze_ice_bricks', 10),
        pattern: ['ABA', 'BAB', 'ABA'],
        key: { A: 'eternal_starlight:haze_ice', B: 'firstworks:mortar' }
      },
      {
        id: 'shaped/nebulaite_bricks',
        output: Item.of('eternal_starlight:nebulaite_bricks', 10),
        pattern: ['ABA', 'BAB', 'ABA'],
        key: { A: 'eternal_starlight:nebulaite', B: 'firstworks:mortar' }
      },
      {
        id: 'shaped/radianite_bricks',
        output: Item.of('eternal_starlight:radianite_bricks', 10),
        pattern: ['ABA', 'BAB', 'ABA'],
        key: { A: 'eternal_starlight:polished_radianite', B: 'firstworks:mortar' }
      },
      {
        id: 'shaped/flare_bricks',
        output: Item.of('eternal_starlight:flare_bricks', 10),
        pattern: ['ABA', 'BAB', 'ABA'],
        key: { A: 'eternal_starlight:flare_brick', B: 'firstworks:mortar' }
      },
      {
        id: 'shaped/polished_abysslate_bricks',
        output: Item.of('eternal_starlight:polished_abysslate_bricks', 10),
        pattern: ['ABA', 'BAB', 'ABA'],
        key: { A: 'eternal_starlight:polished_abysslate', B: 'firstworks:mortar' }
      },
      {
        id: 'shaped/polished_thermabysslate_bricks',
        output: Item.of('eternal_starlight:polished_thermabysslate_bricks', 10),
        pattern: ['ABA', 'BAB', 'ABA'],
        key: {
          A: 'eternal_starlight:polished_thermabysslate',
          B: 'firstworks:mortar'
        }
      },
      {
        id: 'shaped/polished_cryobysslate_bricks',
        output: Item.of('eternal_starlight:polished_cryobysslate_bricks', 10),
        pattern: ['ABA', 'BAB', 'ABA'],
        key: {
          A: 'eternal_starlight:polished_cryobysslate',
          B: 'firstworks:mortar'
        }
      },
      {
        id: 'shaped/nightfall_mud_bricks',
        output: Item.of('eternal_starlight:nightfall_mud_bricks', 10),
        pattern: ['ABA', 'BAB', 'ABA'],
        key: {
          A: 'eternal_starlight:packed_nightfall_mud',
          B: 'firstworks:mortar'
        }
      },
      {
        id: 'shaped/springstone_bricks',
        output: Item.of('eternal_starlight:springstone_bricks', 10),
        pattern: ['ABA', 'BAB', 'ABA'],
        key: {
          A: 'eternal_starlight:polished_springstone',
          B: 'firstworks:mortar'
        }
      },
      {
        id: 'shaped/thermal_springstone_bricks',
        output: Item.of('eternal_starlight:thermal_springstone_bricks', 10),
        pattern: ['ABA', 'BAB', 'ABA'],
        key: {
          A: 'eternal_starlight:thermal_springstone',
          B: 'firstworks:mortar'
        }
      },
      {
        id: 'shaped/flowglaze_bricks',
        output: Item.of('eternal_starlight:flowglaze_bricks', 10),
        pattern: ['ABA', 'BCB', 'DBD'],
        key: {
          A: 'eternal_starlight:flowglaze',
          B: 'firstworks:mortar',
          C: ['eternal_starlight:flowglaze', 'eternal_starlight:grimstone_bricks'],
          D: 'eternal_starlight:grimstone_bricks'
        }
      },
      {
        id: 'shaped/amaramber_bricks',
        output: Item.of('eternal_starlight:amaramber_bricks', 10),
        pattern: ['ABA', 'BAB', 'ABA'],
        key: { A: 'eternal_starlight:amaramber_ingot', B: 'firstworks:mortar' }
      },
      {
        id: 'shaped/toxite_bricks',
        output: Item.of('eternal_starlight:toxite_bricks', 10),
        pattern: ['ABA', 'BAB', 'ABA'],
        key: { A: 'eternal_starlight:polished_toxite', B: 'firstworks:mortar' }
      },
      {
        id: 'shaped/polished_doomeden_bricks',
        output: Item.of('eternal_starlight:polished_doomeden_bricks', 10),
        pattern: ['ABA', 'BAB', 'ABA'],
        key: { A: 'eternal_starlight:doomeden_bricks', B: 'firstworks:mortar' }
      }
    ]

    const CUSTOM_RECIPES = [
      {
        id: 'mazusfurnaces_kiln/cooked_aurora_deer_steak',
        json: {
          type: 'mazusfurnaces:kiln',
          kiln: 'clay_kiln',
          category: 'food',
          ingredient: { item: 'eternal_starlight:aurora_deer_steak' },
          result: { count: 1, id: 'eternal_starlight:cooked_aurora_deer_steak' },
          experience: 0.35,
          cookingtime: 300,
          min_temperature: 600
        }
      },
      {
        id: 'mazusfurnaces_kiln/cooked_luminaris',
        json: {
          type: 'mazusfurnaces:kiln',
          kiln: 'clay_kiln',
          category: 'food',
          ingredient: { item: 'eternal_starlight:luminaris' },
          result: { count: 1, id: 'eternal_starlight:cooked_luminaris' },
          experience: 0.35,
          cookingtime: 300,
          min_temperature: 600
        }
      },
      {
        id: 'mazusfurnaces_kiln/cooked_luminofish',
        json: {
          type: 'mazusfurnaces:kiln',
          kiln: 'clay_kiln',
          category: 'food',
          ingredient: { item: 'eternal_starlight:luminofish' },
          result: { count: 1, id: 'eternal_starlight:cooked_luminofish' },
          experience: 0.35,
          cookingtime: 300,
          min_temperature: 600
        }
      },
      {
        id: 'mazusfurnaces_kiln/cooked_ratlin_meat',
        json: {
          type: 'mazusfurnaces:kiln',
          kiln: 'clay_kiln',
          category: 'food',
          ingredient: { item: 'eternal_starlight:ratlin_meat' },
          result: { count: 1, id: 'eternal_starlight:cooked_ratlin_meat' },
          experience: 0.35,
          cookingtime: 300,
          min_temperature: 600
        }
      },
      {
        id: 'mazusfurnaces_kiln/cooked_rookfish',
        json: {
          type: 'mazusfurnaces:kiln',
          kiln: 'clay_kiln',
          category: 'food',
          ingredient: { item: 'eternal_starlight:rookfish' },
          result: { count: 1, id: 'eternal_starlight:cooked_rookfish' },
          experience: 0.35,
          cookingtime: 300,
          min_temperature: 600
        }
      },
      {
        id: 'mazusfurnaces_kiln/cooked_shadow_snail_meat',
        json: {
          type: 'mazusfurnaces:kiln',
          kiln: 'clay_kiln',
          category: 'food',
          ingredient: { item: 'eternal_starlight:shadow_snail_meat' },
          result: { count: 1, id: 'eternal_starlight:cooked_shadow_snail_meat' },
          experience: 0.35,
          cookingtime: 300,
          min_temperature: 600
        }
      },
      {
        id: 'mazusfurnaces_kiln/jinglestem_crisp',
        json: {
          type: 'mazusfurnaces:kiln',
          kiln: 'clay_kiln',
          category: 'food',
          ingredient: { item: 'eternal_starlight:jinglestem_sapling' },
          result: { count: 1, id: 'eternal_starlight:jinglestem_crisp' },
          experience: 0.1,
          cookingtime: 300,
          min_temperature: 600
        }
      },
      {
        id: 'mazusfurnaces_kiln/lunaris_cactus_gel',
        json: {
          type: 'mazusfurnaces:kiln',
          kiln: 'clay_kiln',
          category: 'food',
          ingredient: { item: 'eternal_starlight:lunaris_cactus_fruit' },
          result: { count: 1, id: 'eternal_starlight:lunaris_cactus_gel' },
          experience: 0.35,
          cookingtime: 300,
          min_temperature: 600
        }
      },
      {
        id: 'mazusfurnaces_kiln/roasted_forgotten_nocturnal_millet',
        json: {
          type: 'mazusfurnaces:kiln',
          kiln: 'clay_kiln',
          category: 'food',
          ingredient: { item: 'eternal_starlight:forgotten_nocturnal_millet' },
          result: {
            count: 1,
            id: 'eternal_starlight:roasted_forgotten_nocturnal_millet'
          },
          experience: 0.1,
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


ServerEvents.recipes(e => {
  let slabs = [
    {
      id: 'eternal_starlight_banyin_slab_from_eternal_starlight_banyin_planks',
      plank: 'eternal_starlight:banyin_planks',
      slab: 'eternal_starlight:banyin_slab'
    },
    {
      id: 'eternal_starlight_cradlewood_slab_from_eternal_starlight_cradlewood_planks',
      plank: 'eternal_starlight:cradlewood_planks',
      slab: 'eternal_starlight:cradlewood_slab'
    },
    {
      id: 'eternal_starlight_jinglestem_slab_from_eternal_starlight_jinglestem_planks',
      plank: 'eternal_starlight:jinglestem_planks',
      slab: 'eternal_starlight:jinglestem_slab'
    },
    {
      id: 'eternal_starlight_lunar_slab_from_eternal_starlight_lunar_planks',
      plank: 'eternal_starlight:lunar_planks',
      slab: 'eternal_starlight:lunar_slab'
    },
    {
      id: 'eternal_starlight_northland_slab_from_eternal_starlight_northland_planks',
      plank: 'eternal_starlight:northland_planks',
      slab: 'eternal_starlight:northland_slab'
    },
    {
      id: 'eternal_starlight_scarlet_slab_from_eternal_starlight_scarlet_planks',
      plank: 'eternal_starlight:scarlet_planks',
      slab: 'eternal_starlight:scarlet_slab'
    },
    {
      id: 'eternal_starlight_torreya_slab_from_eternal_starlight_torreya_planks',
      plank: 'eternal_starlight:torreya_planks',
      slab: 'eternal_starlight:torreya_slab'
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
