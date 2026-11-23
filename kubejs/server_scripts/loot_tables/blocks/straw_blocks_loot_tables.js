LootJS.lootTables(e => {
    let slab = global.resetLootTable(e, 'farmersdelight:blocks/straw_bale_slab')
    slab.createPool(pool => {
        pool.addCustomEntry({
            'type': 'minecraft:item',
            'name': 'farmersdelight:straw_bale_slab',
            'functions': [
                {
                    'function': 'minecraft:set_count',
                    'conditions': [
                        {
                            'condition': 'minecraft:block_state_property',
                            'block': 'farmersdelight:straw_bale_slab',
                            'properties': {
                                'type': 'double'
                            }
                        }
                    ],
                    'count': 2
                },
                {
                    'function': 'minecraft:explosion_decay'
                }
            ]
        })
    })
})
