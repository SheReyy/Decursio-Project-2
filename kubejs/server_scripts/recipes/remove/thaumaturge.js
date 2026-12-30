// priority: 100
// ============================================================================
// thaumaturge — Recipe Removals
// ============================================================================

ServerEvents.recipes(e => {
    const REMOVE_IDS = [
        'thaumaturge:crucible/everfull_urn',
        'thaumaturge:dust_trigger/bookshelf_to_thaumonomicon',
        'thaumaturge:dust_trigger/cauldron_to_crucible',
        'thaumaturge:infusion/eldritch_eye',
        'thaumaturge:plate_brass',
        'thaumaturge:plate_iron',
        'thaumaturge:plate_thaumium',
    ]

    REMOVE_IDS.forEach(id => e.remove({ id: id }))
})
