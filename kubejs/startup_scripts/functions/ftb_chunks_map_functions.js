global.handleFtbMapUnlock = (e) => {
    let player = e.player
    let chartingDevice = e.item

    if (player.stages.has('ftbchunks_mapping')) {
        player.statusMessage = Text.translatable("I'm already using the FTB Map!")
        return
    }

    player.stages.add('ftbchunks_mapping')

    let playXpSound = `execute as ${player.username} at @s run playsound minecraft:entity.player.levelup player @s ${player.x} ${player.y} ${player.z} 1 1`

    if (player.isCreative()) {
        player.statusMessage = Text.translatable('FTB Map is now active!')
        e.server.runCommandSilent(playXpSound)
        return
    }

    if (chartingDevice.id == 'decursio_companion:gps') {
        player.sendData('decursio_companion:gps_animation')
    } else if (chartingDevice.id == 'decursio_companion:portable_dioptra') {
        player.sendData('decursio_companion:dioptra_animation')
    }

    let playBlastSound = `execute as ${player.username} at @s run playsound minecraft:entity.generic.explode player @s ${player.x} ${player.y} ${player.z} 0.5 2`
    let spawnSparkleParticles = `execute as ${player.username} at @s run particle minecraft:end_rod ${player.x} ${player.y + 1.5} ${player.z} 0 0 0 0.08 100 force @s`
    let titleTimes = `title ${player.username} times 10 60 20`
    let showSubTitle = `title ${player.username} title {"text":"FTB Map is now active!","color":"dark_purple","bold":true}`
    let showTitle = `title ${player.username} subtitle {"text":"The world is yours to explore","color":"white"}`

    e.server.runCommandSilent(playBlastSound)
    e.server.runCommandSilent(playXpSound)
    e.server.runCommandSilent(spawnSparkleParticles)

    e.server.runCommandSilent(titleTimes)
    e.server.runCommandSilent(showTitle)
    e.server.runCommandSilent(showSubTitle)

    chartingDevice.shrink(1)
}