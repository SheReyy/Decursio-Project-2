// Loose Flint is registered for use as camouflage; it has no natural generation.
StartupEvents.registry('block', e => {
    let flintMapColor = Java.loadClass('net.minecraft.world.level.material.MapColor')
    let model = global.eeSampleModel({ texture: 'minecraft:block/deepslate' })

    global.eeSampleCreateBlock(e, 'flint')
        .displayName('Loose Flint')
        .copyPropertiesFrom(Blocks.DIRT)
        .mapColor(flintMapColor.STONE)
        .hardness(0.1).resistance(0.0).gravelSoundType()
        .opaque(false).fullBlock(false).notSolid().noCollision()
        .property(BlockProperties.WATERLOGGED)
        .box(3, 0, 5, 8, 2, 9).box(9, 0, 8, 11, 1, 10).box(7, 0, 3, 9, 1, 5)
        .modelGenerator(generator => generator.custom(json => {
            Object.keys(model).forEach(name => json.add(name, JsonIO.parseRaw(JSON.stringify(model[name]))))
        }))
})
