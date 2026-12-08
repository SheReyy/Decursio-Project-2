LootJS.modifiers(e => {
    e.addEntityModifier('minecraft:pig')
        .addLoot(
            LootEntry.of('firstworks:raw_hide')
                .setCount([0, 2])
                .applyEnchantmentBonus('minecraft:looting', [0, 1])
        )
})
