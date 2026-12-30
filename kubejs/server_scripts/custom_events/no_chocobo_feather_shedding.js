// This script was written by/with Gemini assistance
// Feel free to use it as you please
const AbstractChocobo = Java.loadClass('net.chococraft.common.entity.AbstractChocobo')

NativeEvents.onEvent('net.neoforged.neoforge.event.entity.EntityJoinLevelEvent', e => {
    if (e.level.isClientSide()) return
    if (e.entity instanceof AbstractChocobo) {
        e.entity.timeSinceFeatherChance = 3001
    }
})