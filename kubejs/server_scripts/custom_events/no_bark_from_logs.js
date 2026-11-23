const FirstworksBarkToolEvent = Java.loadClass(
    'net.neoforged.neoforge.event.level.BlockEvent$BlockToolModificationEvent'
)

const FirstworksBarkEventPriority = Java.loadClass(
    'net.neoforged.bus.api.EventPriority'
)

let activeStripping = {}
let strippingTick = -1

function isServerStripping(e) {
    if (e.getLevel().isClientSide()) return false
    if (e.isSimulated()) return false
    if (String(e.getItemAbility().name()) !== 'axe_strip') return false

    return true
}

function strippingKey(level, pos) {
    let dimension = String(level.dimension)

    return dimension + '/' + pos.getX() + '/' + pos.getY() + '/' + pos.getZ()
}

NativeEvents.onEvent(
    FirstworksBarkEventPriority.HIGHEST,
    FirstworksBarkToolEvent,
    e => {
        if (!isServerStripping(e)) return

        let level = e.getLevel()
        let tick = level.gameTime

        if (strippingTick !== tick) {
            activeStripping = {}
            strippingTick = tick
        }

        let key = strippingKey(level, e.getPos())
        activeStripping[key] = true
    }
)

NativeEvents.onEvent(
    FirstworksBarkEventPriority.LOWEST,
    FirstworksBarkToolEvent,
    e => {
        if (!isServerStripping(e)) return

        let key = strippingKey(e.getLevel(), e.getPos())
        delete activeStripping[key]
    }
)

EntityEvents.spawned('minecraft:item', e => {
    if (String(e.entity.getItem().id) !== 'firstworks:tree_bark') return
    if (e.level.gameTime !== strippingTick) return

    let key = strippingKey(e.level, e.entity.blockPosition())
    if (!activeStripping[key]) return

    delete activeStripping[key]
    e.cancel()
})
