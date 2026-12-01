ServerEvents.recipes(e => {
    let recipes = [
        { id: 'goety_chorus_planks_from_goety_chorus_logs', ingredient: { tag: 'goety:chorus_logs' }, result: 'goety:chorus_planks' },
        { id: 'goety_corrupt_chorus_planks_from_goety_corrupt_chorus_logs', ingredient: { tag: 'goety:corrupt_chorus_logs' }, result: 'goety:corrupt_chorus_planks' },
        { id: 'goety_haunted_planks_from_goety_haunted_logs', ingredient: { tag: 'goety:haunted_logs' }, result: 'goety:haunted_planks' },
        { id: 'goety_pine_planks_from_goety_pine_logs', ingredient: { tag: 'goety:pine_logs' }, result: 'goety:pine_planks' },
        { id: 'goety_rotten_planks_from_goety_rotten_logs', ingredient: { tag: 'goety:rotten_logs' }, result: 'goety:rotten_planks' },
        { id: 'goety_steep_planks_from_goety_steep_wood', ingredient: { item: 'goety:steep_wood' }, result: 'goety:steep_planks' },
        { id: 'goety_windswept_planks_from_goety_windswept_logs', ingredient: { tag: 'goety:windswept_logs' }, result: 'goety:windswept_planks' },
        { id: 'goety_windswept_planks_from_goety_marsh_logs', ingredient: { tag: 'goety:marsh_logs' }, result: 'goety:marsh_planks' }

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
        { id: 'goety_chorus_slab_from_goety_chorus_planks', plank: 'goety:chorus_planks', slab: 'goety:chorus_slab' },
        { id: 'goety_compacted_pine_slab_from_goety_compacted_pine_planks', plank: 'goety:compacted_pine_planks', slab: 'goety:compacted_pine_slab' },
        { id: 'goety_compacted_windswept_slab_from_goety_compacted_windswept_planks', plank: 'goety:compacted_windswept_planks', slab: 'goety:compacted_windswept_slab' },
        { id: 'goety_corrupt_chorus_slab_from_goety_corrupt_chorus_planks', plank: 'goety:corrupt_chorus_planks', slab: 'goety:corrupt_chorus_slab' },
        { id: 'goety_haunted_slab_from_goety_haunted_planks', plank: 'goety:haunted_planks', slab: 'goety:haunted_slab' },
        { id: 'goety_pine_slab_from_goety_pine_planks', plank: 'goety:pine_planks', slab: 'goety:pine_slab' },
        { id: 'goety_rotten_slab_from_goety_rotten_planks', plank: 'goety:rotten_planks', slab: 'goety:rotten_slab' },
        { id: 'goety_sky_wood_slab_from_goety_sky_wood_planks', plank: 'goety:sky_wood_planks', slab: 'goety:sky_wood_slab' },
        { id: 'goety_steep_slab_from_goety_steep_planks', plank: 'goety:steep_planks', slab: 'goety:steep_slab' },
        { id: 'goety_windswept_slab_from_goety_windswept_planks', plank: 'goety:windswept_planks', slab: 'goety:windswept_slab' },
        { id: 'goety_windswept_slab_from_goety_marsh_planks', plank: 'goety:marsh_planks', slab: 'goety:marsh_slab' },
        { id: 'goety_weathered_oak_slab_from_planks', plank: 'goety:weathered_oak_planks', slab: 'goety:weathered_oak_slab' },
        { id: 'goety_weathered_dark_oak_slab_from_planks', plank: 'goety:weathered_dark_oak_planks', slab: 'goety:weathered_dark_oak_slab' }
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
