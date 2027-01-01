ItemEvents.modification(e => {
    let tools = [
        /*
        {
            name: 'thaumium',
            items: [
                'thaumaturge:thaumium_sword',
                'thaumaturge:thaumium_pickaxe',
                'thaumaturge:thaumium_axe',
                'thaumaturge:thaumium_shovel',
                'thaumaturge:thaumium_hoe'
            ],
            speed: 5
        },
        {
            name: 'golden',
            items: [
                'minecraft:golden_sword',
                'minecraft:golden_pickaxe',
                'minecraft:golden_axe',
                'minecraft:golden_shovel',
                'minecraft:golden_hoe'
            ],
            speed: 5,
            tier: 'iron'
        },
        */
        {
            name: 'lead',
            items: [
                'embers:lead_sword',
                'embers:lead_pickaxe',
                'embers:lead_axe',
                'embers:lead_shovel',
                'embers:lead_hoe'
            ],
            speed: 4,
            tier: 'stone'
        },
        {
            name: 'silver',
            items: [
                'embers:silver_sword',
                'embers:silver_pickaxe',
                'embers:silver_axe',
                'embers:silver_shovel',
                'embers:silver_hoe'
            ],
            speed: 7,
            tier: 'stone'
        }
    ]

    tools.forEach(group => {
        group.items.forEach(tool => {
            e.modify(tool, item => {
                item.tier = tier => {
                    tier.speed = group.speed

                    if (group.tier) {
                        tier.incorrectBlocksForDropsTag =
                            'minecraft:incorrect_for_' + group.tier + '_tool'
                    }
                }
            })
        })
    })
})

// Ported from KubeJS Studio
ItemEvents.modification(e => {
    e.modify('minecraft:egg', m => { m.maxStackSize = 64 })
    e.modify('ytech:bronze_shears', m => { m.maxDamage = 238 })
    e.modify('minecraft:shears', m => { m.maxDamage = 384 })
    e.modify('thaumaturge:thaumium_pickaxe', m => {
        m.maxDamage = 800;
        m.setAttributeModifiersWithTooltip([]);
        m.addAttributeModifier('minecraft:generic.attack_damage', { id: 'minecraft:base_attack_damage', amount: 4, operation: 'add_value' }, 'mainhand');
        m.addAttributeModifier('minecraft:generic.attack_speed', { id: 'minecraft:base_attack_speed', amount: -2.8, operation: 'add_value' }, 'mainhand')
    })
    e.modify('immersiveengineering:pickaxe_steel', m => { m.maxDamage = 3600 })
    e.modify('minecraft:netherite_pickaxe', m => { m.maxDamage = 5200 })
    e.modify('farmersdelight:flint_knife', m => { m.maxDamage = 64 })
    e.modify('firstworks:bone_knife', m => { m.maxDamage = 64 })
    e.modify('ytech:copper_knife', m => { m.maxDamage = 130 })
    e.modify('overgeared:copper_axe', m => { m.maxDamage = 200 })
    e.modify('overgeared:copper_hoe', m => { m.maxDamage = 200 })
    e.modify('overgeared:copper_pickaxe', m => { m.maxDamage = 200 })
    e.modify('overgeared:copper_shovel', m => { m.maxDamage = 200 })
    e.modify('overgeared:copper_sword', m => {
        m.maxDamage = 140;
        m.setAttributeModifiersWithTooltip([]);
        m.addAttributeModifier('minecraft:generic.attack_damage', { id: 'minecraft:base_attack_damage', amount: 5, operation: 'add_value' }, 'mainhand');
        m.addAttributeModifier('minecraft:generic.attack_speed', { id: 'minecraft:base_attack_speed', amount: -2.4, operation: 'add_value' }, 'mainhand')
    })
    e.modify('embers:silver_axe', m => { m.maxDamage = 180 })
    e.modify('embers:silver_hoe', m => { m.maxDamage = 180 })
    e.modify('embers:silver_pickaxe', m => { m.maxDamage = 180 })
    e.modify('embers:silver_shovel', m => { m.maxDamage = 180 })
    e.modify('embers:silver_sword', m => {
        m.maxDamage = 125; m.setAttributeModifiersWithTooltip([]);
        m.addAttributeModifier('minecraft:generic.attack_damage', { id: 'minecraft:base_attack_damage', amount: 4, operation: 'add_value' }, 'mainhand');
        m.addAttributeModifier('minecraft:generic.attack_speed', { id: 'minecraft:base_attack_speed', amount: -1.8, operation: 'add_value' }, 'mainhand')
    })
    e.modify('embers:lead_axe', m => { m.maxDamage = 320 })
    e.modify('embers:lead_hoe', m => { m.maxDamage = 320 })
    e.modify('embers:lead_pickaxe', m => { m.maxDamage = 320 })
    e.modify('embers:lead_shovel', m => { m.maxDamage = 320 })
    e.modify('minecraft:iron_axe', m => { m.maxDamage = 550 })
    e.modify('embers:lead_sword', m => {
        m.maxDamage = 225; m.setAttributeModifiersWithTooltip([]);
        m.addAttributeModifier('minecraft:generic.attack_damage', { id: 'minecraft:base_attack_damage', amount: 6.3, operation: 'add_value' }, 'mainhand');
        m.addAttributeModifier('minecraft:generic.attack_speed', { id: 'minecraft:base_attack_speed', amount: -3, operation: 'add_value' }, 'mainhand')
    })
    e.modify('minecraft:iron_hoe', m => { m.maxDamage = 550 })
    e.modify('minecraft:iron_pickaxe', m => { m.maxDamage = 550 })
    e.modify('minecraft:iron_shovel', m => { m.maxDamage = 550 })
    e.modify('minecraft:iron_sword', m => {
        m.maxDamage = 385; m.setAttributeModifiersWithTooltip([]);
        m.addAttributeModifier('minecraft:generic.attack_damage', { id: 'minecraft:base_attack_damage', amount: 6, operation: 'add_value' }, 'mainhand');
        m.addAttributeModifier('minecraft:generic.attack_speed', { id: 'minecraft:base_attack_speed', amount: -2.4, operation: 'add_value' }, 'mainhand')
    })
    e.modify('overgeared:steel_axe', m => { m.maxDamage = 800 })
    e.modify('overgeared:steel_hoe', m => { m.maxDamage = 800 })
    e.modify('overgeared:steel_shovel', m => { m.maxDamage = 800 })
    e.modify('overgeared:steel_sword', m => { m.maxDamage = 560; m.setAttributeModifiersWithTooltip([]); m.addAttributeModifier('minecraft:generic.attack_damage', { id: 'minecraft:base_attack_damage', amount: 7, operation: 'add_value' }, 'mainhand'); m.addAttributeModifier('minecraft:generic.attack_speed', { id: 'minecraft:base_attack_speed', amount: -2.4, operation: 'add_value' }, 'mainhand') })
    e.modify('thaumaturge:thaumium_axe', m => { m.maxDamage = 800 })
    e.modify('thaumaturge:thaumium_hoe', m => { m.maxDamage = 800 })
    e.modify('thaumaturge:thaumium_shovel', m => { m.maxDamage = 800 })
    e.modify('thaumaturge:thaumium_sword', m => {
        m.maxDamage = 560; m.setAttributeModifiersWithTooltip([]);
        m.addAttributeModifier('minecraft:generic.attack_damage', { id: 'minecraft:base_attack_damage', amount: 7, operation: 'add_value' }, 'mainhand');
        m.addAttributeModifier('minecraft:generic.attack_speed', { id: 'minecraft:base_attack_speed', amount: -2.4, operation: 'add_value' }, 'mainhand');
        m.addAttributeModifier('irons_lib:armor_pierce', { id: 'decursio_companion:armor_pierce', amount: 5, operation: 'add_value' }, 'mainhand')
    })
    e.modify('thaumaturge:elemental_sword', m => {
        m.setAttributeModifiersWithTooltip([]);
        m.addAttributeModifier('minecraft:generic.attack_damage', { id: 'minecraft:base_attack_damage', amount: 7.2, operation: 'add_value' }, 'mainhand');
        m.addAttributeModifier('minecraft:generic.attack_speed', { id: 'minecraft:base_attack_speed', amount: -2.4, operation: 'add_value' }, 'mainhand');
        m.addAttributeModifier('irons_lib:armor_pierce', { id: 'decursio_companion:armor_pierce', amount: 6, operation: 'add_value' }, 'any')
    })
    e.modify('thaumaturge:void_sword', m => {
        m.maxDamage = 200; m.setAttributeModifiersWithTooltip([]);
        m.addAttributeModifier('minecraft:generic.attack_damage', { id: 'minecraft:base_attack_damage', amount: 8, operation: 'add_value' }, 'mainhand');
        m.addAttributeModifier('minecraft:generic.attack_speed', { id: 'minecraft:base_attack_speed', amount: -2.4, operation: 'add_value' }, 'mainhand');
        m.addAttributeModifier('irons_lib:armor_pierce', { id: 'decursio_companion:armor_pierce', amount: 6, operation: 'add_value' }, 'any')
    })
    e.modify('thaumaturge:void_axe', m => { m.maxDamage = 550 })
    e.modify('thaumaturge:void_hoe', m => { m.maxDamage = 550 })
    e.modify('thaumaturge:void_pickaxe', m => { m.maxDamage = 550 })
    e.modify('thaumaturge:void_shovel', m => { m.maxDamage = 550 })
    e.modify('minecraft:diamond_sword', m => {
        m.maxDamage = 1090; m.setAttributeModifiersWithTooltip([]);
        m.addAttributeModifier('minecraft:generic.attack_damage', { id: 'minecraft:base_attack_damage', amount: 8, operation: 'add_value' }, 'mainhand');
        m.addAttributeModifier('minecraft:generic.attack_speed', { id: 'minecraft:base_attack_speed', amount: -2.4, operation: 'add_value' }, 'mainhand')
    })
    e.modify('minecraft:netherite_axe', m => { m.maxDamage = 5200 })
    e.modify('minecraft:netherite_hoe', m => { m.maxDamage = 5200 })
    e.modify('minecraft:netherite_shovel', m => { m.maxDamage = 5200 })
    e.modify('minecraft:netherite_sword', m => {
        m.maxDamage = 3640; m.setAttributeModifiersWithTooltip([]);
        m.addAttributeModifier('minecraft:generic.attack_damage', { id: 'minecraft:base_attack_damage', amount: 9, operation: 'add_value' }, 'mainhand');
        m.addAttributeModifier('minecraft:generic.attack_speed', { id: 'minecraft:base_attack_speed', amount: -2.4, operation: 'add_value' }, 'mainhand')
    })
    e.modify('thaumictinkerer:ichorium_sword', m => {
        m.setAttributeModifiersWithTooltip([]);
        m.addAttributeModifier('minecraft:generic.attack_damage', { id: 'minecraft:base_attack_damage', amount: 10, operation: 'add_value' }, 'mainhand');
        m.addAttributeModifier('minecraft:generic.attack_speed', { id: 'minecraft:base_attack_speed', amount: -2.4, operation: 'add_value' }, 'mainhand')
    })
    e.modify('thaumictinkerer:awakened_ichorium_sword', m => {
        m.setAttributeModifiersWithTooltip([]);
        m.addAttributeModifier('minecraft:generic.attack_damage', { id: 'minecraft:base_attack_damage', amount: 10, operation: 'add_value' }, 'mainhand');
        m.addAttributeModifier('minecraft:generic.attack_speed', { id: 'minecraft:base_attack_speed', amount: -2.4, operation: 'add_value' }, 'mainhand')
    })
    e.modify('witchery:arthana', m => { m.maxStackSize = 1 })
    e.modify('witchery:witches_robes', m => {
        m.setAttributeModifiersWithTooltip([]);
        m.addAttributeModifier('minecraft:generic.armor', { id: 'minecraft:armor.chestplate', amount: 3, operation: 'add_value' }, 'chest');
        m.addAttributeModifier('minecraft:generic.armor_toughness', { id: 'minecraft:armor.chestplate', amount: 2, operation: 'add_value' }, 'chest')
    })
    e.modify('witchery:witches_hat', m => {
        m.setAttributeModifiersWithTooltip([]);
        m.addAttributeModifier('minecraft:generic.armor', { id: 'minecraft:armor.helmet', amount: 2, operation: 'add_value' }, 'head');
        m.addAttributeModifier('minecraft:generic.armor_toughness', { id: 'minecraft:armor.helmet', amount: 1, operation: 'add_value' }, 'head')
    })
    e.modify('witchery:witches_slippers', m => {
        m.setAttributeModifiersWithTooltip([]);
        m.addAttributeModifier('minecraft:generic.armor', { id: 'minecraft:armor.boots', amount: 2, operation: 'add_value' }, 'feet');
        m.addAttributeModifier('minecraft:generic.armor_toughness', { id: 'minecraft:armor.boots', amount: 1, operation: 'add_value' }, 'feet')
    })
    e.modify('witchery:icy_slippers', m => {
        m.setAttributeModifiersWithTooltip([]);
        m.addAttributeModifier('minecraft:generic.armor', { id: 'minecraft:armor.boots', amount: 2, operation: 'add_value' }, 'feet');
        m.addAttributeModifier('minecraft:generic.armor_toughness', { id: 'minecraft:armor.boots', amount: 2, operation: 'add_value' }, 'feet')
    })
})
