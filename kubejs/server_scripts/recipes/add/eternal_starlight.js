ServerEvents.recipes(e => {
    let recipes = [
        { id: 'eternal_starlight_banyin_planks_from_eternal_starlight_banyin_logs', ingredient: { tag: 'eternal_starlight:banyin_logs' }, result: 'eternal_starlight:banyin_planks' },
        { id: 'eternal_starlight_cradlewood_planks_from_eternal_starlight_cradlewood_logs', ingredient: { tag: 'eternal_starlight:cradlewood_logs' }, result: 'eternal_starlight:cradlewood_planks' },
        { id: 'eternal_starlight_jinglestem_planks_from_eternal_starlight_jinglestem_logs', ingredient: { tag: 'eternal_starlight:jinglestem_logs' }, result: 'eternal_starlight:jinglestem_planks' },
        { id: 'eternal_starlight_lunar_planks_from_eternal_starlight_lunar_logs', ingredient: { tag: 'eternal_starlight:lunar_logs' }, result: 'eternal_starlight:lunar_planks' },
        { id: 'eternal_starlight_northland_planks_from_eternal_starlight_northland_logs', ingredient: { tag: 'eternal_starlight:northland_logs' }, result: 'eternal_starlight:northland_planks' },
        { id: 'eternal_starlight_scarlet_planks_from_eternal_starlight_scarlet_logs', ingredient: { tag: 'eternal_starlight:scarlet_logs' }, result: 'eternal_starlight:scarlet_planks' },
        { id: 'eternal_starlight_torreya_planks_from_eternal_starlight_torreya_logs', ingredient: { tag: 'eternal_starlight:torreya_logs' }, result: 'eternal_starlight:torreya_planks' }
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
        { id: 'eternal_starlight_banyin_slab_from_eternal_starlight_banyin_planks', plank: 'eternal_starlight:banyin_planks', slab: 'eternal_starlight:banyin_slab' },
        { id: 'eternal_starlight_cradlewood_slab_from_eternal_starlight_cradlewood_planks', plank: 'eternal_starlight:cradlewood_planks', slab: 'eternal_starlight:cradlewood_slab' },
        { id: 'eternal_starlight_jinglestem_slab_from_eternal_starlight_jinglestem_planks', plank: 'eternal_starlight:jinglestem_planks', slab: 'eternal_starlight:jinglestem_slab' },
        { id: 'eternal_starlight_lunar_slab_from_eternal_starlight_lunar_planks', plank: 'eternal_starlight:lunar_planks', slab: 'eternal_starlight:lunar_slab' },
        { id: 'eternal_starlight_northland_slab_from_eternal_starlight_northland_planks', plank: 'eternal_starlight:northland_planks', slab: 'eternal_starlight:northland_slab' },
        { id: 'eternal_starlight_scarlet_slab_from_eternal_starlight_scarlet_planks', plank: 'eternal_starlight:scarlet_planks', slab: 'eternal_starlight:scarlet_slab' },
        { id: 'eternal_starlight_torreya_slab_from_eternal_starlight_torreya_planks', plank: 'eternal_starlight:torreya_planks', slab: 'eternal_starlight:torreya_slab' }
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
