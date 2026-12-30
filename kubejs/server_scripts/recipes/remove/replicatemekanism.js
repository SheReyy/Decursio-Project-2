// priority: 100
// ============================================================================
// replicatemekanism — Recipe Removals
// ============================================================================

ServerEvents.recipes(e => {
    const REMOVE_IDS = [
        'replicatemekanism:crafting/collapser/collapser_recipe',
        'replicatemekanism:crafting/forensic_chamber_recipe',
        'replicatemekanism:crafting/imaginator/imaginator_recipe',
        'replicatemekanism:crafting/replica_control_circuit_recipe',
        'replicatemekanism:crafting/replica_tier_installer_recipe',
    ]

    REMOVE_IDS.forEach(id => e.remove({ id: id }))
})
