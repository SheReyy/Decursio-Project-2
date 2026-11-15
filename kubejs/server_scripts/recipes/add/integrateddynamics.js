ServerEvents.recipes(e => {
    let recipes = [
        { id: 'integrateddynamics_menril_planks_from_integrateddynamics_menril_logs', ingredient: { tag: 'integrateddynamics:menril_logs' }, result: 'integrateddynamics:menril_planks' }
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
})

ServerEvents.recipes(e => {
    let slabs = [
        { id: 'integrateddynamics_menril_slab_from_integrateddynamics_menril_planks', plank: 'integrateddynamics:menril_planks', slab: 'integrateddynamics:menril_slab' }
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
