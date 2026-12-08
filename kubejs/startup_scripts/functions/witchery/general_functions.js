const werewolfLeveling = Java.loadClass('dev.sterner.witchery.feature.affliction.werewolf.WerewolfLeveling')
const vampireLeveling = Java.loadClass('dev.sterner.witchery.feature.affliction.vampire.VampireLeveling')
const covenPlayerAttachment = Java.loadClass('dev.sterner.witchery.feature.coven.CovenPlayerAttachment')
const familiarLevelAttachment = Java.loadClass('dev.sterner.witchery.feature.familiar.FamiliarLevelAttachment')

// Re-syncs Vampire and Werewolf abilities in order so the active affliction takes priority
global.syncWitcheryAbilities = (player) => {
    if (global.getWitcheryLevel(player, 'vampire') > 0) {
        werewolfLeveling.INSTANCE.syncAbilities(player)
        vampireLeveling.INSTANCE.syncAbilities(player)
    } else {
        vampireLeveling.INSTANCE.syncAbilities(player)
        werewolfLeveling.INSTANCE.syncAbilities(player)
    }
}

// Reads affliction level ('vampire' or 'werewolf') from player attachment NBT
global.getWitcheryLevel = (player, affliction) => {
    return player.nbt
        .getCompound('neoforge:attachments')
        .getCompound(`witchery:${affliction}`)
        .getInt('level')
}

// Returns total active coven members (alive NPC witches + player members)
global.getWitcheryCovenSize = (player) => {
    let data = covenPlayerAttachment.getData(player)
    let activeWitches = 0
    data.covenWitches.forEach(witch => {
        if (witch.isActive()) activeWitches++
    })
    return activeWitches + data.playerMembers.size()
}

// Checks if the player has a living bound Witchery familiar of the given type (cat, owl, frog)
global.hasWitcheryFamiliar = (player, entityId) => {
    let found = false
    player.server.getAllLevels().forEach(level => {
        if (found) return
        familiarLevelAttachment.getData(level).familiarList.forEach(entry => {
            if (!entry.dead && entry.owner.equals(player.uuid) && String(entry.entityTag.getString('id')) == entityId) {
                found = true
            }
        })
    })
    return found
}