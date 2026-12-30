// ============================================================================
// Complicated Bees — Recipes (Ported from KubeJS Studio)
// ============================================================================

ServerEvents.recipes(e => {
    const SHAPED_RECIPES = [
        {
            id: 'shaped/honey_generator',
            output: 'complicated_bees:honey_generator',
            pattern: ['I#I', 'PGP', 'SSS'],
            key: {
                '#': '#c:glass',
                I: '#c:ingots/iron',
                P: 'complicated_bees:propolis',
                G: 'techreborn:solid_fuel_generator',
                S: 'complicated_bees:smooth_wax'
            }
        },
        {
            id: 'shaped/complicated_bees_centrifuge',
            output: 'complicated_bees:centrifuge',
            pattern: ['###', '#S#', 'PGP'],
            key: {
                '#': '#c:plates/advanced_alloy',
                P: 'techreborn:advanced_circuit',
                G: 'immersiveengineering:turntable',
                S: 'techreborn:basic_machine_frame'
            }
        }
    ]

    const CUSTOM_RECIPES = [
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

    CUSTOM_RECIPES.forEach(r => {
        e.custom(r.json).id(`decursio_companion:${r.id}`)
    })
})