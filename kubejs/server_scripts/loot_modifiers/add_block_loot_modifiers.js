LootJS.modifiers(e => {
    e.addBlockModifier('minecraft:short_grass')
        .matchTool('#farmersdelight:straw_harvesters')
        .addLoot('farmersdelight:straw')

    e.addBlockModifier('minecraft:tall_grass')
        .matchTool('#farmersdelight:straw_harvesters')
        .addLoot(
            LootEntry.ofItem('farmersdelight:straw').setCount(2)
        )

    e.addBlockModifier('minecraft:short_grass')
        .matchCustomCondition({
            condition: 'minecraft:inverted',
            term: {
                condition: 'minecraft:match_tool',
                predicate: {
                    items: '#c:tools/shear'
                }
            }
        })
        .randomChance(0.01)
        .addLoot('immersiveengineering:seed')

    e.addBlockModifier('minecraft:tall_grass')
        .matchCustomCondition({
            condition: 'minecraft:inverted',
            term: {
                condition: 'minecraft:match_tool',
                predicate: {
                    items: '#c:tools/shear'
                }
            }
        })
        .randomChance(0.01)
        .addLoot('immersiveengineering:seed')
})
