// priority: 100
// ============================================================================
// enderio — Recipe Removals
// ============================================================================

ServerEvents.recipes(e => {
    const REMOVE_REGEX_IDS = [
        /^enderio:(energetic|pulsating|vibrant)_photovoltaic_module$/,
    ]

    const REMOVE_IDS = [
        'enderio:alloy_smelter',
        'enderio:alloy_smelting/end_steel_ingot',
        'enderio:block_detector',
        'enderio:crafter',
        'enderio:drain',
        'enderio:erase_energetic_photovoltaic_module',
        'enderio:erase_pulsating_photovoltaic_module',
        'enderio:erase_vibrant_photovoltaic_module',
        'enderio:fire_crafting/bedrock_infinity',
        'enderio:fire_crafting/deepslate_infinity',
        'enderio:fluid_tank',
        'enderio:impulse_hopper',
        'enderio:painting_machine',
        'enderio:sag_mill',
        'enderio:smelting/draconicevolution/components/draconium_ingot_from_dust',
        'enderio:smelting/draconicevolution/components/draconium_ingot_from_ore',
        'enderio:smelting/emendatusenigmatica/ingot/from_dust/smelting/osmium',
        'enderio:smelting/emendatusenigmatica/ingot/from_dust/smelting/refined_obsidian',
        'enderio:smelting/techreborn/smelting/rubber',
        'enderio:stirling_generator',
        'enderio:travel_anchor',
        'enderio:vacuum_chest',
        'enderio:void_chassis',
        'enderio:wired_charger',
        'enderio:wireless_charger',
        'enderio:wireless_charger_antenna',
        'enderio:wireless_charger_antenna_advanced',
        'enderio:xp_vacuum',
    ]

    REMOVE_REGEX_IDS.forEach(rx => e.remove({ id: rx }))
    REMOVE_IDS.forEach(id => e.remove({ id: id }))
})
