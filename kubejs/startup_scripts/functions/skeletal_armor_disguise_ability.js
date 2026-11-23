// thanks to Liopyu for the help with this script <3
global.addSkeletonBehavior = (entityType) => {
    const Player = Java.loadClass("net.minecraft.world.entity.player.Player")
    const NearestAttackableTargetGoal = Java.loadClass("net.minecraft.world.entity.ai.goal.target.NearestAttackableTargetGoal")
    const Turtle = Java.loadClass("net.minecraft.world.entity.animal.Turtle")
    const IronGolem = Java.loadClass("net.minecraft.world.entity.animal.IronGolem")

    let helmet = "decursio_companion:skeletal_helmet"
    let chestplate = "decursio_companion:skeletal_chestplate"
    let leggings = "decursio_companion:skeletal_leggings"
    let boots = "decursio_companion:skeletal_boots"

    EntityJSEvents.addGoals(entityType, e => {
        e.removeGoal(NearestAttackableTargetGoal)
        e.arbitraryTargetGoal(2, mob => new NearestAttackableTargetGoal(mob, Player, true, target => {
            if (target.isPlayer() &&
                target.headArmorItem.id == helmet &&
                target.chestArmorItem.id == chestplate &&
                target.legsArmorItem.id == leggings &&
                target.feetArmorItem.id == boots) {
                return false
            }
            return true
        }))

        e.arbitraryTargetGoal(3, mob => new NearestAttackableTargetGoal(mob, IronGolem, true))
        // Skeles apparently like killing baby turtles >.> (vanilla feature)
        e.arbitraryTargetGoal(3, mob => new NearestAttackableTargetGoal(mob, Turtle, 10, true, false, Turtle.BABY_ON_LAND_SELECTOR))
    })

    EntityJSEvents.addGoalSelectors(entityType, e => {
        e.customGoal(`reset${entityType.split(':')[1]}Target`, 1, m => m.target != null, m => m.target != null, true, m => { }, m => { }, true, mob => {
            const { target } = mob
            if (target == null) return

            if (target.isPlayer() &&
                target.headArmorItem.id == helmet &&
                target.chestArmorItem.id == chestplate &&
                target.legsArmorItem.id == leggings &&
                target.feetArmorItem.id == boots) {
                mob.setTarget(null)
            }
        })
    })
}

global.addSkeletonBehaviorList = (mobs) => {
    mobs.forEach(mob => {
        global.addSkeletonBehavior(mob)
    })
}
