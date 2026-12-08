// As of version 0.5.41 of witchery, werewolves are not fully implemented yet
// This is where this script comes it
// it adds a night vision ability for werewolves (when in wolf or werewolf form)
// it disables the armor slots while in wolf/werewolf form
// it disables the ability to hold items while in wolf form
// it makes the player do more damage while in werewolf form
// it allows the player to mine dirt blocks at werewolf level 3, while in werewolf form
// it allows the player to break stone at level 6 (without drops), while in werewolf form
// check kubejs\startup_scripts\functions\witchery_functions.js for the complete logic of this script
global.clearWerewolfSyncCache()

ItemEvents.rightClicked(global.preventWerewolfArmorRightClick)

NetworkEvents.dataReceived('witchery_sync_form', e => {
    global.scheduleWerewolfSync(e.server, e.player)
})

NativeEvents.onEvent('lowest', 'top.theillusivec4.curios.api.event.CurioChangeEvent', e => {
    let entity = e.entity
    if (!entity || !entity.player) return
    if (String(e.from.id) == 'witchery:moon_charm' || String(e.to.id) == 'witchery:moon_charm') {
        global.scheduleWerewolfSync(entity.server, entity)
    }
})

NativeEvents.onEvent('lowest', 'dev.sterner.witchery.core.api.event.WerewolfAfflictionEvent$ForceTransform', e => {
    let playHowlSound = `execute as ${e.player.username} at @s run playsound witchery:wolf_howl player @s ${e.player.x} ${e.player.y} ${e.player.z} 1 1`

    if (global.getWitcheryLevel(e.player, 'werewolf') == 1) {
        e.player.server.runCommandSilent(playHowlSound)
        e.player.statusMessage = Text.translatable('WHA-What\'s...? Happening... to mee..?!!!')
    }

    if (!e.canceled) global.scheduleWerewolfSync(e.player.server, e.player)
})

NativeEvents.onEvent('lowest', 'dev.sterner.witchery.core.api.event.WerewolfAfflictionEvent$ForceRevert', e => {
    if (!e.canceled) global.scheduleWerewolfSync(e.player.server, e.player)
})

NativeEvents.onEvent('lowest', 'dev.sterner.witchery.core.api.event.WerewolfAfflictionEvent$LevelChanged', e => {
    let playHowlSound = `execute as ${e.player.username} at @s run playsound witchery:wolf_howl player @s ${e.player.x} ${e.player.y} ${e.player.z} 1 1`

    if (e.oldLevel < 3 && e.newLevel == 3) {
        e.player.server.runCommandSilent(playHowlSound)
        e.player.statusMessage = Text.translatable('My claws.. There\'re sharper! I could even dig dirt with these!!!')
    }
    if (e.oldLevel < 5 && e.newLevel == 5) {
        e.player.server.runCommandSilent(playHowlSound)
        e.player.statusMessage = Text.translatable('RWOAAH! Well, well.. I bet I could break stone with these!')
    }
    if (e.oldLevel < 10 && e.newLevel == 10) {
        e.player.server.runCommandSilent(playHowlSound)
        e.player.statusMessage = Text.translatable('RWOAAAH!!!! Finally.. THE SHARPEST CLAWS!!!')
    }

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

NativeEvents.onEvent('lowest', 'net.neoforged.neoforge.event.entity.player.PlayerEvent$PlayerChangeGameModeEvent', global.handleWerewolfGameModeChange)
NativeEvents.onEvent('lowest', 'net.neoforged.neoforge.event.entity.living.MobEffectEvent$Remove', global.preventWerewolfNightVisionRemoval)
NativeEvents.onEvent('net.neoforged.neoforge.event.entity.player.PlayerEvent$BreakSpeed', e => {
    if (!e.entity.level.clientSide) global.handleWerewolfBreakSpeed(e)
})
