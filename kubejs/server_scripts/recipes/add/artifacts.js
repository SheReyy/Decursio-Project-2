// ============================================================================
// artifacts — Recipes (Ported from KubeJS Studio)
// ============================================================================

ServerEvents.recipes(e => {
    const CUSTOM_RECIPES = [
        {
            id: 'mazusfurnaces_kiln/eternal_steak',
            json: {
                type: 'mazusfurnaces:kiln',
                kiln: 'clay_kiln',
                category: 'food',
                ingredient: { item: 'artifacts:everlasting_beef' },
                result: { id: 'artifacts:eternal_steak' },
                experience: 0.35,
                cookingtime: 300,
                min_temperature: 600
            }
        }
    ]

    CUSTOM_RECIPES.forEach(r => {
        e.custom(r.json).id(`decursio_companion:${r.id}`)
    })
})
