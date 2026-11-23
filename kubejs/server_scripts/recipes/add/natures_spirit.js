ServerEvents.recipes(e => {
    let recipes = [
        { id: 'natures_spirit_aspen_planks_from_natures_spirit_aspen_logs', ingredient: { tag: 'natures_spirit:aspen_logs' }, result: 'natures_spirit:aspen_planks' },
        { id: 'natures_spirit_cedar_planks_from_natures_spirit_cedar_logs', ingredient: { tag: 'natures_spirit:cedar_logs' }, result: 'natures_spirit:cedar_planks' },
        { id: 'natures_spirit_coconut_planks_from_natures_spirit_coconut_logs', ingredient: { tag: 'natures_spirit:coconut_logs' }, result: 'natures_spirit:coconut_planks' },
        { id: 'natures_spirit_cypress_planks_from_natures_spirit_cypress_logs', ingredient: { tag: 'natures_spirit:cypress_logs' }, result: 'natures_spirit:cypress_planks' },
        { id: 'natures_spirit_fir_planks_from_natures_spirit_fir_logs', ingredient: { tag: 'natures_spirit:fir_logs' }, result: 'natures_spirit:fir_planks' },
        { id: 'natures_spirit_ghaf_planks_from_natures_spirit_ghaf_logs', ingredient: { tag: 'natures_spirit:ghaf_logs' }, result: 'natures_spirit:ghaf_planks' },
        { id: 'natures_spirit_joshua_planks_from_natures_spirit_joshua_bundle', ingredient: { item: 'natures_spirit:joshua_bundle' }, result: 'natures_spirit:joshua_planks' },
        { id: 'natures_spirit_joshua_planks_from_natures_spirit_stripped_joshua_bundle', ingredient: { item: 'natures_spirit:stripped_joshua_bundle' }, result: 'natures_spirit:joshua_planks' },
        { id: 'natures_spirit_joshua_planks_from_natures_spirit_joshua_logs', ingredient: { tag: 'natures_spirit:joshua_logs' }, result: 'natures_spirit:joshua_planks' },
        { id: 'natures_spirit_larch_planks_from_natures_spirit_larch_logs', ingredient: { tag: 'natures_spirit:larch_logs' }, result: 'natures_spirit:larch_planks' },
        { id: 'natures_spirit_mahogany_planks_from_natures_spirit_mahogany_logs', ingredient: { tag: 'natures_spirit:mahogany_logs' }, result: 'natures_spirit:mahogany_planks' },
        { id: 'natures_spirit_maple_planks_from_natures_spirit_maple_logs', ingredient: { tag: 'natures_spirit:maple_logs' }, result: 'natures_spirit:maple_planks' },
        { id: 'natures_spirit_olive_planks_from_natures_spirit_olive_logs', ingredient: { tag: 'natures_spirit:olive_logs' }, result: 'natures_spirit:olive_planks' },
        { id: 'natures_spirit_palo_verde_planks_from_natures_spirit_palo_verde_logs', ingredient: { tag: 'natures_spirit:palo_verde_logs' }, result: 'natures_spirit:palo_verde_planks' },
        { id: 'natures_spirit_redwood_planks_from_natures_spirit_redwood_logs', ingredient: { tag: 'natures_spirit:redwood_logs' }, result: 'natures_spirit:redwood_planks' },
        { id: 'natures_spirit_saxaul_planks_from_natures_spirit_saxaul_logs', ingredient: { tag: 'natures_spirit:saxaul_logs' }, result: 'natures_spirit:saxaul_planks' },
        { id: 'natures_spirit_sugi_planks_from_natures_spirit_sugi_logs', ingredient: { tag: 'natures_spirit:sugi_logs' }, result: 'natures_spirit:sugi_planks' },
        { id: 'natures_spirit_willow_planks_from_natures_spirit_willow_logs', ingredient: { tag: 'natures_spirit:willow_logs' }, result: 'natures_spirit:willow_planks' },
        { id: 'natures_spirit_wisteria_planks_from_natures_spirit_wisteria_logs', ingredient: { tag: 'natures_spirit:wisteria_logs' }, result: 'natures_spirit:wisteria_planks' }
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
        { id: 'natures_spirit_aspen_slab_from_natures_spirit_aspen_planks', plank: 'natures_spirit:aspen_planks', slab: 'natures_spirit:aspen_slab' },
        { id: 'natures_spirit_cedar_slab_from_natures_spirit_cedar_planks', plank: 'natures_spirit:cedar_planks', slab: 'natures_spirit:cedar_slab' },
        { id: 'natures_spirit_coconut_slab_from_natures_spirit_coconut_planks', plank: 'natures_spirit:coconut_planks', slab: 'natures_spirit:coconut_slab' },
        { id: 'natures_spirit_cypress_slab_from_natures_spirit_cypress_planks', plank: 'natures_spirit:cypress_planks', slab: 'natures_spirit:cypress_slab' },
        { id: 'natures_spirit_fir_slab_from_natures_spirit_fir_planks', plank: 'natures_spirit:fir_planks', slab: 'natures_spirit:fir_slab' },
        { id: 'natures_spirit_ghaf_slab_from_natures_spirit_ghaf_planks', plank: 'natures_spirit:ghaf_planks', slab: 'natures_spirit:ghaf_slab' },
        { id: 'natures_spirit_joshua_slab_from_natures_spirit_joshua_planks', plank: 'natures_spirit:joshua_planks', slab: 'natures_spirit:joshua_slab' },
        { id: 'natures_spirit_larch_slab_from_natures_spirit_larch_planks', plank: 'natures_spirit:larch_planks', slab: 'natures_spirit:larch_slab' },
        { id: 'natures_spirit_mahogany_slab_from_natures_spirit_mahogany_planks', plank: 'natures_spirit:mahogany_planks', slab: 'natures_spirit:mahogany_slab' },
        { id: 'natures_spirit_maple_slab_from_natures_spirit_maple_planks', plank: 'natures_spirit:maple_planks', slab: 'natures_spirit:maple_slab' },
        { id: 'natures_spirit_olive_slab_from_natures_spirit_olive_planks', plank: 'natures_spirit:olive_planks', slab: 'natures_spirit:olive_slab' },
        { id: 'natures_spirit_palo_verde_slab_from_natures_spirit_palo_verde_planks', plank: 'natures_spirit:palo_verde_planks', slab: 'natures_spirit:palo_verde_slab' },
        { id: 'natures_spirit_redwood_slab_from_natures_spirit_redwood_planks', plank: 'natures_spirit:redwood_planks', slab: 'natures_spirit:redwood_slab' },
        { id: 'natures_spirit_saxaul_slab_from_natures_spirit_saxaul_planks', plank: 'natures_spirit:saxaul_planks', slab: 'natures_spirit:saxaul_slab' },
        { id: 'natures_spirit_sugi_slab_from_natures_spirit_sugi_planks', plank: 'natures_spirit:sugi_planks', slab: 'natures_spirit:sugi_slab' },
        { id: 'natures_spirit_willow_slab_from_natures_spirit_willow_planks', plank: 'natures_spirit:willow_planks', slab: 'natures_spirit:willow_slab' },
        { id: 'natures_spirit_wisteria_slab_from_natures_spirit_wisteria_planks', plank: 'natures_spirit:wisteria_planks', slab: 'natures_spirit:wisteria_slab' }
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
