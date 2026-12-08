const SKELETAL_DISGUISE_MOBS = [
    'minecraft:skeleton',
    'minecraft:stray',
    'minecraft:bogged',
    'minecraft:wither_skeleton',

    'minecraft:skeleton_horse',

    'born_in_chaos_v1:decrepit_skeleton',
    'born_in_chaos_v1:skeleton_thrasher',
    'born_in_chaos_v1:skeleton_thrasher_not_despawn',
    'born_in_chaos_v1:skeleton_demoman',
    'born_in_chaos_v1:baby_skeleton',
    'born_in_chaos_v1:baby_skeleton_minion',
    'born_in_chaos_v1:siamese_skeletons',
    'born_in_chaos_v1:siamese_skeletonsleft',
    'born_in_chaos_v1:siamese_skeletonsright',
    'born_in_chaos_v1:bonescaller',
    'born_in_chaos_v1:bonescaller_not_despawn',
    'born_in_chaos_v1:spirit_guide',
    'born_in_chaos_v1:spirit_guide_assistant',

    'born_in_chaos_v1:controlled_baby_skeleton',
    'born_in_chaos_v1:controlled_spiritual_assistant',
    'born_in_chaos_v1:bone_imp',
    'born_in_chaos_v1:bone_imp_minion',

    'cataclysm:koboleton',

    'eternal_starlight:lonestar_skeleton',

    'goety:rattled',
    'goety:necromancer',
    'goety:mossy_necromancer',
    'goety:cairn_necromancer',
    'goety:skeleton_servant',
    'goety:stray_servant',
    'goety:wither_skeleton_servant',
    'goety:mossy_skeleton_servant',
    'goety:sunken_skeleton_servant',
    'goety:skeleton_villager_servant',
    'goety:skeleton_pillager',
    'goety:rattled_servant',
    'goety:necromancer_servant',
    'goety:mossy_necromancer_servant',
    'goety:cairn_necromancer_servant',
    'goety:drowned_necromancer_servant',
    'goety:bone_spider',
    'goety:bone_spider_servant',
    'goety:skeleton_wolf',
    'goety:skeletal_warg',
    'goety:haunted_skull',

    'rottencreatures:skeleton_lackey',

    'twilightforest:skeleton_druid',

    'legendary_monsters:skeloraptor'
]

const SKELETAL_MOB_SET = {}
SKELETAL_DISGUISE_MOBS.forEach(id => {
    SKELETAL_MOB_SET[id] = true
})

NativeEvents.onEvent('net.neoforged.neoforge.event.entity.living.LivingChangeTargetEvent', e => {
    let mob = e.entity
    if (mob.level.isClientSide()) return
    if (!SKELETAL_MOB_SET[String(mob.type)]) return

    let target = e.newAboutToBeSetTarget
    if (target == null || !target.isPlayer()) return
    if (!global.isWearingSkeletalArmor(target)) return
    if (mob.getLastHurtByMob() == target) return

    if (String(e.targetType) === 'MOB_TARGET') {
        e.setNewAboutToBeSetTarget(null)
    } else {
        e.setCanceled(true)
    }
})

NativeEvents.onEvent('net.neoforged.neoforge.event.entity.living.LivingEquipmentChangeEvent', e => {
    let player = e.entity
    if (player.level.isClientSide() || !player.isPlayer()) return

    let slot = String(e.slot.name())
    if (slot !== 'HEAD' && slot !== 'CHEST' && slot !== 'LEGS' && slot !== 'FEET') return
    if (!global.isWearingSkeletalArmor(player)) return

    let nearby = player.level.getEntitiesWithin(player.boundingBox.inflate(48))
    for (let i = 0; i < nearby.size(); i++) {
        let mob = nearby.get(i)
        if (!SKELETAL_MOB_SET[String(mob.type)]) continue
        if (mob.target == player && mob.getLastHurtByMob() != player) {
            mob.setTarget(null)
        }
    }
})