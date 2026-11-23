ServerEvents.recipes(e => {
    // sword
    e.shapeless(
        Item.of('overgeared:unfired_tool_cast', 1, {
            'overgeared:cast_data': {
                max_amount: 18,
                tool_type: 'sword'
            }
        }),
        ['overgeared:unfired_tool_cast', '#overgeared:sword_blades']
    )
        .keepIngredient('#overgeared:sword_blades')
        .id('decursio_companion:sword_tool_cast')

    // pickaxe
    e.shapeless(
        Item.of('overgeared:unfired_tool_cast', 1, {
            'overgeared:cast_data': {
                max_amount: 18,
                tool_type: 'pickaxe'
            }
        }),
        ['overgeared:unfired_tool_cast', '#overgeared:pickaxe_heads']
    )
        .keepIngredient('#overgeared:pickaxe_heads')
        .id('decursio_companion:pickaxe_tool_cast')

    // axe
    e.shapeless(
        Item.of('overgeared:unfired_tool_cast', 1, {
            'overgeared:cast_data': {
                max_amount: 18,
                tool_type: 'axe'
            }
        }),
        ['overgeared:unfired_tool_cast', '#overgeared:axe_heads']
    )
        .keepIngredient('#overgeared:axe_heads')
        .id('decursio_companion:axe_tool_cast')

    // shovel
    e.shapeless(
        Item.of('overgeared:unfired_tool_cast', 1, {
            'overgeared:cast_data': {
                max_amount: 18,
                tool_type: 'shovel'
            }
        }),
        ['overgeared:unfired_tool_cast', '#overgeared:shovel_heads']
    )
        .keepIngredient('#overgeared:shovel_heads')
        .id('decursio_companion:shovel_tool_cast')

    //hoe
    e.shapeless(
        Item.of('overgeared:unfired_tool_cast', 1, {
            'overgeared:cast_data': {
                max_amount: 18,
                tool_type: 'hoe'
            }
        }),
        ['overgeared:unfired_tool_cast', '#overgeared:hoe_heads']
    )
        .keepIngredient('#overgeared:hoe_heads')
        .id('decursio_companion:hoe_tool_cast')

    // hammer
    e.shapeless(
        Item.of('overgeared:unfired_tool_cast', 1, {
            'overgeared:cast_data': {
                max_amount: 18,
                tool_type: 'hammer'
            }
        }),
        ['overgeared:unfired_tool_cast', '#overgeared:hammer_heads']
    )
        .keepIngredient('#overgeared:hammer_heads')
        .id('decursio_companion:hammer_tool_cast')
})
