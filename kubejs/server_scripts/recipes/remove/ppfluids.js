// priority: 100
// ============================================================================
// ppfluids — Recipe Removals
// ============================================================================

ServerEvents.recipes(e => {
    const REMOVE_IDS = [
        'ppfluids:fluid_pipe',
        'ppfluids:fluid_pipe_to_pipe',
    ]

    REMOVE_IDS.forEach(id => e.remove({ id: id }))
})
