// priority: 100
// ============================================================================
// railcraft — Recipe Removals
// ============================================================================

ServerEvents.recipes(e => {
    const REMOVE_FILTERS = [
        {"type":"railcraft:coking","not":{"mod":"decursio_companion"}},
        {"type":"railcraft:blasting","not":{"mod":"decursio_companion"}},
        {"type":"railcraft:crushing","not":{"mod":"decursio_companion"}},
    ]

    const REMOVE_REGEX_IDS = [
        /^railcraft:(brass|bronze|invar)_ingot_crafted_with_ingots$/,
        /^railcraft:(commercial|hobbyist|industrial)_steam_engine$/,
    ]

    const REMOVE_IDS = [
        'embers:boiling/steam',
        'mekanism:rotary/steam',
        'oritech:refinery/lava',
        'railcraft:blast_furnace_bricks',
        'railcraft:bushing_gear_brass',
        'railcraft:bushing_gear_bronze',
        'railcraft:coke_oven_bricks',
        'railcraft:crusher',
        'railcraft:crusher/crushing_blast_furnace_bricks',
        'railcraft:crusher/crushing_coke_oven_bricks',
        'railcraft:invar_block_from_invar_ingot',
        'railcraft:invar_ingot_from_invar_nugget',
        'railcraft:locomotive_detector',
        'railcraft:manual_rolling_machine',
        'railcraft:powered_rolling_machine',
        'railcraft:rolling/bushing_gear_brass',
        'railcraft:steam_locomotive',
        'railcraft:steel_axe',
        'railcraft:steel_boots',
        'railcraft:steel_chestplate',
        'railcraft:steel_helmet',
        'railcraft:steel_hoe',
        'railcraft:steel_leggings',
        'railcraft:steel_pickaxe',
        'railcraft:steel_shears',
        'railcraft:steel_shovel',
        'railcraft:steel_sword',
        'railcraft:water_tank_siding',
        'railcraft:zinc_block_from_zinc_ingot',
        'railcraft:zinc_gear',
        'railcraft:zinc_ingot_from_zinc_nugget',
    ]

    REMOVE_FILTERS.forEach(f => e.remove(f))
    REMOVE_REGEX_IDS.forEach(rx => e.remove({ id: rx }))
    REMOVE_IDS.forEach(id => e.remove({ id: id }))
})
