NativeEvents.onEvent('net.neoforged.neoforge.client.event.InputEvent$MouseButton$Post', global.handleWerewolfMouseButton)
NativeEvents.onEvent('net.neoforged.neoforge.client.event.ScreenEvent$MouseButtonPressed$Pre', global.interceptWerewolfArmorClick)
NetworkEvents.dataReceived('witchery_pause_refill', global.handleWerewolfPauseRefill)
NativeEvents.onEvent('net.neoforged.neoforge.event.entity.player.PlayerEvent$BreakSpeed', e => {
    if (e.entity.level.clientSide) global.handleWerewolfBreakSpeed(e)
})