ServerEvents.recipes(e => {
    let recipes = [
        { id: 'cataclysm_chorus_planks_from_cataclysm_chorus_stem', ingredient: { item: 'cataclysm:chorus_stem' }, result: 'cataclysm:chorus_planks' }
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
        { id: 'cataclysm_chorus_slab_from_cataclysm_chorus_planks', plank: 'cataclysm:chorus_planks', slab: 'cataclysm:chorus_slab' }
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
