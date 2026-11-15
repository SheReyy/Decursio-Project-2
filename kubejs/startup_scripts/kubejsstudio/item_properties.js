// kubejsstudio item/block properties; re-apply merges by id
ItemEvents.modification(event => {
    event.modify('minecraft:egg', m => { m.maxStackSize = 64 })
    event.modify('ytech:bronze_shears', m => { m.maxDamage = 238 })
    event.modify('minecraft:shears', m => { m.maxDamage = 384 })
    event.modify('thaumaturge:thaumium_pickaxe', m => { m.maxDamage = 1600; m.setAttributeModifiersWithTooltip([]); m.addAttributeModifier('minecraft:generic.attack_damage', { id: 'minecraft:base_attack_damage', amount: 4, operation: 'add_value' }, 'mainhand'); m.addAttributeModifier('minecraft:generic.attack_speed', { id: 'minecraft:base_attack_speed', amount: -2.8, operation: 'add_value' }, 'mainhand') })
    event.modify('immersiveengineering:pickaxe_steel', m => { m.maxDamage = 3600 })
    event.modify('minecraft:netherite_pickaxe', m => { m.maxDamage = 5200 })
})
