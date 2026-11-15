ItemEvents.modification(e => {
    let tools = [
        {
            name: 'steel',
            items: [
                'immersiveengineering:pickaxe_steel',
                'immersiveengineering:axe_steel',
                'immersiveengineering:shovel_steel',
                'immersiveengineering:hoe_steel',
                'immersiveengineering:sword_steel'
            ],
            speed: 6,
            tier: 'netherite'
        },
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