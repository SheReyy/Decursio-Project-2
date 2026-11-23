LootJS.modifiers(e => {
    let disabledModifiers = [
        // ytech
        'ytech:cow_replace_leather_by_raw_hide',
        'ytech:donkey_replace_leather_by_raw_hide',
        'ytech:hoglin_replace_leather_by_raw_hide',
        'ytech:gravel_drops_pebble',
        'ytech:horse_replace_leather_by_raw_hide',
        'ytech:llama_replace_leather_by_raw_hide',
        'ytech:mooshroom_replace_leather_by_raw_hide',
        'ytech:mule_replace_leather_by_raw_hide',
        'ytech:trader_llama_replace_leather_by_raw_hide',
        'ytech:grass_drops_fibers',
        // farmersdelight
        'farmersdelight:straw_from_grass',
        'farmersdelight:straw_from_tall_grass',
        // witchery
        'witchery:garlic_seeds_to_short_grass',
        'witchery:garlic_seeds_to_tall_grass',
        'witchery:snowbell_seeds_to_short_grass',
        'witchery:snowbell_seeds_to_tall_grass',
        'witchery:water_artichoke_seeds_to_short_grass',
        'witchery:water_artichoke_seeds_to_tall_grass',
        'witchery:wolfsbane_seeds_to_short_grass',
        'witchery:wolfsbane_seeds_to_tall_grass',
        'witchery:mandrake_seeds_to_short_grass',
        'witchery:mandrake_seeds_to_tall_grass',
        'witchery:belladonna_seeds_to_short_grass',
        'witchery:belladonna_seeds_to_tall_grass',
        // immersiveengineering
        'immersiveengineering:hemp_from_grass',
        'immersiveengineering:hemp_from_tall_grass'
    ]

    disabledModifiers.forEach(id => {
        e.removeGlobalModifiers(id)
    })
})
