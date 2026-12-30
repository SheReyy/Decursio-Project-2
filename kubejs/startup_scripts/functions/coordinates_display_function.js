global.handleCoordinatesDisplay = (itemstack, level, entity) => {
    if (level.clientSide || !entity.isPlayer()) return itemstack

    let player = entity
    let x = player.blockX
    let y = player.blockY
    let z = player.blockZ

    if (itemstack.id == 'decursio_companion:wooden_astrolabe') {
        player.statusMessage = Text.translatable(`X: ${x} | Z: ${z}`)
    } else if (itemstack.id == 'decursio_companion:plumb_line') {
        player.statusMessage = Text.translatable(`Y: ${y}`)
    }

    return itemstack
}