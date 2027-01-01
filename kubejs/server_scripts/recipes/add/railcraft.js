// ============================================================================
// railcraft — Recipes (Ported from KubeJS Studio)
// ============================================================================

ServerEvents.recipes(e => {
    const SHAPED_RECIPES = [
      {
        id: 'shaped/steel_shears',
        output: 'railcraft:steel_shears',
        pattern: [' A ', 'B A', 'BB '],
        key: { B: 'emendatusenigmatica:steel_ingot', A: '#c:plates/steel' }
      },
      {
        id: 'shaped/locomotive_detector',
        output: 'railcraft:locomotive_detector',
        pattern: ['AAA', 'ABA', 'AAA'],
        key: { A: 'embers:archaic_bricks', B: 'minecraft:stone_pressure_plate' }
      },
      {
        id: 'shaped/steam_locomotive',
        output: 'railcraft:steam_locomotive',
        pattern: ['AAB', 'AAB', 'CDD'],
        key: {
          A: '#railcraft:iron_tank_wall',
          B: 'embers:archaic_bricks',
          C: 'minecraft:iron_bars',
          D: 'minecraft:minecart'
        }
      },
      {
        id: 'shaped/manual_rolling_machine',
        output: 'railcraft:manual_rolling_machine',
        pattern: ['AAA', 'BCB', 'DED'],
        key: {
          A: 'minecraft:piston',
          B: '#c:stripped_logs',
          C: 'minecraft:crafting_table',
          D: '#c:gears/brass',
          E: 'immersiveengineering:component_iron'
        }
      },
      {
        id: 'shaped/water_tank_siding',
        output: Item.of('railcraft:water_tank_siding', 6),
        pattern: ['AAA', 'BCB', 'AAA'],
        key: { A: '#minecraft:planks', B: '#c:ingots/iron', C: '#c:slime_balls' }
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
        ,
    {
      id: 'fw_barrel/wooden_tie',
      json: {"type":"firstworks:barrel_processing","ingredient":{"tag":"minecraft:wooden_slabs"},"input_count":2,"fluid":"immersiveengineering:creosote","fluid_amount":125,"result":{"id":"railcraft:wooden_tie","count":1},"duration":600,"sealed":true}
    },

  // === Continuity & Industrial Continuity ===
  {
    id: "industrial/tr_rolling_machine/rc_advanced_rail",
    json: {
      "type": "techreborn:rolling_machine",
      "category": "misc",
      "pattern": [
        "a b",
        "a b",
        "a b"
      ],
      "key": {
        "a": {
          "tag": "c:dusts/redstone"
        },
        "b": {
          "tag": "c:ingots/gold"
        }
      },
      "result": {
        "id": "railcraft:advanced_rail",
        "count": 8
      },
      "power": 5,
      "time": 200
    }
  },
  {
    id: "industrial/tr_rolling_machine/rc_black_post",
    json: {
      "type": "techreborn:rolling_machine",
      "category": "misc",
      "pattern": [
        "a a",
        "aaa",
        "a a"
      ],
      "key": {
        "a": {
          "tag": "c:ingots/iron"
        }
      },
      "result": {
        "id": "railcraft:black_post",
        "count": 16
      },
      "power": 5,
      "time": 200
    }
  },
  {
    id: "industrial/tr_rolling_machine/rc_brass_electrode",
    json: {
      "type": "techreborn:rolling_machine",
      "category": "misc",
      "pattern": [
        " a ",
        " a ",
        " a "
      ],
      "key": {
        "a": {
          "tag": "c:plates/brass"
        }
      },
      "result": {
        "id": "railcraft:brass_electrode",
        "count": 1
      },
      "power": 5,
      "time": 200
    }
  },
  {
    id: "industrial/tr_rolling_machine/rc_bronze_electrode",
    json: {
      "type": "techreborn:rolling_machine",
      "category": "misc",
      "pattern": [
        " a ",
        " a ",
        " a "
      ],
      "key": {
        "a": {
          "tag": "c:plates/bronze"
        }
      },
      "result": {
        "id": "railcraft:bronze_electrode",
        "count": 1
      },
      "power": 5,
      "time": 200
    }
  },
  {
    id: "industrial/tr_rolling_machine/rc_bronze_rail",
    json: {
      "type": "techreborn:rolling_machine",
      "category": "misc",
      "pattern": [
        "a b",
        "a b",
        "a b"
      ],
      "key": {
        "a": {
          "tag": "c:ingots/bronze"
        },
        "b": {
          "tag": "c:ingots/bronze"
        }
      },
      "result": {
        "id": "railcraft:standard_rail",
        "count": 8
      },
      "power": 5,
      "time": 200
    }
  },
  {
    id: "industrial/tr_rolling_machine/rc_bushing_gear_bronze",
    json: {
      "type": "techreborn:rolling_machine",
      "category": "misc",
      "pattern": [
        "aa",
        "aa"
      ],
      "key": {
        "a": {
          "tag": "c:plates/bronze"
        }
      },
      "result": {
        "id": "railcraft:bushing_gear",
        "count": 4
      },
      "power": 5,
      "time": 200
    }
  },
  {
    id: "industrial/tr_rolling_machine/rc_carbon_electrode",
    json: {
      "type": "techreborn:rolling_machine",
      "category": "misc",
      "pattern": [
        " a ",
        " a ",
        " a "
      ],
      "key": {
        "a": [
          {
            "item": "minecraft:coal"
          },
          {
            "item": "minecraft:charcoal"
          }
        ]
      },
      "result": {
        "id": "railcraft:carbon_electrode",
        "count": 1
      },
      "power": 5,
      "time": 200
    }
  },
  {
    id: "industrial/tr_rolling_machine/rc_charge_spool_large",
    json: {
      "type": "techreborn:rolling_machine",
      "category": "misc",
      "pattern": [
        "a"
      ],
      "key": {
        "a": {
          "tag": "c:storage_blocks/copper"
        }
      },
      "result": {
        "id": "railcraft:charge_spool_large",
        "count": 1
      },
      "power": 5,
      "time": 200
    }
  },
  {
    id: "industrial/tr_rolling_machine/rc_charge_spool_small",
    json: {
      "type": "techreborn:rolling_machine",
      "category": "misc",
      "pattern": [
        "a"
      ],
      "key": {
        "a": {
          "tag": "c:ingots/copper"
        }
      },
      "result": {
        "id": "railcraft:charge_spool_small",
        "count": 1
      },
      "power": 5,
      "time": 200
    }
  },
  {
    id: "industrial/tr_rolling_machine/rc_copper_electric_rail",
    json: {
      "type": "techreborn:rolling_machine",
      "category": "misc",
      "pattern": [
        "a b",
        "a b",
        "a b"
      ],
      "key": {
        "a": {
          "tag": "c:ingots/copper"
        },
        "b": {
          "tag": "c:ingots/copper"
        }
      },
      "result": {
        "id": "railcraft:electric_rail",
        "count": 6
      },
      "power": 5,
      "time": 200
    }
  },
  {
    id: "industrial/tr_rolling_machine/rc_copper_electrode",
    json: {
      "type": "techreborn:rolling_machine",
      "category": "misc",
      "pattern": [
        " a ",
        " a ",
        " a "
      ],
      "key": {
        "a": {
          "tag": "c:plates/copper"
        }
      },
      "result": {
        "id": "railcraft:copper_electrode",
        "count": 1
      },
      "power": 5,
      "time": 200
    }
  },
  {
    id: "industrial/tr_rolling_machine/rc_electric_rail",
    json: {
      "type": "techreborn:rolling_machine",
      "category": "misc",
      "pattern": [
        "abc",
        "abc",
        "abc"
      ],
      "key": {
        "a": {
          "tag": "c:ingots/steel"
        },
        "b": {
          "tag": "c:ingots/copper"
        },
        "c": {
          "tag": "c:ingots/steel"
        }
      },
      "result": {
        "id": "railcraft:electric_rail",
        "count": 12
      },
      "power": 5,
      "time": 200
    }
  },
  {
    id: "industrial/tr_rolling_machine/rc_gold_electrode",
    json: {
      "type": "techreborn:rolling_machine",
      "category": "misc",
      "pattern": [
        " a ",
        " a ",
        " a "
      ],
      "key": {
        "a": {
          "tag": "c:plates/gold"
        }
      },
      "result": {
        "id": "railcraft:gold_electrode",
        "count": 1
      },
      "power": 5,
      "time": 200
    }
  },
  {
    id: "industrial/tr_rolling_machine/rc_invar_electrode",
    json: {
      "type": "techreborn:rolling_machine",
      "category": "misc",
      "pattern": [
        " a ",
        " a ",
        " a "
      ],
      "key": {
        "a": {
          "tag": "c:plates/invar"
        }
      },
      "result": {
        "id": "railcraft:invar_electrode",
        "count": 1
      },
      "power": 5,
      "time": 200
    }
  },
  {
    id: "industrial/tr_rolling_machine/rc_invar_rail",
    json: {
      "type": "techreborn:rolling_machine",
      "category": "misc",
      "pattern": [
        "a b",
        "a b",
        "a b"
      ],
      "key": {
        "a": {
          "tag": "c:ingots/invar"
        },
        "b": {
          "tag": "c:ingots/invar"
        }
      },
      "result": {
        "id": "railcraft:standard_rail",
        "count": 12
      },
      "power": 5,
      "time": 200
    }
  },
  {
    id: "industrial/tr_rolling_machine/rc_invar_reinforced_rail",
    json: {
      "type": "techreborn:rolling_machine",
      "category": "misc",
      "pattern": [
        "abc",
        "abc",
        "abc"
      ],
      "key": {
        "a": {
          "tag": "c:ingots/invar"
        },
        "b": {
          "tag": "c:dusts/obsidian"
        },
        "c": {
          "tag": "c:ingots/invar"
        }
      },
      "result": {
        "id": "railcraft:reinforced_rail",
        "count": 4
      },
      "power": 5,
      "time": 200
    }
  },
  {
    id: "industrial/tr_rolling_machine/rc_iron_electrode",
    json: {
      "type": "techreborn:rolling_machine",
      "category": "misc",
      "pattern": [
        " a ",
        " a ",
        " a "
      ],
      "key": {
        "a": {
          "tag": "c:plates/iron"
        }
      },
      "result": {
        "id": "railcraft:iron_electrode",
        "count": 1
      },
      "power": 5,
      "time": 200
    }
  },
  {
    id: "industrial/tr_rolling_machine/rc_lead_electrode",
    json: {
      "type": "techreborn:rolling_machine",
      "category": "misc",
      "pattern": [
        " a ",
        " a ",
        " a "
      ],
      "key": {
        "a": {
          "tag": "c:plates/lead"
        }
      },
      "result": {
        "id": "railcraft:lead_electrode",
        "count": 1
      },
      "power": 5,
      "time": 200
    }
  },
  {
    id: "industrial/tr_rolling_machine/rc_nickel_electrode",
    json: {
      "type": "techreborn:rolling_machine",
      "category": "misc",
      "pattern": [
        " a ",
        " a ",
        " a "
      ],
      "key": {
        "a": {
          "tag": "c:plates/nickel"
        }
      },
      "result": {
        "id": "railcraft:nickel_electrode",
        "count": 1
      },
      "power": 5,
      "time": 200
    }
  },
  {
    id: "industrial/tr_rolling_machine/rc_nickel_turbine_blade",
    json: {
      "type": "techreborn:rolling_machine",
      "category": "misc",
      "pattern": [
        "  a",
        " a ",
        "a  "
      ],
      "key": {
        "a": {
          "tag": "c:plates/nickel"
        }
      },
      "result": {
        "id": "railcraft:turbine_blade",
        "count": 1
      },
      "power": 5,
      "time": 200
    }
  },
  {
    id: "industrial/tr_rolling_machine/rc_rebar_bronze",
    json: {
      "type": "techreborn:rolling_machine",
      "category": "misc",
      "pattern": [
        "  a",
        " a ",
        "a  "
      ],
      "key": {
        "a": {
          "tag": "c:ingots/bronze"
        }
      },
      "result": {
        "id": "railcraft:rebar",
        "count": 4
      },
      "power": 5,
      "time": 200
    }
  },
  {
    id: "industrial/tr_rolling_machine/rc_rebar_invar",
    json: {
      "type": "techreborn:rolling_machine",
      "category": "misc",
      "pattern": [
        "  a",
        " a ",
        "a  "
      ],
      "key": {
        "a": {
          "tag": "c:ingots/invar"
        }
      },
      "result": {
        "id": "railcraft:rebar",
        "count": 6
      },
      "power": 5,
      "time": 200
    }
  },
  {
    id: "industrial/tr_rolling_machine/rc_rebar_iron",
    json: {
      "type": "techreborn:rolling_machine",
      "category": "misc",
      "pattern": [
        "  a",
        " a ",
        "a  "
      ],
      "key": {
        "a": {
          "tag": "c:ingots/iron"
        }
      },
      "result": {
        "id": "railcraft:rebar",
        "count": 4
      },
      "power": 5,
      "time": 200
    }
  },
  {
    id: "industrial/tr_rolling_machine/rc_rebar_steel",
    json: {
      "type": "techreborn:rolling_machine",
      "category": "misc",
      "pattern": [
        "  a",
        " a ",
        "a  "
      ],
      "key": {
        "a": {
          "tag": "c:ingots/steel"
        }
      },
      "result": {
        "id": "railcraft:rebar",
        "count": 8
      },
      "power": 5,
      "time": 200
    }
  },
  {
    id: "industrial/tr_rolling_machine/rc_silver_electrode",
    json: {
      "type": "techreborn:rolling_machine",
      "category": "misc",
      "pattern": [
        " a ",
        " a ",
        " a "
      ],
      "key": {
        "a": {
          "tag": "c:plates/silver"
        }
      },
      "result": {
        "id": "railcraft:silver_electrode",
        "count": 1
      },
      "power": 5,
      "time": 200
    }
  },
  {
    id: "industrial/tr_rolling_machine/rc_standard_high_speed_rail",
    json: {
      "type": "techreborn:rolling_machine",
      "category": "misc",
      "pattern": [
        "abc",
        "abc",
        "abc"
      ],
      "key": {
        "a": {
          "tag": "c:ingots/steel"
        },
        "b": {
          "item": "minecraft:blaze_powder"
        },
        "c": {
          "tag": "c:ingots/gold"
        }
      },
      "result": {
        "id": "railcraft:high_speed_rail",
        "count": 8
      },
      "power": 5,
      "time": 200
    }
  },
  {
    id: "industrial/tr_rolling_machine/rc_standard_rail",
    json: {
      "type": "techreborn:rolling_machine",
      "category": "misc",
      "pattern": [
        "a b",
        "a b",
        "a b"
      ],
      "key": {
        "a": {
          "tag": "c:ingots/iron"
        },
        "b": {
          "tag": "c:ingots/iron"
        }
      },
      "result": {
        "id": "railcraft:standard_rail",
        "count": 8
      },
      "power": 5,
      "time": 200
    }
  },
  {
    id: "industrial/tr_rolling_machine/rc_steel_electrode",
    json: {
      "type": "techreborn:rolling_machine",
      "category": "misc",
      "pattern": [
        " a ",
        " a ",
        " a "
      ],
      "key": {
        "a": {
          "tag": "c:plates/steel"
        }
      },
      "result": {
        "id": "railcraft:steel_electrode",
        "count": 1
      },
      "power": 5,
      "time": 200
    }
  },
  {
    id: "industrial/tr_rolling_machine/rc_steel_rail",
    json: {
      "type": "techreborn:rolling_machine",
      "category": "misc",
      "pattern": [
        "a b",
        "a b",
        "a b"
      ],
      "key": {
        "a": {
          "tag": "c:ingots/steel"
        },
        "b": {
          "tag": "c:ingots/steel"
        }
      },
      "result": {
        "id": "railcraft:standard_rail",
        "count": 16
      },
      "power": 5,
      "time": 200
    }
  },
  {
    id: "industrial/tr_rolling_machine/rc_steel_reinforced_rail",
    json: {
      "type": "techreborn:rolling_machine",
      "category": "misc",
      "pattern": [
        "abc",
        "abc",
        "abc"
      ],
      "key": {
        "a": {
          "tag": "c:ingots/steel"
        },
        "b": {
          "tag": "c:dusts/obsidian"
        },
        "c": {
          "tag": "c:ingots/steel"
        }
      },
      "result": {
        "id": "railcraft:reinforced_rail",
        "count": 8
      },
      "power": 5,
      "time": 200
    }
  },
  {
    id: "industrial/tr_rolling_machine/rc_steel_turbine_blade",
    json: {
      "type": "techreborn:rolling_machine",
      "category": "misc",
      "pattern": [
        "  a",
        " a ",
        "a  "
      ],
      "key": {
        "a": {
          "tag": "c:plates/steel"
        }
      },
      "result": {
        "id": "railcraft:turbine_blade",
        "count": 1
      },
      "power": 5,
      "time": 200
    }
  },
  {
    id: "industrial/tr_rolling_machine/rc_tin_electrode",
    json: {
      "type": "techreborn:rolling_machine",
      "category": "misc",
      "pattern": [
        " a ",
        " a ",
        " a "
      ],
      "key": {
        "a": {
          "tag": "c:plates/tin"
        }
      },
      "result": {
        "id": "railcraft:tin_electrode",
        "count": 1
      },
      "power": 5,
      "time": 200
    }
  },
  {
    id: "industrial/tr_rolling_machine/rc_track_parts_bronze_nugget",
    json: {
      "type": "techreborn:rolling_machine",
      "category": "misc",
      "pattern": [
        "aa ",
        "a  "
      ],
      "key": {
        "a": {
          "tag": "c:nuggets/bronze"
        }
      },
      "result": {
        "id": "railcraft:track_parts",
        "count": 1
      },
      "power": 5,
      "time": 200
    }
  },
  {
    id: "industrial/tr_rolling_machine/rc_track_parts_iron_nugget",
    json: {
      "type": "techreborn:rolling_machine",
      "category": "misc",
      "pattern": [
        "aa"
      ],
      "key": {
        "a": {
          "tag": "c:nuggets/iron"
        }
      },
      "result": {
        "id": "railcraft:track_parts",
        "count": 1
      },
      "power": 5,
      "time": 200
    }
  },
  {
    id: "industrial/tr_rolling_machine/rc_track_parts_steel_nugget",
    json: {
      "type": "techreborn:rolling_machine",
      "category": "misc",
      "pattern": [
        "a"
      ],
      "key": {
        "a": {
          "tag": "c:nuggets/steel"
        }
      },
      "result": {
        "id": "railcraft:track_parts",
        "count": 1
      },
      "power": 5,
      "time": 200
    }
  },
  {
    id: "industrial/tr_rolling_machine/rc_wire",
    json: {
      "type": "techreborn:rolling_machine",
      "category": "misc",
      "pattern": [
        "aba",
        "bcb",
        "aba"
      ],
      "key": {
        "a": {
          "tag": "c:ingots/lead"
        },
        "b": {
          "item": "minecraft:paper"
        },
        "c": {
          "item": "railcraft:charge_spool_large"
        }
      },
      "result": {
        "id": "railcraft:wire",
        "count": 8
      },
      "power": 5,
      "time": 200
    }
  },
  {
    id: "industrial/tr_rolling_machine/rc_zinc_electrode",
    json: {
      "type": "techreborn:rolling_machine",
      "category": "misc",
      "pattern": [
        " a ",
        " a ",
        " a "
      ],
      "key": {
        "a": {
          "tag": "c:plates/zinc"
        }
      },
      "result": {
        "id": "railcraft:zinc_electrode",
        "count": 1
      },
      "power": 5,
      "time": 200
    }
  },
  {
    id: "industrial/tr_wire_mill/railcraft_wire",
    json: {
      "type": "techreborn:wire_mill",
      "ingredients": [
        {
          "tag": "c:rods/copper"
        }
      ],
      "outputs": [
        {
          "id": "railcraft:wire",
          "count": 4
        }
      ],
      "power": 2,
      "time": 180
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
