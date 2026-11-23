// This bucket can't insert liquids into other tanks.
// This will require additional logic.
// Because this is a clay bucket and not a nuclear reactor, it will be kept simple for now
BlockEvents.rightClicked(e => {
    if (e.item.id != 'firstworks:water_clay_bucket') return

    let block = String(e.block.id)

    let isFirstworksBarrel = /^firstworks:.*barrel$/.test(block)

    if (isFirstworksBarrel && !e.player.isShiftKeyDown()) return

    if (!e.player.isCreative()) {
        e.player.setItemInHand(e.hand, Item.of('firstworks:clay_bucket'))
        e.player.statusMessage = Text.translatable("Fudge! I can't place water with this thing..")
    }

    e.cancel()
})
