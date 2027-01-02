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

  // GPS and Dioptra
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
  // Nether Demonic Pass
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
  // Wooden Astrolabe and Plumb Line
  e.create('decursio_companion:wooden_astrolabe')
    .displayName('Wooden Astrolabe')
    .texture('decursio_companion:item/wooden_astrolabe')
    .maxStackSize(1)
    .rarity('common')
    .use((level, player, hand) => true)
    .useDuration(item => 1)
    .finishUsing((itemstack, level, entity) => {
      return global.handleCoordinatesDisplay(itemstack, level, entity)
    })
  e.create('decursio_companion:plumb_line')
    .displayName('Plumb Line')
    .texture('decursio_companion:item/plumb_line')
    .maxStackSize(1)
    .rarity('common')
    .use((level, player, hand) => true)
    .useDuration(item => 1)
    .finishUsing((itemstack, level, entity) => {
      return global.handleCoordinatesDisplay(itemstack, level, entity)
    })
  e.create('decursio_companion:sharp_stone', 'pickaxe')
    .displayName('Sharp Stone')
    .texture('overgeared:item/stone_spear_head')
    .tier('wood')
    .maxDamage(63)
    .modifyTier(tier => {
      tier.uses = 63
      tier.speed = 0.5
      tier.attackDamageBonus = 0
      tier.enchantmentValue = 1
      tier.incorrectBlocksForDropsTag = 'decursio_companion:incorrect_for_sharp_stone_tool'
      tier.repairIngredient = 'overgeared:knappable_rock'
    })
})