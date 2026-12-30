// priority: 100
// ============================================================================
// mazusfurnaces — Recipe Removals
// ============================================================================

ServerEvents.recipes(e => {
    const REMOVE_FILTERS = [
        {"type":"mazusfurnaces:nether_forge","not":{"mod":"decursio_companion"}},
    ]

    const REMOVE_REGEX_IDS = [
        /^mazusfurnaces:bloomery\/(copper|gold|iron)_ingot$/,
        /^mazusfurnaces:iron_furnace\/(copper|gold|iron)_ingot$/,
        /^mazusfurnaces:kiln\/(coal|diamond|emerald|lapis|quartz|redstone)_from_ore$/,
    ]

    const REMOVE_IDS = [
        'mazusfurnaces:bloomery',
        'mazusfurnaces:bloomery/iron_with_coal',
        'mazusfurnaces:bloomery/recycle_iron',
        'mazusfurnaces:clay_kiln',
        'mazusfurnaces:earth_lining',
        'mazusfurnaces:fertilizer',
        'mazusfurnaces:iron_furnace',
        'mazusfurnaces:iron_furnace/iron_with_coal',
        'mazusfurnaces:iron_furnace/iron_with_coal_in_charge',
        'mazusfurnaces:kiln/charcoal',
        'mazusfurnaces:kiln/charcoal_from_pit',
        'mazusfurnaces:nether_forge',
        'mazusfurnaces:nether_forge/netherite_ingot',
        'mazusfurnaces:nether_forge/recycle_gold',
        'mazusfurnaces:nether_forge/recycle_iron',
        'mazusfurnaces:obsidian_lining',
    ]

    REMOVE_FILTERS.forEach(f => e.remove(f))
    REMOVE_REGEX_IDS.forEach(rx => e.remove({ id: rx }))
    REMOVE_IDS.forEach(id => e.remove({ id: id }))
})
