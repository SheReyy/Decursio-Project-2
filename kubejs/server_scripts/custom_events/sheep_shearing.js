const ShearingFleece = Java.loadClass('com.nstut.firstworks.content.ColoredFleeceItem')
const ShearingSounds = Java.loadClass('net.minecraft.sounds.SoundEvents')
const ShearingGameEvent = Java.loadClass('net.minecraft.world.level.gameevent.GameEvent')

NativeEvents.onEvent('high', 'net.neoforged.neoforge.event.entity.player.PlayerInteractEvent$EntityInteract', e => {
    if (e.getLevel().isClientSide()) return
    if (!e.itemStack.canPerformAction('shears_dig')) return

    let sheep = e.target
    let sheepId = String(sheep.type)
    let sheepTypes = ['minecraft:sheep', 'twilightforest:bighorn_sheep']

    if (!sheepTypes.includes(sheepId)) return
    if (!sheep.readyForShearing()) return

    let count = 2 + sheep.getRandom().nextInt(2)
    let fleece = ShearingFleece.create(Item.getItem('firstworks:raw_fleece'), sheep.getColor(), count)

    e.setCancellationResult('consume')
    e.setCanceled(true)
    sheep.playSound(ShearingSounds.SHEEP_SHEAR, 1.0, 1.0)
    sheep.setSheared(true)
    sheep.gameEvent(ShearingGameEvent.SHEAR, e.entity)
    sheep.spawnAtLocation(fleece)

    e.itemStack.hurtAndBreak(1, e.entity, String(e.hand) === 'MAIN_HAND' ? 'mainhand' : 'offhand')
})
