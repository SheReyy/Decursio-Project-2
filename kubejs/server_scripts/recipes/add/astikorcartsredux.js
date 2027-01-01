// ============================================================================
// astikorcartsredux — Recipes (Ported from KubeJS Studio)
// ============================================================================

ServerEvents.recipes(e => {
    const SHAPED_RECIPES = [
        {
            id: 'shaped/wheel',
            output: 'astikorcartsredux:wheel',
            pattern: ['ABA', 'BCB', 'ABA'],
            key: { A: '#minecraft:planks', B: 'minecraft:stick', C: '#c:gears/wood' }
        },
        {
            id: 'shaped/cherry_seed_drill',
            output: 'astikorcartsredux:cherry_seed_drill',
            pattern: ['ABA', 'ACA', 'DAD'],
            key: {
                A: 'minecraft:cherry_planks',
                B: 'minecraft:chest',
                C: 'horsepowered:wooden_hopper',
                D: 'astikorcartsredux:wheel'
            }
        },
        {
            id: 'shaped/oak_reaper',
            output: 'astikorcartsredux:oak_reaper',
            pattern: [' AB', 'ACC', 'DEE'],
            key: {
                A: 'minecraft:stick',
                B: 'minecraft:oak_slab',
                C: 'minecraft:oak_planks',
                D: '#c:plates/copper',
                E: 'astikorcartsredux:wheel'
            }
        },
        {
            id: 'shaped/spruce_reaper',
            output: 'astikorcartsredux:spruce_reaper',
            pattern: [' AB', 'ACC', 'DEE'],
            key: {
                A: 'minecraft:stick',
                B: 'minecraft:spruce_slab',
                C: 'minecraft:spruce_planks',
                D: '#c:plates/copper',
                E: 'astikorcartsredux:wheel'
            }
        },
        {
            id: 'shaped/birch_reaper',
            output: 'astikorcartsredux:birch_reaper',
            pattern: [' AB', 'ACC', 'DEE'],
            key: {
                A: 'minecraft:stick',
                B: 'minecraft:birch_slab',
                C: 'minecraft:birch_planks',
                D: '#c:plates/copper',
                E: 'astikorcartsredux:wheel'
            }
        },
        {
            id: 'shaped/acacia_reaper',
            output: 'astikorcartsredux:acacia_reaper',
            pattern: [' AB', 'ACC', 'DEE'],
            key: {
                A: 'minecraft:stick',
                B: 'minecraft:acacia_slab',
                C: 'minecraft:acacia_planks',
                D: '#c:plates/copper',
                E: 'astikorcartsredux:wheel'
            }
        },
        {
            id: 'shaped/cherry_reaper',
            output: 'astikorcartsredux:cherry_reaper',
            pattern: [' AB', 'ACC', 'DEE'],
            key: {
                A: 'minecraft:stick',
                B: 'minecraft:cherry_slab',
                C: 'minecraft:cherry_planks',
                D: '#c:plates/copper',
                E: 'astikorcartsredux:wheel'
            }
        },
        {
            id: 'shaped/jungle_reaper',
            output: 'astikorcartsredux:jungle_reaper',
            pattern: [' AB', 'ACC', 'DEE'],
            key: {
                A: 'minecraft:stick',
                B: 'minecraft:jungle_slab',
                C: 'minecraft:jungle_planks',
                D: '#c:plates/copper',
                E: 'astikorcartsredux:wheel'
            }
        },
        {
            id: 'shaped/dark_oak_reaper',
            output: 'astikorcartsredux:dark_oak_reaper',
            pattern: [' AB', 'ACC', 'DEE'],
            key: {
                A: 'minecraft:stick',
                B: 'minecraft:dark_oak_slab',
                C: 'minecraft:dark_oak_planks',
                D: '#c:plates/copper',
                E: 'astikorcartsredux:wheel'
            }
        },
        {
            id: 'shaped/crimson_reaper',
            output: 'astikorcartsredux:crimson_reaper',
            pattern: [' AB', 'ACC', 'DEE'],
            key: {
                A: 'minecraft:stick',
                B: 'minecraft:crimson_slab',
                C: 'minecraft:crimson_planks',
                D: '#c:plates/copper',
                E: 'astikorcartsredux:wheel'
            }
        },
        {
            id: 'shaped/warped_reaper',
            output: 'astikorcartsredux:warped_reaper',
            pattern: [' AB', 'ACC', 'DEE'],
            key: {
                A: 'minecraft:stick',
                B: 'minecraft:warped_slab',
                C: 'minecraft:warped_planks',
                D: '#c:plates/copper',
                E: 'astikorcartsredux:wheel'
            }
        },
        {
            id: 'shaped/mangrove_reaper',
            output: 'astikorcartsredux:mangrove_reaper',
            pattern: [' AB', 'ACC', 'DEE'],
            key: {
                A: 'minecraft:stick',
                B: 'minecraft:mangrove_slab',
                C: 'minecraft:mangrove_planks',
                D: '#c:plates/copper',
                E: 'astikorcartsredux:wheel'
            }
        },
        {
            id: 'shaped/bamboo_reaper',
            output: 'astikorcartsredux:bamboo_reaper',
            pattern: [' AB', 'ACC', 'DEE'],
            key: {
                A: 'minecraft:stick',
                B: 'minecraft:bamboo_slab',
                C: 'minecraft:bamboo_planks',
                D: '#c:plates/copper',
                E: 'astikorcartsredux:wheel'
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
})
