// priority: 100
// ============================================================================
// immersiveengineering — Recipe Removals
// ============================================================================

ServerEvents.recipes(e => {
    const REMOVE_REGEX_IDS = [
        /^immersiveengineering:crafting\/(alloybrick|blastbrick|coke|cokebrick)_from_slab$/,
        /^immersiveengineering:crafting\/(component|sheetmetal|stick|wire)_steel$/,
    ]

    const REMOVE_IDS = [
        'immersiveengineering:arcfurnace/dust_osmium',
        'immersiveengineering:arcfurnace/dust_tungsten',
        'immersiveengineering:arcfurnace/ore_aluminum',
        'immersiveengineering:arcfurnace/ore_osmium',
        'immersiveengineering:arcfurnace/ore_tungsten',
        'immersiveengineering:arcfurnace/raw_block_aluminum',
        'immersiveengineering:arcfurnace/raw_block_osmium',
        'immersiveengineering:arcfurnace/raw_block_tungsten',
        'immersiveengineering:arcfurnace/raw_ore_aluminum',
        'immersiveengineering:arcfurnace/raw_ore_osmium',
        'immersiveengineering:arcfurnace/raw_ore_tungsten',
        'immersiveengineering:crafting/blastbrick',
        'immersiveengineering:crafting/coke_to_slab',
        'immersiveengineering:crafting/component_iron',
        'immersiveengineering:crafting/constantan_mix',
        'immersiveengineering:crafting/copper_ingot_to_nugget_copper',
        'immersiveengineering:crafting/dynamo',
        'immersiveengineering:crafting/electrum_mix',
        'immersiveengineering:crafting/ingot_uranium_to_storage_uranium',
        'immersiveengineering:crafting/nugget_copper_to_copper_ingot',
        'immersiveengineering:crafting/sheetmetal_aluminum',
        'immersiveengineering:crafting/sheetmetal_constantan',
        'immersiveengineering:crafting/sheetmetal_copper',
        'immersiveengineering:crafting/sheetmetal_electrum',
        'immersiveengineering:crafting/sheetmetal_gold',
        'immersiveengineering:crafting/sheetmetal_iron',
        'immersiveengineering:crafting/sheetmetal_lead',
        'immersiveengineering:crafting/sheetmetal_silver',
        'immersiveengineering:crafting/sheetmetal_uranium',
        'immersiveengineering:crafting/wire_aluminum',
        'immersiveengineering:crafting/wire_copper',
        'immersiveengineering:crafting/wire_electrum',
        'immersiveengineering:crafting/wire_lead',
        'immersiveengineering:crafting/workbench',
        'immersiveengineering:crusher/coke_block',
        'immersiveengineering:crusher/ore_aluminum',
        'immersiveengineering:crusher/raw_block_aluminum',
        'immersiveengineering:crusher/raw_ore_aluminum',
        'immersiveengineering:metalpress/gear_zinc',
        'immersiveengineering:metalpress/rod_lead',
        'immersiveengineering:metalpress/rod_tin',
        'immersiveengineering:smelting/ingot_aluminum',
        'immersiveengineering:smelting/ingot_aluminum3',
        'immersiveengineering:smelting/ingot_aluminum_from_blasting',
        'immersiveengineering:smelting/ingot_aluminum_from_blasting3',
    ]

    REMOVE_REGEX_IDS.forEach(rx => e.remove({ id: rx }))
    REMOVE_IDS.forEach(id => e.remove({ id: id }))
})

// ============================================================================
// Existing hand-written removals (preserved)
// ============================================================================
ServerEvents.recipes(e => {
    e.remove({ mod: 'immersiveengineering', input: 'immersiveengineering:hammer' })
//    e.remove({ mod: 'immersive_mechanical', input: 'immersiveengineering:hammer' })
})
