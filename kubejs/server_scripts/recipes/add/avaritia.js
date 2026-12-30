// ============================================================================
// avaritia — Recipes (Ported from KubeJS Studio)
// ============================================================================

ServerEvents.recipes(e => {
    const SHAPED_RECIPES = [
        {
            id: 'shaped/infinity_helmet',
            output: 'avaritia:infinity_helmet',
            pattern: ['#A#', '# #'],
            key: { '#': 'avaritia:infinity_ingot', A: 'avaritia:enhancement_core' }
        },
        {
            id: 'shaped/infinity_chestplate',
            output: 'avaritia:infinity_chestplate',
            pattern: ['# #', '#A#', '###'],
            key: { '#': 'avaritia:infinity_ingot', A: 'avaritia:enhancement_core' }
        },
        {
            id: 'shaped/infinity_pants',
            output: 'avaritia:infinity_pants',
            pattern: ['#A#', '# #', '# #'],
            key: { '#': 'avaritia:infinity_ingot', A: 'avaritia:enhancement_core' }
        },
        {
            id: 'shaped/infinity_boots',
            output: 'avaritia:infinity_boots',
            pattern: [' # ', 'A A', 'A A'],
            key: { '#': 'avaritia:enhancement_core', A: 'avaritia:infinity_ingot' }
        },
        {
            id: 'shaped/extreme_smithing_table',
            output: 'avaritia:extreme_smithing_table',
            pattern: ['###', 'ABA', 'CCC'],
            key: {
                '#': 'avaritia:neutron_ingot',
                A: 'avaritia:infinity_catalyst',
                B: 'minecraft:smithing_table',
                C: 'avaritia:diamond_lattice'
            }
        },
        {
            id: 'shaped/tesseract',
            output: 'avaritia:tesseract',
            pattern: ['###', '#A#', '###'],
            key: { '#': 'avaritia:neutron_ingot', A: 'oritech:black_hole_block' }
        },
        {
            id: 'shaped/neutron_collector',
            output: 'avaritia:neutron_collector',
            pattern: ['###', '#A#', '###'],
            key: {
                '#': 'oritech:prometheum_ingot',
                A: 'oritech:particle_collector_block'
            }
        },
        {
            id: 'shaped/upgrade_smithing_template',
            output: 'avaritia:upgrade_smithing_template',
            pattern: ['###', '#A#', '###'],
            key: { '#': 'avaritia:neutron_ingot', A: 'avaritia:infinity_ingot' }
        }
    ]

    const CUSTOM_RECIPES = [
        {
            id: 'extendedae_crystal_assembler/diamond_lattice',
            json: {
                type: 'extendedae:crystal_assembler',
                input_items: [
                    { amount: 16, ingredient: { item: 'oritech:carbon_fibre_strands' } },
                    { amount: 16, ingredient: { tag: 'c:dusts/diamond' } }
                ],
                output: { count: 1, id: 'avaritia:diamond_lattice' }
            }
        },
        {
            id: 'draconicevolution_fusion_crafting/infinity',
            json: {
                type: 'draconicevolution:fusion_crafting',
                catalyst: {
                    type: 'draconicevolution:stack',
                    count: 4,
                    items: 'draconicevolution:awakened_draconium_block'
                },
                ingredients: [
                    {
                        consume: true,
                        ingredient: { item: 'draconicevolution:chaotic_core' }
                    },
                    {
                        consume: true,
                        ingredient: { item: 'draconicevolution:chaotic_core' }
                    },
                    { consume: true, ingredient: { item: 'avaritia:infinity_catalyst' } },
                    { consume: true, ingredient: { item: 'avaritia:infinity_catalyst' } },
                    {
                        consume: true,
                        ingredient: { item: 'draconicevolution:chaotic_core' }
                    },
                    {
                        consume: true,
                        ingredient: { item: 'draconicevolution:chaotic_core' }
                    }
                ],
                result: { count: 4, id: 'avaritia:infinity' },
                techLevel: 'draconic',
                totalEnergy: 1000000
            }
        },
        {
            id: 'extendedae_crystal_assembler/enhancement_core',
            json: {
                type: 'extendedae:crystal_assembler',
                input_items: [
                    { amount: 4, ingredient: { item: 'draconicevolution:chaotic_core' } },
                    { amount: 1, ingredient: { item: 'minecraft:nether_star' } },
                    { amount: 4, ingredient: { tag: 'c:ingots/infinity' } },
                    { amount: 2, ingredient: { item: 'oritech:super_ai_chip' } },
                    { amount: 4, ingredient: { item: 'ae2:annihilation_core' } },
                    { amount: 4, ingredient: { item: 'ae2:formation_core' } },
                    { amount: 8, ingredient: { tag: 'c:circuits/ultimate' } }
                ],
                output: { count: 1, id: 'avaritia:enhancement_core' }
            }
        },
        {
            id: 'avaritia_extreme_smithing/infinity_elytra',
            json: {
                type: 'avaritia:extreme_smithing',
                result: { count: 1, id: 'avaritia:infinity_elytra' },
                template: { item: 'avaritia:upgrade_smithing_template' },
                base: { item: 'minecraft:elytra' },
                addition: [
                    { item: 'avaritia:infinity_ingot' },
                    { item: 'avaritia:enhancement_core' },
                    { item: 'avaritia:neutron' }
                ]
            }
        },
        {
            id: 'avaritia_extreme_smithing/infinity_bow',
            json: {
                type: 'avaritia:extreme_smithing',
                result: { count: 1, id: 'avaritia:infinity_bow' },
                template: { item: 'avaritia:upgrade_smithing_template' },
                base: { item: 'minecraft:bow' },
                addition: [
                    { item: 'avaritia:infinity_ingot' },
                    { item: 'avaritia:enhancement_core' },
                    { item: 'avaritia:neutron' }
                ]
            }
        },
        {
            id: 'avaritia_extreme_smithing/infinity_clock',
            json: {
                type: 'avaritia:extreme_smithing',
                result: { count: 1, id: 'avaritia:infinity_clock' },
                template: { item: 'avaritia:upgrade_smithing_template' },
                base: { item: 'minecraft:clock' },
                addition: [
                    { item: 'minecraft:enchanted_golden_apple' },
                    { item: 'avaritia:enhancement_core' },
                    { item: 'tiab:time_in_a_bottle' }
                ]
            }
        },
        {
            id: 'avaritia_extreme_smithing/neutron_wolf_armor',
            json: {
                type: 'avaritia:extreme_smithing',
                result: { count: 1, id: 'avaritia:neutron_wolf_armor' },
                template: { item: 'avaritia:upgrade_smithing_template' },
                base: { item: 'minecraft:wolf_armor' },
                addition: [
                    { item: 'farmersdelight:dog_food' },
                    { item: 'avaritia:enhancement_core' },
                    { item: 'minecraft:bone_block' }
                ]
            }
        },
        {
            id: 'avaritia_extreme_smithing/neutron_horse_armor',
            json: {
                type: 'avaritia:extreme_smithing',
                result: { count: 1, id: 'avaritia:neutron_horse_armor' },
                template: { item: 'avaritia:upgrade_smithing_template' },
                base: { item: 'minecraft:diamond_horse_armor' },
                addition: [
                    { item: 'farmersdelight:horse_feed' },
                    { item: 'avaritia:enhancement_core' },
                    { item: 'minecraft:hay_block' }
                ]
            }
        },
        {
            id: 'avaritia_extreme_smithing/infinity_sword',
            json: {
                type: 'avaritia:extreme_smithing',
                result: { count: 1, id: 'avaritia:infinity_sword' },
                template: { item: 'avaritia:upgrade_smithing_template' },
                base: { item: 'minecraft:wooden_sword' },
                addition: [
                    { item: 'avaritia:infinity_ingot' },
                    { item: 'avaritia:enhancement_core' },
                    { item: 'avaritia:neutron' }
                ]
            }
        },
        {
            id: 'avaritia_extreme_smithing/infinity_pickaxe',
            json: {
                type: 'avaritia:extreme_smithing',
                result: { count: 1, id: 'avaritia:infinity_pickaxe' },
                template: { item: 'avaritia:upgrade_smithing_template' },
                base: { item: 'minecraft:wooden_pickaxe' },
                addition: [
                    { item: 'avaritia:infinity_ingot' },
                    { item: 'avaritia:enhancement_core' },
                    { item: 'avaritia:neutron' }
                ]
            }
        },
        {
            id: 'avaritia_extreme_smithing/infinity_axe',
            json: {
                type: 'avaritia:extreme_smithing',
                result: { count: 1, id: 'avaritia:infinity_axe' },
                template: { item: 'avaritia:upgrade_smithing_template' },
                base: { item: 'minecraft:wooden_axe' },
                addition: [
                    { item: 'avaritia:infinity_ingot' },
                    { item: 'avaritia:enhancement_core' },
                    { item: 'avaritia:neutron' }
                ]
            }
        },
        {
            id: 'avaritia_extreme_smithing/infinity_shovel',
            json: {
                type: 'avaritia:extreme_smithing',
                result: { count: 1, id: 'avaritia:infinity_shovel' },
                template: { item: 'avaritia:upgrade_smithing_template' },
                base: { item: 'minecraft:wooden_shovel' },
                addition: [
                    { item: 'avaritia:infinity_ingot' },
                    { item: 'avaritia:enhancement_core' },
                    { item: 'avaritia:neutron' }
                ]
            }
        },
        {
            id: 'avaritia_extreme_smithing/infinity_hoe',
            json: {
                type: 'avaritia:extreme_smithing',
                result: { count: 1, id: 'avaritia:infinity_hoe' },
                template: { item: 'avaritia:upgrade_smithing_template' },
                base: { item: 'minecraft:wooden_hoe' },
                addition: [
                    { item: 'avaritia:infinity_ingot' },
                    { item: 'avaritia:enhancement_core' },
                    { item: 'avaritia:neutron' }
                ]
            }
        },
        {
            id: 'avaritia_extreme_smithing/infinity_crossbow',
            json: {
                type: 'avaritia:extreme_smithing',
                result: { count: 1, id: 'avaritia:infinity_crossbow' },
                template: { item: 'avaritia:upgrade_smithing_template' },
                base: { item: 'minecraft:crossbow' },
                addition: [
                    { item: 'avaritia:infinity_ingot' },
                    { item: 'avaritia:enhancement_core' },
                    { item: 'avaritia:neutron' }
                ]
            }
        },
        {
            id: 'avaritia_extreme_smithing/infinity_shield',
            json: {
                type: 'avaritia:extreme_smithing',
                result: { count: 1, id: 'avaritia:infinity_shield' },
                template: { item: 'avaritia:upgrade_smithing_template' },
                base: { item: 'minecraft:shield' },
                addition: [
                    { item: 'avaritia:infinity_ingot' },
                    { item: 'avaritia:enhancement_core' },
                    { item: 'avaritia:neutron' }
                ]
            }
        },
        {
            id: 'avaritia_extreme_smithing/infinity_trident',
            json: {
                type: 'avaritia:extreme_smithing',
                result: { count: 1, id: 'avaritia:infinity_trident' },
                template: { item: 'avaritia:upgrade_smithing_template' },
                base: { item: 'minecraft:trident' },
                addition: [
                    { item: 'avaritia:infinity_ingot' },
                    { item: 'avaritia:enhancement_core' },
                    { item: 'avaritia:neutron' }
                ]
            }
        },
        {
            id: 'avaritia_extreme_smithing/infinity_mace',
            json: {
                type: 'avaritia:extreme_smithing',
                result: { count: 1, id: 'avaritia:infinity_mace' },
                template: { item: 'avaritia:upgrade_smithing_template' },
                base: { item: 'minecraft:mace' },
                addition: [
                    { item: 'avaritia:infinity_ingot' },
                    { item: 'avaritia:enhancement_core' },
                    { item: 'avaritia:neutron' }
                ]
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
