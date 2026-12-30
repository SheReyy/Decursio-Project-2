// ============================================================================
// enderio — Recipes (Ported from KubeJS Studio)
// ============================================================================

ServerEvents.recipes(e => {
    const SHAPED_RECIPES = [
      {
        id: 'shaped/void_chassis',
        output: 'enderio:void_chassis',
        pattern: ['#A#', 'A A', '#A#'],
        key: { '#': '#c:ingots/tungstensteel', A: '#c:dusts/grains_of_infinity' }
      },
      {
        id: 'shaped/painting_machine',
        output: 'enderio:painting_machine',
        pattern: ['#AB', 'CDC', 'EFE'],
        key: {
          '#': '#c:dyes/red',
          A: '#c:dyes/green',
          B: '#c:dyes/blue',
          C: '#c:ingots/dark_steel',
          D: 'enderio:void_chassis',
          E: '#c:gears/iron',
          F: '#c:ingots/redstone_alloy'
        }
      },
      {
        id: 'shaped/sag_mill',
        output: 'enderio:sag_mill',
        pattern: ['#A#', 'BCB', 'BDB'],
        key: {
          '#': '#c:gears/iron',
          A: 'minecraft:flint',
          B: '#c:ingots/dark_steel',
          C: 'enderio:void_chassis',
          D: 'minecraft:piston'
        }
      },
      {
        id: 'shaped/crafter',
        output: 'enderio:crafter',
        pattern: ['###', 'ABA', 'CDC'],
        key: {
          '#': '#c:silicon',
          A: '#c:ingots/dark_steel',
          B: 'enderio:void_chassis',
          C: '#c:gears/iron',
          D: 'minecraft:crafting_table'
        }
      },
      {
        id: 'shaped/vacuum_chest',
        output: 'enderio:vacuum_chest',
        pattern: ['###', '#A#', '#B#'],
        key: {
          '#': '#c:ingots/dark_steel',
          A: '#c:chests/wooden',
          B: '#c:gems/pulsating_crystal'
        }
      },
      {
        id: 'shaped/xp_vacuum',
        output: 'enderio:xp_vacuum',
        pattern: ['###', '#A#', '#B#'],
        key: {
          '#': '#c:ingots/dark_steel',
          A: 'enderio:void_vial',
          B: '#c:gems/pulsating_crystal'
        }
      },
      {
        id: 'shaped/travel_anchor',
        output: 'enderio:travel_anchor',
        pattern: ['#A#', 'ABA', '#A#'],
        key: {
          '#': '#c:ingots/dark_steel',
          A: 'enderio:conduit_binder',
          B: '#c:gems/pulsating_crystal'
        }
      },
      {
        id: 'shaped/fluid_tank',
        output: 'enderio:fluid_tank',
        pattern: ['#A#', 'ABA', '#A#'],
        key: {
          '#': '#c:ingots/dark_steel',
          A: 'minecraft:iron_bars',
          B: '#c:glass_blocks'
        }
      },
      {
        id: 'shaped/alloy_smelter',
        output: 'enderio:alloy_smelter',
        pattern: ['#A#', 'ABA', '#C#'],
        key: {
          '#': '#c:ingots/tungstensteel',
          A: 'techreborn:electric_furnace',
          B: 'enderio:void_chassis',
          C: '#c:gears/iron'
        }
      },
      {
        id: 'shaped/wireless_charger',
        output: 'enderio:wireless_charger',
        pattern: ['###', 'ABA', 'ACA'],
        key: {
          '#': '#c:ingots/conductive_alloy',
          A: '#c:ingots/dark_steel',
          B: 'enderio:void_chassis',
          C: 'enderio:ender_resonator'
        }
      },
      {
        id: 'shaped/impulse_hopper',
        output: 'enderio:impulse_hopper',
        pattern: ['#A#', 'BCB', 'DED'],
        key: {
          '#': '#c:ingots/conductive_alloy',
          A: 'minecraft:hopper',
          B: '#c:gears/iron',
          C: 'enderio:void_chassis',
          D: '#c:ingots/dark_steel',
          E: '#c:ingots/redstone_alloy'
        }
      },
      {
        id: 'shaped/drain',
        output: 'enderio:drain',
        pattern: ['#A#', 'BCB'],
        key: {
          '#': '#c:ingots/dark_steel',
          A: 'techreborn:drain',
          B: '#c:gears/iron',
          C: 'minecraft:bucket'
        }
      },
      {
        id: 'shaped/wired_charger',
        output: 'enderio:wired_charger',
        pattern: ['###', 'ABA', 'AAA'],
        key: {
          '#': '#c:ingots/conductive_alloy',
          A: '#c:ingots/dark_steel',
          B: 'enderio:void_chassis'
        }
      },
      {
        id: 'shaped/wireless_charger_antenna',
        output: 'enderio:wireless_charger_antenna',
        pattern: [' # ', 'A#A', 'BCB'],
        key: {
          '#': '#c:ingots/pulsating_alloy',
          A: '#c:nuggets/dark_steel',
          B: '#c:ingots/conductive_alloy',
          C: 'enderio:ender_resonator'
        }
      },
      {
        id: 'shaped/wireless_charger_antenna_advanced',
        output: 'enderio:wireless_charger_antenna_advanced',
        pattern: [' # ', 'A#A', 'BCB'],
        key: {
          '#': '#c:ingots/vibrant_alloy',
          A: '#c:nuggets/dark_steel',
          B: '#c:ingots/conductive_alloy',
          C: 'enderio:sentient_ender'
        }
      },
      {
        id: 'shaped/block_detector',
        output: 'enderio:block_detector',
        pattern: ['###', 'ABA', '###'],
        key: {
          '#': '#c:ingots/dark_steel',
          A: '#c:dusts/redstone',
          B: 'minecraft:observer'
        }
      },
      {
        id: 'shaped/alloy_smelter_3',
        output: 'enderio:alloy_smelter',
        pattern: ['#A#', 'ABA', '#C#'],
        key: {
          '#': '#c:ingots/dark_steel',
          A: 'techreborn:electric_furnace',
          B: 'enderio:void_chassis',
          C: '#c:gears/iron'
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
