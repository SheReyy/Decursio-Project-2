const UndergardenJeiInternal = Java.loadClass('mezz.jei.common.Internal')  // yes, this can be declared once, in a single file, but I want it like this >:)
const InfusingCategory = Java.loadClass('quek.undergarden.compat.jei.category.InfusingJEIRecipeCategory')
const InfuserConversionRecipe = Java.loadClass('quek.undergarden.recipe.InfuserConversionRecipe')
const UGRecipeTypes = Java.loadClass('quek.undergarden.registry.UGRecipeTypes')

RecipeViewerEvents.removeRecipes(() => {
    Client.scheduleInTicks(1, () => {
        let runtime = UndergardenJeiInternal.getOptionalJeiRuntime().orElse(null)
        if (!runtime || !Client.level) return

        let recipeManager = runtime.getRecipeManager()
        if (recipeManager.createRecipeLookup(InfusingCategory.RECIPE_TYPE).get().findAny().isPresent()) return

        let recipes = []
        Client.level.getRecipeManager().getAllRecipesFor(UGRecipeTypes.INFUSING.get()).forEach(holder => {
            let recipe = holder.value()
            if (recipe instanceof InfuserConversionRecipe) {
                recipes.push(recipe)
            }
        })

        if (recipes.length > 0) {
            recipeManager.addRecipes(InfusingCategory.RECIPE_TYPE, recipes)
            recipeManager.unhideRecipeCategory(InfusingCategory.RECIPE_TYPE)
        }
    })
})
