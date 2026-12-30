// priority: 100
// ============================================================================
// astralsorcery — Recipe Removals
// ============================================================================

ServerEvents.recipes(e => {
    const REMOVE_IDS = [
        'astralsorcery:altar/astrolabe',
        'astralsorcery:altar/attunement_altar',
        'astralsorcery:astrolabe',
        'astralsorcery:focal_combine/starmetal_ore',
        'emendatusenigmatica:gem/from_block/aquamarine',
    ]

    REMOVE_IDS.forEach(id => e.remove({ id: id }))
})
