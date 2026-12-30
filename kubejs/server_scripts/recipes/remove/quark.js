// priority: 100
// ============================================================================
// quark — Recipe Removals
// ============================================================================

ServerEvents.recipes(e => {
    const REMOVE_IDS = [
        'quark:tweaks/crafting/utility/better_stone_tools/pickaxe',
    ]

    REMOVE_IDS.forEach(id => e.remove({ id: id }))
})
