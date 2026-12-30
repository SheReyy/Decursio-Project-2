// ============================================================================
// draconicarmorrewrite — Recipes (Ported from KubeJS Studio)
// ============================================================================

ServerEvents.recipes(e => {
    const CUSTOM_RECIPES = [
      {
        id: 'draconicevolution_fusion_crafting/draconic_helmet',
        json: {
          type: 'draconicevolution:fusion_crafting',
          catalyst: { item: 'draconicarmorrewrite:wyvern_helmet' },
          ingredients: [
            { consume: true, ingredient: { tag: 'c:ingots/draconium_awakened' } },
            { consume: true, ingredient: { tag: 'c:ingots/draconium_awakened' } },
            { consume: true, ingredient: { tag: 'c:ingots/draconium_awakened' } },
            { consume: true, ingredient: { tag: 'c:ingots/draconium_awakened' } },
            { consume: true, ingredient: { tag: 'c:ingots/draconium_awakened' } },
            { consume: true, ingredient: { tag: 'c:ingots/draconium_awakened' } },
            {
              consume: true,
              ingredient: { item: 'draconicevolution:draconic_energy_core' }
            },
            {
              consume: true,
              ingredient: { item: 'draconicevolution:awakened_core' }
            }
          ],
          result: { count: 1, id: 'draconicarmorrewrite:draconic_helmet' },
          techLevel: 'draconic',
          totalEnergy: 32000000
        }
      },
      {
        id: 'draconicevolution_fusion_crafting/draconic_chestplate',
        json: {
          type: 'draconicevolution:fusion_crafting',
          catalyst: { item: 'draconicarmorrewrite:wyvern_chestplate' },
          ingredients: [
            { consume: true, ingredient: { tag: 'c:ingots/draconium_awakened' } },
            { consume: true, ingredient: { tag: 'c:ingots/draconium_awakened' } },
            { consume: true, ingredient: { tag: 'c:ingots/draconium_awakened' } },
            { consume: true, ingredient: { tag: 'c:ingots/draconium_awakened' } },
            { consume: true, ingredient: { tag: 'c:ingots/draconium_awakened' } },
            { consume: true, ingredient: { tag: 'c:ingots/draconium_awakened' } },
            {
              consume: true,
              ingredient: { item: 'draconicevolution:draconic_energy_core' }
            },
            {
              consume: true,
              ingredient: { item: 'draconicevolution:awakened_core' }
            }
          ],
          result: { count: 1, id: 'draconicarmorrewrite:draconic_chestplate' },
          techLevel: 'draconic',
          totalEnergy: 32000000
        }
      },
      {
        id: 'draconicevolution_fusion_crafting/draconic_leggings',
        json: {
          type: 'draconicevolution:fusion_crafting',
          catalyst: { item: 'draconicarmorrewrite:wyvern_leggings' },
          ingredients: [
            { consume: true, ingredient: { tag: 'c:ingots/draconium_awakened' } },
            { consume: true, ingredient: { tag: 'c:ingots/draconium_awakened' } },
            { consume: true, ingredient: { tag: 'c:ingots/draconium_awakened' } },
            { consume: true, ingredient: { tag: 'c:ingots/draconium_awakened' } },
            { consume: true, ingredient: { tag: 'c:ingots/draconium_awakened' } },
            { consume: true, ingredient: { tag: 'c:ingots/draconium_awakened' } },
            {
              consume: true,
              ingredient: { item: 'draconicevolution:draconic_energy_core' }
            },
            {
              consume: true,
              ingredient: { item: 'draconicevolution:awakened_core' }
            }
          ],
          result: { count: 1, id: 'draconicarmorrewrite:draconic_leggings' },
          techLevel: 'draconic',
          totalEnergy: 32000000
        }
      },
      {
        id: 'draconicevolution_fusion_crafting/draconic_boots',
        json: {
          type: 'draconicevolution:fusion_crafting',
          catalyst: { item: 'draconicarmorrewrite:wyvern_boots' },
          ingredients: [
            { consume: true, ingredient: { tag: 'c:ingots/draconium_awakened' } },
            { consume: true, ingredient: { tag: 'c:ingots/draconium_awakened' } },
            { consume: true, ingredient: { tag: 'c:ingots/draconium_awakened' } },
            { consume: true, ingredient: { tag: 'c:ingots/draconium_awakened' } },
            { consume: true, ingredient: { tag: 'c:ingots/draconium_awakened' } },
            { consume: true, ingredient: { tag: 'c:ingots/draconium_awakened' } },
            {
              consume: true,
              ingredient: { item: 'draconicevolution:draconic_energy_core' }
            },
            {
              consume: true,
              ingredient: { item: 'draconicevolution:awakened_core' }
            }
          ],
          result: { count: 1, id: 'draconicarmorrewrite:draconic_boots' },
          techLevel: 'draconic',
          totalEnergy: 32000000
        }
      },
      {
        id: 'draconicevolution_fusion_crafting/chaotic_helmet',
        json: {
          type: 'draconicevolution:fusion_crafting',
          catalyst: { item: 'draconicarmorrewrite:draconic_helmet' },
          ingredients: [
            { consume: true, ingredient: { tag: 'c:ingots/draconium_awakened' } },
            { consume: true, ingredient: { tag: 'c:ingots/draconium_awakened' } },
            { consume: true, ingredient: { tag: 'c:ingots/draconium_awakened' } },
            { consume: true, ingredient: { tag: 'c:ingots/draconium_awakened' } },
            { consume: true, ingredient: { tag: 'c:ingots/draconium_awakened' } },
            { consume: true, ingredient: { tag: 'c:ingots/draconium_awakened' } },
            {
              consume: true,
              ingredient: { item: 'draconicevolution:chaotic_energy_core' }
            },
            {
              consume: true,
              ingredient: { item: 'draconicevolution:chaotic_core' }
            }
          ],
          result: { count: 1, id: 'draconicarmorrewrite:chaotic_helmet' },
          techLevel: 'draconic',
          totalEnergy: 32000000
        }
      },
      {
        id: 'draconicevolution_fusion_crafting/chaotic_chestplate',
        json: {
          type: 'draconicevolution:fusion_crafting',
          catalyst: { item: 'draconicarmorrewrite:draconic_chestplate' },
          ingredients: [
            { consume: true, ingredient: { tag: 'c:ingots/draconium_awakened' } },
            { consume: true, ingredient: { tag: 'c:ingots/draconium_awakened' } },
            { consume: true, ingredient: { tag: 'c:ingots/draconium_awakened' } },
            { consume: true, ingredient: { tag: 'c:ingots/draconium_awakened' } },
            { consume: true, ingredient: { tag: 'c:ingots/draconium_awakened' } },
            { consume: true, ingredient: { tag: 'c:ingots/draconium_awakened' } },
            {
              consume: true,
              ingredient: { item: 'draconicevolution:chaotic_energy_core' }
            },
            {
              consume: true,
              ingredient: { item: 'draconicevolution:chaotic_core' }
            }
          ],
          result: { count: 1, id: 'draconicarmorrewrite:chaotic_chestplate' },
          techLevel: 'draconic',
          totalEnergy: 32000000
        }
      },
      {
        id: 'draconicevolution_fusion_crafting/chaotic_leggings',
        json: {
          type: 'draconicevolution:fusion_crafting',
          catalyst: { item: 'draconicarmorrewrite:draconic_leggings' },
          ingredients: [
            { consume: true, ingredient: { tag: 'c:ingots/draconium_awakened' } },
            { consume: true, ingredient: { tag: 'c:ingots/draconium_awakened' } },
            { consume: true, ingredient: { tag: 'c:ingots/draconium_awakened' } },
            { consume: true, ingredient: { tag: 'c:ingots/draconium_awakened' } },
            { consume: true, ingredient: { tag: 'c:ingots/draconium_awakened' } },
            { consume: true, ingredient: { tag: 'c:ingots/draconium_awakened' } },
            {
              consume: true,
              ingredient: { item: 'draconicevolution:chaotic_energy_core' }
            },
            {
              consume: true,
              ingredient: { item: 'draconicevolution:chaotic_core' }
            }
          ],
          result: { count: 1, id: 'draconicarmorrewrite:chaotic_leggings' },
          techLevel: 'draconic',
          totalEnergy: 32000000
        }
      },
      {
        id: 'draconicevolution_fusion_crafting/chaotic_boots',
        json: {
          type: 'draconicevolution:fusion_crafting',
          catalyst: { item: 'draconicarmorrewrite:draconic_boots' },
          ingredients: [
            { consume: true, ingredient: { tag: 'c:ingots/draconium_awakened' } },
            { consume: true, ingredient: { tag: 'c:ingots/draconium_awakened' } },
            { consume: true, ingredient: { tag: 'c:ingots/draconium_awakened' } },
            { consume: true, ingredient: { tag: 'c:ingots/draconium_awakened' } },
            { consume: true, ingredient: { tag: 'c:ingots/draconium_awakened' } },
            { consume: true, ingredient: { tag: 'c:ingots/draconium_awakened' } },
            {
              consume: true,
              ingredient: { item: 'draconicevolution:chaotic_energy_core' }
            },
            {
              consume: true,
              ingredient: { item: 'draconicevolution:chaotic_core' }
            }
          ],
          result: { count: 1, id: 'draconicarmorrewrite:chaotic_boots' },
          techLevel: 'draconic',
          totalEnergy: 32000000
        }
      },
      {
        id: 'draconicevolution_fusion_crafting/wyvern_helmet',
        json: {
          type: 'draconicevolution:fusion_crafting',
          catalyst: { item: 'thaumaturge:void_helm' },
          ingredients: [
            { consume: true, ingredient: { tag: 'c:ingots/draconium' } },
            { consume: true, ingredient: { tag: 'c:ingots/draconium' } },
            { consume: true, ingredient: { tag: 'c:ingots/draconium' } },
            { consume: true, ingredient: { tag: 'c:ingots/draconium' } },
            { consume: true, ingredient: { tag: 'c:ingots/draconium' } },
            { consume: true, ingredient: { tag: 'c:ingots/draconium' } },
            {
              consume: true,
              ingredient: { item: 'draconicevolution:wyvern_energy_core' }
            },
            { consume: true, ingredient: { item: 'draconicevolution:wyvern_core' } }
          ],
          result: { count: 1, id: 'draconicarmorrewrite:wyvern_helmet' },
          techLevel: 'wyvern',
          totalEnergy: 16000000
        }
      },
      {
        id: 'draconicevolution_fusion_crafting/wyvern_chestplate',
        json: {
          type: 'draconicevolution:fusion_crafting',
          catalyst: { item: 'thaumaturge:void_chest' },
          ingredients: [
            { consume: true, ingredient: { tag: 'c:ingots/draconium' } },
            { consume: true, ingredient: { tag: 'c:ingots/draconium' } },
            { consume: true, ingredient: { tag: 'c:ingots/draconium' } },
            { consume: true, ingredient: { tag: 'c:ingots/draconium' } },
            { consume: true, ingredient: { tag: 'c:ingots/draconium' } },
            { consume: true, ingredient: { tag: 'c:ingots/draconium' } },
            {
              consume: true,
              ingredient: { item: 'draconicevolution:wyvern_energy_core' }
            },
            { consume: true, ingredient: { item: 'draconicevolution:wyvern_core' } }
          ],
          result: { count: 1, id: 'draconicarmorrewrite:wyvern_chestplate' },
          techLevel: 'wyvern',
          totalEnergy: 16000000
        }
      },
      {
        id: 'draconicevolution_fusion_crafting/wyvern_leggings',
        json: {
          type: 'draconicevolution:fusion_crafting',
          catalyst: { item: 'thaumaturge:void_legs' },
          ingredients: [
            { consume: true, ingredient: { tag: 'c:ingots/draconium' } },
            { consume: true, ingredient: { tag: 'c:ingots/draconium' } },
            { consume: true, ingredient: { tag: 'c:ingots/draconium' } },
            { consume: true, ingredient: { tag: 'c:ingots/draconium' } },
            { consume: true, ingredient: { tag: 'c:ingots/draconium' } },
            { consume: true, ingredient: { tag: 'c:ingots/draconium' } },
            {
              consume: true,
              ingredient: { item: 'draconicevolution:wyvern_energy_core' }
            },
            { consume: true, ingredient: { item: 'draconicevolution:wyvern_core' } }
          ],
          result: { count: 1, id: 'draconicarmorrewrite:wyvern_leggings' },
          techLevel: 'wyvern',
          totalEnergy: 16000000
        }
      },
      {
        id: 'draconicevolution_fusion_crafting/wyvern_boots',
        json: {
          type: 'draconicevolution:fusion_crafting',
          catalyst: { item: 'thaumaturge:void_boots' },
          ingredients: [
            { consume: true, ingredient: { tag: 'c:ingots/draconium' } },
            { consume: true, ingredient: { tag: 'c:ingots/draconium' } },
            { consume: true, ingredient: { tag: 'c:ingots/draconium' } },
            { consume: true, ingredient: { tag: 'c:ingots/draconium' } },
            { consume: true, ingredient: { tag: 'c:ingots/draconium' } },
            { consume: true, ingredient: { tag: 'c:ingots/draconium' } },
            {
              consume: true,
              ingredient: { item: 'draconicevolution:wyvern_energy_core' }
            },
            { consume: true, ingredient: { item: 'draconicevolution:wyvern_core' } }
          ],
          result: { count: 1, id: 'draconicarmorrewrite:wyvern_boots' },
          techLevel: 'wyvern',
          totalEnergy: 16000000
        }
      }
    ]

  CUSTOM_RECIPES.forEach(r => {
    e.custom(r.json).id(`decursio_companion:${r.id}`)
  })
})
