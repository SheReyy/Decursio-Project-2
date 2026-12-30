// priority: 100
// ============================================================================
// overgeared — Recipe Removals
// ============================================================================

ServerEvents.recipes(e => {
    const REMOVE_REGEX_IDS = [
        /^overgeared:(copper|golden|iron|steel)_axe_head_from_cast_blasting$/,
        /^overgeared:(copper|golden|iron|steel)_axe_head_from_cast_smelting$/,
        /^overgeared:(copper|golden|iron|steel)_hoe_head_from_cast_blasting$/,
        /^overgeared:(copper|golden|iron|steel)_hoe_head_from_cast_smelting$/,
        /^overgeared:(copper|golden|iron|steel)_pickaxe_head_from_cast_blasting$/,
        /^overgeared:(copper|golden|iron|steel)_pickaxe_head_from_cast_smelting$/,
        /^overgeared:(copper|golden|iron|steel)_shovel_head_from_cast_blasting$/,
        /^overgeared:(copper|golden|iron|steel)_shovel_head_from_cast_smelting$/,
        /^overgeared:(copper|golden|iron|steel)_sword_blade_from_cast_blasting$/,
        /^overgeared:(copper|golden|iron|steel)_sword_blade_from_cast_smelting$/,
        /^overgeared:(golden|iron|steel)_axe_head_from_casting_furnace$/,
        /^overgeared:(golden|iron|steel)_hoe_head_from_casting_furnace$/,
        /^overgeared:(golden|iron|steel)_pickaxe_head_from_casting_furnace$/,
        /^overgeared:(golden|iron|steel)_shovel_head_from_casting_furnace$/,
        /^overgeared:(golden|iron|steel)_sword_blade_from_casting_furnace$/,
    ]

    const REMOVE_IDS = [
        'overgeared:alloy_furnace',
        'overgeared:blueprint_cloning',
        'overgeared:blueprint_cloning/expert',
        'overgeared:blueprint_cloning/master',
        'overgeared:blueprint_cloning/perfect',
        'overgeared:blueprint_cloning/poor',
        'overgeared:blueprint_cloning/well',
        'overgeared:casting_furnace',
        'overgeared:clay_tool_cast',
        'overgeared:copper_hammer_head_from_cast_blasting',
        'overgeared:copper_hammer_head_from_cast_smelting',
        'overgeared:copper_ingot_from_nuggets',
        'overgeared:crude_steel_from_alloying',
        'overgeared:crude_steel_from_cooling',
        'overgeared:crude_steel_from_nether_alloying',
        'overgeared:diamond_upgrade_smithing_template',
        'overgeared:drafting_table',
        'overgeared:dynamic_tool_cast',
        'overgeared:empty_blueprint',
        'overgeared:golden_axe_head',
        'overgeared:golden_axe_head_2',
        'overgeared:golden_hoe_head',
        'overgeared:golden_pickaxe_head',
        'overgeared:golden_shovel_head',
        'overgeared:golden_sword_blade',
        'overgeared:heated_copper_ingot_from_blasting_copper_ingot',
        'overgeared:heated_copper_ingot_from_blasting_copper_ore',
        'overgeared:heated_copper_ingot_from_blasting_raw_copper',
        'overgeared:heated_copper_ingot_from_smelting_copper_ingot',
        'overgeared:heated_crude_steel_from_blasting_crude_steel',
        'overgeared:heated_iron_ingot_from_blasting_deepslate_iron_ore',
        'overgeared:heated_iron_ingot_from_blasting_iron_ingot',
        'overgeared:heated_iron_ingot_from_blasting_raw_iron',
        'overgeared:heated_netherite_alloy',
        'overgeared:heated_silver_ingot_from_blasting_silver_ingot',
        'overgeared:heated_silver_ingot_from_smelting_silver_ingot',
        'overgeared:heated_steel_ingot_from_blasting_steel_ingot',
        'overgeared:iron_tong',
        'overgeared:nether_alloy_furnace',
        'overgeared:steel_hammer_head_from_cast_blasting',
        'overgeared:steel_hammer_head_from_cast_smelting',
        'overgeared:steel_hammer_head_from_casting_furnace',
        'overgeared:steel_ingot_from_cooling',
        'overgeared:steel_tong',
    ]

    REMOVE_REGEX_IDS.forEach(rx => e.remove({ id: rx }))
    REMOVE_IDS.forEach(id => e.remove({ id: id }))
})

// ============================================================================
// Existing hand-written removals (preserved)
// ============================================================================
ServerEvents.recipes(e => {
    e.remove({
        mod: 'overgeared', type: 'overgeared:forging', not: [
            { id: 'overgeared:iron_tong' },
            { id: 'overgeared:iron_tongs' },
            { id: 'overgeared:steel_tong' },
            { id: 'overgeared:steel_tongs' }
        ]
    })
})
