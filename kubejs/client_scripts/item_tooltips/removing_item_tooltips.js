// We're doing this to avoid the ItemEvents.modifyTooltips event (which is annoying to me :P)
const RemoveTooltipPriority = Java.loadClass('net.neoforged.bus.api.EventPriority')

NativeEvents.onEvent(RemoveTooltipPriority.LOWEST, 'net.neoforged.neoforge.event.entity.player.ItemTooltipEvent', e => { // so this gets loaded after any mod
  let item = e.getItemStack()
  let itemId = String(item.id)
  let text = e.getToolTip()
  let advancedTooltipsOn = e.getFlags().isAdvanced()

  // removing unwanted tooltips
  let noWeirdTooltips = [
    'ytech:pebble',
    'minecraft:copper_ingot'
  ]

  if (noWeirdTooltips.includes(itemId)) {
    if (text.size() == 0) return

    // copper needs special treatment apparently -_-
    if (itemId == 'minecraft:copper_ingot') {
      for (let i = 0; i < text.size(); i++) {
        let line = String(text.get(i).getString())

        if (line.includes('Heat:')) {
          text.remove(i)
          break
        }
      }
    } else if (text.size() > 1) {
      text.remove(1)
    }

  }
})