let skeletalArmorItems = null

global.getSkeletalArmorItems = () => {
    if (skeletalArmorItems === null) {
        skeletalArmorItems = {
            helmet: Item.getItem('decursio_companion:skeletal_helmet'),
            chestplate: Item.getItem('decursio_companion:skeletal_chestplate'),
            leggings: Item.getItem('decursio_companion:skeletal_leggings'),
            boots: Item.getItem('decursio_companion:skeletal_boots')
        }
    }
    return skeletalArmorItems
}

global.isWearingSkeletalArmor = (target) => {
    if (target == null || !target.isPlayer()) return false
    let items = global.getSkeletalArmorItems()
    return (
        target.headArmorItem.item == items.helmet &&
        target.chestArmorItem.item == items.chestplate &&
        target.legsArmorItem.item == items.leggings &&
        target.feetArmorItem.item == items.boots
    )
}