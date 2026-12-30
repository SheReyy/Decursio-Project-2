// ============================================================================
// omnicomp — Recipes (Ported from KubeJS Studio)
// ============================================================================

ServerEvents.recipes(e => {
    const CUSTOM_RECIPES = [
      {
        id: 'horsepowered_pressing/stone_1x',
        json: {
          type: 'horsepowered:pressing',
          ingredient: { item: 'minecraft:stone' },
          inputCount: 9,
          result: { id: 'omnicomp:stone_1x', count: 1 }
        }
      },
      {
        id: 'horsepowered_pressing/deepslate_1x',
        json: {
          type: 'horsepowered:pressing',
          ingredient: { item: 'minecraft:deepslate' },
          inputCount: 9,
          result: { id: 'omnicomp:deepslate_1x', count: 1 }
        }
      },
      {
        id: 'horsepowered_pressing/cobbled_deepslate_1x',
        json: {
          type: 'horsepowered:pressing',
          ingredient: { item: 'minecraft:cobbled_deepslate' },
          inputCount: 9,
          result: { id: 'omnicomp:cobbled_deepslate_1x', count: 1 }
        }
      },
      {
        id: 'horsepowered_pressing/cobblestone_1x',
        json: {
          type: 'horsepowered:pressing',
          ingredient: { item: 'minecraft:cobblestone' },
          inputCount: 9,
          result: { id: 'omnicomp:cobblestone_1x', count: 1 }
        }
      },
      {
        id: 'horsepowered_pressing/mossy_cobblestone_1x',
        json: {
          type: 'horsepowered:pressing',
          ingredient: { item: 'minecraft:mossy_cobblestone' },
          inputCount: 9,
          result: { id: 'omnicomp:mossy_cobblestone_1x', count: 1 }
        }
      },
      {
        id: 'horsepowered_pressing/andesite_1x',
        json: {
          type: 'horsepowered:pressing',
          ingredient: { item: 'minecraft:andesite' },
          inputCount: 9,
          result: { id: 'omnicomp:andesite_1x', count: 1 }
        }
      },
      {
        id: 'horsepowered_pressing/diorite_1x',
        json: {
          type: 'horsepowered:pressing',
          ingredient: { item: 'minecraft:diorite' },
          inputCount: 9,
          result: { id: 'omnicomp:diorite_1x', count: 1 }
        }
      },
      {
        id: 'horsepowered_pressing/granite_1x',
        json: {
          type: 'horsepowered:pressing',
          ingredient: { item: 'minecraft:granite' },
          inputCount: 9,
          result: { id: 'omnicomp:granite_1x', count: 1 }
        }
      },
      {
        id: 'horsepowered_pressing/calcite_1x',
        json: {
          type: 'horsepowered:pressing',
          ingredient: { item: 'minecraft:calcite' },
          inputCount: 9,
          result: { id: 'omnicomp:calcite_1x', count: 1 }
        }
      },
      {
        id: 'horsepowered_pressing/tuff_1x',
        json: {
          type: 'horsepowered:pressing',
          ingredient: { item: 'minecraft:tuff' },
          inputCount: 9,
          result: { id: 'omnicomp:tuff_1x', count: 1 }
        }
      },
      {
        id: 'horsepowered_pressing/dripstone_block_1x',
        json: {
          type: 'horsepowered:pressing',
          ingredient: { item: 'minecraft:dripstone_block' },
          inputCount: 9,
          result: { id: 'omnicomp:dripstone_block_1x', count: 1 }
        }
      },
      {
        id: 'horsepowered_pressing/dirt_1x',
        json: {
          type: 'horsepowered:pressing',
          ingredient: { item: 'minecraft:dirt' },
          inputCount: 9,
          result: { id: 'omnicomp:dirt_1x', count: 1 }
        }
      },
      {
        id: 'horsepowered_pressing/coarse_dirt_1x',
        json: {
          type: 'horsepowered:pressing',
          ingredient: { item: 'minecraft:coarse_dirt' },
          inputCount: 9,
          result: { id: 'omnicomp:coarse_dirt_1x', count: 1 }
        }
      },
      {
        id: 'horsepowered_pressing/gravel_1x',
        json: {
          type: 'horsepowered:pressing',
          ingredient: { item: 'minecraft:gravel' },
          inputCount: 9,
          result: { id: 'omnicomp:gravel_1x', count: 1 }
        }
      },
      {
        id: 'horsepowered_pressing/sand_1x',
        json: {
          type: 'horsepowered:pressing',
          ingredient: { item: 'minecraft:sand' },
          inputCount: 9,
          result: { id: 'omnicomp:sand_1x', count: 1 }
        }
      },
      {
        id: 'horsepowered_pressing/red_sand_1x',
        json: {
          type: 'horsepowered:pressing',
          ingredient: { item: 'minecraft:red_sand' },
          inputCount: 9,
          result: { id: 'omnicomp:red_sand_1x', count: 1 }
        }
      },
      {
        id: 'horsepowered_pressing/sandstone_1x',
        json: {
          type: 'horsepowered:pressing',
          ingredient: { item: 'minecraft:sandstone' },
          inputCount: 9,
          result: { id: 'omnicomp:sandstone_1x', count: 1 }
        }
      },
      {
        id: 'horsepowered_pressing/red_sandstone_1x',
        json: {
          type: 'horsepowered:pressing',
          ingredient: { item: 'minecraft:red_sandstone' },
          inputCount: 9,
          result: { id: 'omnicomp:red_sandstone_1x', count: 1 }
        }
      },
      {
        id: 'horsepowered_pressing/clay_1x',
        json: {
          type: 'horsepowered:pressing',
          ingredient: { item: 'minecraft:clay' },
          inputCount: 9,
          result: { id: 'omnicomp:clay_1x', count: 1 }
        }
      },
      {
        id: 'horsepowered_pressing/mud_1x',
        json: {
          type: 'horsepowered:pressing',
          ingredient: { item: 'minecraft:mud' },
          inputCount: 9,
          result: { id: 'omnicomp:mud_1x', count: 1 }
        }
      },
      {
        id: 'horsepowered_pressing/obsidian_1x',
        json: {
          type: 'horsepowered:pressing',
          ingredient: { item: 'minecraft:obsidian' },
          inputCount: 9,
          result: { id: 'omnicomp:obsidian_1x', count: 1 }
        }
      },
      {
        id: 'horsepowered_pressing/glowstone_1x',
        json: {
          type: 'horsepowered:pressing',
          ingredient: { item: 'minecraft:glowstone' },
          inputCount: 9,
          result: { id: 'omnicomp:glowstone_1x', count: 1 }
        }
      },
      {
        id: 'horsepowered_pressing/netherrack_1x',
        json: {
          type: 'horsepowered:pressing',
          ingredient: { item: 'minecraft:netherrack' },
          inputCount: 9,
          result: { id: 'omnicomp:netherrack_1x', count: 1 }
        }
      },
      {
        id: 'horsepowered_pressing/soul_sand_1x',
        json: {
          type: 'horsepowered:pressing',
          ingredient: { item: 'minecraft:soul_sand' },
          inputCount: 9,
          result: { id: 'omnicomp:soul_sand_1x', count: 1 }
        }
      },
      {
        id: 'horsepowered_pressing/soul_soil_1x',
        json: {
          type: 'horsepowered:pressing',
          ingredient: { item: 'minecraft:soul_soil' },
          inputCount: 9,
          result: { id: 'omnicomp:soul_soil_1x', count: 1 }
        }
      },
      {
        id: 'horsepowered_pressing/blackstone_1x',
        json: {
          type: 'horsepowered:pressing',
          ingredient: { item: 'minecraft:blackstone' },
          inputCount: 9,
          result: { id: 'omnicomp:blackstone_1x', count: 1 }
        }
      },
      {
        id: 'horsepowered_pressing/basalt_1x',
        json: {
          type: 'horsepowered:pressing',
          ingredient: { item: 'minecraft:basalt' },
          inputCount: 9,
          result: { id: 'omnicomp:basalt_1x', count: 1 }
        }
      },
      {
        id: 'horsepowered_pressing/end_stone_1x',
        json: {
          type: 'horsepowered:pressing',
          ingredient: { item: 'minecraft:end_stone' },
          inputCount: 9,
          result: { id: 'omnicomp:end_stone_1x', count: 1 }
        }
      },
      {
        id: 'horsepowered_pressing/coal_block_1x',
        json: {
          type: 'horsepowered:pressing',
          ingredient: { item: 'minecraft:coal_block' },
          inputCount: 9,
          result: { id: 'omnicomp:coal_block_1x', count: 1 }
        }
      },
      {
        id: 'horsepowered_pressing/copper_block_1x',
        json: {
          type: 'horsepowered:pressing',
          ingredient: { item: 'minecraft:copper_block' },
          inputCount: 9,
          result: { id: 'omnicomp:copper_block_1x', count: 1 }
        }
      },
      {
        id: 'horsepowered_pressing/iron_block_1x',
        json: {
          type: 'horsepowered:pressing',
          ingredient: { item: 'minecraft:iron_block' },
          inputCount: 9,
          result: { id: 'omnicomp:iron_block_1x', count: 1 }
        }
      },
      {
        id: 'horsepowered_pressing/gold_block_1x',
        json: {
          type: 'horsepowered:pressing',
          ingredient: { item: 'minecraft:gold_block' },
          inputCount: 9,
          result: { id: 'omnicomp:gold_block_1x', count: 1 }
        }
      },
      {
        id: 'horsepowered_pressing/redstone_block_1x',
        json: {
          type: 'horsepowered:pressing',
          ingredient: { item: 'minecraft:redstone_block' },
          inputCount: 9,
          result: { id: 'omnicomp:redstone_block_1x', count: 1 }
        }
      },
      {
        id: 'horsepowered_pressing/lapis_lazuli_block_1x',
        json: {
          type: 'horsepowered:pressing',
          ingredient: { item: 'minecraft:lapis_block' },
          inputCount: 9,
          result: { id: 'omnicomp:lapis_lazuli_block_1x', count: 1 }
        }
      },
      {
        id: 'horsepowered_pressing/emerald_block_1x',
        json: {
          type: 'horsepowered:pressing',
          ingredient: { item: 'minecraft:emerald_block' },
          inputCount: 9,
          result: { id: 'omnicomp:emerald_block_1x', count: 1 }
        }
      },
      {
        id: 'horsepowered_pressing/diamond_block_1x',
        json: {
          type: 'horsepowered:pressing',
          ingredient: { item: 'minecraft:diamond_block' },
          inputCount: 9,
          result: { id: 'omnicomp:diamond_block_1x', count: 1 }
        }
      },
      {
        id: 'horsepowered_pressing/netherite_block_1x',
        json: {
          type: 'horsepowered:pressing',
          ingredient: { item: 'minecraft:netherite_block' },
          inputCount: 9,
          result: { id: 'omnicomp:netherite_block_1x', count: 1 }
        }
      },
      {
        id: 'horsepowered_pressing/quartz_block_1x',
        json: {
          type: 'horsepowered:pressing',
          ingredient: { item: 'minecraft:quartz_block' },
          inputCount: 9,
          result: { id: 'omnicomp:quartz_block_1x', count: 1 }
        }
      },
      {
        id: 'horsepowered_pressing/amethyst_block_1x',
        json: {
          type: 'horsepowered:pressing',
          ingredient: { item: 'minecraft:amethyst_block' },
          inputCount: 9,
          result: { id: 'omnicomp:amethyst_block_1x', count: 1 }
        }
      }
    ]

  CUSTOM_RECIPES.forEach(r => {
    e.custom(r.json).id(`decursio_companion:${r.id}`)
  })
})
