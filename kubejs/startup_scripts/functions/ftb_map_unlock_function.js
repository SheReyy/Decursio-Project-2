global.handleFtbMapUnlock = (itemstack, level, entity) => {
    if (level.clientSide || !entity.isPlayer()) return itemstack

    let player = entity
    let server = level.server

    if (player.stages.has('ftbchunks_mapping')) {
        player.statusMessage = Text.translatable("I'm already using the FTB Map!")
        return itemstack
    }

    player.stages.add('ftbchunks_mapping')

    let playXpSound = `execute at ${player.username} run playsound minecraft:entity.player.levelup player ${player.username} ~ ~ ~ 1 1`

    if (player.isCreative()) {
        player.statusMessage = Text.translatable('FTB Map is now active!')
        server.runCommandSilent(playXpSound)
        return itemstack
    }

    if (itemstack.id == 'decursio_companion:gps') {
        player.sendData('decursio_companion:gps_animation')
    } else if (itemstack.id == 'decursio_companion:portable_dioptra') {
        player.sendData('decursio_companion:dioptra_animation')
    }

    server.runCommandSilent(`execute at ${player.username} run playsound minecraft:entity.generic.explode player ${player.username} ~ ~ ~ 0.5 2`)
    server.runCommandSilent(playXpSound)
    server.runCommandSilent(`execute at ${player.username} run particle minecraft:end_rod ~ ~1.5 ~ 0 0 0 0.08 100 force ${player.username}`)

    server.runCommandSilent(`title ${player.username} times 10 60 20`)
    server.runCommandSilent(`title ${player.username} subtitle {"text":"The world is yours to explore","color":"white"}`)
    server.runCommandSilent(`title ${player.username} title {"text":"FTB Map is now active!","color":"dark_purple","bold":true}`)

    itemstack.shrink(1)
    return itemstack
}