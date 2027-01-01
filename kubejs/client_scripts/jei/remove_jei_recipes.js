const WitcheryJeiInternal = Java.loadClass('mezz.jei.common.Internal') // yes, this can be declared once, in a single file, but I want it like this >:)
const WitcheryJeiPlugin = Java.loadClass(
  'dev.sterner.witchery.integration.jei.WitcheryJeiPlugin'
)

RecipeViewerEvents.removeRecipes(e => {
  let recipes = [
    'overgeared:jei/clay_cast/sword',
    'overgeared:jei/clay_cast/pickaxe',
    'overgeared:jei/clay_cast/axe',
    'overgeared:jei/clay_cast/shovel',
    'overgeared:jei/clay_cast/hoe',
    'overgeared:jei/clay_cast/hammer',

    'overgeared:jei/nether_cast/sword',
    'overgeared:jei/nether_cast/pickaxe',
    'overgeared:jei/nether_cast/axe',
    'overgeared:jei/nether_cast/shovel',
    'overgeared:jei/nether_cast/hoe',
    'overgeared:jei/nether_cast/hammer'
  ]

  e.remove(recipes)
})

const HIDDEN_WITCHERY_RITUALS = [
  'decursio_companion:ritual/nether_demonic_pass_east',
  'decursio_companion:ritual/nether_demonic_pass_south',
  'decursio_companion:ritual/nether_demonic_pass_west'
]

RecipeViewerEvents.removeRecipes(() => {
  Client.scheduleInTicks(1, () => {
    let runtime = WitcheryJeiInternal.getOptionalJeiRuntime().orElse(null)
    if (!runtime) return

    let recipeManager = runtime.getRecipeManager()
    let ritualType = WitcheryJeiPlugin.Companion.getRITUAL()
    let toHide = []

    recipeManager
      .createRecipeLookup(ritualType)
      .get()
      .forEach(entry => {
        if (HIDDEN_WITCHERY_RITUALS.includes(String(entry.getId()))) {
          toHide.push(entry)
        }
      })

    if (toHide.length > 0) {
      recipeManager.hideRecipes(ritualType, toHide)
    }
  })
})

RecipeViewerEvents.removeCategories(e => {
  e.remove([
    'firstworks:casting',
    'firstworks:resin_collection',
    'firstworks:smelting',
    'firstworks:air_compression',
    'firstworks:air_heating'
  ])
})