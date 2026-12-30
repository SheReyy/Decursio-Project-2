// ============================================================================
// ytech — Recipes (Ported from KubeJS Studio)
// ============================================================================

ServerEvents.recipes(e => {
    const SHAPED_RECIPES = [
      {
        id: 'shaped/wooden_box',
        output: 'ytech:wooden_box',
        pattern: ['A A', 'BBB'],
        key: { A: '#minecraft:wooden_slabs', B: '#minecraft:planks' }
      },
      {
        id: 'shaped/stone_aqueduct',
        output: Item.of('ytech:stone_aqueduct', 3),
        pattern: ['B B', 'B B', 'BAB'],
        key: { A: 'minecraft:stone_brick_slab', B: 'minecraft:stone_bricks' }
      },
      {
        id: 'shaped/mudbrick_aqueduct',
        output: Item.of('ytech:mudbrick_aqueduct', 3),
        pattern: ['B B', 'B B', 'BAB'],
        key: { A: 'minecraft:mud_brick_slab', B: 'minecraft:mud_bricks' }
      },
      {
        id: 'shaped/terracotta_aqueduct',
        output: Item.of('ytech:terracotta_aqueduct', 3),
        pattern: ['B B', 'B B', 'BAB'],
        key: { A: 'ytech:terracotta_brick_slab', B: 'ytech:terracotta_bricks' }
      },
      {
        id: 'shaped/unfired_flower_pot',
        output: 'ytech:unfired_flower_pot',
        pattern: ['# #', ' # '],
        key: { '#': 'firstworks:unfired_clay_brick' }
      },
      {
        id: 'shaped/well_pulley',
        output: 'ytech:well_pulley',
        pattern: ['#A#', '#B#', 'CDC'],
        key: {
          '#': '#minecraft:logs',
          A: '#c:gears/wood',
          B: '#c:ropes',
          C: '#ytech:terracotta_bricks',
          D: 'ytech:aqueduct_valve'
        }
      },
      {
        id: 'shaped/aqueduct_hydrator',
        output: 'ytech:aqueduct_hydrator',
        pattern: ['#A#', 'BCB', '#A#'],
        key: {
          '#': '#ytech:terracotta_bricks',
          A: '#c:gears/wood',
          B: 'farmersdelight:safety_net',
          C: 'ytech:aqueduct_valve'
        }
      },
      {
        id: 'shaped/aqueduct_valve',
        output: 'ytech:aqueduct_valve',
        pattern: ['###', 'A A', '###'],
        key: { '#': '#ytech:terracotta_bricks', A: '#c:gears/wood' }
      },
      {
        id: 'shaped/aqueduct_fertilizer',
        output: 'ytech:aqueduct_fertilizer',
        pattern: ['#A#', 'BCB', '#A#'],
        key: {
          '#': '#c:rods/copper',
          A: '#ytech:terracotta_bricks',
          B: '#c:plates/copper',
          C: 'ytech:aqueduct_hydrator'
        }
      },
      {
        id: 'shaped/tree_stump',
        output: 'ytech:tree_stump',
        pattern: ['###', '###', 'AAA'],
        key: { '#': '#minecraft:logs', A: '#c:cobblestones' }
      },
      {
        id: 'shaped/copper_mesh',
        output: 'ytech:copper_mesh',
        pattern: ['###', '###', '###'],
        key: { '#': '#c:rods/copper' }
      },
      {
        id: 'shaped/bronze_mesh',
        output: 'ytech:bronze_mesh',
        pattern: ['###', '###', '###'],
        key: { '#': '#c:rods/bronze' }
      },
      {
        id: 'shaped/copper_shears',
        output: 'ytech:copper_shears',
        pattern: [' # ', 'A #', 'AA '],
        key: { '#': '#c:plates/copper', A: '#c:ingots/copper' }
      },
      {
        id: 'shaped/bronze_shears',
        output: 'ytech:bronze_shears',
        pattern: [' # ', 'A #', 'AA '],
        key: { '#': '#c:plates/bronze', A: 'emendatusenigmatica:bronze_ingot' }
      },
      {
        id: 'shaped/copper_knife',
        output: 'ytech:copper_knife',
        pattern: ['#', 'A'],
        key: { '#': '#c:ingots/copper', A: '#c:rods/wooden' }
      },
      {
        id: 'shaped/basket_2',
        output: 'ytech:basket',
        pattern: [' # ', '# #', '###'],
        key: { '#': '#c:straws' }
      },
      {
        id: 'shaped/divining_rod',
        output: 'ytech:divining_rod',
        pattern: ['# #', '###', ' # '],
        key: { '#': '#c:rods/wooden' }
      },
      {
        id: 'shaped/strainer',
        output: 'ytech:strainer',
        pattern: ['# #', '#A#', '###'],
        key: { '#': '#minecraft:logs', A: 'ytech:wooden_box' }
      },
      {
        id: 'shaped/tool_rack',
        output: 'ytech:tool_rack',
        pattern: ['###', '###', '###'],
        key: { '#': '#minecraft:wooden_slabs' }
      },
      {
        id: 'shaped/twine_mesh',
        output: 'ytech:twine_mesh',
        pattern: ['###', '###', '###'],
        key: { '#': 'farmersdelight:safety_net' }
      },
      {
        id: 'shaped/flint_spear',
        output: 'ytech:flint_spear',
        pattern: ['  #', ' A ', 'A  '],
        key: { '#': 'minecraft:flint', A: '#c:rods/wooden' }
      },
      {
        id: 'shaped/terracotta_bricks',
        output: Item.of('ytech:terracotta_bricks', 4),
        pattern: ['##', '##'],
        key: { '#': 'minecraft:terracotta' }
      },
      {
        id: 'shaped/terracotta_bricks_2',
        output: Item.of('ytech:terracotta_bricks', 10),
        pattern: ['#A#', 'A#A', '#A#'],
        key: { '#': 'minecraft:terracotta', A: 'firstworks:mortar' }
      },
      {
        id: 'shaped/grass_bed',
        output: 'ytech:grass_bed',
        pattern: ['###', 'AAA'],
        key: { '#': 'firstworks:cloth', A: '#c:storage_blocks/straw' }
      }
    ]

    const SMELTING_RECIPES = [
      {
        id: 'smelting/amphora',
        output: 'ytech:amphora',
        input: 'ytech:unfired_amphora',
        xp: 0.1,
        time: 200
      }
    ]

    const CUSTOM_RECIPES = [
      {
        id: 'firstworks_workshop_processing/unfired_amphora',
        json: {
          type: 'firstworks:workshop_processing',
          result: { id: 'ytech:unfired_amphora' },
          ingredient: { item: 'minecraft:clay' },
          station: 'pottery_wheel',
          input_count: 4,
          work: 80
        }
      },
      {
        id: 'primitive_crafting_primitive_crafting/tree_stump',
        json: {
          type: 'primitive_crafting:primitive_crafting',
          pattern: ['AAA', 'AAA', 'BBB'],
          key: { A: { tag: 'minecraft:logs' }, B: { tag: 'c:cobblestones' } },
          tool: { tag: 'c:knives' },
          result: { id: 'ytech:tree_stump' }
        }
      },
      {
        id: 'horsepowered_drying/dried_beef',
        json: {
          type: 'horsepowered:drying',
          ingredient: { item: 'minecraft:beef' },
          result: { count: 1, id: 'ytech:dried_beef' },
          time: 500
        }
      },
      {
        id: 'horsepowered_drying/dried_chicken',
        json: {
          type: 'horsepowered:drying',
          ingredient: { item: 'minecraft:chicken' },
          result: { count: 1, id: 'ytech:dried_chicken' },
          time: 500
        }
      },
      {
        id: 'horsepowered_drying/dried_cod',
        json: {
          type: 'horsepowered:drying',
          ingredient: { item: 'minecraft:cod' },
          result: { count: 1, id: 'ytech:dried_cod' },
          time: 500
        }
      },
      {
        id: 'horsepowered_drying/dried_mutton',
        json: {
          type: 'horsepowered:drying',
          ingredient: { item: 'minecraft:mutton' },
          result: { count: 1, id: 'ytech:dried_mutton' },
          time: 500
        }
      },
      {
        id: 'horsepowered_drying/dried_porkchop',
        json: {
          type: 'horsepowered:drying',
          ingredient: { item: 'minecraft:porkchop' },
          result: { count: 1, id: 'ytech:dried_porkchop' },
          time: 500
        }
      },
      {
        id: 'horsepowered_drying/dried_rabbit',
        json: {
          type: 'horsepowered:drying',
          ingredient: { item: 'minecraft:rabbit' },
          result: { count: 1, id: 'ytech:dried_rabbit' },
          time: 500
        }
      },
      {
        id: 'horsepowered_drying/dried_salmon',
        json: {
          type: 'horsepowered:drying',
          ingredient: { item: 'minecraft:salmon' },
          result: { count: 1, id: 'ytech:dried_salmon' },
          time: 500
        }
      },
      {
        id: 'mazusfurnaces_iron_furnace/iron_bloom',
        json: {
          type: 'mazusfurnaces:iron_furnace',
          ingredients: [
            {
              ingredient: [
                { tag: 'c:raw_materials/iron' },
                { tag: 'c:ores/iron' },
                { tag: 'c:ores/iron' }
              ],
              count: 1
            }
          ],
          fuel: [{ item: 'embers:ember_grit' }],
          result: { id: 'ytech:iron_bloom', count: 1 },
          byproduct: { id: 'immersiveengineering:slag', count: 2 },
          experience: 2.1,
          cookingtime: 1200,
          min_temperature: 1450
        }
      },
      {
        id: 'mazusfurnaces_kiln/amphora',
        json: {
          type: 'mazusfurnaces:kiln',
          category: 'misc',
          ingredient: { item: 'ytech:unfired_amphora' },
          result: { id: 'ytech:amphora' },
          experience: 0.35,
          cookingtime: 450,
          min_temperature: 700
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
  SMELTING_RECIPES.forEach(r => {
    e.smelting(r.output, r.input)
      .xp(r.xp)
      .cookingTime(r.time)
      .id(`decursio_companion:${r.id}`)
  })
  CUSTOM_RECIPES.forEach(r => {
    e.custom(r.json).id(`decursio_companion:${r.id}`)
  })
})
