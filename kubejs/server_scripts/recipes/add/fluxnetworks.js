// ============================================================================
// fluxnetworks — Recipes (Ported from KubeJS Studio)
// ============================================================================

ServerEvents.recipes(e => {
    const CUSTOM_RECIPES = [
      {
        id: 'oritech_grinder/flux_dust',
        json: {
          type: 'oritech:grinder',
          ingredients: [{ item: 'oritech:overcharged_crystal' }],
          results: [
            { count: 3, id: 'fluxnetworks:flux_dust' },
            { count: 1, id: 'emendatusenigmatica:energite_nugget' }
          ],
          time: 120
        }
      }
    ]

  CUSTOM_RECIPES.forEach(r => {
    e.custom(r.json).id(`decursio_companion:${r.id}`)
  })
})
