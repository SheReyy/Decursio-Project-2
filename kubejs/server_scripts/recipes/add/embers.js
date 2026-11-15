ServerEvents.recipes(e => {
    let slabs = [
        { id: 'embers_sealed_planks_slab_from_embers_sealed_planks', plank: 'embers:sealed_planks', slab: 'embers:sealed_planks_slab' }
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
