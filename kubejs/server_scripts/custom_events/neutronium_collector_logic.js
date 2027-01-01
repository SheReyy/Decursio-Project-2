const NC_Tile = Java.loadClass('committee.nova.mods.avaritia.common.tile.NeutronCollectorTile')
const NC_BlackHole = Java.loadClass('rearth.oritech.block.entity.accelerator.BlackHoleBlockEntity')
const NC_TiabEntity = Java.loadClass('org.mangorage.tiab.common.entities.TimeAcceleratorEntity')
const NC_AABB = Java.loadClass('net.minecraft.world.phys.AABB')

const NC_FED_GRACE_TICKS = 60
const trackedCollectors = {}

function collectorKey(level, pos) {
    return `${level.dimension}:${pos.x},${pos.y},${pos.z}`
}

function trackCollector(level, pos) {
    if (!level || level.isClientSide()) return
    let key = collectorKey(level, pos)
    if (!trackedCollectors[key]) {
        trackedCollectors[key] = { level: level, pos: pos.immutable(), frozen: null }
    }
}

function untrackCollector(level, pos) {
    if (!level || level.isClientSide()) return
    delete trackedCollectors[collectorKey(level, pos)]
}

function isBlackHoleFed(bh, gameTime) {
    if (bh.currentlyPullingFrom != null) return true
    if (bh.pullingStartedAt > 0) {
        return (gameTime - (bh.pullingStartedAt + bh.pullTime)) <= NC_FED_GRACE_TICKS
    }
    return false
}

function setCollectorFrozen(level, pos, tile, shouldFreeze, entry) {
    if (entry.frozen === shouldFreeze) return
    let chunk = level.getChunkAt(pos)
    if (shouldFreeze) {
        chunk.neruina$removeBlockEntityTicker(pos)
        let iter = level.getEntitiesOfClass(NC_TiabEntity, new NC_AABB(pos)).iterator()
        while (iter.hasNext()) iter.next().discard()
    } else {
        chunk.addAndRegisterBlockEntity(tile)
    }
    entry.frozen = shouldFreeze
}

BlockEvents.placed('avaritia:neutron_collector', e => {
    let level = e.level
    if (level.isClientSide()) return

    let pos = e.block.pos
    let aboveBe = level.getBlockEntity(pos.above())
    if (!(aboveBe instanceof NC_BlackHole)) {
        if (e.entity && e.entity.isPlayer()) {
            e.entity.statusMessage = Text.translatable('I should place this directly below a Black Hole')
        }
        e.cancel()
        return
    }

    trackCollector(level, pos)
    // Immediatly freezing the tile entity if the black hole is not fed
    if (!isBlackHoleFed(aboveBe, level.getTime())) {
        let key = collectorKey(level, pos)
        level.server.scheduleInTicks(1, () => {
            let entry = trackedCollectors[key]
            if (!entry || !level.isLoaded(pos)) return
            let tile = level.getBlockEntity(pos)
            let bh = level.getBlockEntity(pos.above())
            if (tile instanceof NC_Tile && bh instanceof NC_BlackHole && !isBlackHoleFed(bh, level.getTime())) {
                setCollectorFrozen(level, pos, tile, true, entry)
            }
        })
    }
})

BlockEvents.broken('avaritia:neutron_collector', e => {
    untrackCollector(e.level, e.block.pos)
})

BlockEvents.broken('oritech:black_hole_block', e => {
    let level = e.level
    if (level.isClientSide()) return
    let belowPos = e.block.pos.below()
    if (level.getBlockEntity(belowPos) instanceof NC_Tile) {
        untrackCollector(level, belowPos)
        level.destroyBlock(belowPos, true)
    }
})

BlockEvents.rightClicked('avaritia:neutron_collector', e => {
    let level = e.level
    if (level.isClientSide()) return
    let pos = e.block.pos
    trackCollector(level, pos)

    let aboveBe = level.getBlockEntity(pos.above())
    if (aboveBe instanceof NC_BlackHole && !isBlackHoleFed(aboveBe, level.getTime())) {
        if (e.item.id == 'tiab:time_in_a_bottle') e.cancel()
    }
})

NativeEvents.onEvent('net.neoforged.neoforge.event.level.ChunkEvent$Load', e => {
    let level = e.level
    if (!level || level.isClientSide()) return
    let iter = e.chunk.getBlockEntities().values().iterator()
    while (iter.hasNext()) {
        let be = iter.next()
        if (be instanceof NC_Tile) trackCollector(level, be.getBlockPos())
    }
})

NativeEvents.onEvent('net.neoforged.neoforge.event.level.ChunkEvent$Unload', e => {
    let level = e.level
    if (!level || level.isClientSide()) return
    let iter = e.chunk.getBlockEntities().keySet().iterator()
    while (iter.hasNext()) {
        untrackCollector(level, iter.next())
    }
})

ServerEvents.tick(e => {
    if (e.server.tickCount % 20 != 0) return

    let keys = Object.keys(trackedCollectors)
    if (keys.length == 0) return

    for (let i = 0; i < keys.length; i++) {
        let key = keys[i]
        let entry = trackedCollectors[key]
        let level = entry.level
        let pos = entry.pos

        if (!level.isLoaded(pos)) continue

        let tile = level.getBlockEntity(pos)
        if (!(tile instanceof NC_Tile)) {
            delete trackedCollectors[key]
            continue
        }

        let aboveBe = level.getBlockEntity(pos.above())
        if (!(aboveBe instanceof NC_BlackHole)) {
            delete trackedCollectors[key]
            level.destroyBlock(pos, true)
            continue
        }

        let fed = isBlackHoleFed(aboveBe, level.getTime())
        setCollectorFrozen(level, pos, tile, !fed, entry)
    }
})