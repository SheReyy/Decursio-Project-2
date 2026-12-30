// ============================================================================
// ad_astra — Recipes (Ported from KubeJS Studio)
// ============================================================================

ServerEvents.recipes(e => {
    const SHAPED_RECIPES = [
        {
            id: 'shaped/nasa_workbench',
            output: 'ad_astra:nasa_workbench',
            pattern: ['#A#', 'BCB', 'DED'],
            key: {
                '#': 'immersiveengineering:toolupgrade_shield_magnet',
                A: 'immersiveengineering:component_steel',
                B: 'immersiveengineering:toolupgrade_skyhook_slope',
                C: 'mekanism:steel_casing',
                D: '#c:ingots/osmiridium',
                E: 'mekanism:formulaic_assemblicator'
            }
        },
        {
            id: 'shaped/gravity_normalizer',
            output: 'ad_astra:gravity_normalizer',
            pattern: ['#A#', 'BCB', 'DDD'],
            key: {
                '#': 'mekanism:energy_tablet',
                A: '#c:storage_blocks/diamond',
                B: '#ad_astra:desh_plates',
                C: 'mekanism:steel_casing',
                D: '#c:plates/steel'
            }
        },
        {
            id: 'shaped/oxygen_distributor',
            output: 'ad_astra:oxygen_distributor',
            pattern: ['#A#', 'BCB', '#D#'],
            key: {
                '#': '#ad_astra:desh_plates',
                A: 'ad_astra:large_gas_tank',
                B: 'ad_astra:fan',
                C: 'mekanism:steel_casing',
                D: 'mekanism:electrolytic_core'
            }
        },
        {
            id: 'shaped/space_helmet',
            output: 'ad_astra:space_helmet',
            pattern: ['###', '#A#'],
            key: {
                '#': 'mekanism:hdpe_sheet',
                A: 'immersiveengineering:reinforced_window'
            }
        },
        {
            id: 'shaped/space_suit',
            output: 'ad_astra:space_suit',
            pattern: ['# #', 'ABA', '###'],
            key: {
                '#': 'mekanism:hdpe_sheet',
                A: 'ad_astra:gas_tank',
                B: 'ad_astra:oxygen_gear'
            }
        },
        {
            id: 'shaped/space_pants',
            output: 'ad_astra:space_pants',
            pattern: ['###', 'A A', 'A A'],
            key: { '#': '#ad_astra:steel_plates', A: 'mekanism:hdpe_sheet' }
        },
        {
            id: 'shaped/space_boots',
            output: 'ad_astra:space_boots',
            pattern: ['# #', 'A A'],
            key: { '#': '#ad_astra:steel_plates', A: '#c:plates/lead' }
        },
        {
            id: 'shaped/netherite_space_helmet',
            output: 'ad_astra:netherite_space_helmet',
            pattern: ['###', '#A#'],
            key: { '#': '#ad_astra:ostrum_plates', A: 'ae2:quartz_vibrant_glass' }
        },
        {
            id: 'shaped/netherite_space_suit',
            output: 'ad_astra:netherite_space_suit',
            pattern: ['# #', 'ABA', '###'],
            key: {
                '#': '#ad_astra:ostrum_plates',
                A: 'ad_astra:large_gas_tank',
                B: 'ad_astra:oxygen_gear'
            }
        },
        {
            id: 'shaped/netherite_space_pants',
            output: 'ad_astra:netherite_space_pants',
            pattern: ['###', 'A A', '# #'],
            key: { '#': '#ad_astra:ostrum_plates', A: '#ad_astra:desh_plates' }
        },
        {
            id: 'shaped/netherite_space_boots',
            output: 'ad_astra:netherite_space_boots',
            pattern: ['# #', 'A A'],
            key: { '#': '#ad_astra:desh_plates', A: '#ad_astra:ostrum_plates' }
        },
        {
            id: 'shaped/jet_suit_helmet',
            output: 'ad_astra:jet_suit_helmet',
            pattern: ['###', '#A#'],
            key: { '#': '#ad_astra:calorite_plates', A: 'minecraft:tinted_glass' }
        },
        {
            id: 'shaped/jet_suit',
            output: 'ad_astra:jet_suit',
            pattern: ['# #', 'ABA', '#C#'],
            key: {
                '#': '#ad_astra:calorite_plates',
                A: 'ad_astra:calorite_tank',
                B: 'ad_astra:oxygen_gear',
                C: 'ad_astra:calorite_engine'
            }
        },
        {
            id: 'shaped/jet_suit_pants',
            output: 'ad_astra:jet_suit_pants',
            pattern: ['###', 'A A', '# #'],
            key: { '#': '#ad_astra:calorite_plates', A: '#c:plates/ostrum' }
        },
        {
            id: 'shaped/jet_suit_boots',
            output: 'ad_astra:jet_suit_boots',
            pattern: ['# #', 'A A'],
            key: { '#': '#ad_astra:calorite_plates', A: '#c:plates/ostrum' }
        },
        {
            id: 'shaped/calorite_engine',
            output: 'ad_astra:calorite_engine',
            pattern: ['###', '#A#', 'BBB'],
            key: {
                '#': '#ad_astra:calorite_plates',
                A: 'ad_astra:ostrum_engine',
                B: 'oritech:ion_thruster'
            }
        },
        {
            id: 'shaped/ostrum_engine',
            output: 'ad_astra:ostrum_engine',
            pattern: ['###', '#A#', 'BBB'],
            key: {
                '#': '#ad_astra:ostrum_plates',
                A: 'ad_astra:desh_engine',
                B: 'ad_astra:fan'
            }
        },
        {
            id: 'shaped/desh_engine',
            output: 'ad_astra:desh_engine',
            pattern: ['###', '#A#', 'BBB'],
            key: {
                '#': '#ad_astra:desh_plates',
                A: 'ad_astra:steel_engine',
                B: 'ad_astra:fan'
            }
        },
        {
            id: 'shaped/gas_tank',
            output: 'ad_astra:gas_tank',
            pattern: [' #A', '#B#', '## '],
            key: {
                '#': '#ad_astra:iron_plates',
                A: 'immersiveengineering:pipe_valve',
                B: 'oritech:motor'
            }
        },
        {
            id: 'shaped/large_gas_tank',
            output: 'ad_astra:large_gas_tank',
            pattern: [' # ', 'ABA', 'ABA'],
            key: {
                '#': 'immersiveengineering:pipe_valve',
                A: '#ad_astra:steel_plates',
                B: 'ad_astra:gas_tank'
            }
        },
        {
            id: 'shaped/moon_stone_bricks',
            output: Item.of('ad_astra:moon_stone_bricks', 10),
            pattern: ['#A#', 'A#A', '#A#'],
            key: { '#': 'ad_astra:moon_stone', A: 'firstworks:mortar' }
        },
        {
            id: 'shaped/mars_stone_bricks',
            output: Item.of('ad_astra:mars_stone_bricks', 10),
            pattern: ['#A#', 'A#A', '#A#'],
            key: { '#': 'ad_astra:mars_stone', A: 'firstworks:mortar' }
        },
        {
            id: 'shaped/venus_sandstone_bricks',
            output: Item.of('ad_astra:venus_sandstone_bricks', 10),
            pattern: ['#A#', 'A#A', '#A#'],
            key: { '#': 'ad_astra:venus_sandstone', A: 'firstworks:mortar' }
        },
        {
            id: 'shaped/venus_stone_bricks',
            output: Item.of('ad_astra:venus_stone_bricks', 10),
            pattern: ['#A#', 'A#A', '#A#'],
            key: { '#': 'ad_astra:venus_stone', A: 'firstworks:mortar' }
        },
        {
            id: 'shaped/mercury_stone_bricks',
            output: Item.of('ad_astra:mercury_stone_bricks', 10),
            pattern: ['#A#', 'A#A', '#A#'],
            key: { '#': 'ad_astra:mercury_stone', A: 'firstworks:mortar' }
        },
        {
            id: 'shaped/glacio_stone_bricks',
            output: Item.of('ad_astra:glacio_stone_bricks', 10),
            pattern: ['#A#', 'A#A', '#A#'],
            key: { '#': 'ad_astra:glacio_stone', A: 'firstworks:mortar' }
        },
        {
            id: 'shaped/permafrost_bricks',
            output: Item.of('ad_astra:permafrost_bricks', 10),
            pattern: ['#A#', 'A#A', '#A#'],
            key: { '#': 'ad_astra:permafrost', A: 'firstworks:mortar' }
        }
    ]

    const CUSTOM_RECIPES = [
        {
            id: 'immersiveengineering_sawmill/aeronos_planks',
            json: {
                type: 'immersiveengineering:sawmill',
                energy: 800,
                input: { item: 'ad_astra:aeronos_stem' },
                result: { id: 'ad_astra:aeronos_planks', count: 6 },
                secondaryOutputs: [{ tag: 'c:dusts/wood' }],
                strippingSecondaries: []
            }
        },
        {
            id: 'immersiveengineering_sawmill/strophar_planks',
            json: {
                type: 'immersiveengineering:sawmill',
                energy: 800,
                input: { item: 'ad_astra:strophar_stem' },
                result: { id: 'ad_astra:strophar_planks', count: 6 },
                secondaryOutputs: [{ tag: 'c:dusts/wood' }],
                strippingSecondaries: []
            }
        },
        {
            id: 'immersiveengineering_sawmill/glacian_planks',
            json: {
                type: 'immersiveengineering:sawmill',
                energy: 1600,
                input: { item: 'ad_astra:glacian_log' },
                result: { id: 'ad_astra:glacian_planks', count: 6 },
                secondaryOutputs: [{ tag: 'c:dusts/wood' }],
                stripped: { id: 'ad_astra:stripped_glacian_log' },
                strippingSecondaries: [{ tag: 'c:dusts/wood' }]
            }
        },
        {
            id: 'immersiveengineering_sawmill/glacian_planks_2',
            json: {
                type: 'immersiveengineering:sawmill',
                energy: 800,
                input: { item: 'ad_astra:stripped_glacian_log' },
                result: { id: 'ad_astra:glacian_planks', count: 6 },
                secondaryOutputs: [{ tag: 'c:dusts/wood' }],
                strippingSecondaries: []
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
    let recipes = [
        {
            id: 'ad_astra_aeronos_planks_from_ad_astra_aeronos_caps',
            ingredient: { tag: 'ad_astra:aeronos_caps' },
            result: 'ad_astra:aeronos_planks'
        },
        {
            id: 'ad_astra_glacian_planks_from_ad_astra_glacian_logs',
            ingredient: { tag: 'ad_astra:glacian_logs' },
            result: 'ad_astra:glacian_planks'
        },
        {
            id: 'ad_astra_strophar_planks_from_ad_astra_strophar_caps',
            ingredient: { tag: 'ad_astra:strophar_caps' },
            result: 'ad_astra:strophar_planks'
        }
    ]

    recipes.forEach(recipe => {
        e.custom({
            type: 'ytech:chopping',
            ingredient: recipe.ingredient,
            tool: { tag: 'minecraft:axes' },
            hitCount: 8,
            result: { id: recipe.result, count: 2 }
        }).id('decursio_companion:chopping/' + recipe.id)
    })

    recipes.forEach(recipe => {
        e.remove({ type: 'horsepowered:chopping', output: recipe.result })
    })

    recipes.forEach(recipe => {
        e.custom({
            type: 'horsepowered:chopping',
            ingredient: recipe.ingredient,
            result: { id: recipe.result, count: 2 },
            time: 1,
            tier: 'horse_only'
        }).id('decursio_companion:horsepowered/chopping/' + recipe.id)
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
