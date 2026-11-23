//priority: 100

// The script picks a random minimum distance between deposits of the same main material.
// Edit min and max separately for each dimension. Set both to 0 to disable the same-material limit.
const DEPOSIT_DISTANCES = {
    'minecraft:overworld':           { min: 200, max: 300 },
    'minecraft:the_nether':          { min: 200, max: 300 },
    'minecraft:the_end':             { min: 200, max: 300 },
    'undergarden:undergarden':       { min: 200, max: 300 },
    'eternal_starlight:starlight':   { min: 200, max: 300 },
    'ad_astra:moon':                 { min: 200, max: 300 },
    'ad_astra:mars':                 { min: 200, max: 300 },
    'ad_astra:mercury':              { min: 200, max: 300 },
    'ad_astra:venus':                { min: 200, max: 300 },
    'ad_astra:glacio':               { min: 200, max: 300 }
}

// Used for dimensions that are not listed above.
const DEFAULT_DEPOSIT_DISTANCE = { min: 200, max: 300 }

// Minimum distance between all tracked deposits, regardless of material.
const MIN_DISTANCE_ALL_DEPOSITS = 50

// EE dikes choose another point inside the same chunk. This extra margin keeps
// their actual starting point from being closer than the configured distance.
const DIKE_MARGIN = 23
const DEPOSIT_BUCKET_SIZE = 32
const DepositLock = Java.loadClass('java.util.concurrent.locks.ReentrantLock')
const DepositWorlds = Java.loadClass('java.util.IdentityHashMap')
let depositLock = new DepositLock()
let depositWorlds = new DepositWorlds()

// Each bucket covers a small part of one dimension. Buckets are loaded only
// when needed, so checking a deposit does not scan all generated deposits.
global.decursioDepositBucket = (world, key) => {
    if (world.buckets[key]) return world.buckets[key]

    let entries = []
    if (!world.knownBuckets[key]) return entries

    let saved = String(world.saved.getString(key))
    if (!saved) return entries

    if (saved) {
        saved.split(';').forEach(position => {
            let values = position.split(',')
            if (values.length !== 3) throw new Error('Invalid saved deposit position: ' + position)

            let x = Number(values[0])
            let z = Number(values[1])
            let margin = Number(values[2])
            if (!Number.isFinite(x) || !Number.isFinite(z) || !Number.isFinite(margin)) {
                throw new Error('Invalid saved deposit coordinates: ' + position)
            }
            entries.push({ x: x, z: z, margin: margin })
        })
    }

    world.buckets[key] = entries
    return entries
}

// Group saved material buckets by dimension and location for the 50-block check.
global.decursioIndexDepositBucket = (world, key) => {
    let parts = key.split('|')
    let location = parts[0] + '|' + parts[2] + '|' + parts[3]
    if (!world.locationBuckets[location]) world.locationBuckets[location] = []
    world.locationBuckets[location].push(key)
}

global.decursioDepositWorld = (server) => {
    let world = depositWorlds.get(server)
    if (world !== null) return world

    let data = server.persistentData
    let saved = data.getCompound('decursio_deposit_spacing_by_material')
    // Aceste obiecte sunt completate cu zonele si coordonatele descoperite in lume.
    world = { data: data, saved: saved, buckets: {}, knownBuckets: {}, locationBuckets: {}, dirty: {} }
    let savedKeys = saved.getAllKeys().iterator()
    while (savedKeys.hasNext()) {
        let key = String(savedKeys.next())
        world.knownBuckets[key] = true
        global.decursioIndexDepositBucket(world, key)
    }
    depositWorlds.put(server, world)
    return world
}

// Called before EE starts generating each dike, sphere or geode.
global.decursioReserveDeposit = (level, origin, type, material) => {
    let serverLevel = level.getLevel()
    let server = serverLevel.server
    let dimension = String(serverLevel.dimension)
    let limits = DEPOSIT_DISTANCES[dimension]
    if (!limits) limits = DEFAULT_DEPOSIT_DISTANCE

    let min = Number(limits.min)
    let max = Number(limits.max)
    if (!Number.isFinite(min) || !Number.isFinite(max) ||
        min < 0 || max < min || !Number.isInteger(min) || !Number.isInteger(max)) {
        throw new Error('Invalid deposit distance for ' + dimension + ': min=' + min + ', max=' + max)
    }
    if (max === 0 && MIN_DISTANCE_ALL_DEPOSITS === 0) return { disabled: true }

    let distance = Math.floor(Math.random() * (max - min + 1)) + min
    let x = Number(origin.x)
    let z = Number(origin.z)
    let margin = 0
    if (type === 'emendatusenigmatica:dike_deposit') margin = DIKE_MARGIN

    let bucketX = Math.floor(x / DEPOSIT_BUCKET_SIZE)
    let bucketZ = Math.floor(z / DEPOSIT_BUCKET_SIZE)
    let search = Math.ceil((distance + margin + DIKE_MARGIN) / DEPOSIT_BUCKET_SIZE)

    depositLock.lock()
    try {
        let world = global.decursioDepositWorld(server)

        if (max > 0) for (let dx = -search; dx <= search; dx++) {
            for (let dz = -search; dz <= search; dz++) {
                let key = dimension + '|' + material + '|' + (bucketX + dx) + '|' + (bucketZ + dz)
                let entries = global.decursioDepositBucket(world, key)

                for (let i = 0; i < entries.length; i++) {
                    let other = entries[i]
                    let differenceX = x - other.x
                    let differenceZ = z - other.z
                    let required = distance + margin + other.margin
                    let distanceSquared = differenceX * differenceX + differenceZ * differenceZ
                    if (distanceSquared < required * required) return null
                }
            }
        }

        // Check the minimum distance against every material, including pending placements.
        let allSearch = Math.ceil((MIN_DISTANCE_ALL_DEPOSITS + margin + DIKE_MARGIN) / DEPOSIT_BUCKET_SIZE)
        if (MIN_DISTANCE_ALL_DEPOSITS > 0) {
            for (let dx = -allSearch; dx <= allSearch; dx++) {
                for (let dz = -allSearch; dz <= allSearch; dz++) {
                    let location = dimension + '|' + (bucketX + dx) + '|' + (bucketZ + dz)
                    let keys = world.locationBuckets[location] || []
                    for (let i = 0; i < keys.length; i++) {
                        let entries = global.decursioDepositBucket(world, keys[i])
                        for (let j = 0; j < entries.length; j++) {
                            let other = entries[j]
                            let differenceX = x - other.x
                            let differenceZ = z - other.z
                            let required = MIN_DISTANCE_ALL_DEPOSITS + margin + other.margin
                            let distanceSquared = differenceX * differenceX + differenceZ * differenceZ
                            if (distanceSquared < required * required) return null
                        }
                    }
                }
            }
        }

        let key = dimension + '|' + material + '|' + bucketX + '|' + bucketZ
        let entries = global.decursioDepositBucket(world, key)
        // Keep this reservation in memory until generation has finished.
        let entry = { x: x, z: z, margin: margin, pending: true }
        entries.push(entry)
        world.buckets[key] = entries
        if (!world.knownBuckets[key]) {
            world.knownBuckets[key] = true
            global.decursioIndexDepositBucket(world, key)
        }
        return { world: world, key: key, entry: entry }
    } finally {
        depositLock.unlock()
    }
}

// Only successful deposits keep their place. Failed attempts release it.
global.decursioFinishDeposit = (reservation, generated) => {
    if (!reservation || reservation.disabled) return
    depositLock.lock()
    try {
        let entries = reservation.world.buckets[reservation.key]
        let index = entries.indexOf(reservation.entry)
        if (index < 0) return
        if (generated) {
            reservation.entry.pending = false
            reservation.world.dirty[reservation.key] = true
        } else {
            entries.splice(index, 1)
        }
    } finally {
        depositLock.unlock()
    }
}

// Run on the server thread so persistent data is never modified by worldgen workers.
global.decursioSaveDepositSpacing = (server) => {
    depositLock.lock()
    try {
        let world = depositWorlds.get(server)
        if (world === null) return

        let keys = Object.keys(world.dirty)
        if (keys.length === 0) return

        keys.forEach(key => {
            let positions = []
            world.buckets[key].forEach(entry => {
                if (!entry.pending) positions.push(entry.x + ',' + entry.z + ',' + entry.margin)
            })
            world.saved.putString(key, positions.join(';'))
            delete world.dirty[key]
        })
        world.data.put('decursio_deposit_spacing_by_material', world.saved)
    } finally {
        depositLock.unlock()
    }
}

global.decursioForgetDepositWorld = (server) => {
    global.decursioSaveDepositSpacing(server)
    depositLock.lock()
    try {
        depositWorlds.remove(server)
    } finally {
        depositLock.unlock()
    }
}
