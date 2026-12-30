// priority: 100
// ============================================================================
// avaritia — Recipe Removals
// ============================================================================

ServerEvents.recipes(e => {
    const REMOVE_IDS = [
        'avaritia:infinity_clock',
        'avaritia:infinity_elytra',
        'avaritia:neutron_horse_armor',
        'avaritia:neutron_wolf_armor'
    ]

    REMOVE_IDS.forEach(id => e.remove({ id: id }))
})

// ============================================================================
// Existing hand-written removals (preserved)
// ============================================================================
ServerEvents.recipes(e => {
    const keep = [
        { output: 'avaritia:neutron_wolf_armor' },
        { output: 'avaritia:infinity_bucket' },
        { output: 'avaritia:infinity_clock' },
        { output: 'avaritia:infinity_totem' },
        { output: 'avaritia:infinity_elytra' },
        { output: 'avaritia:neutron_horse_armor' },
        { output: 'avaritia:endless_cake' },
        { output: 'avaritia:neutron_nugget' },
        { output: 'avaritia:neutron_ingot' },
        { output: 'avaritia:neutron' },
        { output: 'avaritia:infinity' },
        { output: 'avaritia:infinity_nugget' },
        { output: 'avaritia:infinity_ingot' }
    ]

    e.remove({ mod: 'avaritia', not: keep })

    e.remove({ type: 'avaritia:shaped_table' })
    e.remove({ type: 'avaritia:shapeless_table' })
    e.remove({ type: 'avaritia:compressor' })
    e.remove({ type: 'avaritia:eternal_singularity' })
    e.remove({ type: 'avaritia:infinity_catalyst' })
    e.remove({ type: 'avaritia:no_consume_catalyst_shaped' })
    e.remove({ type: 'avaritia:full_matter_cluster' })

    e.remove({ mod: 'minecraft', output: '@avaritia', not: keep })
    e.remove({ id: 'minecraft:crafting_table_from_compressed_crafting_table' })
})

// Apparently this is a thing :/
AvaritiaEvents.singularity(e => {
    e.removeAllRecipe()
})
