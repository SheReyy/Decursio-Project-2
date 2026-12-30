// ============================================================================
// natures_delight — Recipes (Ported from KubeJS Studio)
// ============================================================================

ServerEvents.recipes(e => {
    const CUSTOM_RECIPES = [
      {
        id: 'farmersdelight_cooking/manakish',
        json: {
          type: 'farmersdelight:cooking',
          cookingtime: 200,
          experience: 1,
          ingredients: [
            { tag: 'c:doughs/wheat' },
            { item: 'culturaldelights:cheese_wedge' },
            { item: 'farmersdelight:minced_beef' }
          ],
          recipe_book_tab: 'misc',
          result: { id: 'natures_delight:manakish' }
        }
      },
      {
        id: 'farmersdelight_cooking/alfredo_pasta',
        json: {
          type: 'farmersdelight:cooking',
          cookingtime: 200,
          experience: 1,
          ingredients: [
            { item: 'farmersdelight:chicken_cuts' },
            { tag: 'c:foods/pasta' },
            { item: 'culturaldelights:cheese_wedge' },
            { item: 'natures_spirit:olives' }
          ],
          recipe_book_tab: 'meals',
          result: { id: 'natures_delight:alfredo_pasta' }
        }
      },
      {
        id: 'farmersdelight_cooking/turnip_tagine',
        json: {
          type: 'farmersdelight:cooking',
          cookingtime: 200,
          experience: 1,
          ingredients: [
            { item: 'minecraft:carrot' },
            { item: 'farmersdelight:tomato_sauce' },
            { item: 'farmersdelight:onion' },
            { item: 'culturaldelights:cheese_wedge' },
            { item: 'natures_spirit:desert_turnip' }
          ],
          recipe_book_tab: 'meals',
          result: { id: 'natures_delight:turnip_tagine' }
        }
      }
    ]

  CUSTOM_RECIPES.forEach(r => {
    e.custom(r.json).id(`decursio_companion:${r.id}`)
  })
})
