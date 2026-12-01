// As of version 0.5.41 of witchery, werewolves are not fully implemented yet
// This is where this script comes it
// it adds a night vision ability for werewolves (when in wolf or werewolf form)
// it disables the armor slots while in wolf/werewolf form
// it disables the ability to hold items while in wolf form
// it makes the player stronger
// it has the player take more damage from silver weapons
// check kubejs\startup_scripts\functions\witchery_functions.js for the complete logic of this script
const werewolfEventPriority = Java.loadClass('net.neoforged.bus.api.EventPriority')

global.clearWerewolfSyncCache()

ItemEvents.rightClicked(global.preventWerewolfArmorRightClick)

NetworkEvents.dataReceived('witchery_sync_form', e => {
    global.scheduleWerewolfSync(e.server, e.player)
})

NativeEvents.onEvent(werewolfEventPriority.LOWEST, 'top.theillusivec4.curios.api.event.CurioChangeEvent', e => {
    let entity = e.entity
    if (!entity || !entity.player) return
    if (String(e.from.id) == 'witchery:moon_charm' || String(e.to.id) == 'witchery:moon_charm') {
        global.scheduleWerewolfSync(entity.server, entity)
    }
})

NativeEvents.onEvent(werewolfEventPriority.LOWEST, 'dev.sterner.witchery.core.api.event.WerewolfAfflictionEvent$ForceTransform', e => {
    if (!e.canceled) global.scheduleWerewolfSync(e.player.server, e.player)
})
NativeEvents.onEvent(werewolfEventPriority.LOWEST, 'dev.sterner.witchery.core.api.event.WerewolfAfflictionEvent$ForceRevert', e => {
    if (!e.canceled) global.scheduleWerewolfSync(e.player.server, e.player)
})
NativeEvents.onEvent(werewolfEventPriority.LOWEST, 'dev.sterner.witchery.core.api.event.WerewolfAfflictionEvent$LevelChanged', e => {
    global.scheduleWerewolfSync(e.player.server, e.player)
})

PlayerEvents.loggedIn(e => {
    global.clearWerewolfSyncCache(e.player)
    global.scheduleWerewolfSync(e.server, e.player)
})
PlayerEvents.respawned(e => {
    global.clearWerewolfSyncCache(e.player)
    global.scheduleWerewolfSync(e.server, e.player)
})
PlayerEvents.loggedOut(e => {
    global.clearWerewolfSyncCache(e.player)
})

NativeEvents.onEvent(werewolfEventPriority.LOWEST, 'net.neoforged.neoforge.event.entity.player.PlayerEvent$PlayerChangeGameModeEvent', global.handleWerewolfGameModeChange)

NativeEvents.onEvent(werewolfEventPriority.LOWEST, 'net.neoforged.neoforge.event.entity.living.MobEffectEvent$Remove', global.preventWerewolfNightVisionRemoval)