StartupEvents.registry('armor_material', e => {
    e.create('decursio_companion:bone')
        .defense({
            boots: 3,
            leggings: 4,
            chestplate: 6,
            helmet: 3,
            body: 0
        })
        .enchantmentValue(3)
        .equipSound('minecraft:item.armor.equip_leather')
        .repairIngredient(() => Ingredient.of('totemic:buffalo_hide'))
        .toughness(1.0)
        .knockbackResistance(0.0)
})
