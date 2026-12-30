// priority: 100
// ============================================================================
// primitive_crafting — Recipe Removals
// ============================================================================

ServerEvents.recipes(e => {
    const REMOVE_IDS = [
        'primitive_crafting:primitive_crafting/oak_slab',
        'primitive_crafting:primitive_crafting/oak_stairs',
    ]

    REMOVE_IDS.forEach(id => e.remove({ id: id }))
})
