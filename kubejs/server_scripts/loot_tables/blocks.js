// ============================================================================
// Block Loot Tables & Modifiers
// ============================================================================

const BLOCK_OVERRIDES = {
    'embers:loot_table/blocks/raw_caminite_block': {"type":"minecraft:block","random_sequence":"minecraft:blocks/clay","pools":[{"rolls":1,"bonus_rolls":0,"name":"main","entries":[{"type":"minecraft:alternatives","children":[{"conditions":[{"predicate":{"predicates":{"minecraft:enchantments":[{"enchantments":"minecraft:silk_touch","levels":{"min":1}}]}},"condition":"minecraft:match_tool"}],"name":"embers:raw_caminite_block","type":"minecraft:item"},{"functions":[{"count":4,"add":false,"function":"minecraft:set_count"},{"function":"minecraft:explosion_decay"}],"name":"embers:caminite_blend","type":"minecraft:item"}]}]}]},
    'undergarden:loot_table/blocks/goo': {"type":"minecraft:block","random_sequence":"undergarden:blocks/goo","pools":[{"rolls":1,"bonus_rolls":0,"name":"main","entries":[{"type":"minecraft:alternatives","children":[{"conditions":[{"predicate":{"predicates":{"minecraft:enchantments":[{"enchantments":"minecraft:silk_touch","levels":{"min":1}}]}},"condition":"minecraft:match_tool"}],"name":"undergarden:goo","type":"minecraft:item"}]}]}]},
    'minecraft:loot_table/blocks/pitcher_crop': {"type":"minecraft:block","random_sequence":"minecraft:blocks/pitcher_crop","functions":[{"function":"minecraft:explosion_decay"}],"pools":[{"rolls":1,"bonus_rolls":0,"name":"main","entries":[{"type":"minecraft:alternatives","children":[{"conditions":[{"block":"minecraft:pitcher_crop","properties":{"age":"0"},"condition":"minecraft:block_state_property"},{"block":"minecraft:pitcher_crop","properties":{"half":"lower"},"condition":"minecraft:block_state_property"}],"functions":[{"count":1,"add":false,"function":"minecraft:set_count"}],"name":"minecraft:pitcher_pod","type":"minecraft:item"},{"conditions":[{"block":"minecraft:pitcher_crop","properties":{"age":"1"},"condition":"minecraft:block_state_property"},{"block":"minecraft:pitcher_crop","properties":{"half":"lower"},"condition":"minecraft:block_state_property"}],"functions":[{"count":1,"add":false,"function":"minecraft:set_count"}],"name":"minecraft:pitcher_pod","type":"minecraft:item"},{"conditions":[{"block":"minecraft:pitcher_crop","properties":{"age":"2"},"condition":"minecraft:block_state_property"},{"block":"minecraft:pitcher_crop","properties":{"half":"lower"},"condition":"minecraft:block_state_property"}],"functions":[{"count":1,"add":false,"function":"minecraft:set_count"}],"name":"minecraft:pitcher_pod","type":"minecraft:item"},{"conditions":[{"block":"minecraft:pitcher_crop","properties":{"age":"4"},"condition":"minecraft:block_state_property"},{"block":"minecraft:pitcher_crop","properties":{"half":"lower"},"condition":"minecraft:block_state_property"}],"functions":[{"function":"minecraft:set_count","count":{"type":"minecraft:uniform","min":2,"max":4}}],"name":"minecraft:pitcher_pod","type":"minecraft:item"},{"conditions":[{"block":"minecraft:pitcher_crop","properties":{"age":"4"},"condition":"minecraft:block_state_property"},{"block":"minecraft:pitcher_crop","properties":{"half":"upper"},"condition":"minecraft:block_state_property"}],"functions":[{"count":1,"add":false,"function":"minecraft:set_count"}],"name":"minecraft:pitcher_plant","type":"minecraft:item"},{"conditions":[{"block":"minecraft:pitcher_crop","properties":{"age":"3"},"condition":"minecraft:block_state_property"},{"block":"minecraft:pitcher_crop","properties":{"half":"lower"},"condition":"minecraft:block_state_property"}],"functions":[{"count":1,"add":false,"function":"minecraft:set_count"}],"name":"minecraft:pitcher_pod","type":"minecraft:item"}]}]}]},
    'ae2:loot_table/blocks/quartz_cluster': {"type":"minecraft:block","random_sequence":"ae2:blocks/quartz_cluster","pools":[{"rolls":1,"bonus_rolls":0,"name":"main","entries":[{"type":"minecraft:alternatives","children":[{"conditions":[{"predicate":{"predicates":{"minecraft:enchantments":[{"enchantments":"minecraft:silk_touch","levels":{"min":1}}]}},"condition":"minecraft:match_tool"}],"name":"ae2:quartz_cluster","type":"minecraft:item"},{"functions":[{"count":4,"add":false,"function":"minecraft:set_count"},{"enchantment":"minecraft:fortune","formula":"minecraft:uniform_bonus_count","parameters":{"bonusMultiplier":1},"function":"minecraft:apply_bonus"},{"function":"minecraft:explosion_decay"}],"name":"ae2:certus_quartz_dust","type":"minecraft:item"}]}]}]},
    'ad_astra:loot_table/blocks/moon_cheese_ore': {"type":"minecraft:block","random_sequence":"ad_astra:blocks/moon_cheese_ore","pools":[]},
    'techreborn:loot_table/blocks/deepslate_sodalite_ore': {"type":"minecraft:block","functions":[{"function":"minecraft:explosion_decay"}],"pools":[]},
    'techreborn:loot_table/blocks/sodalite_ore': {"type":"minecraft:block","functions":[{"function":"minecraft:explosion_decay"}],"pools":[]},
}

const SURFACE_SAMPLE_DROPS = {
    'kubejs:blocks/decursio_certus_quartz_sample': null,
    'kubejs:blocks/decursio_diamond_sample': null,
    'kubejs:blocks/decursio_fluorite_sample': null,
    'kubejs:blocks/decursio_garnet_sample': null,
    'kubejs:blocks/decursio_moonstone_sample': null,
    'kubejs:blocks/decursio_onyx_sample': null,
    'kubejs:blocks/decursio_topaz_sample': null
}

const GRASS_STRAW_DROPS = [
    { block: 'minecraft:short_grass', count: 1 },
    { block: 'minecraft:tall_grass', count: 2 }
]

const GRASS_HEMP_BLOCKS = ['minecraft:short_grass', 'minecraft:tall_grass']

ServerEvents.generateData('after_mods', e => {
    Object.entries(BLOCK_OVERRIDES).forEach(([id, json]) => e.json(id, json))
})

LootJS.lootTables(e => {
    // Straw Bale Slab
    let slab = global.resetLootTable(e, 'farmersdelight:blocks/straw_bale_slab')
    slab.createPool(pool => {
        pool.addCustomEntry({
            type: 'minecraft:item',
            name: 'farmersdelight:straw_bale_slab',
            functions: [
                {
                    function: 'minecraft:set_count',
                    conditions: [{
                        condition: 'minecraft:block_state_property',
                        block: 'farmersdelight:straw_bale_slab',
                        properties: { type: 'double' }
                    }],
                    count: 2
                },
                { function: 'minecraft:explosion_decay' }
            ]
        })
    })

    // Surface Sample Blocks
    Object.entries(SURFACE_SAMPLE_DROPS).forEach(([id, drop]) => {
        let table = global.resetLootTable(e, id)
        if (drop !== null) {
            table.createPool(pool => pool.addEntry(LootEntry.ofItem(drop)))
        }
    })

    let flint = global.resetLootTable(e, 'kubejs:blocks/decursio_flint_sample')
    flint.createPool(pool => {
        pool.when(condition => condition.randomChance(0.6))
        pool.addEntry(LootEntry.ofItem('minecraft:flint'))
    })
})

LootJS.modifiers(e => {
    GRASS_STRAW_DROPS.forEach(entry => {
        e.addBlockModifier(entry.block)
            .matchTool('#farmersdelight:straw_harvesters')
            .addLoot(entry.count > 1 ? LootEntry.ofItem('farmersdelight:straw').setCount(entry.count) : 'farmersdelight:straw')
    })

    GRASS_HEMP_BLOCKS.forEach(block => {
        e.addBlockModifier(block)
            .matchCustomCondition({
                condition: 'minecraft:inverted',
                term: {
                    condition: 'minecraft:match_tool',
                    predicate: { items: '#c:tools/shear' }
                }
            })
            .randomChance(0.01)
            .addLoot('immersiveengineering:seed')
    })
})
