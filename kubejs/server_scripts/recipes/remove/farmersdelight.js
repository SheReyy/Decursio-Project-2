// priority: 100
// ============================================================================
// farmersdelight — Recipe Removals
// ============================================================================

ServerEvents.recipes(e => {
    const REMOVE_IDS = [
        'farmersdelight:bamboo_basket',
        'farmersdelight:book_from_canvas',
        'farmersdelight:cutting/bamboo_basket',
        'farmersdelight:cutting/wooden_basket',
        'farmersdelight:golden_knife',
        'farmersdelight:pie_crust',
        'farmersdelight:rice',
        'farmersdelight:rope',
        'farmersdelight:safety_net',
        'farmersdelight:straw_slabs',
        'farmersdelight:straw_stairs',
        'farmersdelight:wooden_basket',
        'farmersdelight:fried_egg_from_campfire_cooking',
    ]

    REMOVE_IDS.forEach(id => e.remove({ id: id }))
})
