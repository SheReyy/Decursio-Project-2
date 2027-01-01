// ============================================================================
// ae2 — Recipes (Ported from KubeJS Studio)
// ============================================================================

ServerEvents.recipes(e => {
    const SHAPED_RECIPES = [
        {
            id: 'shaped/inscriber',
            output: 'ae2:inscriber',
            pattern: ['ABA', 'C A', 'ABA'],
            key: {
                A: '#c:ingots/black_steel',
                B: 'minecraft:piston',
                C: 'ae2:fluix_crystal'
            }
        },
        {
            id: 'shaped/charger',
            output: 'ae2:charger',
            pattern: ['ABA', 'A  ', 'ABA'],
            key: { A: '#c:ingots/black_steel', B: '#c:ingots/copper' }
        },
        {
            id: 'shaped/quantum_ring',
            output: 'ae2:quantum_ring',
            pattern: ['ABA', 'CDE', 'ABA'],
            key: {
                A: '#c:ingots/black_steel',
                B: 'ae2:logic_processor',
                C: 'ae2:engineering_processor',
                D: 'ae2:energy_cell',
                E: '#ae2:smart_dense_cable'
            }
        },
        {
            id: 'shaped/spatial_io_port',
            output: 'ae2:spatial_io_port',
            pattern: ['AAA', 'BCB', 'DED'],
            key: {
                A: '#c:glass_blocks/cheap',
                B: 'ae2:fluix_glass_cable',
                C: 'ae2:io_port',
                D: '#c:ingots/black_steel',
                E: 'ae2:engineering_processor'
            }
        },
        {
            id: 'shaped/controller',
            output: 'ae2:controller',
            pattern: ['ABA', 'BCB', 'ABA'],
            key: {
                A: '#c:ingots/black_steel',
                B: 'ae2:fluix_crystal',
                C: 'ae2:engineering_processor'
            }
        },
        {
            id: 'shaped/drive',
            output: 'ae2:drive',
            pattern: ['ABA', 'C C', 'ABA'],
            key: {
                A: '#c:ingots/black_steel',
                B: 'ae2:engineering_processor',
                C: 'ae2:fluix_glass_cable'
            }
        },
        {
            id: 'shaped/chest',
            output: 'ae2:chest',
            pattern: ['ABA', 'C C', 'DED'],
            key: {
                A: '#c:glass_blocks/cheap',
                B: 'ae2:terminal',
                C: 'ae2:fluix_glass_cable',
                D: '#c:ingots/black_steel',
                E: '#c:ingots/copper'
            }
        },
        {
            id: 'shaped/cell_workbench',
            output: 'ae2:cell_workbench',
            pattern: ['ABA', 'CDC', 'CCC'],
            key: {
                A: '#minecraft:wool',
                B: 'ae2:calculation_processor',
                C: '#c:ingots/black_steel',
                D: '#c:chests/wooden'
            }
        },
        {
            id: 'shaped/energy_acceptor',
            output: 'ae2:energy_acceptor',
            pattern: ['ABA', 'BCB', 'ABA'],
            key: {
                A: '#c:ingots/black_steel',
                B: 'ae2:quartz_glass',
                C: '#c:ingots/copper'
            }
        },
        {
            id: 'shaped/growth_accelerator',
            output: 'ae2:growth_accelerator',
            pattern: ['ABA', 'CDC', 'ABA'],
            key: {
                A: '#c:ingots/black_steel',
                B: 'ae2:fluix_glass_cable',
                C: 'ae2:quartz_glass',
                D: 'ae2:fluix_block'
            }
        },
        {
            id: 'shaped/crafting_unit',
            output: 'ae2:crafting_unit',
            pattern: ['ABA', 'CDC', 'ABA'],
            key: {
                A: '#c:ingots/black_steel',
                B: 'ae2:calculation_processor',
                C: 'ae2:fluix_glass_cable',
                D: 'ae2:logic_processor'
            }
        },
        {
            id: 'shaped/interface',
            output: 'ae2:interface',
            pattern: ['ABA', 'C D', 'ABA'],
            key: {
                A: '#c:ingots/black_steel',
                B: '#c:glass_blocks/cheap',
                C: 'ae2:annihilation_core',
                D: 'ae2:formation_core'
            }
        },
        {
            id: 'shaped/pattern_provider',
            output: 'ae2:pattern_provider',
            pattern: ['ABA', 'C D', 'ABA'],
            key: {
                A: '#c:ingots/black_steel',
                B: 'minecraft:crafting_table',
                C: 'ae2:annihilation_core',
                D: 'ae2:formation_core'
            }
        },
        {
            id: 'shaped/molecular_assembler',
            output: 'ae2:molecular_assembler',
            pattern: ['ABA', 'CDE', 'ABA'],
            key: {
                A: '#c:ingots/black_steel',
                B: 'ae2:quartz_glass',
                C: 'ae2:annihilation_core',
                D: 'minecraft:crafting_table',
                E: 'ae2:formation_core'
            }
        },
        {
            id: 'shaped/spatial_anchor',
            output: 'ae2:spatial_anchor',
            pattern: ['AAA', 'BCB', 'DED'],
            key: {
                A: 'ae2:spatial_pylon',
                B: 'ae2:fluix_glass_cable',
                C: 'ae2:spatial_cell_component_128',
                D: '#c:ingots/black_steel',
                E: 'ae2:engineering_processor'
            }
        },
        {
            id: 'shaped/condenser',
            output: 'ae2:condenser',
            pattern: ['ABA', 'BCB', 'ABA'],
            key: {
                A: 'ae2:fluix_block',
                B: 'ae2:quartz_glass',
                C: 'techreborn:matter_fabricator'
            }
        },
        {
            id: 'shaped/wireless_access_point',
            output: 'ae2:wireless_access_point',
            pattern: [' A ', 'BCB', 'BDB'],
            key: {
                A: 'ae2:wireless_receiver',
                B: '#c:ingots/black_steel',
                C: 'ae2:calculation_processor',
                D: 'ae2:fluix_glass_cable'
            }
        },
        {
            id: 'shaped/quartz_bricks_2',
            output: Item.of('ae2:quartz_bricks', 10),
            pattern: ['ABA', 'BAB', 'ABA'],
            key: { A: 'ae2:cut_quartz_block', B: 'firstworks:mortar' }
        },
        {
            id: 'shaped/sky_stone_brick',
            output: Item.of('ae2:sky_stone_brick', 10),
            pattern: ['ABA', 'BAB', 'ABA'],
            key: { A: 'ae2:smooth_sky_stone_block', B: 'firstworks:mortar' }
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
