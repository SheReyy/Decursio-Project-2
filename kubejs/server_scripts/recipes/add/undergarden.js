ServerEvents.recipes(e => {
    let recipes = [
        { id: 'undergarden_ancient_root_planks_from_undergarden_ancient_root', ingredient: { item: 'undergarden:ancient_root' }, result: 'undergarden:ancient_root_planks' },
        { id: 'undergarden_grongle_planks_from_undergarden_grongle_logs', ingredient: { tag: 'undergarden:grongle_logs' }, result: 'undergarden:grongle_planks' },
        { id: 'undergarden_smogstem_planks_from_undergarden_smogstem_logs', ingredient: { tag: 'undergarden:smogstem_logs' }, result: 'undergarden:smogstem_planks' },
        { id: 'undergarden_wigglewood_planks_from_undergarden_wigglewood_logs', ingredient: { tag: 'undergarden:wigglewood_logs' }, result: 'undergarden:wigglewood_planks' }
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
        { id: 'undergarden_ancient_root_slab_from_undergarden_ancient_root_planks', plank: 'undergarden:ancient_root_planks', slab: 'undergarden:ancient_root_slab' },
        { id: 'undergarden_grongle_slab_from_undergarden_grongle_planks', plank: 'undergarden:grongle_planks', slab: 'undergarden:grongle_slab' },
        { id: 'undergarden_smogstem_slab_from_undergarden_smogstem_planks', plank: 'undergarden:smogstem_planks', slab: 'undergarden:smogstem_slab' },
        { id: 'undergarden_wigglewood_slab_from_undergarden_wigglewood_planks', plank: 'undergarden:wigglewood_planks', slab: 'undergarden:wigglewood_slab' }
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
