// ============================================================================
// Entity / Mob Loot Tables & Modifiers
// ============================================================================

const EMPTY_YTECH_ENTITIES = [
    'woolly_rhino', 'woolly_mammoth', 'wild_boar', 'terror_bird',
    'saber_tooth_tiger', 'mouflon', 'fowl', 'deer', 'aurochs'
]

const SHEEP_COLORS = [
    'black', 'blue', 'brown', 'cyan', 'gray', 'green', 'light_blue', 'light_gray',
    'lime', 'magenta', 'orange', 'pink', 'purple', 'red', 'white', 'yellow'
]

const ENTITY_OVERRIDES = {
    'totemic:loot_table/entities/baykok': {"type":"minecraft:entity","random_sequence":"totemic:entities/baykok","pools":[{"rolls":1,"name":"pool0","bonus_rolls":0,"entries":[{"name":"minecraft:bone","type":"minecraft:item","functions":[{"function":"minecraft:set_count","count":32}]},{"type":"minecraft:item","name":"royalvariations:royal_bone_meal","functions":[{"function":"minecraft:set_count","count":8}]},{"type":"minecraft:item","name":"minecraft:bone_meal","functions":[{"function":"minecraft:set_count","count":64}]},{"type":"minecraft:item","name":"born_in_chaos_v1:fused_bone","functions":[{"function":"minecraft:set_count","count":14}]}]},{"rolls":1,"name":"pool2","bonus_rolls":0,"conditions":[{"condition":"minecraft:random_chance","chance":0.5}],"entries":[{"functions":[{"function":"minecraft:set_count","count":32}],"name":"minecraft:arrow","type":"minecraft:item","weight":80},{"type":"minecraft:item","name":"overgeared:lingering_arrow","functions":[{"function":"minecraft:set_components","components":{"minecraft:potion_contents":{"potion":"minecraft:healing"}}},{"function":"minecraft:set_count","count":32}],"weight":4},{"type":"minecraft:item","name":"overgeared:lingering_arrow","functions":[{"function":"minecraft:set_components","components":{"minecraft:potion_contents":{"potion":"minecraft:strong_poison"}}},{"function":"minecraft:set_count","count":32}],"weight":4},{"type":"minecraft:item","name":"overgeared:lingering_arrow","functions":[{"function":"minecraft:set_components","components":{"minecraft:potion_contents":{"potion":"minecraft:strong_slowness"}}},{"function":"minecraft:set_count","count":32}],"weight":4},{"type":"minecraft:item","name":"overgeared:lingering_arrow","functions":[{"function":"minecraft:set_components","components":{"minecraft:potion_contents":{"potion":"minecraft:strong_harming"}}},{"function":"minecraft:set_count","count":32}],"weight":4},{"type":"minecraft:item","name":"overgeared:lingering_arrow","functions":[{"function":"minecraft:set_components","components":{"minecraft:potion_contents":{"potion":"yungscavebiomes:frost"}}},{"function":"minecraft:set_count","count":32}],"weight":4},{"type":"minecraft:item","name":"overgeared:lingering_arrow","functions":[{"function":"minecraft:set_components","components":{"minecraft:potion_contents":{"potion":"minecraft:healing"}}},{"function":"minecraft:set_count","count":64}],"weight":4},{"type":"minecraft:item","name":"overgeared:lingering_arrow","functions":[{"function":"minecraft:set_components","components":{"minecraft:potion_contents":{"potion":"minecraft:strong_poison"}}},{"function":"minecraft:set_count","count":64}],"weight":4},{"type":"minecraft:item","name":"overgeared:lingering_arrow","functions":[{"function":"minecraft:set_components","components":{"minecraft:potion_contents":{"potion":"minecraft:strong_slowness"}}},{"function":"minecraft:set_count","count":64}],"weight":4},{"type":"minecraft:item","name":"overgeared:lingering_arrow","functions":[{"function":"minecraft:set_components","components":{"minecraft:potion_contents":{"potion":"minecraft:strong_harming"}}},{"function":"minecraft:set_count","count":64}],"weight":4},{"type":"minecraft:item","name":"overgeared:lingering_arrow","functions":[{"function":"minecraft:set_components","components":{"minecraft:potion_contents":{"potion":"yungscavebiomes:frost"}}},{"function":"minecraft:set_count","count":64}],"weight":4},{"functions":[{"function":"minecraft:set_count","count":64}],"name":"minecraft:arrow","type":"minecraft:item","weight":80}]},{"rolls":1,"name":"pool3","bonus_rolls":0,"entries":[{"type":"minecraft:alternatives","children":[{"conditions":[{"unenchanted_chance":0.1,"enchanted_chance":{"base":0.3,"per_level_above_first":0.05,"type":"minecraft:linear"},"enchantment":"minecraft:looting","condition":"minecraft:random_chance_with_enchanted_bonus"}],"name":"minecraft:wither_skeleton_skull","type":"minecraft:item"},{"name":"minecraft:skeleton_skull","type":"minecraft:item"}]}]},{"rolls":1,"bonus_rolls":0,"conditions":[{"condition":"minecraft:random_chance","chance":0.5}],"entries":[{"type":"minecraft:item","name":"launchers_and_arrows:long_bow","weight":45},{"type":"minecraft:item","name":"launchers_and_arrows:rapid_bow","weight":45},{"type":"minecraft:item","name":"launchers_and_arrows:multishot_bow","weight":10},{"type":"minecraft:item","name":"artifacts:bottomless_quiver","weight":10}]},{"rolls":1,"bonus_rolls":0,"entries":[{"type":"minecraft:item","name":"embers:ancient_motive_core"}]}]},
    'embers:loot_table/entities/ancient_golem': {"type":"minecraft:entity","random_sequence":"embers:entities/ancient_golem","pools":[{"rolls":1,"bonus_rolls":0,"name":"pool0","entries":[{"functions":[{"count":{"min":4,"max":11,"type":"minecraft:uniform"},"add":false,"function":"minecraft:set_count"},{"enchantment":"minecraft:looting","count":{"min":0,"max":1,"type":"minecraft:uniform"},"function":"minecraft:enchanted_count_increase"}],"name":"embers:archaic_brick","type":"minecraft:item"}]},{"rolls":1,"bonus_rolls":0,"name":"pool1","entries":[]}]},
    'goety:loot_table/inject/entities/witch': {"type":"minecraft:entity","pools":[]},
    'goety:loot_table/entities/heretic': {"type":"minecraft:entity","pools":[{"rolls":1,"bonus_rolls":0,"name":"pool0","entries":[{"functions":[{"count":{"min":0,"max":1,"type":"minecraft:uniform"},"add":false,"function":"minecraft:set_count"},{"enchantment":"minecraft:looting","count":{"min":0,"max":1,"type":"minecraft:uniform"},"function":"minecraft:enchanted_count_increase"}],"name":"minecraft:redstone","type":"minecraft:item"},{"functions":[{"count":{"min":0,"max":1,"type":"minecraft:uniform"},"add":false,"function":"minecraft:set_count"},{"enchantment":"minecraft:looting","count":{"min":0,"max":1,"type":"minecraft:uniform"},"function":"minecraft:enchanted_count_increase"}],"name":"minecraft:book","type":"minecraft:item"},{"functions":[{"count":{"min":0,"max":4,"type":"minecraft:uniform"},"add":false,"function":"minecraft:set_count"},{"enchantment":"minecraft:looting","count":{"min":0,"max":1,"type":"minecraft:uniform"},"function":"minecraft:enchanted_count_increase"}],"name":"minecraft:paper","type":"minecraft:item"},{"functions":[{"count":{"min":0,"max":1,"type":"minecraft:uniform"},"add":false,"function":"minecraft:set_count"},{"enchantment":"minecraft:looting","count":{"min":0,"max":1,"type":"minecraft:uniform"},"function":"minecraft:enchanted_count_increase"}],"name":"minecraft:gold_ingot","type":"minecraft:item"},{"functions":[{"count":{"min":0,"max":2,"type":"minecraft:uniform"},"add":false,"function":"minecraft:set_count"},{"enchantment":"minecraft:looting","count":{"min":0,"max":1,"type":"minecraft:uniform"},"function":"minecraft:enchanted_count_increase"}],"name":"minecraft:gunpowder","type":"minecraft:item"},{"functions":[{"count":{"min":0,"max":2,"type":"minecraft:uniform"},"add":false,"function":"minecraft:set_count"},{"enchantment":"minecraft:looting","count":{"min":0,"max":1,"type":"minecraft:uniform"},"function":"minecraft:enchanted_count_increase"}],"name":"minecraft:magma_cream","type":"minecraft:item"}]}]},
    'goety:loot_table/entities/apostle_2': {"pools":[{"rolls":{"min":1,"max":6,"type":"minecraft:uniform"},"bonus_rolls":0,"name":"apostle","entries":[{"functions":[{"count":{"min":2,"max":4,"type":"minecraft:uniform"},"add":false,"function":"minecraft:set_count"},{"enchantment":"minecraft:looting","count":{"min":0,"max":2,"type":"minecraft:uniform"},"function":"minecraft:enchanted_count_increase"}],"name":"minecraft:blaze_rod","type":"minecraft:item"},{"functions":[{"count":{"min":3,"max":9,"type":"minecraft:uniform"},"add":false,"function":"minecraft:set_count"},{"enchantment":"minecraft:looting","count":{"min":3,"max":6,"type":"minecraft:uniform"},"function":"minecraft:enchanted_count_increase"}],"name":"minecraft:paper","type":"minecraft:item"},{"functions":[{"count":{"min":1,"max":4,"type":"minecraft:uniform"},"add":false,"function":"minecraft:set_count"},{"enchantment":"minecraft:looting","count":{"min":1,"max":2,"type":"minecraft:uniform"},"function":"minecraft:enchanted_count_increase"}],"name":"minecraft:book","type":"minecraft:item"},{"functions":[{"count":{"min":0,"max":1,"type":"minecraft:uniform"},"add":false,"function":"minecraft:set_count"},{"enchantment":"minecraft:looting","count":{"min":0,"max":1,"type":"minecraft:uniform"},"function":"minecraft:enchanted_count_increase"}],"name":"minecraft:netherite_ingot","type":"minecraft:item"},{"functions":[{"count":{"min":0,"max":1,"type":"minecraft:uniform"},"add":false,"function":"minecraft:set_count"},{"enchantment":"minecraft:looting","count":{"min":0,"max":1,"type":"minecraft:uniform"},"function":"minecraft:enchanted_count_increase"}],"name":"minecraft:netherite_ingot","type":"minecraft:item"},{"functions":[{"count":{"min":0,"max":2,"type":"minecraft:uniform"},"add":false,"function":"minecraft:set_count"},{"enchantment":"minecraft:looting","count":{"min":0,"max":1,"type":"minecraft:uniform"},"function":"minecraft:enchanted_count_increase"}],"name":"minecraft:enchanted_golden_apple","type":"minecraft:item"}]},{"rolls":1,"bonus_rolls":0,"name":"pool1","entries":[{"functions":[{"count":{"min":4,"max":8,"type":"minecraft:uniform"},"add":false,"function":"minecraft:set_count"},{"enchantment":"minecraft:looting","count":{"min":0,"max":1,"type":"minecraft:uniform"},"function":"minecraft:enchanted_count_increase"}],"name":"minecraft:ancient_debris","type":"minecraft:item"}]},{"rolls":1,"bonus_rolls":0,"name":"pool2","conditions":[{"condition":"minecraft:killed_by_player"},{"chance":0.25,"condition":"minecraft:random_chance"}],"entries":[{"name":"goety:music_disc_apostle","type":"minecraft:item"}]},{"rolls":1,"bonus_rolls":0,"name":"pool3","conditions":[{"condition":"minecraft:killed_by_player"}],"entries":[{"name":"goety:forbidden_fragment","type":"minecraft:item"}]}]},
    'goety:loot_table/entities/apostle': {"pools":[{"rolls":{"min":1,"max":3,"type":"minecraft:uniform"},"bonus_rolls":0,"name":"apostle","entries":[{"functions":[{"count":{"min":2,"max":4,"type":"minecraft:uniform"},"add":false,"function":"minecraft:set_count"},{"enchantment":"minecraft:looting","count":{"min":0,"max":2,"type":"minecraft:uniform"},"function":"minecraft:enchanted_count_increase"}],"name":"minecraft:blaze_rod","type":"minecraft:item"},{"functions":[{"count":{"min":3,"max":9,"type":"minecraft:uniform"},"add":false,"function":"minecraft:set_count"},{"enchantment":"minecraft:looting","count":{"min":3,"max":6,"type":"minecraft:uniform"},"function":"minecraft:enchanted_count_increase"}],"name":"minecraft:paper","type":"minecraft:item"},{"functions":[{"count":{"min":1,"max":4,"type":"minecraft:uniform"},"add":false,"function":"minecraft:set_count"},{"enchantment":"minecraft:looting","count":{"min":1,"max":2,"type":"minecraft:uniform"},"function":"minecraft:enchanted_count_increase"}],"name":"minecraft:book","type":"minecraft:item"}]},{"rolls":1,"bonus_rolls":0,"name":"pool1","conditions":[{"condition":"minecraft:killed_by_player"},{"chance":0.25,"condition":"minecraft:random_chance"}],"entries":[{"name":"goety:music_disc_apostle","type":"minecraft:item"}]},{"rolls":1,"bonus_rolls":0,"name":"pool2","conditions":[{"condition":"minecraft:killed_by_player"}],"entries":[{"name":"goety:treasure_pouch","type":"minecraft:item"}]},{"rolls":1,"bonus_rolls":0,"name":"pool3","conditions":[{"condition":"minecraft:killed_by_player"}],"entries":[{"name":"goety:forbidden_fragment","type":"minecraft:item"}]}]},
    'undergarden:loot_table/entities/rotwalker': {"type":"minecraft:entity","random_sequence":"undergarden:entities/rotwalker","pools":[{"rolls":1,"bonus_rolls":0,"entries":[{"type":"minecraft:item","name":"embers:ember_shard","functions":[{"function":"minecraft:set_count","count":{"type":"minecraft:uniform","min":0,"max":3}}]}]}]},
    'undergarden:loot_table/entities/rotling': {"type":"minecraft:entity","random_sequence":"undergarden:entities/rotling","pools":[{"rolls":1,"bonus_rolls":0,"name":"main","entries":[{"conditions":[{"condition":"minecraft:killed_by_player"}],"functions":[{"count":{"min":0,"max":2,"type":"minecraft:uniform"},"add":false,"function":"minecraft:set_count"},{"enchantment":"minecraft:looting","count":{"min":0,"max":1,"type":"minecraft:uniform"},"function":"minecraft:enchanted_count_increase"}],"name":"embers:ember_shard","type":"minecraft:item"}]}]},
    'undergarden:loot_table/entities/rotbelcher': {"type":"minecraft:entity","random_sequence":"undergarden:entities/rotbelcher","pools":[{"rolls":1,"bonus_rolls":0,"name":"main","entries":[{"conditions":[{"condition":"minecraft:killed_by_player"}],"functions":[{"enchantment":"minecraft:looting","count":{"min":0,"max":1,"type":"minecraft:uniform"},"function":"minecraft:enchanted_count_increase"},{"function":"minecraft:set_count","count":{"type":"minecraft:uniform","min":1,"max":2}}],"name":"embers:ember_shard","type":"minecraft:item"}]}]},
    'undergarden:loot_table/entities/rotbeast': {"type":"minecraft:entity","random_sequence":"undergarden:entities/rotbeast","pools":[{"rolls":1,"bonus_rolls":0,"name":"main","entries":[{"conditions":[{"condition":"minecraft:killed_by_player"}],"functions":[{"enchantment":"minecraft:looting","count":{"min":0,"max":1,"type":"minecraft:uniform"},"function":"minecraft:enchanted_count_increase"},{"function":"minecraft:set_count","count":{"type":"minecraft:uniform","min":1,"max":4}}],"name":"embers:ember_shard","type":"minecraft:item"}]}]},
    'dog:loot_table/entities/devourer_head': {"type":"minecraft:entity","pools":[{"rolls":1,"bonus_rolls":0,"name":"pool0","conditions":[{"condition":"dog:first_kill"}],"entries":[{"name":"dog:music_disc_eulogy","type":"minecraft:item"},{"type":"minecraft:item","name":"avaritia:infinity_catalyst","functions":[{"function":"minecraft:set_count","count":16}]}]},{"rolls":1,"bonus_rolls":0,"name":"pool1","conditions":[{"term":{"condition":"dog:first_kill"},"condition":"minecraft:inverted"},{"chance":0.1,"condition":"minecraft:random_chance"}],"entries":[{"name":"dog:music_disc_eulogy","type":"minecraft:item"},{"type":"minecraft:item","name":"avaritia:infinity_catalyst","functions":[{"function":"minecraft:set_count","count":{"type":"minecraft:uniform","min":8,"max":12}}]}]}]},
}

ServerEvents.generateData('after_mods', e => {
    EMPTY_YTECH_ENTITIES.forEach(mob => {
        e.json(`ytech:loot_table/entities/${mob}`, {
            type: 'minecraft:entity',
            random_sequence: `ytech:entities/${mob}`,
            pools: []
        })
    })

    SHEEP_COLORS.forEach(color => {
        e.json(`minecraft:loot_table/entities/sheep/${color}`, {
            type: 'minecraft:entity',
            random_sequence: `minecraft:entities/sheep/${color}`,
            pools: [
                {
                    rolls: 1.0,
                    bonus_rolls: 0.0,
                    name: 'pool0',
                    entries: [{
                        name: 'firstworks:raw_fleece',
                        type: 'minecraft:item',
                        functions: [{
                            function: 'minecraft:set_components',
                            components: { 'firstworks:fleece_color': color }
                        }]
                    }]
                },
                {
                    rolls: 1.0,
                    bonus_rolls: 0.0,
                    name: 'pool1',
                    entries: [{ value: 'minecraft:entities/sheep', type: 'minecraft:loot_table' }]
                }
            ]
        })
    })

    Object.entries(ENTITY_OVERRIDES).forEach(([id, json]) => e.json(id, json))
})

LootJS.modifiers(e => {
    e.addEntityModifier('minecraft:pig')
        .addLoot(
            LootEntry.of('firstworks:raw_hide')
                .setCount([0, 2])
                .applyEnchantmentBonus('minecraft:looting', [0, 1])
        )
})

LootJS.lootTables(e => {
    e.modifyLootTables(LootType.ENTITY)
        .replaceItem('minecraft:leather', 'firstworks:raw_hide')
})

// Apparently Baykok is set to drop whatever's in its hand. This should fix it
EntityEvents.drops('totemic:baykok', e => {
    e.drops.removeIf(drop => drop.item.id == 'totemic:baykok_bow')
})
