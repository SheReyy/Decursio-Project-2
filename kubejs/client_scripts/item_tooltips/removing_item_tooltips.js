// We're doing this to avoid the ItemEvents.modifyTooltips event (which is annoying to me :P)
NativeEvents.onEvent('low', 'net.neoforged.neoforge.event.entity.player.ItemTooltipEvent', e => { // so this gets loaded after any mod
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

  if (itemId == 'witchery:sunstone_pendant' && !String(text.get(0).getString()).includes('(Empowered)')) {
    for (let i = 0; i < text.size(); i++) {
      let line = String(text.get(i).getString())

      if (line.includes('Disabled in Config.')) {
        text.remove(i)
        break
      }
    }
  }

  if (itemId == 'goety:crone_hat') {
    for (let i = 0; i < text.size(); i++) {
      let line = String(text.get(i).getString())

      if (line.includes('Slowly grants fuel in')) {
        text.remove(i)
        break
      }
    }
  }


  if (itemId == 'railcraft:firestone_ore') {
    for (let i = 0; i < text.size(); i++) {
      let line = String(text.get(i).getString())

      if (line.includes('It lies in the lava beds')) {
        text.remove(i)
        break
      }
    }
  }
})
