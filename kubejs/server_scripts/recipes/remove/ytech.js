// priority: 100
// ============================================================================
// ytech — Recipe Removals
// ============================================================================

ServerEvents.recipes(e => {
    const REMOVE_FILTERS = [
        {"type":"ytech:drying","not":{"mod":"decursio_companion"}},
    ]

    REMOVE_FILTERS.forEach(f => e.remove(f))
})

// ============================================================================
// Existing hand-written removals (preserved)
// ============================================================================
ServerEvents.recipes(e => {
    e.remove({
        mod: 'ytech', not: [
            { output: 'ytech:terracotta_brick_stairs' },
            { output: 'ytech:terracotta_brick_slab' }
        ]
    })
})
