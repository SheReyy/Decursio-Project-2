StartupEvents.registry('block', e => {
    global.eeSampleRegisterBlocks(e)
})

StartupEvents.registry('worldgen/feature', e => {
    global.eeSampleRegisterFeatures(e)
})
