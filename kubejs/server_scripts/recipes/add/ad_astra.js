ServerEvents.recipes(e => {
    let recipes = [
        { id: 'ad_astra_aeronos_planks_from_ad_astra_aeronos_caps', ingredient: { tag: 'ad_astra:aeronos_caps' }, result: 'ad_astra:aeronos_planks' },
        { id: 'ad_astra_glacian_planks_from_ad_astra_glacian_logs', ingredient: { tag: 'ad_astra:glacian_logs' }, result: 'ad_astra:glacian_planks' },
        { id: 'ad_astra_strophar_planks_from_ad_astra_strophar_caps', ingredient: { tag: 'ad_astra:strophar_caps' }, result: 'ad_astra:strophar_planks' }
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
        e.remove({ type: 'horsepowered:chopping', output: recipe.result })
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
        { id: 'ad_astra_aeronos_slab_from_ad_astra_aeronos_planks', plank: 'ad_astra:aeronos_planks', slab: 'ad_astra:aeronos_slab' },
        { id: 'ad_astra_glacian_slab_from_ad_astra_glacian_planks', plank: 'ad_astra:glacian_planks', slab: 'ad_astra:glacian_slab' },
        { id: 'ad_astra_strophar_slab_from_ad_astra_strophar_planks', plank: 'ad_astra:strophar_planks', slab: 'ad_astra:strophar_slab' }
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
