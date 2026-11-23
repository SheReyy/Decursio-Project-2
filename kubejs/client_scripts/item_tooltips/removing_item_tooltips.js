// We're doing this to avoid the ItemEvents.modifyTooltips event (which is annoying to me :P)
const RemoveTooltipPriority = Java.loadClass('net.neoforged.bus.api.EventPriority')

NativeEvents.onEvent(RemoveTooltipPriority.LOWEST, 'net.neoforged.neoforge.event.entity.player.ItemTooltipEvent', e => { // so this gets loaded after any mod
  let item = e.getItemStack()
  let itemId = String(item.id)
  let text = e.getToolTip()
  let advancedTooltipsOn = e.getFlags().isAdvanced()

  if (text.size() == 0) return
  if (itemId == 'overgeared:unfired_tool_cast') {
    for (let i = 0; i < text.size(); i++) {
      let line = String(text.get(i).getString())

      if (line.includes('Fire in a furnace')) {
        text.remove(i)
        break
      }
    }
  }
})