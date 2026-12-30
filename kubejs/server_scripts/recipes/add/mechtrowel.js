// ============================================================================
// mechtrowel — Recipes (Ported from KubeJS Studio)
// ============================================================================

ServerEvents.recipes(e => {
    const SHAPED_RECIPES = [
      {
        id: 'shaped/mech_trowel',
        output: 'mechtrowel:mech_trowel',
        pattern: ['  #', ' A ', 'B  '],
        key: {
          '#': 'minecraft:stick',
          A: 'embers:winding_gears',
          B: '#c:ingots/iron'
        }
      }
    ]

    const CUSTOM_RECIPES = [
      {
        id: 'astralsorcery_altar_crafting/wand_template',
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
              B: { type: 'item', ingredient: { tag: 'c:gems/diamond' } },
              C: {
                type: 'item',
                ingredient: { item: 'astralsorcery:architect_wand' }
              }
            },
            pattern: ['BBB', 'BCB', 'BBB'],
            relay_pattern: ['     ', '     ', '     ', '     ', '     ']
          },
          may_chain: true,
          only_night: true,
          output_modifiers: [],
          outputs: [{ count: 1, id: 'mechtrowel:wand_template' }],
          required_additional_inputs: [],
          required_fluid: [],
          required_lumen: [],
          required_starlight: [],
          required_type: 'illumination'
        }
      },
      {
        id: 'astralsorcery_altar_crafting/wand_capacity_template',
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
              A: {
                type: 'item',
                ingredient: { item: 'astralsorcery:celestial_crystal' }
              },
              B: { type: 'item', ingredient: { tag: 'c:gems/diamond' } },
              C: { type: 'item', ingredient: { item: 'thaumaturge:hungry_chest' } }
            },
            pattern: ['BCB', 'BAB', 'BCB'],
            relay_pattern: ['     ', '     ', '     ', '     ', '     ']
          },
          may_chain: true,
          only_night: true,
          output_modifiers: [],
          outputs: [{ count: 1, id: 'mechtrowel:wand_capacity_template' }],
          required_additional_inputs: [],
          required_fluid: [],
          required_lumen: [],
          required_starlight: [],
          required_type: 'illumination'
        }
      },
      {
        id: 'astralsorcery_altar_crafting/reach_upgrade_template',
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
              B: { type: 'item', ingredient: { tag: 'c:gems/diamond' } },
              C: { type: 'item', ingredient: { item: 'goety:eerie_pickaxe' } }
            },
            pattern: ['BBB', 'BCB', 'BBB'],
            relay_pattern: ['     ', '     ', '     ', '     ', '     ']
          },
          may_chain: true,
          only_night: true,
          output_modifiers: [],
          outputs: [{ count: 1, id: 'mechtrowel:reach_upgrade_template' }],
          required_additional_inputs: [],
          required_fluid: [],
          required_lumen: [],
          required_starlight: [],
          required_type: 'illumination'
        }
      },
      {
        id: 'astralsorcery_altar_crafting/ender_chest_template',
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
              A: {
                type: 'item',
                ingredient: { item: 'astralsorcery:celestial_crystal' }
              },
              B: { type: 'item', ingredient: { tag: 'c:gems/diamond' } },
              C: { type: 'item', ingredient: { item: 'minecraft:ender_chest' } }
            },
            pattern: ['BCB', 'BAB', 'BCB'],
            relay_pattern: ['     ', '     ', '     ', '     ', '     ']
          },
          may_chain: true,
          only_night: true,
          output_modifiers: [],
          outputs: [{ count: 1, id: 'mechtrowel:ender_chest_template' }],
          required_additional_inputs: [],
          required_fluid: [],
          required_lumen: [],
          required_starlight: [],
          required_type: 'illumination'
        }
      },
      {
        id: 'astralsorcery_altar_crafting/ae2_template',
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
              A: { type: 'item', ingredient: { item: 'ae2:wireless_terminal' } },
              B: { type: 'item', ingredient: { tag: 'c:gems/diamond' } },
              C: {
                type: 'item',
                ingredient: { item: 'astralsorcery:celestial_crystal' }
              }
            },
            pattern: ['BCB', 'BAB', 'BCB'],
            relay_pattern: ['     ', '     ', '     ', '     ', '     ']
          },
          may_chain: true,
          only_night: true,
          output_modifiers: [],
          outputs: [{ count: 1, id: 'mechtrowel:ae2_template' }],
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
