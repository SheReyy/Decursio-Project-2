// ============================================================================
// Dynamic Loot Modifiers & Runtime Hooks (consolidated from loot_tables/)
// ============================================================================

LootJS.modifiers(e => {
    let disabledGlobalModifiers = [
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
    disabledGlobalModifiers.forEach(id => e.removeGlobalModifiers(id))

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

    let grassStrawDrops = [
        { block: 'minecraft:short_grass', count: 1 },
        { block: 'minecraft:tall_grass', count: 2 }
    ]
    grassStrawDrops.forEach(entry => {
        e.addBlockModifier(entry.block)
            .matchTool('#farmersdelight:straw_harvesters')
            .addLoot(
                entry.count > 1
                    ? LootEntry.ofItem('farmersdelight:straw').setCount(entry.count)
                    : 'farmersdelight:straw'
            )
    })

    let grassHempBlocks = ['minecraft:short_grass', 'minecraft:tall_grass']
    grassHempBlocks.forEach(block => {
        e.addBlockModifier(block)
            .matchCustomCondition({
                condition: 'minecraft:inverted',
                term: {
                    condition: 'minecraft:match_tool',
                    predicate: { items: '#c:tools/shears' }
                }
            })
            .randomChance(0.01)
            .addLoot('immersiveengineering:seed')
    })

    e.addEntityModifier('minecraft:pig').addLoot(
        LootEntry.of('firstworks:raw_hide')
            .setCount([0, 2])
            .applyEnchantmentBonus('minecraft:looting', [0, 1])
    )
})

LootJS.lootTables(e => {
    e.modifyLootTables(LootType.ENTITY).replaceItem(
        'minecraft:leather',
        'firstworks:raw_hide'
    )

    let lootTableId = 'artifacts:chests/campsite_chest'
    if (e.hasLootTable(lootTableId)) {
        let lootTable = e.getLootTable(lootTableId)
        let artifactPool = lootTable.getPoolByName('artifact')
        if (artifactPool !== null) {
            artifactPool.getConditions().clear()
        }
    }
})

// Baykok should not drop the bow in its hand
EntityEvents.drops('totemic:baykok', e => {
    e.drops.removeIf(drop => drop.item.id == 'totemic:baykok_bow')
})
