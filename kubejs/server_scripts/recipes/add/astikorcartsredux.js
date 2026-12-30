// ============================================================================
// astikorcartsredux — Recipes (Ported from KubeJS Studio)
// ============================================================================

ServerEvents.recipes(e => {
    const SHAPED_RECIPES = [
        {
            id: 'shaped/wheel',
            output: 'astikorcartsredux:wheel',
            pattern: ['#A#', 'ABA', '#A#'],
            key: { '#': '#minecraft:planks', A: 'minecraft:stick', B: '#c:gears/wood' }
        },
        {
            id: 'shaped/cherry_seed_drill',
            output: 'astikorcartsredux:cherry_seed_drill',
            pattern: ['#A#', '#B#', 'C#C'],
            key: {
                '#': 'minecraft:cherry_planks',
                A: 'minecraft:chest',
                B: 'horsepowered:wooden_hopper',
                C: 'astikorcartsredux:wheel'
            }
        },
        {
            id: 'shaped/oak_reaper',
            output: 'astikorcartsredux:oak_reaper',
            pattern: [' #A', '#BB', 'CDD'],
            key: {
                '#': 'minecraft:stick',
                A: 'minecraft:oak_slab',
                B: 'minecraft:oak_planks',
                C: '#c:plates/copper',
                D: 'astikorcartsredux:wheel'
            }
        },
        {
            id: 'shaped/spruce_reaper',
            output: 'astikorcartsredux:spruce_reaper',
            pattern: [' #A', '#BB', 'CDD'],
            key: {
                '#': 'minecraft:stick',
                A: 'minecraft:spruce_slab',
                B: 'minecraft:spruce_planks',
                C: '#c:plates/copper',
                D: 'astikorcartsredux:wheel'
            }
        },
        {
            id: 'shaped/birch_reaper',
            output: 'astikorcartsredux:birch_reaper',
            pattern: [' #A', '#BB', 'CDD'],
            key: {
                '#': 'minecraft:stick',
                A: 'minecraft:birch_slab',
                B: 'minecraft:birch_planks',
                C: '#c:plates/copper',
                D: 'astikorcartsredux:wheel'
            }
        },
        {
            id: 'shaped/acacia_reaper',
            output: 'astikorcartsredux:acacia_reaper',
            pattern: [' #A', '#BB', 'CDD'],
            key: {
                '#': 'minecraft:stick',
                A: 'minecraft:acacia_slab',
                B: 'minecraft:acacia_planks',
                C: '#c:plates/copper',
                D: 'astikorcartsredux:wheel'
            }
        },
        {
            id: 'shaped/cherry_reaper',
            output: 'astikorcartsredux:cherry_reaper',
            pattern: [' #A', '#BB', 'CDD'],
            key: {
                '#': 'minecraft:stick',
                A: 'minecraft:cherry_slab',
                B: 'minecraft:cherry_planks',
                C: '#c:plates/copper',
                D: 'astikorcartsredux:wheel'
            }
        },
        {
            id: 'shaped/jungle_reaper',
            output: 'astikorcartsredux:jungle_reaper',
            pattern: [' #A', '#BB', 'CDD'],
            key: {
                '#': 'minecraft:stick',
                A: 'minecraft:jungle_slab',
                B: 'minecraft:jungle_planks',
                C: '#c:plates/copper',
                D: 'astikorcartsredux:wheel'
            }
        },
        {
            id: 'shaped/dark_oak_reaper',
            output: 'astikorcartsredux:dark_oak_reaper',
            pattern: [' #A', '#BB', 'CDD'],
            key: {
                '#': 'minecraft:stick',
                A: 'minecraft:dark_oak_slab',
                B: 'minecraft:dark_oak_planks',
                C: '#c:plates/copper',
                D: 'astikorcartsredux:wheel'
            }
        },
        {
            id: 'shaped/crimson_reaper',
            output: 'astikorcartsredux:crimson_reaper',
            pattern: [' #A', '#BB', 'CDD'],
            key: {
                '#': 'minecraft:stick',
                A: 'minecraft:crimson_slab',
                B: 'minecraft:crimson_planks',
                C: '#c:plates/copper',
                D: 'astikorcartsredux:wheel'
            }
        },
        {
            id: 'shaped/warped_reaper',
            output: 'astikorcartsredux:warped_reaper',
            pattern: [' #A', '#BB', 'CDD'],
            key: {
                '#': 'minecraft:stick',
                A: 'minecraft:warped_slab',
                B: 'minecraft:warped_planks',
                C: '#c:plates/copper',
                D: 'astikorcartsredux:wheel'
            }
        },
        {
            id: 'shaped/mangrove_reaper',
            output: 'astikorcartsredux:mangrove_reaper',
            pattern: [' #A', '#BB', 'CDD'],
            key: {
                '#': 'minecraft:stick',
                A: 'minecraft:mangrove_slab',
                B: 'minecraft:mangrove_planks',
                C: '#c:plates/copper',
                D: 'astikorcartsredux:wheel'
            }
        },
        {
            id: 'shaped/bamboo_reaper',
            output: 'astikorcartsredux:bamboo_reaper',
            pattern: [' #A', '#BB', 'CDD'],
            key: {
                '#': 'minecraft:stick',
                A: 'minecraft:bamboo_slab',
                B: 'minecraft:bamboo_planks',
                C: '#c:plates/copper',
                D: 'astikorcartsredux:wheel'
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
