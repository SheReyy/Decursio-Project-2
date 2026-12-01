const PARROT_EGG_VARIANTS = {
    'decursio_companion:red_parrot_egg': 0,
    'decursio_companion:blue_parrot_egg': 1,
    'decursio_companion:lime_parrot_egg': 2,
    'decursio_companion:aqua_parrot_egg': 3,
    'decursio_companion:gray_parrot_egg': 4
}

const CRATED_BABY_ENTITIES = {
    'decursio_companion:baby_pig_crate': 'minecraft:pig',
    'decursio_companion:baby_goat_crate': 'minecraft:goat',
    'decursio_companion:baby_cow_crate': 'minecraft:cow',
    'decursio_companion:baby_sheep_crate': 'minecraft:sheep'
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

global.spawnCratedBabyAnimal = (itemstack, level, entity) => {
    if (!entity || !entity.isPlayer()) return itemstack
    if (level.isClientSide()) return itemstack

    let itemId = itemstack.id
    let entityId = CRATED_BABY_ENTITIES[itemId]

    if (!entityId) return itemstack

    let lookVec = entity.getLookAngle()

    let spawnX = entity.x + lookVec.x() * 1.5
    let spawnY = entity.eyeY + lookVec.y() * 1.5
    let spawnZ = entity.z + lookVec.z() * 1.5

    let mob = level.createEntity(entityId)

    if (!mob) return itemstack

    mob.setPos(spawnX, spawnY, spawnZ)
    mob.setBaby(true)

    if (!level.addFreshEntity(mob)) return itemstack

    if (!entity.isCreative()) {
        itemstack.shrink(1)
    }

    return itemstack
}
