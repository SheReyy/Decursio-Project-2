// priority: 100
// ============================================================================
// mechtrowel — Recipe Removals
// ============================================================================

ServerEvents.recipes(e => {
    const REMOVE_IDS = [
        'mechtrowel:ae2_template',
        'mechtrowel:ender_chest_template',
        'mechtrowel:mech_trowel',
        'mechtrowel:reach_upgrade_template',
        'mechtrowel:wand_capacity_template',
        'mechtrowel:wand_template',
    ]

    REMOVE_IDS.forEach(id => e.remove({ id: id }))
})
