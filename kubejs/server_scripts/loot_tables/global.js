// ============================================================================
// Global Loot Modifiers (Removals & AlmostUnified Unification)
// ============================================================================

const DISABLED_GLOBAL_MODIFIERS = [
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

LootJS.modifiers(e => {
    DISABLED_GLOBAL_MODIFIERS.forEach(id => e.removeGlobalModifiers(id))

    let modifier = e.addTableModifier(/.*/)
    AlmostUnified.getTags().forEach(tag => {
        let target = AlmostUnified.getTagTargetItem(tag)
        if (target.isEmpty()) return

        AlmostUnified.getTagEntries(tag).forEach(entryId => {
            if (entryId != target.id) {
                modifier.replaceLoot(entryId, target.id, true)
            }
        })
    })
})
