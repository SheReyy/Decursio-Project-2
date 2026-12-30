// ============================================================================
// overgeared — Recipes (Ported from KubeJS Studio)
// ============================================================================

ServerEvents.recipes(e => {
    const SHAPED_RECIPES = [
      {
        id: 'shaped/diamond_upgrade_smithing_template',
        output: 'overgeared:diamond_upgrade_smithing_template',
        pattern: ['###', '#A#', '###'],
        key: { '#': '#c:gems/diamond', A: '#c:ingots/steel' }
      },
      {
        id: 'shaped/copper_helmet',
        output: 'overgeared:copper_helmet',
        pattern: ['###', '# #'],
        key: { '#': '#c:ingots/copper' }
      },
      {
        id: 'shaped/copper_chestplate',
        output: 'overgeared:copper_chestplate',
        pattern: ['# #', '###', '###'],
        key: { '#': '#c:ingots/copper' }
      },
      {
        id: 'shaped/copper_leggings',
        output: 'overgeared:copper_leggings',
        pattern: ['###', '# #', '# #'],
        key: { '#': '#c:ingots/copper' }
      },
      {
        id: 'shaped/copper_boots',
        output: 'overgeared:copper_boots',
        pattern: ['# #', '# #'],
        key: { '#': '#c:ingots/copper' }
      },
      {
        id: 'shaped/smithing_hammer',
        output: 'overgeared:smithing_hammer',
        pattern: [' # ', ' A#', 'A  '],
        key: { '#': '#c:ingots/bronze', A: '#c:rods/wooden' }
      },
      {
        id: 'shaped/copper_sword',
        output: 'overgeared:copper_sword',
        pattern: ['#', '#', 'A'],
        key: { '#': '#c:ingots/copper', A: '#c:rods/wooden' }
      },
      {
        id: 'shaped/copper_pickaxe',
        output: 'overgeared:copper_pickaxe',
        pattern: ['###', ' A ', ' A '],
        key: { '#': '#c:ingots/copper', A: '#c:rods/wooden' }
      },
      {
        id: 'shaped/copper_axe',
        output: 'overgeared:copper_axe',
        pattern: ['##', '#A', ' A'],
        key: { '#': '#c:ingots/copper', A: '#c:rods/wooden' }
      },
      {
        id: 'shaped/copper_shovel',
        output: 'overgeared:copper_shovel',
        pattern: ['#', 'A', 'A'],
        key: { '#': '#c:ingots/copper', A: '#c:rods/wooden' }
      },
      {
        id: 'shaped/copper_hoe',
        output: 'overgeared:copper_hoe',
        pattern: ['##', ' A', ' A'],
        key: { '#': '#c:ingots/copper', A: '#c:rods/wooden' }
      },
      {
        id: 'shaped/steel_helmet',
        output: 'overgeared:steel_helmet',
        pattern: ['###', '# #'],
        key: { '#': '#c:ingots/steel' }
      },
      {
        id: 'shaped/steel_chestplate',
        output: 'overgeared:steel_chestplate',
        pattern: ['# #', '###', '###'],
        key: { '#': '#c:ingots/steel' }
      },
      {
        id: 'shaped/steel_leggings',
        output: 'overgeared:steel_leggings',
        pattern: ['###', '# #', '# #'],
        key: { '#': '#c:ingots/steel' }
      },
      {
        id: 'shaped/steel_boots',
        output: 'overgeared:steel_boots',
        pattern: ['# #', '# #'],
        key: { '#': '#c:ingots/steel' }
      }
    ]

    const CUSTOM_RECIPES = [
      {
        id: 'mazusfurnaces_overgeared_compat_fallback_charge/heated_bronze_ingot',
        json: {
          type: 'mazusfurnaces_overgeared_compat:fallback_charge',
          furnace: 'bloomery',
          ingredients: [{ ingredient: { tag: 'c:ingots/bronze' }, count: 1 }],
          result: { id: 'overgeared:heated_bronze_ingot' },
          experience: 0,
          cookingtime: 100,
          min_temperature: 800
        }
      },
      {
        id: 'mazusfurnaces_overgeared_compat_fallback_charge/heated_bronze_ingot_2',
        json: {
          type: 'mazusfurnaces_overgeared_compat:fallback_charge',
          furnace: 'iron_furnace',
          ingredients: [{ ingredient: { tag: 'c:ingots/bronze' }, count: 1 }],
          result: { id: 'overgeared:heated_bronze_ingot' },
          experience: 0,
          cookingtime: 100,
          min_temperature: 800
        }
      },
      {
        id: 'firstworks_workshop_processing/unfired_tool_cast',
        json: {
          type: 'firstworks:workshop_processing',
          result: { id: 'overgeared:unfired_tool_cast' },
          ingredient: { item: 'minecraft:clay_ball' },
          station: 'pottery_wheel',
          input_count: 2,
          work: 40
        }
      },
      {
        id: 'mazusfurnaces_overgeared_compat_fallback_charge/heated_lead_ingot',
        json: {
          type: 'mazusfurnaces_overgeared_compat:fallback_charge',
          furnace: 'bloomery',
          ingredients: [{ ingredient: { tag: 'c:ingots/lead' }, count: 1 }],
          result: { id: 'overgeared:heated_lead_ingot' },
          experience: 0,
          cookingtime: 100,
          min_temperature: 800
        }
      },
      {
        id: 'mazusfurnaces_overgeared_compat_fallback_charge/heated_lead_ingot_2',
        json: {
          type: 'mazusfurnaces_overgeared_compat:fallback_charge',
          furnace: 'iron_furnace',
          ingredients: [{ ingredient: { tag: 'c:ingots/lead' }, count: 1 }],
          result: { id: 'overgeared:heated_lead_ingot' },
          experience: 0,
          cookingtime: 100,
          min_temperature: 800
        }
      },
      {
        id: 'mazusfurnaces_bloomery/heated_copper_ingot',
        json: {
          type: 'mazusfurnaces:bloomery',
          ingredients: [
            { ingredient: [{ tag: 'c:raw_materials/copper' }], count: 4 }
          ],
          result: { id: 'overgeared:heated_copper_ingot', count: 1 },
          experience: 0.7,
          cookingtime: 200,
          min_temperature: 1085
        }
      },
      {
        id: 'mazusfurnaces_iron_furnace/heated_copper_ingot',
        json: {
          type: 'mazusfurnaces:iron_furnace',
          ingredients: [
            { ingredient: [{ tag: 'c:raw_materials/copper' }], count: 2 }
          ],
          result: { id: 'overgeared:heated_copper_ingot', count: 1 },
          experience: 0.7,
          cookingtime: 200,
          min_temperature: 1085
        }
      },
      {
        id: 'mazusfurnaces_bloomery/heated_copper_ingot_2',
        json: {
          type: 'mazusfurnaces:bloomery',
          ingredients: [{ ingredient: [{ tag: 'c:nuggets/copper' }], count: 36 }],
          result: { id: 'overgeared:heated_copper_ingot', count: 1 },
          experience: 0.7,
          cookingtime: 200,
          min_temperature: 1085
        }
      },
      {
        id: 'mazusfurnaces_iron_furnace/heated_copper_ingot_2',
        json: {
          type: 'mazusfurnaces:iron_furnace',
          ingredients: [{ ingredient: [{ tag: 'c:nuggets/copper' }], count: 18 }],
          result: { id: 'overgeared:heated_copper_ingot', count: 1 },
          experience: 0.7,
          cookingtime: 200,
          min_temperature: 1085
        }
      },
      {
        id: 'mazusfurnaces_bloomery/heated_lead_ingot',
        json: {
          type: 'mazusfurnaces:bloomery',
          ingredients: [
            { ingredient: [{ tag: 'c:raw_materials/lead' }], count: 4 }
          ],
          result: { id: 'overgeared:heated_lead_ingot', count: 1 },
          experience: 0.7,
          cookingtime: 200,
          min_temperature: 1085
        }
      },
      {
        id: 'mazusfurnaces_iron_furnace/heated_lead_ingot',
        json: {
          type: 'mazusfurnaces:iron_furnace',
          ingredients: [
            { ingredient: [{ tag: 'c:raw_materials/lead' }], count: 2 }
          ],
          result: { id: 'overgeared:heated_lead_ingot', count: 1 },
          experience: 0.7,
          cookingtime: 200,
          min_temperature: 1085
        }
      },
      {
        id: 'mazusfurnaces_bloomery/heated_lead_ingot_2',
        json: {
          type: 'mazusfurnaces:bloomery',
          ingredients: [{ ingredient: [{ tag: 'c:nuggets/lead' }], count: 36 }],
          result: { id: 'overgeared:heated_lead_ingot', count: 1 },
          experience: 0.7,
          cookingtime: 200,
          min_temperature: 1085
        }
      },
      {
        id: 'mazusfurnaces_iron_furnace/heated_lead_ingot_2',
        json: {
          type: 'mazusfurnaces:iron_furnace',
          ingredients: [{ ingredient: [{ tag: 'c:nuggets/lead' }], count: 18 }],
          result: { id: 'overgeared:heated_lead_ingot', count: 1 },
          experience: 0.7,
          cookingtime: 200,
          min_temperature: 1085
        }
      },
      {
        id: 'mazusfurnaces_bloomery/heated_silver_ingot',
        json: {
          type: 'mazusfurnaces:bloomery',
          ingredients: [
            { ingredient: [{ tag: 'c:raw_materials/silver' }], count: 4 }
          ],
          result: { id: 'overgeared:heated_silver_ingot', count: 1 },
          experience: 0.7,
          cookingtime: 200,
          min_temperature: 1085
        }
      },
      {
        id: 'mazusfurnaces_iron_furnace/heated_silver_ingot',
        json: {
          type: 'mazusfurnaces:iron_furnace',
          ingredients: [
            { ingredient: [{ tag: 'c:raw_materials/silver' }], count: 2 }
          ],
          result: { id: 'overgeared:heated_silver_ingot', count: 1 },
          experience: 0.7,
          cookingtime: 200,
          min_temperature: 1085
        }
      },
      {
        id: 'mazusfurnaces_bloomery/heated_silver_ingot_2',
        json: {
          type: 'mazusfurnaces:bloomery',
          ingredients: [{ ingredient: [{ tag: 'c:nuggets/silver' }], count: 36 }],
          result: { id: 'overgeared:heated_silver_ingot', count: 1 },
          experience: 0.7,
          cookingtime: 200,
          min_temperature: 1085
        }
      },
      {
        id: 'mazusfurnaces_iron_furnace/heated_silver_ingot_2',
        json: {
          type: 'mazusfurnaces:iron_furnace',
          ingredients: [{ ingredient: [{ tag: 'c:nuggets/silver' }], count: 18 }],
          result: { id: 'overgeared:heated_silver_ingot', count: 1 },
          experience: 0.7,
          cookingtime: 200,
          min_temperature: 1085
        }
      },
      {
        id: 'mazusfurnaces_bloomery/heated_gold_ingot',
        json: {
          type: 'mazusfurnaces:bloomery',
          ingredients: [
            { ingredient: [{ tag: 'c:raw_materials/gold' }], count: 4 }
          ],
          result: { id: 'overgeared:heated_gold_ingot', count: 1 },
          experience: 0.7,
          cookingtime: 200,
          min_temperature: 1085
        }
      },
      {
        id: 'mazusfurnaces_iron_furnace/heated_gold_ingot',
        json: {
          type: 'mazusfurnaces:iron_furnace',
          ingredients: [
            { ingredient: [{ tag: 'c:raw_materials/gold' }], count: 2 }
          ],
          result: { id: 'overgeared:heated_gold_ingot', count: 1 },
          experience: 0.7,
          cookingtime: 200,
          min_temperature: 1085
        }
      },
      {
        id: 'mazusfurnaces_bloomery/heated_gold_ingot_2',
        json: {
          type: 'mazusfurnaces:bloomery',
          ingredients: [{ ingredient: [{ tag: 'c:nuggets/gold' }], count: 36 }],
          result: { id: 'overgeared:heated_gold_ingot', count: 1 },
          experience: 0.7,
          cookingtime: 200,
          min_temperature: 1085
        }
      },
      {
        id: 'mazusfurnaces_iron_furnace/heated_gold_ingot_2',
        json: {
          type: 'mazusfurnaces:iron_furnace',
          ingredients: [{ ingredient: [{ tag: 'c:nuggets/gold' }], count: 18 }],
          result: { id: 'overgeared:heated_gold_ingot', count: 1 },
          experience: 0.7,
          cookingtime: 200,
          min_temperature: 1085
        }
      },
      {
        id: 'mazusfurnaces_bloomery/heated_bronze_ingot',
        json: {
          type: 'mazusfurnaces:bloomery',
          ingredients: [
            { ingredient: [{ tag: 'c:nuggets/copper' }], count: 9 },
            { ingredient: [{ tag: 'c:nuggets/copper' }], count: 9 },
            { ingredient: [{ tag: 'c:nuggets/copper' }], count: 9 },
            { ingredient: [{ tag: 'c:nuggets/tin' }], count: 9 }
          ],
          result: { id: 'overgeared:heated_bronze_ingot', count: 4 },
          experience: 0.7,
          cookingtime: 80,
          min_temperature: 1250
        }
      },
      {
        id: 'mazusfurnaces_bloomery/heated_bronze_ingot_2',
        json: {
          type: 'mazusfurnaces:bloomery',
          ingredients: [
            { ingredient: [{ tag: 'c:ingots/copper' }], count: 1 },
            { ingredient: [{ tag: 'c:ingots/copper' }], count: 1 },
            { ingredient: [{ tag: 'c:ingots/copper' }], count: 1 },
            { ingredient: [{ tag: 'c:ingots/tin' }], count: 1 }
          ],
          result: { id: 'overgeared:heated_bronze_ingot', count: 4 },
          experience: 0.7,
          cookingtime: 200,
          min_temperature: 1250
        }
      },
      {
        id: 'mazusfurnaces_bloomery/heated_bronze_ingot_3',
        json: {
          type: 'mazusfurnaces:bloomery',
          ingredients: [
            { ingredient: [{ tag: 'c:raw_materials/copper' }], count: 1 },
            { ingredient: [{ tag: 'c:raw_materials/copper' }], count: 1 },
            { ingredient: [{ tag: 'c:raw_materials/copper' }], count: 1 },
            { ingredient: [{ tag: 'c:raw_materials/tin' }], count: 1 }
          ],
          result: { id: 'overgeared:heated_bronze_ingot', count: 4 },
          experience: 0.7,
          cookingtime: 200,
          min_temperature: 1250
        }
      },
      {
        id: 'mazusfurnaces_iron_furnace/heated_bronze_ingot',
        json: {
          type: 'mazusfurnaces:iron_furnace',
          ingredients: [
            { ingredient: [{ tag: 'c:nuggets/copper' }], count: 9 },
            { ingredient: [{ tag: 'c:nuggets/copper' }], count: 9 },
            { ingredient: [{ tag: 'c:nuggets/copper' }], count: 9 },
            { ingredient: [{ tag: 'c:nuggets/tin' }], count: 9 }
          ],
          result: { id: 'overgeared:heated_bronze_ingot', count: 4 },
          experience: 0.7,
          cookingtime: 40,
          min_temperature: 1200
        }
      },
      {
        id: 'mazusfurnaces_iron_furnace/heated_bronze_ingot_2',
        json: {
          type: 'mazusfurnaces:iron_furnace',
          ingredients: [
            { ingredient: [{ tag: 'c:ingots/copper' }], count: 1 },
            { ingredient: [{ tag: 'c:ingots/copper' }], count: 1 },
            { ingredient: [{ tag: 'c:ingots/copper' }], count: 1 },
            { ingredient: [{ tag: 'c:ingots/tin' }], count: 1 }
          ],
          result: { id: 'overgeared:heated_bronze_ingot', count: 4 },
          experience: 0.7,
          cookingtime: 100,
          min_temperature: 1200
        }
      },
      {
        id: 'mazusfurnaces_iron_furnace/heated_bronze_ingot_3',
        json: {
          type: 'mazusfurnaces:iron_furnace',
          ingredients: [
            { ingredient: [{ tag: 'c:raw_materials/copper' }], count: 1 },
            { ingredient: [{ tag: 'c:raw_materials/copper' }], count: 1 },
            { ingredient: [{ tag: 'c:raw_materials/copper' }], count: 1 },
            { ingredient: [{ tag: 'c:raw_materials/tin' }], count: 1 }
          ],
          result: { id: 'overgeared:heated_bronze_ingot', count: 4 },
          experience: 0.7,
          cookingtime: 100,
          min_temperature: 1200
        }
      },
      {
        id: 'mazusfurnaces_iron_furnace/heated_gold_ingot_3',
        json: {
          type: 'mazusfurnaces:iron_furnace',
          ingredients: [{ ingredient: [{ tag: 'c:dusts/gold' }], count: 1 }],
          result: { id: 'overgeared:heated_gold_ingot', count: 1 },
          experience: 0.7,
          cookingtime: 200,
          min_temperature: 1085
        }
      },
      {
        id: 'mazusfurnaces_iron_furnace/heated_copper_ingot_3',
        json: {
          type: 'mazusfurnaces:iron_furnace',
          ingredients: [{ ingredient: [{ tag: 'c:dusts/copper' }], count: 1 }],
          result: { id: 'overgeared:heated_copper_ingot', count: 1 },
          experience: 0.7,
          cookingtime: 200,
          min_temperature: 1085
        }
      },
      {
        id: 'mazusfurnaces_iron_furnace/heated_lead_ingot_3',
        json: {
          type: 'mazusfurnaces:iron_furnace',
          ingredients: [{ ingredient: [{ tag: 'c:dusts/lead' }], count: 1 }],
          result: { id: 'overgeared:heated_lead_ingot', count: 1 },
          experience: 0.7,
          cookingtime: 200,
          min_temperature: 1085
        }
      },
      {
        id: 'mazusfurnaces_iron_furnace/heated_silver_ingot_3',
        json: {
          type: 'mazusfurnaces:iron_furnace',
          ingredients: [{ ingredient: [{ tag: 'c:dusts/silver' }], count: 1 }],
          result: { id: 'overgeared:heated_silver_ingot', count: 1 },
          experience: 0.7,
          cookingtime: 200,
          min_temperature: 1085
        }
      },
      {
        id: 'overgeared_forging/golden_axe_head',
        json: {
          type: 'overgeared:forging',
          category: 'TOOL_HEADS',
          hammering: 3,
          key: { '#': { item: 'overgeared:heated_bronze_ingot' } },
          need_quenching: false,
          pattern: ['##', '# '],
          result: { count: 1, id: 'overgeared:golden_axe_head' },
          show_notification: false,
          tier: 'iron'
        }
      },
      {
        id: 'overgeared_forging/golden_hoe_head',
        json: {
          type: 'overgeared:forging',
          category: 'TOOL_HEADS',
          hammering: 3,
          key: { '#': { item: 'overgeared:heated_bronze_ingot' } },
          need_quenching: false,
          pattern: ['##'],
          result: { count: 1, id: 'overgeared:golden_hoe_head' },
          show_notification: false,
          tier: 'iron'
        }
      },
      {
        id: 'overgeared_forging/golden_pickaxe_head',
        json: {
          type: 'overgeared:forging',
          category: 'TOOL_HEADS',
          hammering: 3,
          key: { '#': { item: 'overgeared:heated_bronze_ingot' } },
          need_quenching: false,
          pattern: ['###'],
          result: { count: 1, id: 'overgeared:golden_pickaxe_head' },
          show_notification: false,
          tier: 'iron'
        }
      },
      {
        id: 'overgeared_forging/golden_shovel_head',
        json: {
          type: 'overgeared:forging',
          category: 'TOOL_HEADS',
          hammering: 3,
          key: { '#': { item: 'overgeared:heated_bronze_ingot' } },
          need_quenching: false,
          pattern: ['#'],
          result: { count: 1, id: 'overgeared:golden_shovel_head' },
          show_notification: false,
          tier: 'iron'
        }
      },
      {
        id: 'overgeared_forging/golden_sword_blade',
        json: {
          type: 'overgeared:forging',
          category: 'TOOL_HEADS',
          hammering: 3,
          key: { '#': { item: 'overgeared:heated_bronze_ingot' } },
          need_quenching: false,
          pattern: ['#', '#'],
          result: { count: 1, id: 'overgeared:golden_sword_blade' },
          show_notification: false,
          tier: 'iron'
        }
      },
      {
        id: 'overgeared_casting/golden_axe_head',
        json: {
          type: 'overgeared:casting',
          cookingtime: 100,
          experience: 0.3,
          input: { bronze: 27 },
          need_polishing: true,
          result: { count: 1, id: 'overgeared:golden_axe_head' },
          tool_type: 'axe'
        }
      },
      {
        id: 'overgeared_casting/golden_hoe_head',
        json: {
          type: 'overgeared:casting',
          cookingtime: 70,
          experience: 0.2,
          input: { bronze: 18 },
          need_polishing: true,
          result: { count: 1, id: 'overgeared:golden_hoe_head' },
          tool_type: 'hoe'
        }
      },
      {
        id: 'overgeared_casting/golden_pickaxe_head',
        json: {
          type: 'overgeared:casting',
          cookingtime: 100,
          experience: 0.3,
          input: { bronze: 27 },
          need_polishing: true,
          result: { count: 1, id: 'overgeared:golden_pickaxe_head' },
          tool_type: 'pickaxe'
        }
      },
      {
        id: 'overgeared_casting/golden_shovel_head',
        json: {
          type: 'overgeared:casting',
          cookingtime: 80,
          experience: 0.2,
          input: { bronze: 9 },
          need_polishing: true,
          result: { count: 1, id: 'overgeared:golden_shovel_head' },
          tool_type: 'shovel'
        }
      },
      {
        id: 'overgeared_casting/golden_sword_blade',
        json: {
          type: 'overgeared:casting',
          cookingtime: 110,
          experience: 0.4,
          input: { bronze: 18 },
          need_polishing: true,
          result: { count: 1, id: 'overgeared:golden_sword_blade' },
          tool_type: 'sword'
        }
      },
      {
        id: 'overgeared_casting/steel_hammer_head',
        json: {
          type: 'overgeared:casting',
          cookingtime: 100,
          experience: 0.3,
          input: { bronze: 27 },
          need_polishing: true,
          result: { count: 1, id: 'overgeared:steel_hammer_head' },
          tool_type: 'hammer'
        }
      },
      {
        id: 'overgeared_forging/copper_axe_head',
        json: {
          type: 'overgeared:forging',
          category: 'TOOL_HEADS',
          hammering: 3,
          key: { '#': { item: 'overgeared:heated_copper_ingot' } },
          need_quenching: false,
          pattern: ['##', '# '],
          result: { count: 1, id: 'overgeared:copper_axe_head' },
          show_notification: false,
          tier: 'stone'
        }
      },
      {
        id: 'overgeared_forging/copper_hoe_head',
        json: {
          type: 'overgeared:forging',
          category: 'TOOL_HEADS',
          hammering: 3,
          key: { '#': { item: 'overgeared:heated_copper_ingot' } },
          need_quenching: false,
          pattern: ['##'],
          result: { count: 1, id: 'overgeared:copper_hoe_head' },
          show_notification: false,
          tier: 'stone'
        }
      },
      {
        id: 'overgeared_forging/copper_pickaxe_head',
        json: {
          type: 'overgeared:forging',
          category: 'TOOL_HEADS',
          hammering: 3,
          key: { '#': { item: 'overgeared:heated_copper_ingot' } },
          need_quenching: false,
          pattern: ['###'],
          result: { count: 1, id: 'overgeared:copper_pickaxe_head' },
          show_notification: false,
          tier: 'stone'
        }
      },
      {
        id: 'overgeared_forging/copper_shovel_head',
        json: {
          type: 'overgeared:forging',
          category: 'TOOL_HEADS',
          hammering: 3,
          key: { '#': { item: 'overgeared:heated_copper_ingot' } },
          need_quenching: false,
          pattern: ['#'],
          result: { count: 1, id: 'overgeared:copper_shovel_head' },
          show_notification: false,
          tier: 'stone'
        }
      },
      {
        id: 'overgeared_forging/copper_sword_blade',
        json: {
          type: 'overgeared:forging',
          category: 'TOOL_HEADS',
          hammering: 3,
          key: { '#': { item: 'overgeared:heated_copper_ingot' } },
          need_quenching: false,
          pattern: ['#', '#'],
          result: { count: 1, id: 'overgeared:copper_sword_blade' },
          show_notification: false,
          tier: 'stone'
        }
      },
      {
        id: 'overgeared_forging/iron_axe_head',
        json: {
          type: 'overgeared:forging',
          category: 'TOOL_HEADS',
          hammering: 3,
          key: { '#': { item: 'overgeared:heated_iron_ingot' } },
          need_quenching: true,
          pattern: ['##', '# '],
          result: { count: 1, id: 'overgeared:iron_axe_head' },
          show_notification: false,
          tier: 'iron'
        }
      },
      {
        id: 'overgeared_forging/iron_hoe_head',
        json: {
          type: 'overgeared:forging',
          category: 'TOOL_HEADS',
          hammering: 3,
          key: { '#': { item: 'overgeared:heated_iron_ingot' } },
          need_quenching: true,
          pattern: ['##'],
          result: { count: 1, id: 'overgeared:iron_hoe_head' },
          show_notification: false,
          tier: 'iron'
        }
      },
      {
        id: 'overgeared_forging/iron_pickaxe_head',
        json: {
          type: 'overgeared:forging',
          category: 'TOOL_HEADS',
          hammering: 3,
          key: { '#': { item: 'overgeared:heated_iron_ingot' } },
          need_quenching: true,
          pattern: ['###'],
          result: { count: 1, id: 'overgeared:iron_pickaxe_head' },
          show_notification: false,
          tier: 'iron'
        }
      },
      {
        id: 'overgeared_forging/iron_shovel_head',
        json: {
          type: 'overgeared:forging',
          category: 'TOOL_HEADS',
          hammering: 3,
          key: { '#': { item: 'overgeared:heated_iron_ingot' } },
          need_quenching: true,
          pattern: ['#'],
          result: { count: 1, id: 'overgeared:iron_shovel_head' },
          show_notification: false,
          tier: 'iron'
        }
      },
      {
        id: 'overgeared_forging/iron_sword_blade',
        json: {
          type: 'overgeared:forging',
          category: 'TOOL_HEADS',
          hammering: 3,
          key: { '#': { item: 'overgeared:heated_iron_ingot' } },
          pattern: ['#', '#'],
          result: { count: 1, id: 'overgeared:iron_sword_blade' },
          show_notification: false,
          tier: 'iron'
        }
      },
      {
        id: 'overgeared_forging/copper_helmet',
        json: {
          type: 'overgeared:forging',
          category: 'ARMORS',
          hammering: 3,
          has_polishing: false,
          need_quenching: false,
          key: { '#': { item: 'overgeared:heated_copper_ingot' } },
          pattern: ['###', '# #'],
          result: { id: 'overgeared:copper_helmet', count: 1 },
          show_notification: false,
          tier: 'stone'
        }
      },
      {
        id: 'overgeared_forging/copper_chestplate',
        json: {
          type: 'overgeared:forging',
          category: 'ARMORS',
          hammering: 5,
          has_polishing: false,
          need_quenching: false,
          key: { '#': { item: 'overgeared:heated_copper_ingot' } },
          pattern: ['# #', '###', '###'],
          result: { id: 'overgeared:copper_chestplate', count: 1 },
          show_notification: false,
          tier: 'stone'
        }
      },
      {
        id: 'overgeared_forging/copper_leggings',
        json: {
          type: 'overgeared:forging',
          category: 'ARMORS',
          hammering: 4,
          has_polishing: false,
          need_quenching: false,
          key: { '#': { item: 'overgeared:heated_copper_ingot' } },
          pattern: ['###', '# #', '# #'],
          result: { id: 'overgeared:copper_leggings', count: 1 },
          show_notification: false,
          tier: 'stone'
        }
      },
      {
        id: 'overgeared_forging/copper_boots',
        json: {
          type: 'overgeared:forging',
          category: 'ARMORS',
          hammering: 3,
          has_polishing: false,
          need_quenching: false,
          key: { '#': { item: 'overgeared:heated_copper_ingot' } },
          pattern: ['# #', '# #'],
          result: { id: 'overgeared:copper_boots', count: 1 },
          show_notification: false,
          tier: 'stone'
        }
      },
      {
        id: 'overgeared_forging/iron_tong',
        json: {
          type: 'overgeared:forging',
          category: 'TOOL_HEADS',
          hammering: 2,
          has_quality: false,
          key: { x: { item: 'overgeared:heated_copper_ingot' } },
          pattern: ['  x', ' xx', 'x  '],
          result: { count: 1, id: 'overgeared:iron_tong' },
          show_notification: false,
          tier: 'stone'
        }
      },
      {
        id: 'overgeared_forging/steel_tong',
        json: {
          type: 'overgeared:forging',
          category: 'TOOL_HEADS',
          hammering: 2,
          has_quality: false,
          key: { x: { item: 'overgeared:heated_bronze_ingot' } },
          pattern: ['  x', ' xx', 'x  '],
          result: { count: 1, id: 'overgeared:steel_tong' },
          show_notification: false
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
  // sword
  e.shapeless(
    Item.of('overgeared:unfired_tool_cast', 1, {
      'overgeared:cast_data': {
        max_amount: 18,
        tool_type: 'sword'
      }
    }),
    ['overgeared:unfired_tool_cast', '#overgeared:sword_blades']
  )
    .keepIngredient('#overgeared:sword_blades')
    .id('decursio_companion:sword_tool_cast')

  // pickaxe
  e.shapeless(
    Item.of('overgeared:unfired_tool_cast', 1, {
      'overgeared:cast_data': {
        max_amount: 18,
        tool_type: 'pickaxe'
      }
    }),
    ['overgeared:unfired_tool_cast', '#overgeared:pickaxe_heads']
  )
    .keepIngredient('#overgeared:pickaxe_heads')
    .id('decursio_companion:pickaxe_tool_cast')

  // axe
  e.shapeless(
    Item.of('overgeared:unfired_tool_cast', 1, {
      'overgeared:cast_data': {
        max_amount: 18,
        tool_type: 'axe'
      }
    }),
    ['overgeared:unfired_tool_cast', '#overgeared:axe_heads']
  )
    .keepIngredient('#overgeared:axe_heads')
    .id('decursio_companion:axe_tool_cast')

  // shovel
  e.shapeless(
    Item.of('overgeared:unfired_tool_cast', 1, {
      'overgeared:cast_data': {
        max_amount: 18,
        tool_type: 'shovel'
      }
    }),
    ['overgeared:unfired_tool_cast', '#overgeared:shovel_heads']
  )
    .keepIngredient('#overgeared:shovel_heads')
    .id('decursio_companion:shovel_tool_cast')

  //hoe
  e.shapeless(
    Item.of('overgeared:unfired_tool_cast', 1, {
      'overgeared:cast_data': {
        max_amount: 18,
        tool_type: 'hoe'
      }
    }),
    ['overgeared:unfired_tool_cast', '#overgeared:hoe_heads']
  )
    .keepIngredient('#overgeared:hoe_heads')
    .id('decursio_companion:hoe_tool_cast')

  // hammer
  e.shapeless(
    Item.of('overgeared:unfired_tool_cast', 1, {
      'overgeared:cast_data': {
        max_amount: 18,
        tool_type: 'hammer'
      }
    }),
    ['overgeared:unfired_tool_cast', '#overgeared:hammer_heads']
  )
    .keepIngredient('#overgeared:hammer_heads')
    .id('decursio_companion:hammer_tool_cast')
})
