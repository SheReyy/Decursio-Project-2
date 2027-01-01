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
        pattern: ['A A', ' A '],
        key: { A: 'firstworks:unfired_clay_brick' }
      },
      {
        id: 'shaped/well_pulley',
        output: 'ytech:well_pulley',
        pattern: ['ABA', 'ACA', 'DED'],
        key: {
          A: '#minecraft:logs',
          B: '#c:gears/wood',
          C: '#c:ropes',
          D: '#ytech:terracotta_bricks',
          E: 'ytech:aqueduct_valve'
        }
      },
      {
        id: 'shaped/aqueduct_hydrator',
        output: 'ytech:aqueduct_hydrator',
        pattern: ['ABA', 'CDC', 'ABA'],
        key: {
          A: '#ytech:terracotta_bricks',
          B: '#c:gears/wood',
          C: 'farmersdelight:safety_net',
          D: 'ytech:aqueduct_valve'
        }
      },
      {
        id: 'shaped/aqueduct_valve',
        output: 'ytech:aqueduct_valve',
        pattern: ['AAA', 'B B', 'AAA'],
        key: { A: '#ytech:terracotta_bricks', B: '#c:gears/wood' }
      },
      {
        id: 'shaped/aqueduct_fertilizer',
        output: 'ytech:aqueduct_fertilizer',
        pattern: ['ABA', 'CDC', 'ABA'],
        key: {
          A: '#c:ingots/copper',
          B: '#ytech:terracotta_bricks',
          C: '#c:plates/copper',
          D: 'ytech:aqueduct_hydrator'
        }
      },
      {
        id: 'shaped/tree_stump',
        output: 'ytech:tree_stump',
        pattern: ['AAA', 'AAA', 'BBB'],
        key: { A: '#minecraft:logs', B: '#c:cobblestones' }
      },
      {
        id: 'shaped/copper_mesh',
        output: 'ytech:copper_mesh',
        pattern: ['BAB', 'ABA', 'BAB'],
        key: { A: '#c:nuggets/copper', B: '#c:ingots/copper' }
      },
      {
        id: 'shaped/bronze_mesh',
        output: 'ytech:bronze_mesh',
        pattern: ['AAA', 'AAA', 'AAA'],
        key: { A: '#c:rods/bronze' }
      },
      {
        id: 'shaped/copper_shears',
        output: 'ytech:copper_shears',
        pattern: [' A ', 'B A', 'BB '],
        key: { A: '#c:plates/copper', B: '#c:ingots/copper' }
      },
      {
        id: 'shaped/bronze_shears',
        output: 'ytech:bronze_shears',
        pattern: [' A ', 'B A', 'BB '],
        key: { A: '#c:plates/bronze', B: 'emendatusenigmatica:bronze_ingot' }
      },
      {
        id: 'shaped/copper_knife',
        output: 'ytech:copper_knife',
        pattern: ['A', 'B'],
        key: { A: '#c:ingots/copper', B: '#c:rods/wooden' }
      },
      {
        id: 'shaped/basket_2',
        output: 'ytech:basket',
        pattern: [' A ', 'A A', 'AAA'],
        key: { A: '#c:straws' }
      },
      {
        id: 'shaped/divining_rod',
        output: 'ytech:divining_rod',
        pattern: ['A A', 'AAA', ' A '],
        key: { A: '#c:rods/wooden' }
      },
      {
        id: 'shaped/strainer',
        output: 'ytech:strainer',
        pattern: ['A A', 'ABA', 'AAA'],
        key: { A: '#minecraft:logs', B: 'ytech:wooden_box' }
      },
      {
        id: 'shaped/tool_rack',
        output: 'ytech:tool_rack',
        pattern: ['AAA', 'AAA', 'AAA'],
        key: { A: '#minecraft:wooden_slabs' }
      },
      {
        id: 'shaped/twine_mesh',
        output: 'ytech:twine_mesh',
        pattern: ['AAA', 'AAA', 'AAA'],
        key: { A: 'farmersdelight:safety_net' }
      },
      {
        id: 'shaped/flint_spear',
        output: 'ytech:flint_spear',
        pattern: ['  A', ' B ', 'B  '],
        key: { A: 'minecraft:flint', B: '#c:rods/wooden' }
      },
      {
        id: 'shaped/terracotta_bricks',
        output: Item.of('ytech:terracotta_bricks', 4),
        pattern: ['AA', 'AA'],
        key: { A: 'minecraft:terracotta' }
      },
      {
        id: 'shaped/terracotta_bricks_2',
        output: Item.of('ytech:terracotta_bricks', 10),
        pattern: ['ABA', 'BAB', 'ABA'],
        key: { A: 'minecraft:terracotta', B: 'firstworks:mortar' }
      },
      {
        id: 'shaped/grass_bed',
        output: 'ytech:grass_bed',
        pattern: ['AAA', 'BBB'],
        key: { A: 'firstworks:cloth', B: '#c:storage_blocks/straw' }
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
