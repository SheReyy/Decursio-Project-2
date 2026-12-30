// ============================================================================
// ae2 — Recipes (Ported from KubeJS Studio)
// ============================================================================

ServerEvents.recipes(e => {
    const SHAPED_RECIPES = [
        {
            id: 'shaped/inscriber',
            output: 'ae2:inscriber',
            pattern: ['#A#', 'B #', '#A#'],
            key: {
                '#': '#c:ingots/black_steel',
                A: 'minecraft:piston',
                B: 'ae2:fluix_crystal'
            }
        },
        {
            id: 'shaped/charger',
            output: 'ae2:charger',
            pattern: ['#A#', '#  ', '#A#'],
            key: { '#': '#c:ingots/black_steel', A: '#c:ingots/copper' }
        },
        {
            id: 'shaped/quantum_ring',
            output: 'ae2:quantum_ring',
            pattern: ['#A#', 'BCD', '#A#'],
            key: {
                '#': '#c:ingots/black_steel',
                A: 'ae2:logic_processor',
                B: 'ae2:engineering_processor',
                C: 'ae2:energy_cell',
                D: '#ae2:smart_dense_cable'
            }
        },
        {
            id: 'shaped/spatial_io_port',
            output: 'ae2:spatial_io_port',
            pattern: ['###', 'ABA', 'CDC'],
            key: {
                '#': '#c:glass_blocks/cheap',
                A: 'ae2:fluix_glass_cable',
                B: 'ae2:io_port',
                C: '#c:ingots/black_steel',
                D: 'ae2:engineering_processor'
            }
        },
        {
            id: 'shaped/controller',
            output: 'ae2:controller',
            pattern: ['#A#', 'ABA', '#A#'],
            key: {
                '#': '#c:ingots/black_steel',
                A: 'ae2:fluix_crystal',
                B: 'ae2:engineering_processor'
            }
        },
        {
            id: 'shaped/drive',
            output: 'ae2:drive',
            pattern: ['#A#', 'B B', '#A#'],
            key: {
                '#': '#c:ingots/black_steel',
                A: 'ae2:engineering_processor',
                B: 'ae2:fluix_glass_cable'
            }
        },
        {
            id: 'shaped/chest',
            output: 'ae2:chest',
            pattern: ['#A#', 'B B', 'CDC'],
            key: {
                '#': '#c:glass_blocks/cheap',
                A: 'ae2:terminal',
                B: 'ae2:fluix_glass_cable',
                C: '#c:ingots/black_steel',
                D: '#c:ingots/copper'
            }
        },
        {
            id: 'shaped/cell_workbench',
            output: 'ae2:cell_workbench',
            pattern: ['#A#', 'BCB', 'BBB'],
            key: {
                '#': '#minecraft:wool',
                A: 'ae2:calculation_processor',
                B: '#c:ingots/black_steel',
                C: '#c:chests/wooden'
            }
        },
        {
            id: 'shaped/energy_acceptor',
            output: 'ae2:energy_acceptor',
            pattern: ['#A#', 'ABA', '#A#'],
            key: {
                '#': '#c:ingots/black_steel',
                A: 'ae2:quartz_glass',
                B: '#c:ingots/copper'
            }
        },
        {
            id: 'shaped/growth_accelerator',
            output: 'ae2:growth_accelerator',
            pattern: ['#A#', 'BCB', '#A#'],
            key: {
                '#': '#c:ingots/black_steel',
                A: 'ae2:fluix_glass_cable',
                B: 'ae2:quartz_glass',
                C: 'ae2:fluix_block'
            }
        },
        {
            id: 'shaped/crafting_unit',
            output: 'ae2:crafting_unit',
            pattern: ['#A#', 'BCB', '#A#'],
            key: {
                '#': '#c:ingots/black_steel',
                A: 'ae2:calculation_processor',
                B: 'ae2:fluix_glass_cable',
                C: 'ae2:logic_processor'
            }
        },
        {
            id: 'shaped/interface',
            output: 'ae2:interface',
            pattern: ['#A#', 'B C', '#A#'],
            key: {
                '#': '#c:ingots/black_steel',
                A: '#c:glass_blocks/cheap',
                B: 'ae2:annihilation_core',
                C: 'ae2:formation_core'
            }
        },
        {
            id: 'shaped/pattern_provider',
            output: 'ae2:pattern_provider',
            pattern: ['#A#', 'B C', '#A#'],
            key: {
                '#': '#c:ingots/black_steel',
                A: 'minecraft:crafting_table',
                B: 'ae2:annihilation_core',
                C: 'ae2:formation_core'
            }
        },
        {
            id: 'shaped/molecular_assembler',
            output: 'ae2:molecular_assembler',
            pattern: ['#A#', 'BCD', '#A#'],
            key: {
                '#': '#c:ingots/black_steel',
                A: 'ae2:quartz_glass',
                B: 'ae2:annihilation_core',
                C: 'minecraft:crafting_table',
                D: 'ae2:formation_core'
            }
        },
        {
            id: 'shaped/spatial_anchor',
            output: 'ae2:spatial_anchor',
            pattern: ['###', 'ABA', 'CDC'],
            key: {
                '#': 'ae2:spatial_pylon',
                A: 'ae2:fluix_glass_cable',
                B: 'ae2:spatial_cell_component_128',
                C: '#c:ingots/black_steel',
                D: 'ae2:engineering_processor'
            }
        },
        {
            id: 'shaped/condenser',
            output: 'ae2:condenser',
            pattern: ['#A#', 'ABA', '#A#'],
            key: {
                '#': 'ae2:fluix_block',
                A: 'ae2:quartz_glass',
                B: 'techreborn:matter_fabricator'
            }
        },
        {
            id: 'shaped/wireless_access_point',
            output: 'ae2:wireless_access_point',
            pattern: [' # ', 'ABA', 'ACA'],
            key: {
                '#': 'ae2:wireless_receiver',
                A: '#c:ingots/black_steel',
                B: 'ae2:calculation_processor',
                C: 'ae2:fluix_glass_cable'
            }
        },
        {
            id: 'shaped/quartz_bricks_2',
            output: Item.of('ae2:quartz_bricks', 10),
            pattern: ['#A#', 'A#A', '#A#'],
            key: { '#': 'ae2:cut_quartz_block', A: 'firstworks:mortar' }
        },
        {
            id: 'shaped/sky_stone_brick',
            output: Item.of('ae2:sky_stone_brick', 10),
            pattern: ['#A#', 'A#A', '#A#'],
            key: { '#': 'ae2:smooth_sky_stone_block', A: 'firstworks:mortar' }
        }
    ]

    const CUSTOM_RECIPES = [
        {
            id: 'techreborn_chemical_reactor/certus_quartz_crystal',
            json: {
                type: 'techreborn:chemical_reactor',
                ingredients: [
                    { count: 1, tag: 'c:dusts/certus_quartz' },
                    { tag: 'c:dusts/salt' }
                ],
                outputs: [{ count: 1, id: 'ae2:certus_quartz_crystal' }],
                power: 50,
                time: 1200
            }
        },
        {
            id: 'techreborn_grinder/sky_dust',
            json: {
                type: 'techreborn:grinder',
                ingredients: [{ item: 'ae2:sky_stone_block' }],
                outputs: [{ count: 1, id: 'ae2:sky_dust' }],
                power: 5,
                time: 200
            }
        },
        {
            id: 'techreborn_industrial_grinder/sky_dust',
            json: {
                type: 'techreborn:industrial_grinder',
                fluid: { amount: { value: 500 }, fluid: 'minecraft:water' },
                ingredients: [{ item: 'ae2:sky_stone_block' }],
                outputs: [{ count: 1, id: 'ae2:sky_dust' }],
                power: 128,
                time: 100
            }
        },
        {
            id: 'oritech_pulverizer/ender_dust',
            json: {
                type: 'oritech:pulverizer',
                ingredients: [{ tag: 'c:ender_pearls' }],
                results: [{ count: 3, id: 'ae2:ender_dust' }],
                time: 100
            }
        },
        {
            id: 'oritech_grinder/ender_dust',
            json: {
                type: 'oritech:grinder',
                ingredients: [{ tag: 'c:ender_pearls' }],
                results: [{ count: 4, id: 'ae2:ender_dust' }],
                time: 40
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
