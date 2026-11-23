ItemEvents.modification(e => {
    let tools = [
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
