ServerEvents.recipes(e => {
    e.remove({
        mod: 'techreborn', output: /techreborn:.*_storage_block_.*/, not: [
            { id: 'techreborn:iridium_reinforced_stone_storage_block_stairs' },
            { id: 'techreborn:iridium_reinforced_stone_storage_block_slab' },
            { id: 'techreborn:iridium_reinforced_stone_storage_block_wall' }
        ]
    })
})