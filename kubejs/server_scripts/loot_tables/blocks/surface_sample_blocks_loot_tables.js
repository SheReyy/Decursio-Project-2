LootJS.lootTables(e => {
    let sampleDrops = {
        'kubejs:blocks/decursio_bauxite_sample': null,
        'kubejs:blocks/decursio_certus_quartz_sample': null,
        'kubejs:blocks/decursio_copper_sample': 'emendatusenigmatica:copper_nugget',
        'kubejs:blocks/decursio_diamond_sample': null,
        'kubejs:blocks/decursio_fluorite_sample': null,
        'kubejs:blocks/decursio_garnet_sample': null,
        'kubejs:blocks/decursio_gold_sample': 'emendatusenigmatica:gold_nugget',
        'kubejs:blocks/decursio_iron_sample': 'emendatusenigmatica:iron_nugget',
        'kubejs:blocks/decursio_lead_sample': 'emendatusenigmatica:lead_nugget',
        'kubejs:blocks/decursio_lignite_coal_sample': null,
        'kubejs:blocks/decursio_moonstone_sample': null,
        'kubejs:blocks/decursio_nickel_sample': 'emendatusenigmatica:nickel_nugget',
        'kubejs:blocks/decursio_onyx_sample': null,
        'kubejs:blocks/decursio_osmium_sample': 'emendatusenigmatica:osmium_nugget',
        'kubejs:blocks/decursio_quartz_sample': null,
        'kubejs:blocks/decursio_saltpeter_sample': null,
        'kubejs:blocks/decursio_silver_sample': 'emendatusenigmatica:silver_nugget',
        'kubejs:blocks/decursio_tin_sample': 'emendatusenigmatica:tin_nugget',
        'kubejs:blocks/decursio_titanium_sample': 'emendatusenigmatica:titanium_nugget',
        'kubejs:blocks/decursio_topaz_sample': null,
        'kubejs:blocks/decursio_tungsten_sample': 'emendatusenigmatica:tungsten_nugget',
        'kubejs:blocks/decursio_uranium_sample': 'emendatusenigmatica:uranium_nugget'
    }

    Object.keys(sampleDrops).forEach(id => {
        let table = global.resetLootTable(e, id)
        let drop = sampleDrops[id]

        if (drop !== null) {
            table.createPool(pool => {
                pool.addEntry(LootEntry.ofItem(drop))
            })
        }
    })

    let flint = global.resetLootTable(e, 'kubejs:blocks/decursio_flint_sample')
    flint.createPool(pool => {
        pool.when(condition => {
            condition.randomChance(0.6)
        })
        pool.addEntry(LootEntry.ofItem('minecraft:flint'))
    })

    let clusters = {
        'emendatusenigmatica:garnet_cluster': 'irons_jewelry:garnet',
        'emendatusenigmatica:moonstone_cluster': 'irons_jewelry:moonstone',
        'emendatusenigmatica:onyx_cluster': 'irons_jewelry:onyx',
        'emendatusenigmatica:topaz_cluster': 'irons_jewelry:topaz'
    }

    Object.keys(clusters).forEach(block => {
        let id = block.replace(':', ':blocks/')
        let table = global.resetLootTable(e, id)
        let silkTouchDrop = LootEntry.ofItem(block)
        let normalDrop = LootEntry.ofItem(clusters[block])

        silkTouchDrop.matchTool(ItemFilter.hasEnchantment('minecraft:silk_touch'))

        table.createPool(pool => {
            pool.addEntry(LootEntry.alternative(silkTouchDrop, normalDrop))
        })
    })
})
