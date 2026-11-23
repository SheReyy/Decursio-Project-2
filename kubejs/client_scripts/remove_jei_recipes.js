RecipeViewerEvents.removeRecipes(e => {
    let recipes = [
        'overgeared:jei/clay_cast/sword',
        'overgeared:jei/clay_cast/pickaxe',
        'overgeared:jei/clay_cast/axe',
        'overgeared:jei/clay_cast/shovel',
        'overgeared:jei/clay_cast/hoe',
        'overgeared:jei/clay_cast/hammer',

        'overgeared:jei/nether_cast/sword',
        'overgeared:jei/nether_cast/pickaxe',
        'overgeared:jei/nether_cast/axe',
        'overgeared:jei/nether_cast/shovel',
        'overgeared:jei/nether_cast/hoe',
        'overgeared:jei/nether_cast/hammer'
    ]

    console.info('[Decursio] Requesting removal of Overgeared cast recipes from JEI')
    e.remove(recipes)
})