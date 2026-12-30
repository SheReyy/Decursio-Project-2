// priority: 100
// ============================================================================
// mazusfurnaces_overgeared_compat — Recipe Removals
// ============================================================================

ServerEvents.recipes(e => {
    const REMOVE_IDS = [
        'mazusfurnaces_overgeared_compat:bloomery/crude_steel',
        'mazusfurnaces_overgeared_compat:bloomery/heated_crude_steel',
        'mazusfurnaces_overgeared_compat:bloomery/heated_steel_ingot',
        'mazusfurnaces_overgeared_compat:bloomery/recycle_iron',
        'mazusfurnaces_overgeared_compat:iron_furnace/crude_steel',
        'mazusfurnaces_overgeared_compat:iron_furnace/heated_crude_steel',
        'mazusfurnaces_overgeared_compat:iron_furnace/heated_steel_ingot',
        'mazusfurnaces_overgeared_compat:iron_furnace/recycle_gold',
        'mazusfurnaces_overgeared_compat:iron_furnace/recycle_iron',
        'mazusfurnaces_overgeared_compat:nether_forge/heated_bridge',
        'mazusfurnaces_overgeared_compat:nether_forge/heated_copper_ingot',
        'mazusfurnaces_overgeared_compat:nether_forge/heated_crude_steel',
        'mazusfurnaces_overgeared_compat:nether_forge/heated_iron_ingot',
        'mazusfurnaces_overgeared_compat:nether_forge/heated_silver_ingot',
        'mazusfurnaces_overgeared_compat:nether_forge/heated_steel_ingot',
        'mazusfurnaces_overgeared_compat:nether_forge/mold_casting',
        'mazusfurnaces_overgeared_compat:nether_forge/recycle_copper',
        'mazusfurnaces_overgeared_compat:nether_forge/recycle_gold',
        'mazusfurnaces_overgeared_compat:nether_forge/recycle_iron',
    ]

    REMOVE_IDS.forEach(id => e.remove({ id: id }))
})
