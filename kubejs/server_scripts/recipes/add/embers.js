// ============================================================================
// embers — Recipes (Ported from KubeJS Studio)
// ============================================================================

ServerEvents.recipes(e => {
    const SHAPED_RECIPES = [
      {
        id: 'shaped/fluid_pipe',
        output: Item.of('embers:fluid_pipe', 16),
        pattern: ['#A#'],
        key: { '#': '#c:ingots/iron', A: '#c:plates/silver' }
      },
      {
        id: 'shaped/char_instiller',
        output: 'embers:char_instiller',
        pattern: ['###', 'A A', '###'],
        key: { '#': 'embers:sealed_planks', A: '#c:plates/bronze' }
      },
      {
        id: 'shaped/fluid_vessel',
        output: 'embers:fluid_vessel',
        pattern: ['# #', 'A A', '#B#'],
        key: {
          '#': 'embers:caminite_brick',
          A: '#c:plates/silver',
          B: '#c:ingots/silver'
        }
      },
      {
        id: 'shaped/pressure_refinery',
        output: 'embers:pressure_refinery',
        pattern: ['###', 'ABA', 'ACA'],
        key: {
          '#': '#c:ingots/copper',
          A: '#c:ingots/bronze',
          B: '#c:ingots/dawnstone',
          C: '#c:storage_blocks/copper'
        }
      },
      {
        id: 'shaped/mechanical_pump',
        output: 'embers:mechanical_pump',
        pattern: ['#A#', 'AAA', 'BCB'],
        key: {
          '#': 'embers:fluid_pipe',
          A: '#c:plates/silver',
          B: 'embers:caminite_brick',
          C: 'embers:fluid_extractor'
        }
      },
      {
        id: 'shaped/mini_boiler',
        output: 'embers:mini_boiler',
        pattern: ['###', 'A #', '###'],
        key: { '#': '#c:plates/bronze', A: '#c:ingots/copper' }
      },
      {
        id: 'shaped/copper_charger',
        output: 'embers:copper_charger',
        pattern: [' # ', 'ABA', 'CDC'],
        key: {
          '#': '#c:plates/bronze',
          A: '#c:ingots/dawnstone',
          B: '#c:ingots/copper',
          C: '#c:ingots/bronze',
          D: '#c:plates/copper'
        }
      },
      {
        id: 'shaped/copper_cell',
        output: 'embers:copper_cell',
        pattern: ['#A#', 'ABA', '#A#'],
        key: {
          '#': 'embers:caminite_bricks',
          A: '#c:ingots/silver',
          B: '#c:storage_blocks/copper'
        }
      },
      {
        id: 'shaped/ember_ejector',
        output: 'embers:ember_ejector',
        pattern: ['#', 'A', 'B'],
        key: {
          '#': '#c:plates/dawnstone',
          A: 'embers:ember_emitter',
          B: '#c:ingots/bronze'
        }
      },
      {
        id: 'shaped/beam_splitter',
        output: 'embers:beam_splitter',
        pattern: [' # ', 'ABA', ' C '],
        key: {
          '#': '#c:ingots/dawnstone',
          A: '#c:ingots/copper',
          B: '#c:plates/bronze',
          C: '#c:ingots/bronze'
        }
      },
      {
        id: 'shaped/ember_jar',
        output: 'embers:ember_jar',
        pattern: [' # ', 'ABA', ' C '],
        key: {
          '#': '#c:ingots/copper',
          A: '#c:ingots/bronze',
          B: 'embers:ember_shard',
          C: '#c:glass/silica'
        }
      },
      {
        id: 'shaped/ember_cartridge',
        output: 'embers:ember_cartridge',
        pattern: ['#A#', 'BCB', ' B '],
        key: {
          '#': '#c:ingots/bronze',
          A: '#c:ingots/copper',
          B: '#c:glass/silica',
          C: 'embers:ember_crystal'
        }
      },
      {
        id: 'shaped/tinker_lens',
        output: 'embers:tinker_lens',
        pattern: ['#A ', 'BCA', '#A '],
        key: {
          '#': '#c:ingots/lead',
          A: '#c:nuggets/lead',
          B: '#c:plates/lead',
          C: '#c:glass/silica'
        }
      },
      {
        id: 'shaped/atmospheric_gauge',
        output: 'embers:atmospheric_gauge',
        pattern: [' # ', 'ABA', 'A#A'],
        key: {
          '#': '#c:ingots/bronze',
          A: '#c:ingots/copper',
          B: '#c:dusts/redstone'
        }
      },
      {
        id: 'shaped/blazing_ray',
        output: 'embers:blazing_ray',
        pattern: [' #A', '#AB', 'CD '],
        key: {
          '#': '#c:ingots/dawnstone',
          A: '#c:plates/dawnstone',
          B: '#c:ingots/silver',
          C: 'embers:ember_shard',
          D: '#c:rods/wooden'
        }
      },
      {
        id: 'shaped/glimmer_lamp',
        output: 'embers:glimmer_lamp',
        pattern: [' # ', 'ABA', ' # '],
        key: {
          '#': '#c:plates/silver',
          A: '#c:ingots/silver',
          B: 'embers:glimmer_crystal'
        }
      },
      {
        id: 'shaped/fluid_dial',
        output: 'embers:fluid_dial',
        pattern: ['#', 'A'],
        key: { '#': 'minecraft:paper', A: '#c:plates/silver' }
      },
      {
        id: 'shaped/fluid_transfer',
        output: Item.of('embers:fluid_transfer', 3),
        pattern: ['#A#', 'BAB', 'B B'],
        key: {
          '#': '#c:plates/silver',
          A: 'embers:fluid_pipe',
          B: '#c:ingots/silver'
        }
      },
      {
        id: 'shaped/automatic_hammer',
        output: 'embers:automatic_hammer',
        pattern: ['## ', 'ABC', '## '],
        key: {
          '#': 'embers:caminite_bricks',
          A: '#c:storage_blocks/copper',
          B: '#c:ingots/lead',
          C: '#c:storage_blocks/lead'
        }
      },
      {
        id: 'shaped/inferno_forge',
        output: 'embers:inferno_forge',
        pattern: ['#A#', 'BCB', 'DED'],
        key: {
          '#': '#c:storage_blocks/dawnstone',
          A: '#c:plates/silver',
          B: '#c:ingots/dawnstone',
          C: '#c:storage_blocks/copper',
          D: 'embers:caminite_bricks',
          E: 'embers:wildfire_core'
        }
      },
      {
        id: 'shaped/excavation_buckets',
        output: 'embers:excavation_buckets',
        pattern: ['###', 'AB#', '###'],
        key: {
          '#': '#c:plates/lead',
          A: '#c:storage_blocks/lead',
          B: '#c:ingots/silver'
        }
      },
      {
        id: 'shaped/cinder_jet',
        output: 'embers:cinder_jet',
        pattern: ['## ', 'ABC', '## '],
        key: {
          '#': '#c:plates/dawnstone',
          A: '#c:ingots/silver',
          B: 'embers:ember_shard',
          C: '#c:ingots/dawnstone'
        }
      },
      {
        id: 'shaped/diffraction_barrel',
        output: 'embers:diffraction_barrel',
        pattern: ['#AB'],
        key: {
          '#': '#c:ingots/silver',
          A: '#c:plates/silver',
          B: 'embers:superheater'
        }
      },
      {
        id: 'shaped/resonating_bell',
        output: 'embers:resonating_bell',
        pattern: ['##A', ' B#', 'C #'],
        key: {
          '#': '#c:ingots/lead',
          A: '#c:plates/lead',
          B: '#c:ingots/silver',
          C: '#c:plates/silver'
        }
      },
      {
        id: 'shaped/tinker_hammer',
        output: 'embers:tinker_hammer',
        pattern: [' # ', ' A#', 'A  '],
        key: { '#': '#c:ingots/lead', A: '#c:rods/wooden' }
      },
      {
        id: 'shaped/reservoir',
        output: 'embers:reservoir',
        pattern: ['# #', 'A A', '#B#'],
        key: {
          '#': 'embers:caminite_bricks',
          A: '#c:ingots/bronze',
          B: 'embers:fluid_vessel'
        }
      },
      {
        id: 'shaped/heat_exchanger',
        output: 'embers:heat_exchanger',
        pattern: ['# #', 'ABA', 'ABA'],
        key: {
          '#': '#c:ingots/copper',
          A: '#c:ingots/bronze',
          B: '#c:plates/copper'
        }
      },
      {
        id: 'shaped/stamp_base',
        output: 'embers:stamp_base',
        pattern: ['# #', 'ABA'],
        key: {
          '#': '#c:ingots/bronze',
          A: 'embers:caminite_brick',
          B: '#c:plates/bronze'
        }
      },
      {
        id: 'shaped/stamper',
        output: 'embers:stamper',
        pattern: ['#A#', '#B#', '# #'],
        key: {
          '#': 'embers:caminite_brick',
          A: '#c:ingots/copper',
          B: '#c:storage_blocks/bronze'
        }
      },
      {
        id: 'shaped/ember_emitter',
        output: Item.of('embers:ember_emitter', 4),
        pattern: [' # ', ' # ', 'ABA'],
        key: {
          '#': '#c:ingots/copper',
          A: '#c:ingots/bronze',
          B: 'embers:caminite_plate'
        }
      },
      {
        id: 'shaped/ember_receiver',
        output: Item.of('embers:ember_receiver', 4),
        pattern: ['# #', 'ABA'],
        key: {
          '#': '#c:ingots/bronze',
          A: '#c:ingots/copper',
          B: 'embers:caminite_plate'
        }
      },
      {
        id: 'shaped/hearth_coil',
        output: 'embers:hearth_coil',
        pattern: ['###', 'ABA', ' C '],
        key: {
          '#': '#c:plates/copper',
          A: '#c:ingots/bronze',
          B: '#c:storage_blocks/copper',
          C: 'embers:mechanical_core'
        }
      },
      {
        id: 'shaped/mixer_centrifuge',
        output: 'embers:mixer_centrifuge',
        pattern: ['###', '#A#', 'BCB'],
        key: {
          '#': '#c:plates/bronze',
          A: '#c:ingots/copper',
          B: '#c:ingots/bronze',
          C: 'embers:mechanical_core'
        }
      },
      {
        id: 'shaped/clockwork_attenuator',
        output: 'embers:clockwork_attenuator',
        pattern: ['#', 'A', 'B'],
        key: {
          '#': 'minecraft:lapis_lazuli',
          A: 'minecraft:paper',
          B: '#c:plates/silver'
        }
      },
      {
        id: 'shaped/dawnstone_anvil',
        output: 'embers:dawnstone_anvil',
        pattern: ['###', ' A ', 'BBB'],
        key: {
          '#': '#c:storage_blocks/dawnstone',
          A: 'embers:wildfire_core',
          B: 'embers:caminite_bricks'
        }
      },
      {
        id: 'shaped/fluid_pipe_4',
        output: Item.of('embers:fluid_pipe', 8),
        pattern: ['#A#'],
        key: { '#': '#c:ingots/silver', A: '#c:plates/silver' }
      },
      {
        id: 'shaped/item_pipe_2',
        output: Item.of('embers:item_pipe', 16),
        pattern: ['#A#'],
        key: { '#': '#c:ingots/iron', A: '#c:plates/lead' }
      },
      {
        id: 'shaped/raw_caminite_block',
        output: 'embers:raw_caminite_block',
        pattern: ['##', '##'],
        key: { '#': 'embers:caminite_blend' }
      },
      {
        id: 'shaped/raw_caminite_plate',
        output: 'embers:raw_caminite_plate',
        pattern: ['###', '###', '###'],
        key: { '#': 'embers:caminite_blend' }
      },
      {
        id: 'shaped/mechanical_core',
        output: 'embers:mechanical_core',
        pattern: ['#A#', ' B ', '# #'],
        key: {
          '#': '#c:ingots/bronze',
          A: 'embers:caminite_bricks',
          B: '#c:plates/bronze'
        }
      },
      {
        id: 'shaped/ember_bore',
        output: 'embers:ember_bore',
        pattern: ['#A#', '#B#', 'CCC'],
        key: {
          '#': 'embers:caminite_bricks',
          A: '#c:ingots/copper',
          B: 'embers:mechanical_core',
          C: '#c:ingots/bronze'
        }
      },
      {
        id: 'shaped/ember_activator',
        output: 'embers:ember_activator',
        pattern: ['###', '#B#', 'AAA'],
        key: {
          '#': '#c:ingots/copper',
          A: '#c:plates/bronze',
          B: 'embers:ancient_motive_core'
        }
      },
      {
        id: 'shaped/caminite_bricks',
        output: Item.of('embers:caminite_bricks', 10),
        pattern: ['#A#', 'A#A', '#A#'],
        key: { '#': 'embers:caminite_brick', A: 'firstworks:mortar' }
      },
      {
        id: 'shaped/archaic_bricks',
        output: Item.of('embers:archaic_bricks', 10),
        pattern: ['#A#', 'A#A', '#A#'],
        key: { '#': 'embers:archaic_brick', A: 'firstworks:mortar' }
      },
      {
        id: 'shaped/ashen_brick',
        output: Item.of('embers:ashen_brick', 10),
        pattern: ['#A#', 'A#A', '#A#'],
        key: { '#': 'embers:ashen_stone', A: 'firstworks:mortar' }
      }
    ]

    const SHAPELESS_RECIPES = [
      {
        id: 'shapeless/caminite_blend',
        output: Item.of('embers:caminite_blend', 2),
        ingredients: [
          'minecraft:clay_ball',
          'minecraft:clay_ball',
          'firstworks:grog'
        ]
      },
      {
        id: 'shapeless/unfired_caminite_brick',
        output: Item.of('embers:unfired_caminite_brick', 2),
        ingredients: ['embers:caminite_blend', 'embers:caminite_blend']
      }
    ]

    const SMELTING_RECIPES = [
      {
        id: 'smelting/caminite_brick',
        output: 'embers:caminite_brick',
        input: 'embers:unfired_caminite_brick',
        xp: 0.1,
        time: 200
      }
    ]

    const CUSTOM_RECIPES = [
      {
        id: 'firstworks_workshop_processing/unfired_caminite_brick',
        json: {
          type: 'firstworks:workshop_processing',
          result: { id: 'embers:unfired_caminite_brick' },
          ingredient: { item: 'embers:caminite_blend' },
          station: 'pottery_wheel',
          input_count: 4,
          work: 40
        }
      },
      {
        id: 'mazusfurnaces_kiln/caminite_brick',
        json: {
          type: 'mazusfurnaces:kiln',
          category: 'misc',
          ingredient: { item: 'embers:unfired_caminite_brick' },
          result: { id: 'embers:caminite_brick' },
          experience: 0.3,
          cookingtime: 300,
          min_temperature: 1050
        }
      },
      {
        id: 'overgeared_casting/lead_axe_head',
        json: {
          type: 'overgeared:casting',
          cookingtime: 150,
          experience: 0.4,
          input: { lead: 27 },
          need_polishing: true,
          result: { count: 1, id: 'embers:lead_axe_head' },
          tool_type: 'axe'
        }
      },
      {
        id: 'overgeared_casting/lead_pickaxe_head',
        json: {
          type: 'overgeared:casting',
          cookingtime: 150,
          experience: 0.4,
          input: { lead: 27 },
          need_polishing: true,
          result: { count: 1, id: 'embers:lead_pickaxe_head' },
          tool_type: 'pickaxe'
        }
      },
      {
        id: 'overgeared_casting/lead_shovel_head',
        json: {
          type: 'overgeared:casting',
          cookingtime: 150,
          experience: 0.4,
          input: { lead: 9 },
          need_polishing: true,
          result: { count: 1, id: 'embers:lead_shovel_head' },
          tool_type: 'shovel'
        }
      },
      {
        id: 'overgeared_casting/lead_hoe_head',
        json: {
          type: 'overgeared:casting',
          cookingtime: 150,
          experience: 0.4,
          input: { lead: 18 },
          need_polishing: true,
          result: { count: 1, id: 'embers:lead_hoe_head' },
          tool_type: 'hoe'
        }
      },
      {
        id: 'overgeared_casting/lead_sword_blade',
        json: {
          type: 'overgeared:casting',
          cookingtime: 150,
          experience: 0.4,
          input: { lead: 18 },
          need_polishing: true,
          result: { count: 1, id: 'embers:lead_sword_blade' },
          tool_type: 'sword'
        }
      },
      {
        id: 'overgeared_casting/silver_axe_head',
        json: {
          type: 'overgeared:casting',
          cookingtime: 150,
          experience: 0.4,
          input: { silver: 27 },
          need_polishing: true,
          result: { count: 1, id: 'embers:silver_axe_head' },
          tool_type: 'axe'
        }
      },
      {
        id: 'overgeared_casting/silver_pickaxe_head',
        json: {
          type: 'overgeared:casting',
          cookingtime: 150,
          experience: 0.4,
          input: { silver: 27 },
          need_polishing: true,
          result: { count: 1, id: 'embers:silver_pickaxe_head' },
          tool_type: 'pickaxe'
        }
      },
      {
        id: 'overgeared_casting/silver_shovel_head',
        json: {
          type: 'overgeared:casting',
          cookingtime: 150,
          experience: 0.4,
          input: { silver: 9 },
          need_polishing: true,
          result: { count: 1, id: 'embers:silver_shovel_head' },
          tool_type: 'shovel'
        }
      },
      {
        id: 'overgeared_casting/silver_hoe_head',
        json: {
          type: 'overgeared:casting',
          cookingtime: 150,
          experience: 0.4,
          input: { silver: 18 },
          need_polishing: true,
          result: { count: 1, id: 'embers:silver_hoe_head' },
          tool_type: 'hoe'
        }
      },
      {
        id: 'overgeared_casting/silver_sword_blade',
        json: {
          type: 'overgeared:casting',
          cookingtime: 150,
          experience: 0.4,
          input: { silver: 18 },
          need_polishing: true,
          result: { count: 1, id: 'embers:silver_sword_blade' },
          tool_type: 'sword'
        }
      },
      {
        id: 'overgeared_forging/lead_axe_head',
        json: {
          type: 'overgeared:forging',
          category: 'TOOL_HEADS',
          hammering: 3,
          key: { '#': { item: 'overgeared:heated_lead_ingot' } },
          need_quenching: false,
          pattern: ['##', '# '],
          result: { count: 1, id: 'embers:lead_axe_head' },
          show_notification: false,
          tier: 'stone'
        }
      },
      {
        id: 'overgeared_forging/lead_hoe_head',
        json: {
          type: 'overgeared:forging',
          category: 'TOOL_HEADS',
          hammering: 3,
          key: { '#': { item: 'overgeared:heated_lead_ingot' } },
          need_quenching: false,
          pattern: ['##'],
          result: { count: 1, id: 'embers:lead_hoe_head' },
          show_notification: false,
          tier: 'stone'
        }
      },
      {
        id: 'overgeared_forging/lead_pickaxe_head',
        json: {
          type: 'overgeared:forging',
          category: 'TOOL_HEADS',
          hammering: 3,
          key: { '#': { item: 'overgeared:heated_lead_ingot' } },
          need_quenching: false,
          pattern: ['###'],
          result: { count: 1, id: 'embers:lead_pickaxe_head' },
          show_notification: false,
          tier: 'stone'
        }
      },
      {
        id: 'overgeared_forging/lead_shovel_head',
        json: {
          type: 'overgeared:forging',
          category: 'TOOL_HEADS',
          hammering: 3,
          key: { '#': { item: 'overgeared:heated_lead_ingot' } },
          need_quenching: false,
          pattern: ['#'],
          result: { count: 1, id: 'embers:lead_shovel_head' },
          show_notification: false,
          tier: 'stone'
        }
      },
      {
        id: 'overgeared_forging/lead_sword_blade',
        json: {
          type: 'overgeared:forging',
          category: 'TOOL_HEADS',
          hammering: 3,
          key: { '#': { item: 'overgeared:heated_lead_ingot' } },
          need_quenching: false,
          pattern: ['#', '#'],
          result: { count: 1, id: 'embers:lead_sword_blade' },
          show_notification: false,
          tier: 'stone'
        }
      },
      {
        id: 'overgeared_forging/silver_axe_head',
        json: {
          type: 'overgeared:forging',
          category: 'TOOL_HEADS',
          hammering: 3,
          key: { '#': { item: 'overgeared:heated_silver_ingot' } },
          need_quenching: false,
          pattern: ['##', '# '],
          result: { count: 1, id: 'embers:silver_axe_head' },
          show_notification: false,
          tier: 'stone'
        }
      },
      {
        id: 'overgeared_forging/silver_hoe_head',
        json: {
          type: 'overgeared:forging',
          category: 'TOOL_HEADS',
          hammering: 3,
          key: { '#': { item: 'overgeared:heated_silver_ingot' } },
          need_quenching: false,
          pattern: ['##'],
          result: { count: 1, id: 'embers:silver_hoe_head' },
          show_notification: false,
          tier: 'stone'
        }
      },
      {
        id: 'overgeared_forging/silver_pickaxe_head',
        json: {
          type: 'overgeared:forging',
          category: 'TOOL_HEADS',
          hammering: 3,
          key: { '#': { item: 'overgeared:heated_silver_ingot' } },
          need_quenching: false,
          pattern: ['###'],
          result: { count: 1, id: 'embers:silver_pickaxe_head' },
          show_notification: false,
          tier: 'stone'
        }
      },
      {
        id: 'overgeared_forging/silver_shovel_head',
        json: {
          type: 'overgeared:forging',
          category: 'TOOL_HEADS',
          hammering: 3,
          key: { '#': { item: 'overgeared:heated_silver_ingot' } },
          need_quenching: false,
          pattern: ['#'],
          result: { count: 1, id: 'embers:silver_shovel_head' },
          show_notification: false,
          tier: 'stone'
        }
      },
      {
        id: 'overgeared_forging/silver_sword_blade',
        json: {
          type: 'overgeared:forging',
          category: 'TOOL_HEADS',
          hammering: 3,
          key: { '#': { item: 'overgeared:heated_silver_ingot' } },
          need_quenching: false,
          pattern: ['#', '#'],
          result: { count: 1, id: 'embers:silver_sword_blade' },
          show_notification: false,
          tier: 'stone'
        }
      },
      {
        id: 'embers_alchemy/blasting_core',
        json: {
          type: 'embers:alchemy',
          aspects: [
            { tag: 'embers:aspectus/copper' },
            { tag: 'embers:aspectus/iron' }
          ],
          inputs: [
            { tag: 'c:plates/bronze' },
            { tag: 'c:plates/bronze' },
            { tag: 'c:plates/bronze' },
            { tag: 'c:ingots/copper' }
          ],
          output: { id: 'embers:blasting_core' },
          tablet: { tag: 'c:gunpowder' }
        }
      },
      {
        id: 'embers_alchemy/isolated_materia',
        json: {
          type: 'embers:alchemy',
          aspects: [
            { tag: 'embers:aspectus/copper' },
            { tag: 'embers:aspectus/iron' },
            { tag: 'embers:aspectus/lead' },
            { tag: 'embers:aspectus/silver' }
          ],
          inputs: [
            { tag: 'c:gems/quartz' },
            { item: 'minecraft:clay_ball' },
            { tag: 'c:gems/lapis' },
            { tag: 'c:ingots/iron' }
          ],
          output: { count: 1, id: 'embers:isolated_materia' },
          tablet: { tag: 'decursio_companion:diamond_equivalent' }
        }
      },
      {
        id: 'embers_alchemy/ashen_fabric',
        json: {
          type: 'embers:alchemy',
          aspects: [
            { tag: 'embers:aspectus/iron' },
            { tag: 'embers:aspectus/lead' },
            { tag: 'embers:aspectus/dawnstone' }
          ],
          inputs: [
            { tag: 'c:leathers' },
            { tag: 'c:dusts/ash' },
            { tag: 'c:string' },
            { tag: 'c:string' }
          ],
          output: { id: 'embers:ashen_fabric' },
          tablet: { tag: 'minecraft:wool' }
        }
      },
      {
        id: 'embers_stamping/tin_aspectus',
        json: {
          type: 'embers:stamping',
          fluid: { amount: 90, tag: 'c:molten_tin' },
          input: { item: 'embers:ember_shard' },
          output: { id: 'embers:tin_aspectus' },
          stamp: { item: 'embers:ingot_stamp' }
        }
      },
      {
        id: 'embers_alchemy/inflictor_gem',
        json: {
          type: 'embers:alchemy',
          aspects: [
            { tag: 'embers:aspectus/dawnstone' },
            { tag: 'embers:aspectus/silver' },
            { tag: 'embers:aspectus/lead' }
          ],
          inputs: [
            { tag: 'c:ingots/dawnstone' },
            { tag: 'minecraft:coals' },
            { tag: 'minecraft:coals' },
            { tag: 'minecraft:coals' }
          ],
          output: { id: 'embers:inflictor_gem' },
          tablet: { tag: 'decursio_companion:diamond_equivalent' }
        }
      },
      {
        id: 'embers_alchemy/isolated_materia_2',
        json: {
          type: 'embers:alchemy',
          aspects: [
            { tag: 'embers:aspectus/copper' },
            { tag: 'embers:aspectus/iron' },
            { tag: 'embers:aspectus/lead' },
            { tag: 'embers:aspectus/silver' }
          ],
          inputs: [
            { tag: 'c:gems/quartz' },
            { item: 'minecraft:clay_ball' },
            { tag: 'c:gems/lapis' },
            { tag: 'c:ingots/steel' }
          ],
          output: { count: 4, id: 'embers:isolated_materia' },
          tablet: { tag: 'decursio_companion:diamond_equivalent' }
        }
      },
      {
        id: 'embers_boring/ember_shard',
        json: {
          type: 'embers:boring',
          dimensions: ['undergarden:undergarden'],
          max_height: 128,
          output: { id: 'embers:ember_shard' },
          required_block: { amount: 3, block_tag: 'embers:world_bottom' },
          weight: 70
        }
      },
      {
        id: 'embers_boring/ember_crystal',
        json: {
          type: 'embers:boring',
          dimensions: ['undergarden:undergarden'],
          max_height: 128,
          output: { id: 'embers:ember_crystal' },
          required_block: { amount: 3, block_tag: 'embers:world_bottom' },
          weight: 20
        }
      },
      {
        id: 'embers_boring/ember_grit',
        json: {
          type: 'embers:boring',
          dimensions: ['undergarden:undergarden'],
          max_height: 128,
          output: { id: 'embers:ember_grit' },
          required_block: { amount: 3, block_tag: 'embers:world_bottom' },
          weight: 10
        }
      },
      {
        id: 'shaped/melter',
        json: {
          type: 'minecraft:crafting_shaped',
          category: 'misc',
          pattern: ['#A#', '#B#', 'CCC'],
          key: {
            '#': { item: 'embers:caminite_bricks' },
            A: { item: 'embers:caminite_plate' },
            B: [
              { tag: 'c:storage_blocks/charcoal' },
              { tag: 'c:storage_blocks/coal' }
            ],
            C: { tag: 'c:ingots/bronze' }
          },
          result: { id: 'embers:melter', count: 1 }
        }
      },
      {
        id: 'shaped/cinder_plinth',
        json: {
          type: 'minecraft:crafting_shaped',
          category: 'misc',
          pattern: [' # ', 'ABA', '#C#'],
          key: {
            '#': { tag: 'c:plates/lead' },
            A: { tag: 'c:ingots/silver' },
            B: [
              { tag: 'c:storage_blocks/charcoal' },
              { tag: 'c:storage_blocks/coal' }
            ],
            C: { item: 'embers:caminite_bricks' }
          },
          result: { id: 'embers:cinder_plinth', count: 1 }
        }
      },
      {
        id: 'overgeared_crafting_shapeless/lead_sword',
        json: {
          type: 'overgeared:crafting_shapeless',
          ingredients: [
            { tag: 'c:rods/wooden' },
            { item: 'embers:lead_sword_blade' }
          ],
          result: { id: 'embers:lead_sword', count: 1 }
        }
      },
      {
        id: 'overgeared_crafting_shapeless/lead_pickaxe',
        json: {
          type: 'overgeared:crafting_shapeless',
          ingredients: [
            { tag: 'c:rods/wooden' },
            { item: 'embers:lead_pickaxe_head' }
          ],
          result: { id: 'embers:lead_pickaxe', count: 1 }
        }
      },
      {
        id: 'overgeared_crafting_shapeless/lead_axe',
        json: {
          type: 'overgeared:crafting_shapeless',
          ingredients: [{ tag: 'c:rods/wooden' }, { item: 'embers:lead_axe_head' }],
          result: { id: 'embers:lead_axe', count: 1 }
        }
      },
      {
        id: 'overgeared_crafting_shapeless/lead_shovel',
        json: {
          type: 'overgeared:crafting_shapeless',
          ingredients: [
            { tag: 'c:rods/wooden' },
            { item: 'embers:lead_shovel_head' }
          ],
          result: { id: 'embers:lead_shovel', count: 1 }
        }
      },
      {
        id: 'overgeared_crafting_shapeless/lead_hoe',
        json: {
          type: 'overgeared:crafting_shapeless',
          ingredients: [{ tag: 'c:rods/wooden' }, { item: 'embers:lead_hoe_head' }],
          result: { id: 'embers:lead_hoe', count: 1 }
        }
      },
      {
        id: 'overgeared_crafting_shapeless/silver_sword',
        json: {
          type: 'overgeared:crafting_shapeless',
          ingredients: [
            { tag: 'c:rods/wooden' },
            { item: 'embers:silver_sword_blade' }
          ],
          result: { id: 'embers:silver_sword', count: 1 }
        }
      },
      {
        id: 'overgeared_crafting_shapeless/silver_pickaxe',
        json: {
          type: 'overgeared:crafting_shapeless',
          ingredients: [
            { tag: 'c:rods/wooden' },
            { item: 'embers:silver_pickaxe_head' }
          ],
          result: { id: 'embers:silver_pickaxe', count: 1 }
        }
      },
      {
        id: 'overgeared_crafting_shapeless/silver_axe',
        json: {
          type: 'overgeared:crafting_shapeless',
          ingredients: [
            { tag: 'c:rods/wooden' },
            { item: 'embers:silver_axe_head' }
          ],
          result: { id: 'embers:silver_axe', count: 1 }
        }
      },
      {
        id: 'overgeared_crafting_shapeless/silver_shovel',
        json: {
          type: 'overgeared:crafting_shapeless',
          ingredients: [
            { tag: 'c:rods/wooden' },
            { item: 'embers:silver_shovel_head' }
          ],
          result: { id: 'embers:silver_shovel', count: 1 }
        }
      },
      {
        id: 'overgeared_crafting_shapeless/silver_hoe',
        json: {
          type: 'overgeared:crafting_shapeless',
          ingredients: [
            { tag: 'c:rods/wooden' },
            { item: 'embers:silver_hoe_head' }
          ],
          result: { id: 'embers:silver_hoe', count: 1 }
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

// ============================================================================
// Existing hand-written recipes (preserved)
// ============================================================================
ServerEvents.recipes(e => {
  let slabs = [
    {
      id: 'embers_sealed_planks_slab_from_embers_sealed_planks',
      plank: 'embers:sealed_planks',
      slab: 'embers:sealed_planks_slab'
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
