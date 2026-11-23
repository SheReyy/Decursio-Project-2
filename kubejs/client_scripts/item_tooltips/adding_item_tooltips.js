// We're doing this to avoid the ItemEvents.modifyTooltips event (which is annoying to me :P)
const TooltipScreen = Java.loadClass('net.minecraft.client.gui.screens.Screen')
const TooltipPriority = Java.loadClass('net.neoforged.bus.api.EventPriority')

NativeEvents.onEvent(TooltipPriority.LOWEST, 'net.neoforged.neoforge.event.entity.player.ItemTooltipEvent', e => { // so this gets loaded after any mod
  let item = e.getItemStack()
  let itemId = String(item.id)
  let text = e.getToolTip()

  // decursio companion tooltips
  if (itemId.startsWith('decursio_companion:')) {
    for (let i = 0; i < text.size(); i++) {
      let line = String(text.get(i).getString())

      if (line.includes('Decursio_companion')) {
        text.set(i, Text.of('Decursio Companion Mod').blue().italic())
      }
    }
  }

  // armor tooltips
  let armor = [
    // skeletal armor
    'decursio_companion:skeletal_helmet',
    'decursio_companion:skeletal_chestplate',
    'decursio_companion:skeletal_leggings',
    'decursio_companion:skeletal_boots'
  ]

  if (armor.includes(itemId)) {
    text.add(1, Text.of('Part of the Skeletal set').aqua())

    let shiftKeyPressed = TooltipScreen.hasShiftDown()

    if (!shiftKeyPressed) {
      text.add(2, Text.of('Hold SHIFT for more details').gray())
    } else if (shiftKeyPressed) {
      text.add(2, Text.of('Full set bonus:').gray())
      text.add(3, Text.of("Skeletons will not target you unless they're provoked").gray())
    }
  }

  // adding qol tooltips
  let qolTooltips = {
    'immersiveengineering:seed': [
      '1% chance to drop from grass'
    ],
    'firstworks:bellows': [
      'Needs to be placed in the upgrade slot of a Kiln',
      'Can also be used for decoration'
    ],
    'overgeared:stone_pickaxe_head': [
      'Can only be used to make a pickaxe tool cast'
    ],
    'overgeared:unfired_tool_cast': [
      'Needs to be crafted with a tool head to set the type'
    ]
  }

  if (qolTooltips[itemId]) {
    qolTooltips[itemId].forEach((line, index) => {
      text.add(index + 1, Text.of(line).gray())
    })
  }
})
