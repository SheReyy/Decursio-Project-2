// kubejsstudio item tags; re-apply merges by tag id
ServerEvents.tags('item', event => {
    event.removeAll('c:gems/bitumen')
    event.add('c:gems/bitumen', 'emendatusenigmatica:bitumen_gem', 'immersivepetroleum:bitumen')
    event.removeAll('c:bitumen')
    event.removeAll('c:ingots/draconium_awakened')
    event.add('c:ingots/awakened_draconium', 'draconicevolution:awakened_draconium_ingot')
    event.add('c:storage_blocks/charcoal', 'betterend:charcoal_block')
    event.add('c:gems/coke', 'modern_industrialization:coke', 'immersiveengineering:coal_coke')
    event.add('c:gems/petcoke', 'immersivepetroleum:petcoke')
    event.add('c:storage_blocks/coke', 'immersiveengineering:coke')
})
