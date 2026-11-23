ServerEvents.recipes(e => {
    let recipes = [
        { id: 'astralsorcery_infused_wood_planks_from_astralsorcery_infused_wood', ingredient: { item: 'astralsorcery:infused_wood' }, result: 'astralsorcery:infused_wood_planks' }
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
        { id: 'astralsorcery_infused_wood_slab_from_astralsorcery_infused_wood_planks', plank: 'astralsorcery:infused_wood_planks', slab: 'astralsorcery:infused_wood_slab' }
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
