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

  // baby animal crate
  e.create('decursio_companion:baby_pig_crate')
    .maxStackSize(1)
    .texture('decursio_companion:item/baby_animal_crates/pig')
    .use((level, player, hand) => true)
    .useDuration(item => 1)
    .finishUsing((itemstack, level, entity) => {
      return global.spawnCratedBabyAnimal(itemstack, level, entity)
    })

  e.create('decursio_companion:baby_goat_crate')
    .maxStackSize(1)
    .texture('decursio_companion:item/baby_animal_crates/goat')
    .use((level, player, hand) => true)
    .useDuration(item => 1)
    .finishUsing((itemstack, level, entity) => {
      return global.spawnCratedBabyAnimal(itemstack, level, entity)
    })

  e.create('decursio_companion:baby_cow_crate')
    .maxStackSize(1)
    .texture('decursio_companion:item/baby_animal_crates/cow')
    .use((level, player, hand) => true)
    .useDuration(item => 1)
    .finishUsing((itemstack, level, entity) => {
      return global.spawnCratedBabyAnimal(itemstack, level, entity)
    })

  e.create('decursio_companion:baby_sheep_crate')
    .maxStackSize(1)
    .texture('decursio_companion:item/baby_animal_crates/sheep')
    .use((level, player, hand) => true)
    .useDuration(item => 1)
    .finishUsing((itemstack, level, entity) => {
      return global.spawnCratedBabyAnimal(itemstack, level, entity)
    })
})
