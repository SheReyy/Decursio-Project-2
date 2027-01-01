// ============================================================================
// enderio — Recipes (Ported from KubeJS Studio)
// ============================================================================

ServerEvents.recipes(e => {
    const SHAPED_RECIPES = [
      {
        id: 'shaped/void_chassis',
        output: 'enderio:void_chassis',
        pattern: ['ABA', 'B B', 'ABA'],
        key: { A: '#c:ingots/tungstensteel', B: '#c:dusts/grains_of_infinity' }
      },
      {
        id: 'shaped/painting_machine',
        output: 'enderio:painting_machine',
        pattern: ['ABC', 'DED', 'FGF'],
        key: {
          A: '#c:dyes/red',
          B: '#c:dyes/green',
          C: '#c:dyes/blue',
          D: '#c:ingots/dark_steel',
          E: 'enderio:void_chassis',
          F: '#c:gears/iron',
          G: '#c:ingots/redstone_alloy'
        }
      },
      {
        id: 'shaped/sag_mill',
        output: 'enderio:sag_mill',
        pattern: ['ABA', 'CDC', 'CEC'],
        key: {
          A: '#c:gears/iron',
          B: 'minecraft:flint',
          C: '#c:ingots/dark_steel',
          D: 'enderio:void_chassis',
          E: 'minecraft:piston'
        }
      },
      {
        id: 'shaped/crafter',
        output: 'enderio:crafter',
        pattern: ['AAA', 'BCB', 'DED'],
        key: {
          A: '#c:silicon',
          B: '#c:ingots/dark_steel',
          C: 'enderio:void_chassis',
          D: '#c:gears/iron',
          E: 'minecraft:crafting_table'
        }
      },
      {
        id: 'shaped/vacuum_chest',
        output: 'enderio:vacuum_chest',
        pattern: ['AAA', 'ABA', 'ACA'],
        key: {
          A: '#c:ingots/dark_steel',
          B: '#c:chests/wooden',
          C: '#c:gems/pulsating_crystal'
        }
      },
      {
        id: 'shaped/xp_vacuum',
        output: 'enderio:xp_vacuum',
        pattern: ['AAA', 'ABA', 'ACA'],
        key: {
          A: '#c:ingots/dark_steel',
          B: 'enderio:void_vial',
          C: '#c:gems/pulsating_crystal'
        }
      },
      {
        id: 'shaped/travel_anchor',
        output: 'enderio:travel_anchor',
        pattern: ['ABA', 'BCB', 'ABA'],
        key: {
          A: '#c:ingots/dark_steel',
          B: 'enderio:conduit_binder',
          C: '#c:gems/pulsating_crystal'
        }
      },
      {
        id: 'shaped/fluid_tank',
        output: 'enderio:fluid_tank',
        pattern: ['ABA', 'BCB', 'ABA'],
        key: {
          A: '#c:ingots/dark_steel',
          B: 'minecraft:iron_bars',
          C: '#c:glass_blocks'
        }
      },
      {
        id: 'shaped/alloy_smelter',
        output: 'enderio:alloy_smelter',
        pattern: ['ABA', 'BCB', 'ADA'],
        key: {
          A: '#c:ingots/tungstensteel',
          B: 'techreborn:electric_furnace',
          C: 'enderio:void_chassis',
          D: '#c:gears/iron'
        }
      },
      {
        id: 'shaped/wireless_charger',
        output: 'enderio:wireless_charger',
        pattern: ['AAA', 'BCB', 'BDB'],
        key: {
          A: '#c:ingots/conductive_alloy',
          B: '#c:ingots/dark_steel',
          C: 'enderio:void_chassis',
          D: 'enderio:ender_resonator'
        }
      },
      {
        id: 'shaped/impulse_hopper',
        output: 'enderio:impulse_hopper',
        pattern: ['ABA', 'CDC', 'EFE'],
        key: {
          A: '#c:ingots/conductive_alloy',
          B: 'minecraft:hopper',
          C: '#c:gears/iron',
          D: 'enderio:void_chassis',
          E: '#c:ingots/dark_steel',
          F: '#c:ingots/redstone_alloy'
        }
      },
      {
        id: 'shaped/drain',
        output: 'enderio:drain',
        pattern: ['ABA', 'CDC'],
        key: {
          A: '#c:ingots/dark_steel',
          B: 'techreborn:drain',
          C: '#c:gears/iron',
          D: 'minecraft:bucket'
        }
      },
      {
        id: 'shaped/wired_charger',
        output: 'enderio:wired_charger',
        pattern: ['AAA', 'BCB', 'BBB'],
        key: {
          A: '#c:ingots/conductive_alloy',
          B: '#c:ingots/dark_steel',
          C: 'enderio:void_chassis'
        }
      },
      {
        id: 'shaped/wireless_charger_antenna',
        output: 'enderio:wireless_charger_antenna',
        pattern: [' A ', 'BAB', 'CDC'],
        key: {
          A: '#c:ingots/pulsating_alloy',
          B: '#c:nuggets/dark_steel',
          C: '#c:ingots/conductive_alloy',
          D: 'enderio:ender_resonator'
        }
      },
      {
        id: 'shaped/wireless_charger_antenna_advanced',
        output: 'enderio:wireless_charger_antenna_advanced',
        pattern: [' A ', 'BAB', 'CDC'],
        key: {
          A: '#c:ingots/vibrant_alloy',
          B: '#c:nuggets/dark_steel',
          C: '#c:ingots/conductive_alloy',
          D: 'enderio:sentient_ender'
        }
      },
      {
        id: 'shaped/block_detector',
        output: 'enderio:block_detector',
        pattern: ['AAA', 'BCB', 'AAA'],
        key: {
          A: '#c:ingots/dark_steel',
          B: '#c:dusts/redstone',
          C: 'minecraft:observer'
        }
      },
      {
        id: 'shaped/alloy_smelter_3',
        output: 'enderio:alloy_smelter',
        pattern: ['ABA', 'BCB', 'ADA'],
        key: {
          A: '#c:ingots/dark_steel',
          B: 'techreborn:electric_furnace',
          C: 'enderio:void_chassis',
          D: '#c:gears/iron'
        }
      }
    ]

    const CUSTOM_RECIPES = [
      {
        id: 'techreborn_fusion_reactor/grains_of_infinity',
        json: {
          type: 'techreborn:fusion_reactor',
          ingredients: [
            { count: 1, item: 'thaumaturge:void_seed' },
            { count: 1, item: 'ae2:singularity' }
          ],
          minSize: 1,
          outputs: [{ count: 4, id: 'enderio:grains_of_infinity' }],
          power: 1,
          startEnergy: 90000000,
          time: 512
        }
      },
      {
        id: 'enderio_alloy_smelting/end_steel_ingot',
        json: {
          type: 'enderio:alloy_smelting',
          energy: 6400,
          experience: 0.3,
          inputs: [
            { count: 1, tag: 'c:ingots/vibrant_alloy' },
            { count: 1, tag: 'c:ingots/dark_steel' },
            { count: 1, tag: 'c:dusts/ender_eye' }
          ],
          output: { count: 2, id: 'enderio:end_steel_ingot' }
        }
      },

  // === Continuity & Industrial Continuity ===
  {
    id: "industrial/oritech_foundry/soularium_ingot",
    json: {
      "type": "oritech:foundry",
      "ingredients": [
        {
          "item": "minecraft:soul_sand"
        },
        {
          "tag": "c:ingots/gold"
        }
      ],
      "results": [
        {
          "id": "enderio:soularium_ingot",
          "count": 1
        }
      ],
      "time": 80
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
