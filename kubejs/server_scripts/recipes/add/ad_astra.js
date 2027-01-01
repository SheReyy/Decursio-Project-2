// ============================================================================
// ad_astra — Recipes (Ported from KubeJS Studio)
// ============================================================================

ServerEvents.recipes(e => {
    const SHAPED_RECIPES = [
        {
            id: 'shaped/nasa_workbench',
            output: 'ad_astra:nasa_workbench',
            pattern: ['ABA', 'CDC', 'EFE'],
            key: {
                A: 'immersiveengineering:toolupgrade_shield_magnet',
                B: 'immersiveengineering:component_steel',
                C: 'immersiveengineering:toolupgrade_skyhook_slope',
                D: 'mekanism:steel_casing',
                E: '#c:ingots/osmiridium',
                F: 'mekanism:formulaic_assemblicator'
            }
        },
        {
            id: 'shaped/gravity_normalizer',
            output: 'ad_astra:gravity_normalizer',
            pattern: ['ABA', 'CDC', 'EEE'],
            key: {
                A: 'mekanism:energy_tablet',
                B: '#c:storage_blocks/diamond',
                C: '#ad_astra:desh_plates',
                D: 'mekanism:steel_casing',
                E: '#c:plates/steel'
            }
        },
        {
            id: 'shaped/oxygen_distributor',
            output: 'ad_astra:oxygen_distributor',
            pattern: ['ABA', 'CDC', 'AEA'],
            key: {
                A: '#ad_astra:desh_plates',
                B: 'ad_astra:large_gas_tank',
                C: 'ad_astra:fan',
                D: 'mekanism:steel_casing',
                E: 'mekanism:electrolytic_core'
            }
        },
        {
            id: 'shaped/space_helmet',
            output: 'ad_astra:space_helmet',
            pattern: ['AAA', 'ABA'],
            key: {
                A: 'mekanism:hdpe_sheet',
                B: 'immersiveengineering:reinforced_window'
            }
        },
        {
            id: 'shaped/space_suit',
            output: 'ad_astra:space_suit',
            pattern: ['A A', 'BCB', 'AAA'],
            key: {
                A: 'mekanism:hdpe_sheet',
                B: 'ad_astra:gas_tank',
                C: 'ad_astra:oxygen_gear'
            }
        },
        {
            id: 'shaped/space_pants',
            output: 'ad_astra:space_pants',
            pattern: ['AAA', 'B B', 'B B'],
            key: { A: '#ad_astra:steel_plates', B: 'mekanism:hdpe_sheet' }
        },
        {
            id: 'shaped/space_boots',
            output: 'ad_astra:space_boots',
            pattern: ['A A', 'B B'],
            key: { A: '#ad_astra:steel_plates', B: '#c:plates/lead' }
        },
        {
            id: 'shaped/netherite_space_helmet',
            output: 'ad_astra:netherite_space_helmet',
            pattern: ['AAA', 'ABA'],
            key: { A: '#ad_astra:ostrum_plates', B: 'ae2:quartz_vibrant_glass' }
        },
        {
            id: 'shaped/netherite_space_suit',
            output: 'ad_astra:netherite_space_suit',
            pattern: ['A A', 'BCB', 'AAA'],
            key: {
                A: '#ad_astra:ostrum_plates',
                B: 'ad_astra:large_gas_tank',
                C: 'ad_astra:oxygen_gear'
            }
        },
        {
            id: 'shaped/netherite_space_pants',
            output: 'ad_astra:netherite_space_pants',
            pattern: ['AAA', 'B B', 'A A'],
            key: { A: '#ad_astra:ostrum_plates', B: '#ad_astra:desh_plates' }
        },
        {
            id: 'shaped/netherite_space_boots',
            output: 'ad_astra:netherite_space_boots',
            pattern: ['A A', 'B B'],
            key: { A: '#ad_astra:desh_plates', B: '#ad_astra:ostrum_plates' }
        },
        {
            id: 'shaped/jet_suit_helmet',
            output: 'ad_astra:jet_suit_helmet',
            pattern: ['AAA', 'ABA'],
            key: { A: '#ad_astra:calorite_plates', B: 'minecraft:tinted_glass' }
        },
        {
            id: 'shaped/jet_suit',
            output: 'ad_astra:jet_suit',
            pattern: ['A A', 'BCB', 'ADA'],
            key: {
                A: '#ad_astra:calorite_plates',
                B: 'ad_astra:calorite_tank',
                C: 'ad_astra:oxygen_gear',
                D: 'ad_astra:calorite_engine'
            }
        },
        {
            id: 'shaped/jet_suit_pants',
            output: 'ad_astra:jet_suit_pants',
            pattern: ['AAA', 'B B', 'A A'],
            key: { A: '#ad_astra:calorite_plates', B: '#c:plates/ostrum' }
        },
        {
            id: 'shaped/jet_suit_boots',
            output: 'ad_astra:jet_suit_boots',
            pattern: ['A A', 'B B'],
            key: { A: '#ad_astra:calorite_plates', B: '#c:plates/ostrum' }
        },
        {
            id: 'shaped/calorite_engine',
            output: 'ad_astra:calorite_engine',
            pattern: ['AAA', 'ABA', 'CCC'],
            key: {
                A: '#ad_astra:calorite_plates',
                B: 'ad_astra:ostrum_engine',
                C: 'oritech:ion_thruster'
            }
        },
        {
            id: 'shaped/ostrum_engine',
            output: 'ad_astra:ostrum_engine',
            pattern: ['AAA', 'ABA', 'CCC'],
            key: {
                A: '#ad_astra:ostrum_plates',
                B: 'ad_astra:desh_engine',
                C: 'ad_astra:fan'
            }
        },
        {
            id: 'shaped/desh_engine',
            output: 'ad_astra:desh_engine',
            pattern: ['AAA', 'ABA', 'CCC'],
            key: {
                A: '#ad_astra:desh_plates',
                B: 'ad_astra:steel_engine',
                C: 'ad_astra:fan'
            }
        },
        {
            id: 'shaped/gas_tank',
            output: 'ad_astra:gas_tank',
            pattern: [' AB', 'ACA', 'AA '],
            key: {
                A: '#ad_astra:iron_plates',
                B: 'immersiveengineering:pipe_valve',
                C: 'oritech:motor'
            }
        },
        {
            id: 'shaped/large_gas_tank',
            output: 'ad_astra:large_gas_tank',
            pattern: [' A ', 'BCB', 'BCB'],
            key: {
                A: 'immersiveengineering:pipe_valve',
                B: '#ad_astra:steel_plates',
                C: 'ad_astra:gas_tank'
            }
        },
        {
            id: 'shaped/moon_stone_bricks',
            output: Item.of('ad_astra:moon_stone_bricks', 10),
            pattern: ['ABA', 'BAB', 'ABA'],
            key: { A: 'ad_astra:moon_stone', B: 'firstworks:mortar' }
        },
        {
            id: 'shaped/mars_stone_bricks',
            output: Item.of('ad_astra:mars_stone_bricks', 10),
            pattern: ['ABA', 'BAB', 'ABA'],
            key: { A: 'ad_astra:mars_stone', B: 'firstworks:mortar' }
        },
        {
            id: 'shaped/venus_sandstone_bricks',
            output: Item.of('ad_astra:venus_sandstone_bricks', 10),
            pattern: ['ABA', 'BAB', 'ABA'],
            key: { A: 'ad_astra:venus_sandstone', B: 'firstworks:mortar' }
        },
        {
            id: 'shaped/venus_stone_bricks',
            output: Item.of('ad_astra:venus_stone_bricks', 10),
            pattern: ['ABA', 'BAB', 'ABA'],
            key: { A: 'ad_astra:venus_stone', B: 'firstworks:mortar' }
        },
        {
            id: 'shaped/mercury_stone_bricks',
            output: Item.of('ad_astra:mercury_stone_bricks', 10),
            pattern: ['ABA', 'BAB', 'ABA'],
            key: { A: 'ad_astra:mercury_stone', B: 'firstworks:mortar' }
        },
        {
            id: 'shaped/glacio_stone_bricks',
            output: Item.of('ad_astra:glacio_stone_bricks', 10),
            pattern: ['ABA', 'BAB', 'ABA'],
            key: { A: 'ad_astra:glacio_stone', B: 'firstworks:mortar' }
        },
        {
            id: 'shaped/permafrost_bricks',
            output: Item.of('ad_astra:permafrost_bricks', 10),
            pattern: ['ABA', 'BAB', 'ABA'],
            key: { A: 'ad_astra:permafrost', B: 'firstworks:mortar' }
        }
    ]

    const CUSTOM_RECIPES = [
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


ServerEvents.recipes(e => {
    let slabs = [
        {
            id: 'ad_astra_aeronos_slab_from_ad_astra_aeronos_planks',
            plank: 'ad_astra:aeronos_planks',
            slab: 'ad_astra:aeronos_slab'
        },
        {
            id: 'ad_astra_glacian_slab_from_ad_astra_glacian_planks',
            plank: 'ad_astra:glacian_planks',
            slab: 'ad_astra:glacian_slab'
        },
        {
            id: 'ad_astra_strophar_slab_from_ad_astra_strophar_planks',
            plank: 'ad_astra:strophar_planks',
            slab: 'ad_astra:strophar_slab'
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
