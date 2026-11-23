ServerEvents.registry('neoforge:biome_modifier', e => {
    e.create('remove_vegetation', 'remove_features')
        .biomes(/.*/)
        .steps(['vegetal_decoration'])
        .features([
            'born_in_chaos_v1:marigolds'
        ])
})
