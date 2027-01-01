// priority: 100
// ============================================================================
// goety — Recipe Removals
// ============================================================================

ServerEvents.recipes(e => {
    const REMOVE_REGEX_IDS = [
        /^goety:(chill|dark|gale|magic|occult|spirit)_fabric$/,
        /^goety:focus\/(biting|bombardment|burrowing|charge|chilling|command|crafting|cushion|electrocute|fireball|hunting|ignite|illuminate|mauling|ministrous|pulverize|quaking|rotation|scatter|sensing|shocking|shredding|sprightly|steaming|surging|swarm|teeth|thunderbolt|updraft)_focus$/,
    ]

    const REMOVE_IDS = [
        'goety:philosophers_stone',
        'goety:cauldron/aging_cream',
        'goety:cauldron/flying_ointment',
        'goety:cauldron/resilience_lotion',
        'goety:cursed_infuser',
        'goety:dark/dark_ingot',
        'goety:dark/dark_ingot_2',
        'goety:empty_focus_burner',
        'goety:empty_focus_craft',
        'goety:empty_focus_craft2',
        'goety:empty_soul_jar',
        'goety:flame_capture',
        'goety:focus/earth_punch_focus',
        'goety:focus/fire_breath_focus',
        'goety:focus/frost_breath_focus',
        'goety:focus/glow_light_focus',
        'goety:focus/ice_spike_focus',
        'goety:focus/iron_hide_focus',
        'goety:focus/poison_dart_focus',
        'goety:focus/prisma_beam_focus',
        'goety:focus/smack_stone_focus',
        'goety:focus/soul_bolt_focus',
        'goety:focus/soul_light_focus',
        'goety:focus/water_jet_focus',
        'goety:focus/water_whip_focus',
        'goety:focus/wind_blast_focus',
        'goety:forbidden_scroll',
        'goety:haunted/haunted_jug',
        'goety:haunted/haunted_sapling_craft',
        'goety:magic_emerald_craft',
        'goety:pale_crystal_ball',
        'goety:pale_steel_ingot',
        'goety:savage_tooth_craft',
        'goety:sculk_grower',
        'goety:summon_apostle',
        'goety:summon_apostle2',
        'goety:switch/witch_hat_hedge',
        'goety:switch/witch_hat_hedge_reverse',
        'goety:switch/witch_robe_hedge',
        'goety:switch/witch_robe_hedge_reverse',
        'goety:totem_of_roots',
        'goety:witch_cauldron',
        'goety:witch_hat',
        'goety:witch_robe',
    ]

    REMOVE_REGEX_IDS.forEach(rx => e.remove({ id: rx }))
    REMOVE_IDS.forEach(id => e.remove({ id: id }))
})
