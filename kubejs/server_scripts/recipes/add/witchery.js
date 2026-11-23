ServerEvents.recipes(e => {
    let recipes = [
        { id: 'witchery_alder_planks_from_witchery_alder_logs', ingredient: { tag: 'witchery:alder_logs' }, result: 'witchery:alder_planks' },
        { id: 'witchery_hawthorn_planks_from_witchery_hawthorn_logs', ingredient: { tag: 'witchery:hawthorn_logs' }, result: 'witchery:hawthorn_planks' },
        { id: 'witchery_rowan_planks_from_witchery_rowan_logs', ingredient: { tag: 'witchery:rowan_logs' }, result: 'witchery:rowan_planks' }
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
        { id: 'witchery_alder_slab_from_witchery_alder_planks', plank: 'witchery:alder_planks', slab: 'witchery:alder_slab' },
        { id: 'witchery_hawthorn_slab_from_witchery_hawthorn_planks', plank: 'witchery:hawthorn_planks', slab: 'witchery:hawthorn_slab' },
        { id: 'witchery_rowan_slab_from_witchery_rowan_planks', plank: 'witchery:rowan_planks', slab: 'witchery:rowan_slab' }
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
