// Actual loot is handled with kubejs
// this only makes the drops float/glow/be invincible
const FLOATING_ITEMS = {
    'avaritia:infinity_catalyst': null,
    'dog:music_disc_eulogy': null
}

const handleFloatingDrop = e => {
    if (e.level.isClientSide() || !e.entity.item) return
    let id = e.entity.item.id
    if (!Object.prototype.hasOwnProperty.call(FLOATING_ITEMS, id)) return
    global.makeFloatingInvincibleDrop(e.entity, FLOATING_ITEMS[id], true)
}

EntityEvents.spawned('minecraft:item', handleFloatingDrop)
EntityEvents.spawned('avaritia:immortal', handleFloatingDrop)