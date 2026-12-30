// priority: 100
// ============================================================================
// natures_delight — Recipe Removals
// ============================================================================

ServerEvents.recipes(e => {
    const REMOVE_IDS = [
        'natures_delight:cooking/alfredo_pasta',
        'natures_delight:cooking/manakish',
        'natures_delight:cooking/turnip_tagine',
    ]

    REMOVE_IDS.forEach(id => e.remove({ id: id }))
})
