ServerEvents.recipes(e => {
    let recipes = [
        { id: 'twilightforest_canopy_planks_from_twilightforest_canopy_logs', ingredient: { tag: 'twilightforest:canopy_logs' }, result: 'twilightforest:canopy_planks' },
        { id: 'twilightforest_dark_planks_from_twilightforest_darkwood_logs', ingredient: { tag: 'twilightforest:darkwood_logs' }, result: 'twilightforest:dark_planks' },
        { id: 'twilightforest_mangrove_planks_from_twilightforest_mangrove_logs', ingredient: { tag: 'twilightforest:mangrove_logs' }, result: 'twilightforest:mangrove_planks' },
        { id: 'twilightforest_mining_planks_from_twilightforest_mining_logs', ingredient: { tag: 'twilightforest:mining_logs' }, result: 'twilightforest:mining_planks' },
        { id: 'twilightforest_sorting_planks_from_twilightforest_sortwood_logs', ingredient: { tag: 'twilightforest:sortwood_logs' }, result: 'twilightforest:sorting_planks' },
        { id: 'twilightforest_time_planks_from_twilightforest_timewood_logs', ingredient: { tag: 'twilightforest:timewood_logs' }, result: 'twilightforest:time_planks' },
        { id: 'twilightforest_transformation_planks_from_twilightforest_transwood_logs', ingredient: { tag: 'twilightforest:transwood_logs' }, result: 'twilightforest:transformation_planks' },
        { id: 'twilightforest_twilight_oak_planks_from_twilightforest_twilight_oak_logs', ingredient: { tag: 'twilightforest:twilight_oak_logs' }, result: 'twilightforest:twilight_oak_planks' }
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
        { id: 'twilightforest_canopy_slab_from_twilightforest_canopy_planks', plank: 'twilightforest:canopy_planks', slab: 'twilightforest:canopy_slab' },
        { id: 'twilightforest_dark_slab_from_twilightforest_dark_planks', plank: 'twilightforest:dark_planks', slab: 'twilightforest:dark_slab' },
        { id: 'twilightforest_mangrove_slab_from_twilightforest_mangrove_planks', plank: 'twilightforest:mangrove_planks', slab: 'twilightforest:mangrove_slab' },
        { id: 'twilightforest_mining_slab_from_twilightforest_mining_planks', plank: 'twilightforest:mining_planks', slab: 'twilightforest:mining_slab' },
        { id: 'twilightforest_sorting_slab_from_twilightforest_sorting_planks', plank: 'twilightforest:sorting_planks', slab: 'twilightforest:sorting_slab' },
        { id: 'twilightforest_time_slab_from_twilightforest_time_planks', plank: 'twilightforest:time_planks', slab: 'twilightforest:time_slab' },
        { id: 'twilightforest_transformation_slab_from_twilightforest_transformation_planks', plank: 'twilightforest:transformation_planks', slab: 'twilightforest:transformation_slab' },
        { id: 'twilightforest_twilight_oak_slab_from_twilightforest_twilight_oak_planks', plank: 'twilightforest:twilight_oak_planks', slab: 'twilightforest:twilight_oak_slab' }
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
