ServerEvents.recipes(e => {
    let recipes = [
        { id: 'farmersdelight_pumpkin_slice_from_pumpkin_chopping', ingredient: { item: 'farmersdelight:cabbage' }, result: 'farmersdelight:pumpkin_slice' },
        { id: 'farmersdelight_cabbage_leaf_from_cabbage_chopping', ingredient: { item: 'minecraft:pumpkin' }, result: 'farmersdelight:cabbage_leaf' }
    ]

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
