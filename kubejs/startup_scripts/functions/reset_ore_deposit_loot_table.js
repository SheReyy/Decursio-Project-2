global.resetLootTable = (e, id) => {
    let table

    if (e.hasLootTable(id)) {
        table = e.getLootTable(id)
        table.clear()
    } else {
        table = e.create(id, LootType.BLOCK)
    }

    return table
}
