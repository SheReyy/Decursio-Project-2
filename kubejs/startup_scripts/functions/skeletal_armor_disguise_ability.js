// thanks to Liopyu for the help with this script <3
const SkeletalPlayer = Java.loadClass('net.minecraft.world.entity.player.Player')
const SkeletalNearestTargetGoal = Java.loadClass('net.minecraft.world.entity.ai.goal.target.NearestAttackableTargetGoal')
const SkeletalTurtle = Java.loadClass('net.minecraft.world.entity.animal.Turtle')
const SkeletalIronGolem = Java.loadClass('net.minecraft.world.entity.animal.IronGolem')
const SkeletalEquipmentSlot = Java.loadClass('net.minecraft.world.entity.EquipmentSlot')
const SkeletalBuiltInRegistries = Java.loadClass('net.minecraft.core.registries.BuiltInRegistries')
const SkeletalResourceLocation = Java.loadClass('net.minecraft.resources.ResourceLocation')

let skeletalArmorItems = null

function getSkeletalArmorItems() {
    if (skeletalArmorItems === null) {
        skeletalArmorItems = {
            helmet: SkeletalBuiltInRegistries.ITEM.get(SkeletalResourceLocation.parse('decursio_companion:skeletal_helmet')),
            chestplate: SkeletalBuiltInRegistries.ITEM.get(SkeletalResourceLocation.parse('decursio_companion:skeletal_chestplate')),
            leggings: SkeletalBuiltInRegistries.ITEM.get(SkeletalResourceLocation.parse('decursio_companion:skeletal_leggings')),
            boots: SkeletalBuiltInRegistries.ITEM.get(SkeletalResourceLocation.parse('decursio_companion:skeletal_boots'))
        }
    }
    return skeletalArmorItems
}

function isWearingSkeletalArmor(target) {
    if (target == null || !target.isPlayer()) return false
    let items = getSkeletalArmorItems()
    return (
        target.getItemBySlot(SkeletalEquipmentSlot.HEAD).getItem() == items.helmet &&
        target.getItemBySlot(SkeletalEquipmentSlot.CHEST).getItem() == items.chestplate &&
        target.getItemBySlot(SkeletalEquipmentSlot.LEGS).getItem() == items.leggings &&
        target.getItemBySlot(SkeletalEquipmentSlot.FEET).getItem() == items.boots
    )
}

global.addSkeletonBehavior = (entityType) => {
    EntityJSEvents.addGoals(entityType, e => {
        e.removeGoal(SkeletalNearestTargetGoal)
        e.arbitraryTargetGoal(2, mob => new SkeletalNearestTargetGoal(mob, SkeletalPlayer, true, target => !isWearingSkeletalArmor(target)))

        e.arbitraryTargetGoal(3, mob => new SkeletalNearestTargetGoal(mob, SkeletalIronGolem, true))
        // Skeles apparently like killing baby turtles >.> (vanilla feature)
        e.arbitraryTargetGoal(3, mob => new SkeletalNearestTargetGoal(mob, SkeletalTurtle, 10, true, false, SkeletalTurtle.BABY_ON_LAND_SELECTOR))
    })

    EntityJSEvents.addGoalSelectors(entityType, e => {
        e.customGoal(
            `reset${entityType.split(':')[1]}Target`,
            1,
            m => m.target != null && m.target.isPlayer(),
            m => m.target != null && m.target.isPlayer(),
            true,
            m => {},
            m => {},
            false,
            mob => {
                if (isWearingSkeletalArmor(mob.target)) {
                    mob.setTarget(null)
                }
            }
        )
    })
}

global.addSkeletonBehaviorList = (mobs) => {
    mobs.forEach(mob => {
        global.addSkeletonBehavior(mob)
    })
}
