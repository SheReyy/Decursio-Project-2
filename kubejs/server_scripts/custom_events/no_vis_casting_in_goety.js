/* ===================================================================================
// Removed for now
// ===================================================================================
// With thauma-goety foci, you can use thaumaturge spells with soul energy from goety
// Since I don't want that to happen, I'm taking the liberty of removing the ability to cast anything from thaumaturge
const ThaumaturgeOnGoetyWand = Java.loadClass('com.kazakhpox.goetyfocuses.ThaumaturgeOnGoetyWand')

function cancelThaumaturgeFocus(e) {
    if (e.item.isEmpty() || !String(e.item.mod).startsWith('goety')) return

    let focus = ThaumaturgeOnGoetyWand.focusOf(e.item)
    if (!focus.isEmpty()) {
        e.player.statusMessage = Text.translatable('This focus cannot perform on necrotic energies!').darkPurple()
        e.cancel()
    }
}

ItemEvents.rightClicked(cancelThaumaturgeFocus)
BlockEvents.rightClicked(cancelThaumaturgeFocus)
*/