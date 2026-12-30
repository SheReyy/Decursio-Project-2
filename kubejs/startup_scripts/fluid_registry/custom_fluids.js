// Custom Fluids (Ported from KubeJS Studio)
StartupEvents.registry('fluid', e => {
    e.create('immersiveengineering:vinegar').displayName('Vinegar').tint('#FFFAE5').stillTexture('kubejs:block/thin_fluid_still').flowingTexture('kubejs:block/thin_fluid_flow').renderType('translucent').translucent().type(t => t.canSwim(false))
    e.create('ad_astra:kerosene', 'thick').displayName('Kerosene').tint('#D9A93A').stillTexture('oritech:block/fluid/fluid_steam').flowingTexture('oritech:block/fluid/molten_metal_flow').slopeFindDistance(2).levelDecreasePerBlock(2).tickRate(30).type(t => t.rarity('uncommon').supportsBoating(true))
    e.create('ad_astra:desulfurized_kerosene', 'thick').displayName('Desulfurized Kerosene').tint('#EFE3A1').stillTexture('oritech:block/fluid/fluid_steam').flowingTexture('oritech:block/fluid/molten_metal_flow')
})
