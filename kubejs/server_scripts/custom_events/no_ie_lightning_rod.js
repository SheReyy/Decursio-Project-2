// We're using the lightning rod from Tech Reborn because it's easier to set up
// so the one from IE is disabled here
const $MultiblockFormEvent = Java.loadClass('blusunrize.immersiveengineering.api.multiblocks.MultiblockHandler$MultiblockFormEvent')

NativeEvents.onEvent($MultiblockFormEvent, e => {
    let name = String(e.getMultiblock().getUniqueName())

    if (e.entity.isCreative()) return

    if (name == 'immersiveengineering:multiblocks/lightning_rod') {
        if (e.entity.isPlayer()) {
            e.entity.setStatusMessage(Text.literal('What am I trying to build...? :/'))
        }
        e.setCanceled(true)
    }
})