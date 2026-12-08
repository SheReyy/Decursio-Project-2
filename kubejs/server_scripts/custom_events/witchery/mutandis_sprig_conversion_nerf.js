// Mutandis and the Mutating Sprig can be used to obtain Rotten Saplings from goety
BlockEvents.rightClicked('goety:haunted_sapling', e => {
    if (e.item.id != 'witchery:mutandis_extremis' && e.item.id != 'witchery:mutating_sprig') return

    e.block.set('goety:rotten_sapling')
    if (e.item.id == 'witchery:mutandis_extremis' && !e.player.isCreative()) e.item.shrink(1)
    e.player.swing(e.hand, true)
    e.server.runCommandSilent(`execute in ${e.level.dimension} positioned ${e.block.x + 0.5} ${e.block.y + 0.5} ${e.block.z + 0.5} run particle minecraft:enchanted_hit ~ ~ ~ 0.3 0.3 0.3 0.05 8`)
    e.server.runCommandSilent(`execute in ${e.level.dimension} positioned ${e.block.x + 0.5} ${e.block.y + 0.5} ${e.block.z + 0.5} run playsound minecraft:entity.item.pickup block @a ~ ~ ~ 1 1`)
    e.cancel()
})