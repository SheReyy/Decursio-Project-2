global.spawnParrot = (itemstack, level, entity) => {
    if (!entity || !entity.isPlayer()) return itemstack
    if (level.isClientSide()) return itemstack

    const eggToVariant = {
        'decursio_companion:red_parrot_egg': 0,
        'decursio_companion:blue_parrot_egg': 1,
        'decursio_companion:lime_parrot_egg': 2,
        'decursio_companion:aqua_parrot_egg': 3,
        'decursio_companion:gray_parrot_egg': 4
    }

    const itemId = itemstack.id
    const variant = eggToVariant[itemId]
    if (variant === undefined) return itemstack
    const vec3 = entity.getLookAngle()
    const { x, eyeY: y, z } = entity

    const spawnX = x + vec3.x() * 3
    const spawnY = y + vec3.y() * 1.5 + 0.2
    const spawnZ = z + vec3.z() * 3

    const mob = level.createEntity("minecraft:parrot")
    mob.setPos(spawnX, spawnY, spawnZ)
    mob.mergeNbt({ Variant: variant })
    level.addFreshEntity(mob)

    if (!entity.isCreative()) {
        itemstack.shrink(1)
    }

    return itemstack
}


global.spawnCratedBabyAnimal = (itemstack, level, entity) => {
    if (!entity || !entity.isPlayer()) return itemstack
    if (level.isClientSide()) return itemstack

    const crateToEntity = {
        'decursio_companion:baby_pig_crate': 'minecraft:pig',
        'decursio_companion:baby_goat_crate': 'minecraft:goat',
        'decursio_companion:baby_cow_crate': 'minecraft:cow',
        'decursio_companion:baby_sheep_crate': 'minecraft:sheep'
    }

    const itemId = itemstack.id
    const entityId = crateToEntity[itemId]

    if (!entityId) return itemstack

    const lookVec = entity.getLookAngle()

    const spawnX = entity.x + lookVec.x() * 1.5
    const spawnY = entity.eyeY + lookVec.y() * 1.5
    const spawnZ = entity.z + lookVec.z() * 1.5

    const mob = level.createEntity(entityId)

    if (!mob) return itemstack

    mob.setPos(spawnX, spawnY, spawnZ)
    mob.setBaby(true)

    if (!level.addFreshEntity(mob)) return itemstack

    if (!entity.isCreative()) {
        itemstack.shrink(1)
    }

    return itemstack
}
