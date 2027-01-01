// ============================================================================
// tetra — Recipes (Ported from KubeJS Studio)
// ============================================================================

ServerEvents.recipes(e => {
    const SHAPED_RECIPES = [
        {
            id: 'shaped/iron_hammer',
            output: Item.of('tetra:modular_double', {
                'tetra:modular_data': {
                    id: '154453e4-4b71-459b-9fc0-7cee5d2ec958',
                    modules: {
                        'double/head_left': 'double/basic_hammer_left',
                        'double/head_right': 'double/basic_hammer_right',
                        'double/handle': 'double/basic_handle'
                    },
                    variants: {
                        'double/head_left': 'basic_hammer/iron',
                        'double/head_right': 'basic_hammer/iron',
                        'double/handle': 'basic_handle/stick'
                    }
                }
            }),
            pattern: [' A ', ' BA', 'B  '],
            key: {
                B: '#c:rods/wooden',
                A: '#c:ingots/iron'
            }
        }
    ]

    SHAPED_RECIPES.forEach(r => {
        let rec = e
            .shaped(r.output, r.pattern, r.key)
            .id(`decursio_companion:${r.id}`)
        if (r.group) rec.group(r.group)
        if (r.mods) r.mods.forEach(mod => {
            let m = mod[0], a = mod[1]
            if (m == 'keepIngredient') rec.keepIngredient(a[0])
            else if (m == 'damageIngredient') a.length > 1 ? rec.damageIngredient(a[0], a[1]) : rec.damageIngredient(a[0])
            else if (m == 'replaceIngredient') rec.replaceIngredient(a[0], a[1])
            else if (m == 'modifyResult') rec.modifyResult(a[0])
            else if (m == 'xp') rec.xp(a[0])
            else if (m == 'cookingTime') rec.cookingTime(a[0])
        })
    })
})