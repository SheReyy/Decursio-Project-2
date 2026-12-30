// ============================================================================
// railcraft — Recipes (Ported from KubeJS Studio)
// ============================================================================

ServerEvents.recipes(e => {
    const SHAPED_RECIPES = [
      {
        id: 'shaped/steel_shears',
        output: 'railcraft:steel_shears',
        pattern: [' # ', 'A #', 'AA '],
        key: { A: 'emendatusenigmatica:steel_ingot', '#': '#c:plates/steel' }
      },
      {
        id: 'shaped/locomotive_detector',
        output: 'railcraft:locomotive_detector',
        pattern: ['###', '#A#', '###'],
        key: { '#': 'embers:archaic_bricks', A: 'minecraft:stone_pressure_plate' }
      },
      {
        id: 'shaped/steam_locomotive',
        output: 'railcraft:steam_locomotive',
        pattern: ['##A', '##A', 'BCC'],
        key: {
          '#': '#railcraft:iron_tank_wall',
          A: 'embers:archaic_bricks',
          B: 'minecraft:iron_bars',
          C: 'minecraft:minecart'
        }
      },
      {
        id: 'shaped/manual_rolling_machine',
        output: 'railcraft:manual_rolling_machine',
        pattern: ['###', 'ABA', 'CDC'],
        key: {
          '#': 'minecraft:piston',
          A: '#c:stripped_logs',
          B: 'minecraft:crafting_table',
          C: '#c:gears/brass',
          D: 'immersiveengineering:component_iron'
        }
      },
      {
        id: 'shaped/water_tank_siding',
        output: Item.of('railcraft:water_tank_siding', 6),
        pattern: ['###', 'ABA', '###'],
        key: { '#': '#minecraft:planks', A: '#c:ingots/iron', B: '#c:slime_balls' }
      }
    ]

    const CUSTOM_RECIPES = [
      {
        id: 'immersiveengineering_crusher/raw_firestone',
        json: {
          type: 'immersiveengineering:crusher',
          energy: 6000,
          input: [{ item: 'railcraft:firestone_ore' }, { tag: 'c:ores/firestone' }],
          result: { id: 'railcraft:raw_firestone' }
        }
      },
      {
        id: 'immersiveengineering_crusher/crushed_obsidian',
        json: {
          type: 'immersiveengineering:crusher',
          energy: 6000,
          input: { item: 'minecraft:obsidian' },
          result: { id: 'railcraft:crushed_obsidian' },
          secondaries: [{ chance: 0.25, output: { tag: 'c:dusts/obsidian' } }]
        }
      },
      {
        id: 'immersiveengineering_crusher/abyssal_cobblestone',
        json: {
          type: 'immersiveengineering:crusher',
          energy: 3200,
          input: [
            { item: 'railcraft:abyssal_stone' },
            { item: 'railcraft:polished_abyssal_stone' },
            { item: 'railcraft:chiseled_abyssal_stone' },
            { item: 'railcraft:etched_abyssal_stone' },
            { item: 'railcraft:abyssal_bricks' },
            { item: 'railcraft:abyssal_paver' }
          ],
          result: { id: 'railcraft:abyssal_cobblestone' }
        }
      },
      {
        id: 'immersiveengineering_crusher/abyssal_cobblestone_2',
        json: {
          type: 'immersiveengineering:crusher',
          energy: 2400,
          input: [
            { item: 'railcraft:abyssal_brick_stairs' },
            { item: 'railcraft:abyssal_paver_stairs' }
          ],
          result: { id: 'railcraft:abyssal_cobblestone' }
        }
      },
      {
        id: 'immersiveengineering_crusher/quarried_cobblestone',
        json: {
          type: 'immersiveengineering:crusher',
          energy: 3200,
          input: [
            { item: 'railcraft:quarried_stone' },
            { item: 'railcraft:polished_quarried_stone' },
            { item: 'railcraft:chiseled_quarried_stone' },
            { item: 'railcraft:etched_quarried_stone' },
            { item: 'railcraft:quarried_bricks' },
            { item: 'railcraft:quarried_paver' }
          ],
          result: { id: 'railcraft:quarried_cobblestone' }
        }
      },
      {
        id: 'immersiveengineering_crusher/quarried_cobblestone_2',
        json: {
          type: 'immersiveengineering:crusher',
          energy: 2400,
          input: [
            { item: 'railcraft:quarried_brick_stairs' },
            { item: 'railcraft:quarried_paver_stairs' }
          ],
          result: { id: 'railcraft:quarried_cobblestone' }
        }
      },
      {
        id: 'immersiveengineering_crusher/crushed_obsidian_2',
        json: {
          type: 'immersiveengineering:crusher',
          energy: 6000,
          input: [
            { item: 'railcraft:personal_world_spike' },
            { item: 'railcraft:world_spike' }
          ],
          result: { id: 'railcraft:crushed_obsidian' },
          secondaries: [
            { chance: 0.25, output: { tag: 'c:dusts/obsidian' } },
            { chance: 1, output: { id: 'minecraft:gold_nugget', count: 16 } },
            { chance: 0.5, output: { id: 'minecraft:emerald' } }
          ]
        }
      },
      {
        id: 'immersiveengineering_crusher/charge_terminal',
        json: {
          type: 'immersiveengineering:crusher',
          energy: 4800,
          input: [
            { item: 'railcraft:zinc_silver_battery_empty' },
            { item: 'railcraft:zinc_carbon_battery_empty' }
          ],
          result: { id: 'railcraft:charge_terminal', count: 2 },
          secondaries: [
            { chance: 1, output: { id: 'railcraft:charge_spool_medium' } },
            { chance: 1, output: { basePredicate: { tag: 'c:slag' }, count: 4 } },
            { chance: 0.5, output: { basePredicate: { tag: 'c:slag' }, count: 2 } }
          ]
        }
      },
      {
        id: 'embers_boiling/steam',
        json: {
          type: 'embers:boiling',
          input: { amount: 1, tag: 'minecraft:water' },
          output: { amount: 5, fluid: 'railcraft:steam' }
        }
      },
      {
        id: 'oritech_refinery/steam',
        json: {
          type: 'oritech:refinery',
          fluidInput: { fluid: 'minecraft:lava' },
          fluidOutputs: [
            { amount: 4000, fluid: 'railcraft:steam' },
            { amount: 100, fluid: 'oritech:still_sulfuric_acid' },
            { amount: 200, fluid: 'oritech:still_sheol_fire' }
          ],
          ingredients: [],
          results: [],
          time: 80
        }
      },
      {
        id: 'mekanism_rotary/steam',
        json: {
          type: 'mekanism:rotary',
          chemical_input: { amount: 1, chemical: 'mekanism:steam' },
          chemical_output: { amount: 1, id: 'mekanism:steam' },
          fluid_input: { amount: 1, tag: 'c:steam' },
          fluid_output: { amount: 1, id: 'railcraft:steam' }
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
