// priority: 100
// ============================================================================
// witchery — Recipe Removals
// ============================================================================

ServerEvents.recipes(e =>{
    const REMOVE_IDS = [
        'witchery:bear_trap',
        'witchery:cane_sword',
        'witchery:cauldron_brewing/infernal_animus',
        'witchery:cauldron_crafting/golden_chalk',
        'witchery:cauldron_crafting/infernal_chalk',
        'witchery:cauldron_crafting/mutandis_extremis',
        'witchery:cauldron_crafting/mutating_sprig',
        'witchery:coffin',
        'witchery:iron_witches_oven_fume_extension',
        'witchery:ritual/apply_ointment',
        'witchery:ritual/mirror_pair',
        'witchery:ritual/rite_of_sunbinding',
        'witchery:ritual/summon_spectral_pig',
        'witchery:spinning/golden_thread',
    ]

    REMOVE_IDS.forEach(id => e.remove({ id: id }))
})
