// We're doing this to avoid the ItemEvents.modifyTooltips event (which is annoying to me :P)
NativeEvents.onEvent(
  'lowest',
  'net.neoforged.neoforge.event.entity.player.ItemTooltipEvent',
  e => {
    // so this gets loaded after any mod
    let item = e.getItemStack()
    let itemId = String(item.id)
    let text = e.getToolTip()

    /* decursio companion tooltips
  if (itemId.startsWith('decursio_companion:')) {
    for (let i = 0; i < text.size(); i++) {
      let line = String(text.get(i).getString())

      if (line.includes('Decursio_companion')) {
        text.set(i, Text.translatable('Decursio Companion Mod').blue().italic())
      }
    }
  }
    */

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
        text.add(
          3,
          Text.translatable(
            "Skeletons will not target you unless they're provoked"
          ).gray()
        )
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
        text.add(
          2,
          Text.translatable('+30% resistance to magical damage').lightPurple()
        )
        text.add(3, Text.translatable('Full set bonus:').gray())
        text.add(
          4,
          Text.translatable(
            '30% chance of not consuming a Potion after drinking'
          ).lightPurple()
        )
        text.add(
          5,
          Text.translatable(
            'Crones, Witches and Warlocks will not attack you'
          ).lightPurple()
        )
      }
    }

    // adding qol tooltips
    let qolTooltips = {
      'immersiveengineering:seed': {
        color: 'gray',
        lines: ['1% chance to drop from grass']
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
        lines: ['Can only be used to make a pickaxe tool cast']
      },
      'overgeared:unfired_tool_cast': {
        color: 'gray',
        lines: ['Needs to be crafted with a tool head to set the type']
      },
      'decursio_companion:gps': {
        color: 'gray',
        lines: ['Use it to unlock the FTB Chunks map']
      },
      'decursio_companion:portable_dioptra': {
        color: 'gray',
        lines: ['Use it to unlock the FTB Chunks map']
      },
      'decursio_companion:nether_demonic_pass': {
        color: 'gray',
        lines: ['Use it to get access to the Nether']
      },
      'goety:rotten_sapling': {
        color: 'gray',
        lines: [
          'Obtained by converting a Haunted Sapling with Mutandis Extremis, or a Mutating Sprig'
        ]
      },
      'embers:tin_aspectus': {
        color: 'gray',
        lines: ['Tin aspectul for gentle alchemy.']
      },
      'goety:unholy_blood': {
        color: 'gray',
        lines: ['Dropped by the Apostle']
      },
      'immersiveengineering:thermoelectric_generator': {
        color: 'red',
        lines: ['Disabled! Can only be used for crafting']
      },
      'techreborn:gas_turbine': {
        color: 'gray',
        lines: ["Check the Cell's recipes in JEI to obtain the fuels!"]
      },
      'techreborn:diesel_generator': {
        color: 'gray',
        lines: ["Check the Cell's recipes in JEI to obtain the fuels!"]
      },
      'decursio_companion:wooden_astrolabe': {
        color: 'gray',
        lines: ['Displays the current X and Z coordinates']
      },
      'decursio_companion:plumb_line': {
        color: 'gray',
        lines: ['Displays the current Y level']
      },
      'witchery:garlic': {
        color: 'gray',
        lines: ['Also known in Romania, as Usturoi!']
      },
      'avaritia:neutron_collector': {
        color: 'gold',
        lines: [
          'Must be placed beneath a Black Hole.',
          'The Black Hole must be constantly fed with blocks.'
        ]
      }
    }

    let tooltipEntry = qolTooltips[itemId]
    if (tooltipEntry) {
      let lines = Array.isArray(tooltipEntry)
        ? tooltipEntry
        : tooltipEntry.lines
      lines.forEach((line, index) => {
        text.add(index + 1, Text.of(line).color(tooltipEntry.color))
      })
    }

    let techreborn_machine_tooltips = [
      'techreborn:alloy_smelter',
      'techreborn:compressor',
      'techreborn:extractor',
      'techreborn:grinder',
      'techreborn:rolling_machine',
      'techreborn:solid_canning_machine',
      'techreborn:solid_fuel_generator',
      'techreborn:wire_mill',
      'techreborn:chemical_reactor',
      'techreborn:recycler',
      'techreborn:vacuum_freezer',
      'techreborn:basic_solar_panel',
      'techreborn:advanced_solar_panel',
      'techreborn:industrial_solar_panel',
      'techreborn:diesel_generator',
      'techreborn:plasma_generator',
      'techreborn:gas_turbine',
      'techreborn:dragon_egg_syphon',
      'techreborn:assembly_machine',
      'techreborn:fishing_station',
      'techreborn:greenhouse_controller',
      'techreborn:implosion_compressor',
      'techreborn:industrial_blast_furnace',
      'techreborn:industrial_centrifuge',
      'techreborn:industrial_electrolyzer',
      'techreborn:industrial_grinder',
      'techreborn:industrial_sawmill',
      'techreborn:ultimate_solar_panel',
      'techreborn:quantum_solar_panel',
      'techreborn:chunk_loader',
      'techreborn:distillation_tower',
      'techreborn:fluid_replicator',
      'techreborn:matter_fabricator',
      'techreborn:lightning_rod',
      'techreborn:fusion_control_computer'
    ]

    if (techreborn_machine_tooltips.includes(itemId)) {
      let shiftKeyPressed = Client.isShiftDown()

      if (shiftKeyPressed) {
        text.add(
          2,
          Text.translatable(
            'Must be picked up with a Wrench (Shift + Right-Click)'
          ).red()
        )
        text.add(
          3,
          Text.translatable(
            'Breaking it normally drops only the Machine Frame'
          ).red()
        )
      }
    }

    let guide_books = [
      'ae2:guide',
      'astralsorcery:tome',
      'immersiveengineering:manual',
      'inkbound:field_guide',
      'chococraft:chocopedia',
      'integrateddynamics:on_the_dynamics_of_integration',
      'techreborn:manual',
      'penchant:tome_of_penchant',
      'embers:ancient_codex',
      'eternal_starlight:book',
      'patchouli:guide_book',
      'witchery:guidebook'
    ]

    if (guide_books.includes(itemId)) {
      text.add(
        2,
        Text.translatable(
          'Recipes may not be accurate. ALWAYS check JEI and the quest descriptions'
        ).red()
      )
    }
  }
)
