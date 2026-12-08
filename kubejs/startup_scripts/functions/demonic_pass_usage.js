const decursioStageBinginds = Java.loadClass('com.decursioteam.decursio_stages.compat.kubejs.StageBindings')

global.handleDemonicPass = (itemstack, level, entity) => {
    if (level.clientSide || !entity.isPlayer()) return itemstack

    let player = entity
    let server = level.server

    if (decursioStageBinginds.has(player, 'nether')) {
        player.statusMessage = Text.translatable("I can already access the Nether!")
        return itemstack
    }

    decursioStageBinginds.add(player, 'nether')

    let playXpSound = `execute at ${player.username} run playsound minecraft:entity.player.levelup player ${player.username} ~ ~ ~ 1 1`

    if (player.isCreative()) {
        player.statusMessage = Text.translatable('Nether access granted!')
        server.runCommandSilent(playXpSound)
        return itemstack
    }

    player.sendData('decursio_companion:nether_demonic_pass_animation')

    server.runCommandSilent(`execute at ${player.username} run playsound minecraft:entity.generic.explode player ${player.username} ~ ~ ~ 0.5 2`)
    server.runCommandSilent(playXpSound)
    server.runCommandSilent(`execute at ${player.username} run particle minecraft:end_rod ~ ~1.5 ~ 0 0 0 0.08 100 force ${player.username}`)

    server.runCommandSilent(`title ${player.username} times 10 60 20`)
    server.runCommandSilent(`title ${player.username} subtitle {"text":"Enjoy the warm atmosphere","color":"white"}`)
    server.runCommandSilent(`title ${player.username} title {"text":"Nether access granted!","color":"dark_purple","bold":true}`)

    itemstack.shrink(1)
    return itemstack
}