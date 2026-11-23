const ShearingEvent = Java.loadClass('net.neoforged.neoforge.event.entity.player.PlayerInteractEvent$EntityInteract')
const ShearingPriority = Java.loadClass('net.neoforged.bus.api.EventPriority')
const ShearingAbilities = Java.loadClass('net.neoforged.neoforge.common.ItemAbilities')
const ShearingEntityType = Java.loadClass('net.minecraft.world.entity.EntityType')
const ShearingFleece = Java.loadClass('com.nstut.firstworks.content.ColoredFleeceItem')
const ShearingSounds = Java.loadClass('net.minecraft.sounds.SoundEvents')
const ShearingGameEvent = Java.loadClass('net.minecraft.world.level.gameevent.GameEvent')
const ShearingHand = Java.loadClass('net.minecraft.world.InteractionHand')
const ShearingSlot = Java.loadClass('net.minecraft.world.entity.EquipmentSlot')
const ShearingResult = Java.loadClass('net.minecraft.world.InteractionResult')

NativeEvents.onEvent(ShearingPriority.HIGH, ShearingEvent, e => {
    if (e.getLevel().isClientSide()) return
    if (!e.itemStack.canPerformAction(ShearingAbilities.SHEARS_DIG)) return

    let sheep = e.target
    let sheepId = String(ShearingEntityType.getKey(sheep.getType()))
    let sheepTypes = ['minecraft:sheep', 'twilightforest:bighorn_sheep']

    if (!sheepTypes.includes(sheepId)) return
    if (!sheep.readyForShearing()) return

    let count = 2 + sheep.getRandom().nextInt(2)
    let fleece = ShearingFleece.create(Item.of('firstworks:raw_fleece').getItem(), sheep.getColor(), count)

    e.setCancellationResult(ShearingResult.sidedSuccess(false))
    e.setCanceled(true)
    sheep.playSound(ShearingSounds.SHEEP_SHEAR, 1.0, 1.0)
    sheep.setSheared(true)
    sheep.gameEvent(ShearingGameEvent.SHEAR, e.entity)
    sheep.spawnAtLocation(fleece)

    if (e.hand == ShearingHand.MAIN_HAND) {
        e.itemStack.hurtAndBreak(1, e.entity, ShearingSlot.MAINHAND)
    } else {
        e.itemStack.hurtAndBreak(1, e.entity, ShearingSlot.OFFHAND)
    }
})
