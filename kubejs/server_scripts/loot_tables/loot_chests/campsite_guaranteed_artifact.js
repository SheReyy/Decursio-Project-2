LootJS.lootTables(e => {
    let lootTableId = 'artifacts:chests/campsite_chest'

    if (!e.hasLootTable(lootTableId)) {
        console.error('Loot table not found: ' + lootTableId)
        return
    }

    let lootTable = e.getLootTable(lootTableId)
    let artifactPool = lootTable.getPoolByName('artifact')

    if (artifactPool === null) {
        console.error('Artifact pool not found in loot table: ' + lootTableId)
        return
    }

    artifactPool.getConditions().clear()
})
