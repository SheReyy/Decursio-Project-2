// We're doing this to avoid the ItemEvents.modifyTooltips event (which is annoying to me :P)
NativeEvents.onEvent('lowest', 'net.neoforged.neoforge.event.entity.player.ItemTooltipEvent', e => { // so this gets loaded after any mod
  let item = e.getItemStack()
  let itemId = String(item.id)
  let text = e.getToolTip()

  // decursio companion tooltips
  if (itemId.startsWith('decursio_companion:')) {
    for (let i = 0; i < text.size(); i++) {
      let line = String(text.get(i).getString())

      if (line.includes('Decursio_companion')) {
        text.set(i, Text.translatable('Decursio Companion Mod').blue().italic())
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
    text.add(1, Text.translatable('Part of the Skeletal set').aqua())

    let shiftKeyPressed = Client.isShiftDown()

    if (!shiftKeyPressed) {
      text.add(2, Text.translatable('Hold SHIFT for more details').gray())
    } else if (shiftKeyPressed) {
      text.add(2, Text.translatable('Full set bonus:').gray())
      text.add(3, Text.translatable("Skeletons will not target you unless they're provoked").gray())
    }
  }

  // witch armor
  let witchArmor = [
    'witchery:witches_hat',
    'witchery:baba_yagas_hat',
    'witchery:witches_robes',
    'witchery:witches_slippers',
    'witchery:icy_slippers'
  ]

  if (witchArmor.includes(itemId)) {
    text.add(1, Text.translatable('Part of the Witch set').aqua())

    let shiftKeyPressed = Client.isShiftDown()

    if (!shiftKeyPressed) {
      text.add(2, Text.translatable('Hold SHIFT for more details').gray())
    } else {
      text.add(2, Text.translatable('+30% resistance to magical damage').lightPurple())
      text.add(3, Text.translatable('Full set bonus:').gray())
      text.add(4, Text.translatable('50% chance of not consuming a Potion after drinking').lightPurple())
      text.add(5, Text.translatable('Crones, Witches and Warlocks will not attack you').lightPurple())
    }
  }

  // adding qol tooltips
  let qolTooltips = {
    'immersiveengineering:seed': {
      color: 'gray',
      lines: [
        '1% chance to drop from grass'
      ]
    },
    'firstworks:bellows': {
      color: 'gray',
      lines: [
        'Needs to be placed in the upgrade slot of a Kiln',
        'Can also be used for decoration'
      ]
    },
    'overgeared:stone_pickaxe_head': {
      color: 'gray',
      lines: [
        'Can only be used to make a pickaxe tool cast'
      ]
    },
    'overgeared:unfired_tool_cast': {
      color: 'gray',
      lines: [
        'Needs to be crafted with a tool head to set the type'
      ]
    },
    'decursio_companion:gps': {
      color: 'gray',
      lines: [
        'Used to unlock the FTB Chunks map'
      ]
    },
    'decursio_companion:portable_dioptra': {
      color: 'gray',
      lines: [
        'Used to unlock the FTB Chunks map'
      ]
    },
    'decursio_companion:nether_demonic_pass': {
      color: 'gray',
      lines: [
        'Used to grant access to the Nether'
      ]
    },
    'goety:rotten_sapling': {
      color: 'gray',
      lines: [
        'Obtained by converting a Haunted Sapling with Mutandis Extremis, or a Mutating Sprig'
      ]
    },
    'embers:tin_aspectus': {
      color: 'gray',
      lines: [
        'Tin aspectul for gentle alchemy.'
      ]
    },
    'goety:unholy_blood': {
      color: 'gray',
      lines: [
        'Dropped by the Apostle'
      ]
    },
    'immersiveengineering:thermoelectric_generator': {
      color: 'red',
      lines: [
        'Disabled! Can only be used for crafting'
      ]
    }
  }

  let tooltipEntry = qolTooltips[itemId]
  if (tooltipEntry) {
    let lines = Array.isArray(tooltipEntry) ? tooltipEntry : tooltipEntry.lines
    lines.forEach((line, index) => {
      text.add(index + 1, Text.of(line).color(tooltipEntry.color))
    })
  }
})