const SpawnPlacementCheck = Java.loadClass('net.neoforged.neoforge.event.entity.living.MobSpawnEvent$SpawnPlacementCheck')
const SpawnResult = Java.loadClass('net.neoforged.neoforge.event.entity.living.MobSpawnEvent$SpawnPlacementCheck$Result')

NativeEvents.onEvent(SpawnPlacementCheck, e => {
    if (e.pos.y < 127) return
    let dim = String(e.getLevel().getLevel().dimension)
    if (dim == 'minecraft:the_nether' || dim == 'undergarden:undergarden') {
        e.setResult(SpawnResult.FAIL)
    }
})