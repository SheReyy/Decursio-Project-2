const BlockTags = Java.loadClass('net.minecraft.tags.BlockTags')
const AnvilBlock = Java.loadClass('net.minecraft.world.level.block.AnvilBlock')

NativeEvents.onEvent('net.neoforged.neoforge.event.entity.EntityLeaveLevelEvent', e => {
    let level = e.level
    let entity = e.entity
    if (level.clientSide) return
    if (entity.type != 'minecraft:falling_block') return
    if (String(entity.removalReason) != 'KILLED') return
    if (!(entity.blockState.block instanceof AnvilBlock)) return

    let pos = entity.blockPosition()
    let bhPos = null

    if (level.getBlock(pos).id == 'oritech:black_hole_block') {
        bhPos = pos
    } else if (level.getBlock(pos).below().id == 'oritech:black_hole_block') {
        bhPos = pos.below()
    } else {
        bhPos = null
    }
    if (!bhPos) return

    let belowPos = bhPos.below()
    if (level.getBlock(belowPos).id != 'cookingforblockheads:milk_jar') return

    level.runCommandSilent(`playsound minecraft:block.anvil.destroy block @a ${bhPos.x} ${bhPos.y} ${bhPos.z} 1 1`)
    level.runCommandSilent(`particle minecraft:explosion ${bhPos.x} ${bhPos.y} ${bhPos.z} 0.2 0.2 0.2 0.5 10 force @a`)
    level.getBlock(bhPos).set('minecraft:air')

    level.getBlock(belowPos).set('minecraft:air')

    level.server.scheduleInTicks(2, () => {
        let dropBlock = level.getBlock(belowPos)
        global.refillTiab(Item.of('tiab:time_in_a_bottle')) // otherwise it goes BOOM -_- and raises my blood pressure
        dropBlock.popItem(Item.of('tiab:time_in_a_bottle'))
    })
})