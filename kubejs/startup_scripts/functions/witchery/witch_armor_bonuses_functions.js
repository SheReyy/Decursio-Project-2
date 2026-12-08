let witchArmorItems = null

global.getWitchArmorItems = () => {
	if (witchArmorItems === null) {
		witchArmorItems = {
			hat: Item.getItem('witchery:witches_hat'),
			babaHat: Item.getItem('witchery:baba_yagas_hat'),
			robes: Item.getItem('witchery:witches_robes'),
			slippers: Item.getItem('witchery:witches_slippers'),
			icySlippers: Item.getItem('witchery:icy_slippers')
		}
	}
	return witchArmorItems
}

global.isWearingWitchArmor = (target) => {
	if (target == null || !target.isPlayer()) return false
	let items = global.getWitchArmorItems()
	let head = target.headArmorItem.item
	let feet = target.feetArmorItem.item
	return (
		(head == items.hat || head == items.babaHat) &&
		target.chestArmorItem.item == items.robes &&
		(feet == items.slippers || feet == items.icySlippers)
	)
}