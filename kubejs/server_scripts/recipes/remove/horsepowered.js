// priority: 100
// ============================================================================
// horsepowered — Recipe Removals
// ============================================================================

ServerEvents.recipes(e => {
    const REMOVE_FILTERS = [
        {"type":"horsepowered:grinding","not":{"mod":"decursio_companion"}},
        {"type":"horsepowered:crushing","not":{"mod":"decursio_companion"}},
        {"type":"horsepowered:chopping","not":{"mod":"decursio_companion"}},
    ]

    const REMOVE_REGEX_IDS = [
        /^horsepowered:pressing\/(allium|cactus|cornflower|dandelion|lilac|peony|poppy|sunflower|torchflower)_to_dye$/,
        /^horsepowered:pressing\/(beetroot|melon|pumpkin|torchflower)_seeds_to_oil$/,
        /^horsepowered:pressing\/(orange|pink|red|white)_tulip_to_dye$/,
    ]

    const REMOVE_IDS = [
        'horsepowered:crafting/animal_trap',
        'horsepowered:crafting/chopper',
        'horsepowered:crafting/chopping_block',
        'horsepowered:crafting/dough',
        'horsepowered:crafting/flint_and_tinder',
        'horsepowered:crafting/generator',
        'horsepowered:crafting/granite_anvil',
        'horsepowered:crafting/grindstone',
        'horsepowered:crafting/hand_grindstone',
        'horsepowered:crafting/press',
        'horsepowered:crafting/wooden_hopper',
        'horsepowered:drying/clay_to_terracotta',
        'horsepowered:drying/saplings_to_dead_bush',
        'horsepowered:pressing/azure_bluet_to_dye',
        'horsepowered:pressing/blue_orchid_to_dye',
        'horsepowered:pressing/lily_of_the_valley_to_dye',
        'horsepowered:pressing/oxeye_daisy_to_dye',
        'horsepowered:pressing/pitcher_plant_to_dye',
        'horsepowered:pressing/rose_bush_to_dye',
        'horsepowered:pressing/seeds_to_oil',
        'horsepowered:pressing/wither_rose_to_dye',
    ]

    REMOVE_FILTERS.forEach(f => e.remove(f))
    REMOVE_REGEX_IDS.forEach(rx => e.remove({ id: rx }))
    REMOVE_IDS.forEach(id => e.remove({ id: id }))
})
