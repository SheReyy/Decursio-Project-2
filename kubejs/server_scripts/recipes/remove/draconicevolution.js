// priority: 100
// ============================================================================
// draconicevolution — Recipe Removals
// ============================================================================

ServerEvents.recipes(e => {
    const REMOVE_REGEX_IDS = [
        /^draconicevolution:components\/(awakened|chaotic|draconium|wyvern)_core$/,
        /^draconicevolution:components\/(chaotic|draconic|wyvern)_energy_core$/,
        /^draconicevolution:machines\/(awakened|basic|chaotic|wyvern)_crafting_injector$/,
        /^draconicevolution:machines\/(basic|draconic|wyvern)_relay_crystal$/,
        /^draconicevolution:tools\/(chaotic|draconic|wyvern)_chestpiece$/
    ]

    const REMOVE_IDS = [
        'draconicevolution:celestial_manipulator',
        'draconicevolution:components/draconium_ingot_from_dust',
        'draconicevolution:components/draconium_ingot_from_ore',
        'draconicevolution:disenchanter',
        'draconicevolution:dislocation_inhibitor',
        'draconicevolution:dislocator_receptacle',
        'draconicevolution:machines/crafting_core',
        'draconicevolution:machines/energy_core',
        'draconicevolution:machines/energy_core_stabilizer',
        'draconicevolution:machines/energy_pylon',
        'draconicevolution:machines/energy_transfuser',
        'draconicevolution:machines/generator',
        'draconicevolution:machines/grinder',
        'draconicevolution:machines/particle_generator',
        'draconicevolution:machines/reactor_prt_focus_ring',
        'draconicevolution:machines/reactor_prt_rotor_full',
        'draconicevolution:machines/reactor_prt_stab_frame',
        'draconicevolution:modules/module_core',
        'draconicevolution:tools/chaotic_axe',
        'draconicevolution:tools/chaotic_bow',
        'draconicevolution:tools/chaotic_hoe',
        'draconicevolution:tools/chaotic_pickaxe',
        'draconicevolution:tools/chaotic_shovel',
        'draconicevolution:tools/chaotic_sword',
        'draconicevolution:tools/draconic_axe',
        'draconicevolution:tools/draconic_bow',
        'draconicevolution:tools/draconic_hoe',
        'draconicevolution:tools/draconic_pickaxe',
        'draconicevolution:tools/draconic_shovel',
        'draconicevolution:tools/draconic_sword'
    ]

    REMOVE_REGEX_IDS.forEach(rx => e.remove({ id: rx }))
    REMOVE_IDS.forEach(id => e.remove({ id: id }))
})
