ServerEvents.registry('worldgen/placed_feature', e => {
    e.create('natures_spirit:sugi_placed')
    .configuredFeature('natures_spirit:sugi_spawn')
    .modifiers(modifiers => {
        modifiers.minecraft
        .count(1)
        .inSquare()
        .surfaceWaterDepth(0)
        .heightmap('ocean_floor')
        .biome()
    })
})