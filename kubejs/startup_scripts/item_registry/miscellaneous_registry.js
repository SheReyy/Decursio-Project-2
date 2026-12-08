StartupEvents.registry('item', e => {
  // parrot eggs
  e.create('decursio_companion:red_parrot_egg')
    .maxStackSize(32)
    .texture('decursio_companion:item/parrot_eggs/red')
    .use((level, player, hand) => true)
    .useDuration(item => 1)
    .finishUsing((itemstack, level, entity) => {
      return global.spawnParrot(itemstack, level, entity)
    })

  e.create('decursio_companion:blue_parrot_egg')
    .maxStackSize(32)
    .texture('decursio_companion:item/parrot_eggs/blue')
    .use((level, player, hand) => true)
    .useDuration(item => 1)
    .finishUsing((itemstack, level, entity) => {
      return global.spawnParrot(itemstack, level, entity)
    })

  e.create('decursio_companion:lime_parrot_egg')
    .maxStackSize(32)
    .texture('decursio_companion:item/parrot_eggs/lime')
    .use((level, player, hand) => true)
    .useDuration(item => 1)
    .finishUsing((itemstack, level, entity) => {
      return global.spawnParrot(itemstack, level, entity)
    })

  e.create('decursio_companion:aqua_parrot_egg')
    .maxStackSize(32)
    .texture('decursio_companion:item/parrot_eggs/aqua')
    .use((level, player, hand) => true)
    .useDuration(item => 1)
    .finishUsing((itemstack, level, entity) => {
      return global.spawnParrot(itemstack, level, entity)
    })

  e.create('decursio_companion:gray_parrot_egg')
    .maxStackSize(32)
    .texture('decursio_companion:item/parrot_eggs/gray')
    .use((level, player, hand) => true)
    .useDuration(item => 1)
    .finishUsing((itemstack, level, entity) => {
      return global.spawnParrot(itemstack, level, entity)
    })

  // GPS, Dioptra and Nether Demonic Pass
  e.create('decursio_companion:gps')
    .displayName('GPS')
    .texture('decursio_companion:item/gps')
    .maxStackSize(1)
    .rarity('uncommon')
    .fireResistant(true)
    .use((level, player, hand) => true)
    .useDuration(item => 1)
    .finishUsing((itemstack, level, entity) => {
      return global.handleFtbMapUnlock(itemstack, level, entity)
    })
  e.create('decursio_companion:portable_dioptra')
    .displayName('Portable Dioptra')
    .texture('decursio_companion:item/portable_dioptra')
    .maxStackSize(1)
    .rarity('uncommon')
    .fireResistant(true)
    .use((level, player, hand) => true)
    .useDuration(item => 1)
    .finishUsing((itemstack, level, entity) => {
      return global.handleFtbMapUnlock(itemstack, level, entity)
    })
  e.create('decursio_companion:nether_demonic_pass')
    .displayName('Nether Demonic Pass')
    .texture('decursio_companion:item/nether_demonic_pass')
    .maxStackSize(1)
    .rarity('uncommon')
    .use((level, player, hand) => true)
    .useDuration(item => 1)
    .finishUsing((itemstack, level, entity) => {
      return global.handleDemonicPass(itemstack, level, entity)
    })
})