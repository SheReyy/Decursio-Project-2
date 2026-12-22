// kubejsstudio registry additions; re-apply merges by id
StartupEvents.registry('fluid', event => {
    event.create('immersiveengineering:vinegar').displayName('Vinegar').tint('#FFFAE5').stillTexture('kubejs:block/thin_fluid_still').flowingTexture('kubejs:block/thin_fluid_flow').renderType('translucent').translucent().type(t => t.canSwim(false))
})
