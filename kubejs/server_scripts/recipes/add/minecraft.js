ServerEvents.recipes(e => {
    let oldRecipes = [
        'ytech:acacia_planks_from_chopping',
        'ytech:bamboo_planks_from_chopping',
        'ytech:birch_planks_from_chopping',
        'ytech:cherry_planks_from_chopping',
        'ytech:crimson_planks_from_chopping',
        'ytech:dark_oak_planks_from_chopping',
        'ytech:jungle_planks_from_chopping',
        'ytech:mangrove_planks_from_chopping',
        'ytech:oak_planks_from_chopping',
        'ytech:spruce_planks_from_chopping',
        'ytech:warped_planks_from_chopping'
    ]

    oldRecipes.forEach(recipe => {
        e.remove({ id: recipe })
    })

    let recipes = [
        { id: 'minecraft_acacia_planks_from_minecraft_acacia_logs', ingredient: { tag: 'minecraft:acacia_logs' }, result: 'minecraft:acacia_planks' },
        { id: 'minecraft_bamboo_planks_from_minecraft_bamboo_blocks', ingredient: { tag: 'minecraft:bamboo_blocks' }, result: 'minecraft:bamboo_planks' },
        { id: 'minecraft_birch_planks_from_minecraft_birch_logs', ingredient: { tag: 'minecraft:birch_logs' }, result: 'minecraft:birch_planks' },
        { id: 'minecraft_cherry_planks_from_minecraft_cherry_logs', ingredient: { tag: 'minecraft:cherry_logs' }, result: 'minecraft:cherry_planks' },
        { id: 'minecraft_crimson_planks_from_minecraft_crimson_stems', ingredient: { tag: 'minecraft:crimson_stems' }, result: 'minecraft:crimson_planks' },
        { id: 'minecraft_dark_oak_planks_from_minecraft_dark_oak_logs', ingredient: { tag: 'minecraft:dark_oak_logs' }, result: 'minecraft:dark_oak_planks' },
        { id: 'minecraft_jungle_planks_from_mowziesmobs_clawed_log', ingredient: { item: 'mowziesmobs:clawed_log' }, result: 'minecraft:jungle_planks' },
        { id: 'minecraft_jungle_planks_from_minecraft_jungle_logs', ingredient: { tag: 'minecraft:jungle_logs' }, result: 'minecraft:jungle_planks' },
        { id: 'minecraft_mangrove_planks_from_minecraft_mangrove_logs', ingredient: { tag: 'minecraft:mangrove_logs' }, result: 'minecraft:mangrove_planks' },
        { id: 'minecraft_oak_planks_from_minecraft_oak_logs', ingredient: { tag: 'minecraft:oak_logs' }, result: 'minecraft:oak_planks' },
        { id: 'minecraft_spruce_planks_from_minecraft_spruce_logs', ingredient: { tag: 'minecraft:spruce_logs' }, result: 'minecraft:spruce_planks' },
        { id: 'minecraft_warped_planks_from_minecraft_warped_stems', ingredient: { tag: 'minecraft:warped_stems' }, result: 'minecraft:warped_planks' }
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
        { id: 'minecraft_acacia_slab_from_minecraft_acacia_planks', plank: 'minecraft:acacia_planks', slab: 'minecraft:acacia_slab' },
        { id: 'minecraft_bamboo_slab_from_minecraft_bamboo_planks', plank: 'minecraft:bamboo_planks', slab: 'minecraft:bamboo_slab' },
        { id: 'minecraft_birch_slab_from_minecraft_birch_planks', plank: 'minecraft:birch_planks', slab: 'minecraft:birch_slab' },
        { id: 'minecraft_cherry_slab_from_minecraft_cherry_planks', plank: 'minecraft:cherry_planks', slab: 'minecraft:cherry_slab' },
        { id: 'minecraft_crimson_slab_from_minecraft_crimson_planks', plank: 'minecraft:crimson_planks', slab: 'minecraft:crimson_slab' },
        { id: 'minecraft_dark_oak_slab_from_minecraft_dark_oak_planks', plank: 'minecraft:dark_oak_planks', slab: 'minecraft:dark_oak_slab' },
        { id: 'minecraft_jungle_slab_from_minecraft_jungle_planks', plank: 'minecraft:jungle_planks', slab: 'minecraft:jungle_slab' },
        { id: 'minecraft_mangrove_slab_from_minecraft_mangrove_planks', plank: 'minecraft:mangrove_planks', slab: 'minecraft:mangrove_slab' },
        { id: 'minecraft_oak_slab_from_minecraft_oak_planks', plank: 'minecraft:oak_planks', slab: 'minecraft:oak_slab' },
        { id: 'minecraft_spruce_slab_from_minecraft_spruce_planks', plank: 'minecraft:spruce_planks', slab: 'minecraft:spruce_slab' },
        { id: 'minecraft_warped_slab_from_minecraft_warped_planks', plank: 'minecraft:warped_planks', slab: 'minecraft:warped_slab' }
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
