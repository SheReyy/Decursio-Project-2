// We're doing this to avoid the ItemEvents.modifyTooltips event (which is annoying to me :P)
const TooltipScreen = Java.loadClass('net.minecraft.client.gui.screens.Screen')
const TooltipPriority = Java.loadClass('net.neoforged.bus.api.EventPriority')

NativeEvents.onEvent(TooltipPriority.LOWEST, 'net.neoforged.neoforge.event.entity.player.ItemTooltipEvent', e => { // so this gets loaded after any mod
  // decursio companion tooltips
  let item = e.getItemStack()
  let itemId = String(item.id)
  let text = e.getToolTip()

  if (itemId.startsWith('decursio_companion:')) {
    for (let i = 0; i < text.size(); i++) {
      let line = String(text.get(i).getString())

      if (line.includes('Decursio_companion')) {
        text.set(i, Text.of('Decursio Companion Mod').blue().italic())
      }
    }
  }

  // skeleton armor tooltips
  let skeletalArmor = [
    'decursio:skeletal_helmet',
    'decursio:skeletal_chestplate',
    'decursio:skeletal_leggings',
    'decursio:skeletal_boots'
  ]

  if (skeletalArmor.includes(itemId)) {
    text.add(1, Text.of('Part of the Skeletal set').aqua())

    if (!TooltipScreen.hasShiftDown() && !TooltipScreen.hasControlDown()) {
      text.add(2, Text.of('Hold SHIFT+CTRL for more details').gray())
    } else {
      text.add(2, Text.of('Full set bonus:').gray())
      text.add(3, Text.of("Skeletons will not target you unless they're provoked").gray())
    }
  }

  // adding qol tooltips
  let qolTooltips = [
    'immersiveengineering:seed'
  ]

  if (qolTooltips.includes(itemId)) {
    if (qolTooltips.includes('immersiveengineering:seed')) {
      text.add(1, Text.of('1% chance to drop from grass').gray())
    }
  }

  // removing unwanted tooltips
  let noTooltips = {
    'ytech:pebble': 'YTech',
    'minecraft:copper_ingot': 'Minecraft'
  }

  if (noTooltips[itemId]) {
    if (text.size() == 0) return

    let item_name = text.get(0)
    let modID = noTooltips[itemId]

    text.clear()
    text.add(item_name)
    text.add(Text.of(modID).blue().italic())
  }
})