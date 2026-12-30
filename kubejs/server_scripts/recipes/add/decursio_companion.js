// ============================================================================
// decursio_companion — Recipes (Ported from KubeJS Studio)
// ============================================================================

ServerEvents.recipes(e => {
    const SHAPED_RECIPES = [
      {
        id: 'shaped/wooden_astrolabe',
        output: 'decursio_companion:wooden_astrolabe',
        pattern: ['#A#', 'BCB', '#A#'],
        key: {
          '#': '#c:rods/wooden',
          A: 'minecraft:flint',
          B: '#c:glass',
          C: '#c:gears/wood'
        }
      },
      {
        id: 'shaped/plumb_line',
        output: 'decursio_companion:plumb_line',
        pattern: ['###', 'A #', ' ##'],
        key: { '#': '#c:strings', A: '#c:nuggets/lead' }
      },
      {
        id: 'shaped/gps',
        output: 'decursio_companion:gps',
        pattern: ['#A#', '#B#', '#C#'],
        key: {
          '#': '#immersiveengineering:treated_wood',
          A: 'thaumaturge:dioptra',
          B: 'minecraft:compass',
          C: 'immersiveengineering:component_electronic_adv'
        }
      },
      {
        id: 'shaped/skeletal_helmet',
        output: 'decursio_companion:skeletal_helmet',
        pattern: ['###', '# #'],
        key: { '#': 'born_in_chaos_v1:fused_bone' }
      },
      {
        id: 'shaped/skeletal_chestplate',
        output: 'decursio_companion:skeletal_chestplate',
        pattern: ['# #', 'A#A', 'A#A'],
        key: { '#': 'born_in_chaos_v1:fused_bone', A: 'totemic:buffalo_hide' }
      },
      {
        id: 'shaped/skeletal_leggings',
        output: 'decursio_companion:skeletal_leggings',
        pattern: ['###', 'A A', 'A A'],
        key: { '#': 'born_in_chaos_v1:fused_bone', A: 'totemic:buffalo_hide' }
      },
      {
        id: 'shaped/skeletal_boots',
        output: 'decursio_companion:skeletal_boots',
        pattern: ['# #', 'A A'],
        key: { '#': 'totemic:buffalo_hide', A: 'born_in_chaos_v1:fused_bone' }
      }
    ]

    const CUSTOM_RECIPES = [
      {
        id: 'astralsorcery_altar_crafting/portable_dioptra',
        json: {
          type: 'astralsorcery:altar_crafting',
          base_focus_shatter_chance: 0,
          duration: 100,
          effects: [
            'astralsorcery:default_central_beam',
            'astralsorcery:default_lumen_input',
            'astralsorcery:default_relay_input'
          ],
          grid: {
            key: {
              A: { type: 'item', ingredient: { item: 'astralsorcery:astrolabe' } },
              B: { type: 'item', ingredient: { tag: 'c:gears/brass' } },
              '#': { type: 'item', ingredient: { tag: 'c:ingots/brass' } },
              C: { type: 'item', ingredient: { item: 'thaumaturge:dioptra' } }
            },
            pattern: ['#A#', 'BCB', ' # '],
            relay_pattern: ['     ', '     ', '     ', '     ', '     ']
          },
          may_chain: true,
          only_night: true,
          output_modifiers: [],
          outputs: [{ count: 1, id: 'decursio_companion:portable_dioptra' }],
          required_additional_inputs: [],
          required_fluid: [],
          required_lumen: [],
          required_starlight: [],
          required_type: 'illumination'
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
