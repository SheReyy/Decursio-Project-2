// priority: 100
// ============================================================================
// Complicated Bees — Recipe Removals
// ============================================================================

ServerEvents.recipes(e => {
    const REMOVE_IDS = [
        'complicated_bees:furnace_generator',
        'complicated_bees:honey_generator',
        'complicated_bees:centrifuge',
        'complicated_bees:mutation/desert/bandit',
        'complicated_bees:mutation/infernal/infernal',
        'complicated_bees:mutation/terraforming/boreal',
        'complicated_bees:mutation/terraforming/campestral',
        'complicated_bees:mutation/terraforming/gelid',
        'complicated_bees:mutation/terraforming/mycelic',
        'complicated_bees:mutation/terraforming/paludal',
        'complicated_bees:mutation/terraforming/primordial',
        'complicated_bees:mutation/terraforming/sylvan',
        'complicated_bees:mutation/terraforming/tropic',
        'complicated_bees:mutation/terraforming/xeric'
    ]

    REMOVE_IDS.forEach(id => e.remove({ id: id }))
})
