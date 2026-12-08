const PARROT_EGG_VARIANTS = {
    'decursio_companion:red_parrot_egg': 0,
    'decursio_companion:blue_parrot_egg': 1,
    'decursio_companion:lime_parrot_egg': 2,
    'decursio_companion:aqua_parrot_egg': 3,
    'decursio_companion:gray_parrot_egg': 4
}

global.spawnParrot = (itemstack, level, entity) => {
    if (!entity || !entity.isPlayer()) return itemstack
    if (level.isClientSide()) return itemstack

    let itemId = itemstack.id
    let variant = PARROT_EGG_VARIANTS[itemId]
    if (variant === undefined) return itemstack
    let vec3 = entity.getLookAngle()
    let { x, eyeY: y, z } = entity

    let spawnX = x + vec3.x() * 3
    let spawnY = y + vec3.y() * 1.5 + 0.2
    let spawnZ = z + vec3.z() * 3

    let mob = level.createEntity('minecraft:parrot')
    mob.setPos(spawnX, spawnY, spawnZ)
    mob.mergeNbt({ Variant: variant })
    level.addFreshEntity(mob)

    if (!entity.isCreative()) {
        itemstack.shrink(1)
    }

    return itemstack
}