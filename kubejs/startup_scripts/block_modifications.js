// Block Modifications (Ported from KubeJS Studio)
BlockEvents.modification(e => {
    e.modify('embers:raw_caminite_block', m => { m.destroySpeed = 0.6; m.explosionResistance = 0.6; m.requiresTool = false })
})
