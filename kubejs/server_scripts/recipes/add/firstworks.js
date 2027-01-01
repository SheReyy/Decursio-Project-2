// ============================================================================
// firstworks — Recipes (Ported from KubeJS Studio)
// ============================================================================

ServerEvents.recipes(e => {
  const SHAPED_RECIPES = [
    {
      id: 'shaped/bone_axe',
      output: 'firstworks:bone_axe',
      pattern: ['AA', 'AB', ' B'],
      key: { A: 'minecraft:bone', B: 'minecraft:stick' }
    },
    {
      id: 'shaped/bone_hoe',
      output: 'firstworks:bone_hoe',
      pattern: ['AA', ' B', ' B'],
      key: { A: 'minecraft:bone', B: 'minecraft:stick' }
    },
    {
      id: 'shaped/bone_knife',
      output: 'firstworks:bone_knife',
      pattern: ['A', 'B'],
      key: { A: 'minecraft:bone', B: 'minecraft:stick' }
    },
    {
      id: 'shaped/bone_shovel',
      output: 'firstworks:bone_shovel',
      pattern: ['A', 'B', 'B'],
      key: { A: 'minecraft:bone', B: 'minecraft:stick' }
    },
    {
      id: 'shaped/bone_sword',
      output: 'firstworks:bone_sword',
      pattern: ['A', 'A', 'B'],
      key: { A: 'minecraft:bone', B: 'minecraft:stick' }
    },
    {
      id: 'shaped/hand_spindle',
      output: 'firstworks:hand_spindle',
      pattern: [' B ', ' A ', ' B '],
      key: { A: '#minecraft:slabs', B: '#c:rods/wooden' }
    },
    {
      id: 'shaped/copper_spindle',
      output: 'firstworks:copper_spindle',
      pattern: [' B ', ' A ', ' B '],
      key: { A: '#c:paltes/copper', B: '#c:rods/wooden' }
    },
    {
      id: 'shaped/bellows',
      output: 'firstworks:bellows',
      pattern: ['AAA', 'BBB', 'AAA'],
      key: { B: '#c:leathers', A: '#minecraft:planks' }
    },
    {
      id: 'shaped/quern',
      output: 'firstworks:quern',
      pattern: ['AAA', 'BCB', 'DDD'],
      key: {
        B: '#c:cobblestones',
        C: '#c:gears/wood',
        A: '#c:stones',
        D: '#minecraft:wooden_slabs'
      }
    },
    {
      id: 'shaped/pottery_wheel',
      output: 'firstworks:pottery_wheel',
      pattern: ['AAA', 'BCB', 'D D'],
      key: {
        B: '#minecraft:wooden_slabs',
        C: 'emendatusenigmatica:wood_gear',
        A: '#c:cobblestones',
        D: '#minecraft:logs'
      }
    },
    {
      id: 'shaped/raw_hide',
      output: 'firstworks:raw_hide',
      pattern: ['AA', 'AA'],
      key: { A: 'minecraft:rabbit_hide' },
      group: 'naturalist:leather'
    },
    {
      id: 'shaped/basket',
      output: 'firstworks:basket',
      pattern: ['A A', 'B B', 'CBC'],
      key: {
        A: '#c:rods/wooden',
        B: 'farmersdelight:canvas',
        C: 'totemic:cedar_leaves'
      }
    },
    {
      id: 'shaped/loom',
      output: 'firstworks:loom',
      pattern: ['AAA', 'BCB', 'C C'],
      key: {
        A: '#minecraft:wooden_slabs',
        B: 'emendatusenigmatica:wood_gear',
        C: '#minecraft:planks'
      }
    }
  ]

  const SHAPELESS_RECIPES = [
    {
      id: 'shapeless/raw_hide',
      output: Item.of('firstworks:raw_hide', 4),
      ingredients: ['totemic:buffalo_hide']
    },
    {
      id: 'shapeless/unfired_clay_brick',
      output: Item.of('firstworks:unfired_clay_brick', 2),
      ingredients: ['minecraft:clay_ball', 'minecraft:clay_ball']
    }
  ]

  const SMELTING_RECIPES = [
    {
      id: 'smelting/crucible',
      output: 'firstworks:crucible',
      input: 'firstworks:unfired_crucible',
      xp: 0.1,
      time: 200
    }
  ]

  const CUSTOM_RECIPES = [
    {
      id: 'firstworks_quern_grinding/grog',
      json: {
        type: 'firstworks:quern_grinding',
        result: { id: 'firstworks:grog', count: 2 },
        ingredient: { item: 'minecraft:brick' },
        input_count: 1,
        work: 40
      }
    },
    {
      id: 'firstworks_barrel_processing/tannin_solution',
      json: {
        type: 'firstworks:barrel_processing',
        ingredient: { tag: 'minecraft:logs' },
        input_count: 4,
        fluid: 'minecraft:water',
        fluid_amount: 1000,
        output_fluid: 'firstworks:tannin_solution',
        output_fluid_amount: 1000,
        duration: 6000,
        sealed: true
      }
    },
    {
      id: 'firstworks_quern_grinding/flour',
      json: {
        type: 'firstworks:quern_grinding',
        result: { id: 'firstworks:flour', count: 1 },
        ingredient: { tag: 'c:crops/wheat' },
        input_count: 2,
        work: 60
      }
    },
    {
      id: 'firstworks_workshop_processing/unfired_clay_brick',
      json: {
        type: 'firstworks:workshop_processing',
        result: { id: 'firstworks:unfired_clay_brick' },
        ingredient: { item: 'minecraft:clay_ball' },
        station: 'pottery_wheel',
        input_count: 4,
        work: 40
      }
    },
    {
      id: 'firstworks_barrel_processing/mortar',
      json: {
        type: 'firstworks:barrel_processing',
        ingredient: { tag: 'c:sands' },
        result: { id: 'firstworks:mortar', count: 2 },
        fluid: 'minecraft:water',
        fluid_amount: 250,
        input_count: 1,
        duration: 1200,
        sealed: true
      }
    },
    {
      id: 'firstworks_loom_weaving/cloth',
      json: {
        type: 'firstworks:loom_weaving',
        ingredient: { item: 'farmersdelight:canvas' },
        result: { id: 'firstworks:cloth' },
        input_count: 4,
        strokes: 12
      }
    },
    {
      id: 'horsepowered_grinding/grog',
      json: {
        type: 'horsepowered:grinding',
        ingredient: { item: 'minecraft:brick' },
        result: { id: 'firstworks:grog', count: 2 },
        time: 8,
        tier: 'horse_only'
      }
    },
    {
      id: 'horsepowered_grinding/flour',
      json: {
        type: 'horsepowered:grinding',
        ingredient: { tag: 'c:crops/wheat' },
        result: { id: 'firstworks:flour', count: 1 },
        time: 8,
        tier: 'horse_only'
      }
    },
    {
      id: 'horsepowered_grinding/flour_2',
      json: {
        type: 'horsepowered:grinding',
        ingredient: { item: 'minecraft:hay_block' },
        result: { id: 'firstworks:flour', count: 9 },
        time: 8,
        tier: 'horse_only'
      }
    },
    {
      id: 'firstworks_workshop_processing/unfired_crucible',
      json: {
        type: 'firstworks:workshop_processing',
        result: { id: 'firstworks:unfired_crucible' },
        ingredient: { item: 'embers:raw_caminite_block' },
        station: 'pottery_wheel',
        input_count: 4,
        work: 80
      }
    },
    {
      id: 'mazusfurnaces_kiln/crucible',
      json: {
        type: 'mazusfurnaces:kiln',
        category: 'misc',
        ingredient: { item: 'firstworks:unfired_crucible' },
        result: { id: 'firstworks:crucible' },
        experience: 0.3,
        cookingtime: 300,
        min_temperature: 1050
      }
    },

    // === Continuity & Industrial Continuity ===
    {
      id: "continuity/quern_grinding/flour_from_corn",
      json: {
        "type": "firstworks:quern_grinding",
        "ingredient": {
          "item": "culturaldelights:corn_kernels"
        },
        "input_count": 2,
        "result": {
          "id": "firstworks:flour",
          "count": 1
        },
        "work": 50
      }
    },
    {
      id: "continuity/horsepowered_grinding/flour_from_corn",
      json: {
        "type": "horsepowered:grinding",
        "ingredient": {
          "item": "culturaldelights:corn_kernels"
        },
        "result": {
          "id": "firstworks:flour",
          "count": 1
        },
        "time": 8,
        "tier": "horse_only"
      }
    },
    {
      id: "continuity/ie_crusher/flour_from_wheat",
      json: {
        "type": "immersiveengineering:crusher",
        "energy": 1600,
        "input": {
          "tag": "c:crops/wheat"
        },
        "result": {
          "id": "firstworks:flour",
          "count": 2
        }
      }
    },
    {
      id: "continuity/ie_crusher/flour_from_hay",
      json: {
        "type": "immersiveengineering:crusher",
        "energy": 4800,
        "input": {
          "item": "minecraft:hay_block"
        },
        "result": {
          "id": "firstworks:flour",
          "count": 18
        }
      }
    },
    {
      id: "continuity/ie_crusher/flour_from_corn",
      json: {
        "type": "immersiveengineering:crusher",
        "energy": 1600,
        "input": {
          "item": "culturaldelights:corn_kernels"
        },
        "result": {
          "id": "firstworks:flour",
          "count": 2
        }
      }
    },
    {
      id: "continuity/tr_grinder/flour_from_wheat",
      json: {
        "type": "techreborn:grinder",
        "ingredients": [
          {
            "tag": "c:crops/wheat"
          }
        ],
        "outputs": [
          {
            "count": 2,
            "id": "firstworks:flour"
          }
        ],
        "power": 2,
        "time": 140
      }
    },
    {
      id: "continuity/tr_grinder/flour_from_corn",
      json: {
        "type": "techreborn:grinder",
        "ingredients": [
          {
            "item": "culturaldelights:corn_kernels"
          }
        ],
        "outputs": [
          {
            "count": 2,
            "id": "firstworks:flour"
          }
        ],
        "power": 2,
        "time": 140
      }
    },
    {
      id: "continuity/mek_crushing/flour_from_wheat",
      json: {
        "type": "mekanism:crushing",
        "input": {
          "count": 1,
          "item": "minecraft:wheat"
        },
        "output": {
          "count": 2,
          "id": "firstworks:flour"
        }
      }
    },
    {
      id: "continuity/mek_crushing/flour_from_corn",
      json: {
        "type": "mekanism:crushing",
        "input": {
          "count": 1,
          "item": "culturaldelights:corn_kernels"
        },
        "output": {
          "count": 2,
          "id": "firstworks:flour"
        }
      }
    },
    {
      id: "continuity/eio_sag_milling/flour_from_wheat",
      json: {
        "type": "enderio:sag_milling",
        "bonus": "chance_only",
        "energy": 1600,
        "input": {
          "tag": "c:crops/wheat"
        },
        "outputs": [
          {
            "item": {
              "count": 2,
              "id": "firstworks:flour"
            }
          },
          {
            "chance": 0.25,
            "item": {
              "count": 1,
              "id": "firstworks:flour"
            }
          }
        ]
      }
    },
    {
      id: "continuity/eio_sag_milling/flour_from_corn",
      json: {
        "type": "enderio:sag_milling",
        "bonus": "chance_only",
        "energy": 1600,
        "input": {
          "item": "culturaldelights:corn_kernels"
        },
        "outputs": [
          {
            "item": {
              "count": 2,
              "id": "firstworks:flour"
            }
          },
          {
            "chance": 0.25,
            "item": {
              "count": 1,
              "id": "firstworks:flour"
            }
          }
        ]
      }
    },
    {
      id: "continuity/oritech_grinder/flour_from_wheat",
      json: {
        "type": "oritech:grinder",
        "ingredients": [
          {
            "tag": "c:crops/wheat"
          }
        ],
        "results": [
          {
            "count": 2,
            "id": "firstworks:flour"
          }
        ],
        "time": 80
      }
    },
    {
      id: "continuity/oritech_grinder/flour_from_corn",
      json: {
        "type": "oritech:grinder",
        "ingredients": [
          {
            "item": "culturaldelights:corn_kernels"
          }
        ],
        "results": [
          {
            "count": 2,
            "id": "firstworks:flour"
          }
        ],
        "time": 80
      }
    },
    {
      id: "continuity/quern_grinding/grog_from_decorated_pot",
      json: {
        "type": "firstworks:quern_grinding",
        "ingredient": {
          "item": "minecraft:decorated_pot"
        },
        "input_count": 1,
        "result": {
          "id": "firstworks:grog",
          "count": 8
        },
        "work": 50
      }
    },
    {
      id: "continuity/ie_crusher/grog_from_brick",
      json: {
        "type": "immersiveengineering:crusher",
        "energy": 2400,
        "input": {
          "item": "minecraft:brick"
        },
        "result": {
          "id": "firstworks:grog",
          "count": 2
        },
        "secondaries": [
          {
            "chance": 0.25,
            "output": {
              "item": "firstworks:grog"
            }
          }
        ]
      }
    },
    {
      id: "continuity/tr_grinder/grog_from_brick",
      json: {
        "type": "techreborn:grinder",
        "ingredients": [
          {
            "item": "minecraft:brick"
          }
        ],
        "outputs": [
          {
            "count": 2,
            "id": "firstworks:grog"
          }
        ],
        "power": 2,
        "time": 140
      }
    },
    {
      id: "continuity/mek_crushing/grog_from_brick",
      json: {
        "type": "mekanism:crushing",
        "input": {
          "count": 1,
          "item": "minecraft:brick"
        },
        "output": {
          "count": 2,
          "id": "firstworks:grog"
        }
      }
    },
    {
      id: "continuity/eio_sag_milling/grog_from_brick",
      json: {
        "type": "enderio:sag_milling",
        "bonus": "chance_only",
        "energy": 1600,
        "input": {
          "item": "minecraft:brick"
        },
        "outputs": [
          {
            "item": {
              "count": 2,
              "id": "firstworks:grog"
            }
          },
          {
            "chance": 0.25,
            "item": {
              "count": 1,
              "id": "firstworks:grog"
            }
          }
        ]
      }
    },
    {
      id: "continuity/oritech_grinder/grog_from_brick",
      json: {
        "type": "oritech:grinder",
        "ingredients": [
          {
            "item": "minecraft:brick"
          }
        ],
        "results": [
          {
            "count": 2,
            "id": "firstworks:grog"
          }
        ],
        "time": 80
      }
    },
    {
      id: "continuity/quern_grinding/flour_from_rice",
      json: {
        "type": "firstworks:quern_grinding",
        "ingredient": {
          "tag": "c:crops/rice"
        },
        "input_count": 2,
        "result": {
          "id": "firstworks:flour",
          "count": 1
        },
        "work": 50
      }
    },
    {
      id: "continuity/horsepowered_grinding/flour_from_rice",
      json: {
        "type": "horsepowered:grinding",
        "ingredient": {
          "tag": "c:crops/rice"
        },
        "result": {
          "id": "firstworks:flour",
          "count": 1
        },
        "time": 8,
        "tier": "horse_only"
      }
    },
    {
      id: "continuity/ie_crusher/flour_from_rice",
      json: {
        "type": "immersiveengineering:crusher",
        "energy": 1600,
        "input": {
          "tag": "c:crops/rice"
        },
        "result": {
          "id": "firstworks:flour",
          "count": 2
        }
      }
    },
    {
      id: "continuity/tr_grinder/flour_from_rice",
      json: {
        "type": "techreborn:grinder",
        "ingredients": [
          {
            "tag": "c:crops/rice"
          }
        ],
        "outputs": [
          {
            "count": 2,
            "id": "firstworks:flour"
          }
        ],
        "power": 2,
        "time": 140
      }
    },
    {
      id: "continuity/mek_crushing/flour_from_rice",
      json: {
        "type": "mekanism:crushing",
        "input": {
          "count": 1,
          "tag": "c:crops/rice"
        },
        "output": {
          "count": 2,
          "id": "firstworks:flour"
        }
      }
    },
    {
      id: "continuity/eio_sag_milling/flour_from_rice",
      json: {
        "type": "enderio:sag_milling",
        "bonus": "chance_only",
        "energy": 1600,
        "input": {
          "tag": "c:crops/rice"
        },
        "outputs": [
          {
            "item": {
              "count": 2,
              "id": "firstworks:flour"
            }
          },
          {
            "chance": 0.25,
            "item": {
              "count": 1,
              "id": "firstworks:flour"
            }
          }
        ]
      }
    },
    {
      id: "continuity/oritech_grinder/flour_from_rice",
      json: {
        "type": "oritech:grinder",
        "ingredients": [
          {
            "tag": "c:crops/rice"
          }
        ],
        "results": [
          {
            "count": 2,
            "id": "firstworks:flour"
          }
        ],
        "time": 80
      }
    },
    {
      id: "continuity/horsepowered_grinding/flour_from_rice_bag",
      json: {
        "type": "horsepowered:grinding",
        "ingredient": {
          "item": "farmersdelight:rice_bag"
        },
        "result": {
          "id": "firstworks:flour",
          "count": 9
        },
        "time": 8,
        "tier": "horse_only"
      }
    },
    {
      id: "continuity/ie_crusher/flour_from_rice_bag",
      json: {
        "type": "immersiveengineering:crusher",
        "energy": 4800,
        "input": {
          "item": "farmersdelight:rice_bag"
        },
        "result": {
          "id": "firstworks:flour",
          "count": 18
        }
      }
    },
    {
      id: "continuity/tr_grinder/flour_from_rice_bag",
      json: {
        "type": "techreborn:grinder",
        "ingredients": [
          {
            "item": "farmersdelight:rice_bag"
          }
        ],
        "outputs": [
          {
            "count": 18,
            "id": "firstworks:flour"
          }
        ],
        "power": 2,
        "time": 300
      }
    },
    {
      id: "continuity/mek_crushing/flour_from_rice_bag",
      json: {
        "type": "mekanism:crushing",
        "input": {
          "count": 1,
          "item": "farmersdelight:rice_bag"
        },
        "output": {
          "count": 18,
          "id": "firstworks:flour"
        }
      }
    },
    {
      id: "continuity/eio_sag_milling/flour_from_rice_bag",
      json: {
        "type": "enderio:sag_milling",
        "bonus": "chance_only",
        "energy": 3200,
        "input": {
          "item": "farmersdelight:rice_bag"
        },
        "outputs": [
          {
            "item": {
              "count": 18,
              "id": "firstworks:flour"
            }
          },
          {
            "chance": 0.25,
            "item": {
              "count": 2,
              "id": "firstworks:flour"
            }
          }
        ]
      }
    },
    {
      id: "continuity/oritech_grinder/flour_from_rice_bag",
      json: {
        "type": "oritech:grinder",
        "ingredients": [
          {
            "item": "farmersdelight:rice_bag"
          }
        ],
        "results": [
          {
            "count": 18,
            "id": "firstworks:flour"
          }
        ],
        "time": 120
      }
    },
    {
      id: "continuity/tr_grinder/flour_from_hay",
      json: {
        "type": "techreborn:grinder",
        "ingredients": [
          {
            "item": "minecraft:hay_block"
          }
        ],
        "outputs": [
          {
            "count": 18,
            "id": "firstworks:flour"
          }
        ],
        "power": 2,
        "time": 300
      }
    },
    {
      id: "continuity/mek_crushing/flour_from_hay",
      json: {
        "type": "mekanism:crushing",
        "input": {
          "count": 1,
          "item": "minecraft:hay_block"
        },
        "output": {
          "count": 18,
          "id": "firstworks:flour"
        }
      }
    },
    {
      id: "continuity/eio_sag_milling/flour_from_hay",
      json: {
        "type": "enderio:sag_milling",
        "bonus": "chance_only",
        "energy": 3200,
        "input": {
          "item": "minecraft:hay_block"
        },
        "outputs": [
          {
            "item": {
              "count": 18,
              "id": "firstworks:flour"
            }
          },
          {
            "chance": 0.25,
            "item": {
              "count": 2,
              "id": "firstworks:flour"
            }
          }
        ]
      }
    },
    {
      id: "continuity/oritech_grinder/flour_from_hay",
      json: {
        "type": "oritech:grinder",
        "ingredients": [
          {
            "item": "minecraft:hay_block"
          }
        ],
        "results": [
          {
            "count": 18,
            "id": "firstworks:flour"
          }
        ],
        "time": 120
      }
    },
    {
      id: "industrial/embers_stamping/mortar",
      json: {
        "type": "embers:stamping",
        "input": {
          "tag": "c:sands"
        },
        "fluid": {
          "amount": 125,
          "tag": "minecraft:water"
        },
        "stamp": {
          "item": "embers:flat_stamp"
        },
        "output": {
          "id": "firstworks:mortar",
          "count": 2
        }
      }
    },
    {
      id: "industrial/ie_bottling/mortar",
      json: {
        "type": "immersiveengineering:bottling_machine",
        "input": {
          "tag": "c:sands"
        },
        "fluid": {
          "amount": 125,
          "tag": "minecraft:water"
        },
        "results": [
          {
            "id": "firstworks:mortar",
            "count": 2
          }
        ]
      }
    },
    {
      id: "industrial/tr_chemical_reactor/mortar",
      json: {
        "type": "techreborn:chemical_reactor",
        "ingredients": [
          {
            "count": 4,
            "tag": "c:sands"
          },
          {
            "count": 2,
            "item": "minecraft:mud"
          }
        ],
        "outputs": [
          {
            "id": "firstworks:mortar",
            "count": 12
          }
        ],
        "power": 15,
        "time": 160
      }
    },
    {
      id: "industrial/oritech_centrifuge_fluid/mortar",
      json: {
        "type": "oritech:centrifuge_fluid",
        "fluidInput": {
          "amount": 250,
          "fluid": "minecraft:water"
        },
        "ingredients": [
          {
            "tag": "c:sands"
          }
        ],
        "results": [
          {
            "id": "firstworks:mortar",
            "count": 6
          }
        ],
        "time": 40
      }
    },
    {
      id: "industrial/mek_combining/mortar",
      json: {
        "type": "mekanism:combining",
        "main_input": {
          "count": 2,
          "tag": "c:sands"
        },
        "extra_input": {
          "count": 1,
          "item": "minecraft:mud"
        },
        "output": {
          "id": "firstworks:mortar",
          "count": 6
        }
      }
    },
    {
      id: "industrial/ie_mixer/tannin_solution",
      json: {
        "type": "immersiveengineering:mixer",
        "energy": 3200,
        "fluid": {
          "amount": 1000,
          "tag": "minecraft:water"
        },
        "inputs": [
          {
            "basePredicate": {
              "tag": "minecraft:logs"
            },
            "count": 4
          }
        ],
        "result": {
          "amount": 1000,
          "id": "firstworks:tannin_solution"
        }
      }
    },
    {
      id: "industrial/tr_assembling_machine/cloth",
      json: {
        "type": "techreborn:assembling_machine",
        "ingredients": [
          {
            "count": 4,
            "item": "farmersdelight:canvas"
          },
          {
            "count": 1,
            "tag": "c:strings"
          }
        ],
        "outputs": [
          {
            "id": "firstworks:cloth",
            "count": 2
          }
        ],
        "power": 10,
        "time": 160
      }
    }
  ]

  SHAPED_RECIPES.forEach(r => {
    let rec = e
      .shaped(r.output, r.pattern, r.key)
      .id(`decursio_companion:${r.id}`)
    if (r.group) rec.group(r.group)
    if (r.mods)
      r.mods.forEach(mod => {
        let m = mod[0],
          a = mod[1]
        if (m == 'keepIngredient') rec.keepIngredient(a[0])
        else if (m == 'damageIngredient')
          a.length > 1
            ? rec.damageIngredient(a[0], a[1])
            : rec.damageIngredient(a[0])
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
    if (r.mods)
      r.mods.forEach(mod => {
        let m = mod[0],
          a = mod[1]
        if (m == 'keepIngredient') rec.keepIngredient(a[0])
        else if (m == 'damageIngredient')
          a.length > 1
            ? rec.damageIngredient(a[0], a[1])
            : rec.damageIngredient(a[0])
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
