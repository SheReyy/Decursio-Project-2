// kubejsstudio item/block properties; re-apply merges by id
BlockEvents.modification(event => {
    event.modify('embers:raw_caminite_block', m => { m.destroySpeed = 0.6; m.explosionResistance = 0.6; m.requiresTool = false })
})
