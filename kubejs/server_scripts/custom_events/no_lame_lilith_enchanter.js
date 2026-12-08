// No idea why Lilith can be used as an enchanter, but yeah
// This is a workaround to prevent her from being used as one
ItemEvents.entityInteracted(e => {
    if (e.target.type !== 'witchery:lilith') return
    if (e.item.isEmpty()) return
    if (e.item.isEnchantable() && !e.item.isEnchanted()) {
        e.cancel()
    }
})