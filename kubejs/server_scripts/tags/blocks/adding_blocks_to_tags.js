// Listen to the block tag event
ServerEvents.tags('block', e => {
    e.add('c:storage_blocks/salt', ['mekanism:block_salt'])
    e.add('framedblocks:frameable', ['goety:shade_glass'])
})