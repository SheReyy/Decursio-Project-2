// ============================================================================
// culturaldelights — Recipes (Firstworks Barrel)
// ============================================================================

ServerEvents.recipes(e => {
  var CUSTOM_RECIPES = [
    {
      id: 'fw_barrel/pickle_cucumbers',
      json: {
        type: 'firstworks:barrel_processing',
        ingredient: { item: 'culturaldelights:cucumber' },
        input_count: 4,
        fluid: 'minecraft:water',
        fluid_amount: 500,
        result: { id: 'culturaldelights:pickle', count: 4 },
        duration: 2400,
        sealed: true
      }
    },
    {
      id: 'fw_barrel/tofu_from_beans',
      json: {
        type: 'firstworks:barrel_processing',
        ingredient: { item: 'culturaldelights:beans' },
        input_count: 3,
        fluid: 'minecraft:water',
        fluid_amount: 500,
        result: { id: 'culturaldelights:tofu', count: 1 },
        duration: 2400,
        sealed: true
      }
    },

  // === Continuity & Industrial Continuity ===
  {
    id: "continuity/hp_chopping/culturaldelights_bean_pod_to_culturaldelights_beans",
    json: {
      "type": "horsepowered:chopping",
      "ingredient": {
        "item": "culturaldelights:bean_pod"
      },
      "result": {
        "id": "culturaldelights:beans",
        "count": 1
      },
      "time": 1,
      "tier": "horse_only"
    }
  },
  {
    id: "continuity/hp_chopping/culturaldelights_beanstalk_chest_raft_to_culturaldelights_beanstalk_raft",
    json: {
      "type": "horsepowered:chopping",
      "ingredient": {
        "item": "culturaldelights:beanstalk_chest_raft"
      },
      "result": {
        "id": "culturaldelights:beanstalk_raft",
        "count": 1
      },
      "time": 1,
      "tier": "horse_only"
    }
  },
  {
    id: "continuity/hp_chopping/culturaldelights_butterscotch_cinnamon_pie_to_culturaldelights_butterscotch_cinnamon_pie_slice",
    json: {
      "type": "horsepowered:chopping",
      "ingredient": {
        "item": "culturaldelights:butterscotch_cinnamon_pie"
      },
      "result": {
        "id": "culturaldelights:butterscotch_cinnamon_pie_slice",
        "count": 4
      },
      "time": 1,
      "tier": "horse_only"
    }
  },
  {
    id: "continuity/hp_chopping/culturaldelights_cheese_wheel_to_culturaldelights_cheese_wedge",
    json: {
      "type": "horsepowered:chopping",
      "ingredient": {
        "item": "culturaldelights:cheese_wheel"
      },
      "result": {
        "id": "culturaldelights:cheese_wedge",
        "count": 4
      },
      "time": 1,
      "tier": "horse_only"
    }
  },
  {
    id: "continuity/hp_chopping/culturaldelights_cheese_block_to_culturaldelights_cheese_wedge",
    json: {
      "type": "horsepowered:chopping",
      "ingredient": {
        "item": "culturaldelights:cheese_block"
      },
      "result": {
        "id": "culturaldelights:cheese_wedge",
        "count": 8
      },
      "time": 1,
      "tier": "horse_only"
    }
  },
  {
    id: "continuity/hp_chopping/culturaldelights_chicken_roll_to_culturaldelights_chicken_roll_slice",
    json: {
      "type": "horsepowered:chopping",
      "ingredient": {
        "item": "culturaldelights:chicken_roll"
      },
      "result": {
        "id": "culturaldelights:chicken_roll_slice",
        "count": 3
      },
      "time": 1,
      "tier": "horse_only"
    }
  },
  {
    id: "continuity/hp_chopping/c_crops_corn_to_culturaldelights_corn_kernels",
    json: {
      "type": "horsepowered:chopping",
      "ingredient": {
        "tag": "c:crops/corn"
      },
      "result": {
        "id": "culturaldelights:corn_kernels",
        "count": 1
      },
      "time": 1,
      "tier": "horse_only"
    }
  },
  {
    id: "continuity/hp_chopping/culturaldelights_avocado_to_culturaldelights_cut_avocado",
    json: {
      "type": "horsepowered:chopping",
      "ingredient": {
        "item": "culturaldelights:avocado"
      },
      "result": {
        "id": "culturaldelights:cut_avocado",
        "count": 2
      },
      "time": 1,
      "tier": "horse_only"
    }
  },
  {
    id: "continuity/hp_chopping/culturaldelights_cucumber_to_culturaldelights_cut_cucumber",
    json: {
      "type": "horsepowered:chopping",
      "ingredient": {
        "item": "culturaldelights:cucumber"
      },
      "result": {
        "id": "culturaldelights:cut_cucumber",
        "count": 2
      },
      "time": 1,
      "tier": "horse_only"
    }
  },
  {
    id: "continuity/hp_chopping/culturaldelights_eggplant_to_culturaldelights_cut_eggplant",
    json: {
      "type": "horsepowered:chopping",
      "ingredient": {
        "item": "culturaldelights:eggplant"
      },
      "result": {
        "id": "culturaldelights:cut_eggplant",
        "count": 2
      },
      "time": 1,
      "tier": "horse_only"
    }
  },
  {
    id: "continuity/hp_chopping/culturaldelights_pickle_to_culturaldelights_cut_pickle",
    json: {
      "type": "horsepowered:chopping",
      "ingredient": {
        "item": "culturaldelights:pickle"
      },
      "result": {
        "id": "culturaldelights:cut_pickle",
        "count": 2
      },
      "time": 1,
      "tier": "horse_only"
    }
  },
  {
    id: "continuity/hp_chopping/culturaldelights_midori_roll_to_culturaldelights_midori_roll_slice",
    json: {
      "type": "horsepowered:chopping",
      "ingredient": {
        "item": "culturaldelights:midori_roll"
      },
      "result": {
        "id": "culturaldelights:midori_roll_slice",
        "count": 3
      },
      "time": 1,
      "tier": "horse_only"
    }
  },
  {
    id: "continuity/hp_chopping/culturaldelights_squid_to_culturaldelights_raw_calamari",
    json: {
      "type": "horsepowered:chopping",
      "ingredient": {
        "item": "culturaldelights:squid"
      },
      "result": {
        "id": "culturaldelights:raw_calamari",
        "count": 2
      },
      "time": 1,
      "tier": "horse_only"
    }
  },
  {
    id: "continuity/hp_chopping/culturaldelights_glow_squid_to_culturaldelights_raw_calamari",
    json: {
      "type": "horsepowered:chopping",
      "ingredient": {
        "item": "culturaldelights:glow_squid"
      },
      "result": {
        "id": "culturaldelights:raw_calamari",
        "count": 2
      },
      "time": 1,
      "tier": "horse_only"
    }
  },
  {
    id: "continuity/hp_chopping/culturaldelights_rustic_loaf_to_culturaldelights_rustic_loaf_slice",
    json: {
      "type": "horsepowered:chopping",
      "ingredient": {
        "item": "culturaldelights:rustic_loaf"
      },
      "result": {
        "id": "culturaldelights:rustic_loaf_slice",
        "count": 4
      },
      "time": 1,
      "tier": "horse_only"
    }
  },
  {
    id: "continuity/hp_chopping/culturaldelights_tortilla_to_culturaldelights_tortilla_chips",
    json: {
      "type": "horsepowered:chopping",
      "ingredient": {
        "item": "culturaldelights:tortilla"
      },
      "result": {
        "id": "culturaldelights:tortilla_chips",
        "count": 3
      },
      "time": 1,
      "tier": "horse_only"
    }
  },
  {
    id: "continuity/hp_chopping/culturaldelights_wild_beans_to_culturaldelights_beans",
    json: {
      "type": "horsepowered:chopping",
      "ingredient": {
        "item": "culturaldelights:wild_beans"
      },
      "result": {
        "id": "culturaldelights:beans",
        "count": 1
      },
      "time": 1,
      "tier": "horse_only"
    }
  },
  {
    id: "continuity/hp_chopping/culturaldelights_wild_corn_to_culturaldelights_corn_kernels",
    json: {
      "type": "horsepowered:chopping",
      "ingredient": {
        "item": "culturaldelights:wild_corn"
      },
      "result": {
        "id": "culturaldelights:corn_kernels",
        "count": 1
      },
      "time": 1,
      "tier": "horse_only"
    }
  },
  {
    id: "continuity/hp_chopping/culturaldelights_wild_cucumbers_to_culturaldelights_cucumber",
    json: {
      "type": "horsepowered:chopping",
      "ingredient": {
        "item": "culturaldelights:wild_cucumbers"
      },
      "result": {
        "id": "culturaldelights:cucumber",
        "count": 1
      },
      "time": 1,
      "tier": "horse_only"
    }
  },
  {
    id: "continuity/hp_chopping/culturaldelights_wild_eggplants_to_culturaldelights_white_eggplant",
    json: {
      "type": "horsepowered:chopping",
      "ingredient": {
        "item": "culturaldelights:wild_eggplants"
      },
      "result": {
        "id": "culturaldelights:white_eggplant",
        "count": 1
      },
      "time": 1,
      "tier": "horse_only"
    }
  }
]

  CUSTOM_RECIPES.forEach(r => {
    e.custom(r.json).id('decursio_companion:' + r.id)
  })
})
