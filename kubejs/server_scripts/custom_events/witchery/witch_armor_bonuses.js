const DamageTypeTags = Java.loadClass('net.minecraft.tags.DamageTypeTags')
const NeoForgeDamageTags = Java.loadClass('net.neoforged.neoforge.common.Tags$DamageTypes')

const DRINKABLE_POTIONS = [
	'minecraft:potion',
	'goety:brew',
	'witchery:witchery_potion'
]

const WITCH_NEUTRAL_MOBS = [
	'minecraft:witch',
	'goety:crone',
	'goety:warlock'
]

function isDrinkableBrew(stack) {
	let id = String(stack.id)
	if (DRINKABLE_POTIONS.includes(id)) return true
	return id.startsWith('witchery:brew_') && String(stack.getUseAnimation()) === 'DRINK'
}

// Complete set gives a 30% chance to not consome a potion after drinking it
NativeEvents.onEvent('net.neoforged.neoforge.event.entity.living.LivingEntityUseItemEvent$Finish', e => {
	let entity = e.entity
	if (entity.level.isClientSide() || !entity.isPlayer()) return
	if (entity.isCreative()) return
	if (!isDrinkableBrew(e.item)) return

	if (global.isWearingWitchArmor(entity) && Math.random() < 0.3) {
		let preserved = e.item.copy()
		let wasStacked = preserved.count > 1

		e.setResultStack(preserved)
		entity.getCooldowns().addCooldown(preserved.item, 15)

		if (wasStacked) {
			let bottleIdx = entity.inventory.findSlotMatchingItem(Item.of('minecraft:glass_bottle'))
			if (bottleIdx !== -1) {
				entity.inventory.getItem(bottleIdx).shrink(1)
			}
		}

		entity.server.scheduleInTicks(1, () => {
			entity.inventoryMenu.sendAllDataToRemote()
		})
	}
})

// Each armor piece gets 30% resistance to magic damage
NativeEvents.onEvent('net.neoforged.neoforge.event.entity.living.LivingDamageEvent$Pre', e => {
	let entity = e.entity
	if (entity.level.isClientSide() || !entity.isPlayer()) return

	let source = e.getSource()
	let isMagic =
		source['is(net.minecraft.tags.TagKey)'](DamageTypeTags.WITCH_RESISTANT_TO) ||
		source['is(net.minecraft.tags.TagKey)'](NeoForgeDamageTags.IS_MAGIC)
	if (!isMagic) return

	let items = global.getWitchArmorItems()
	let head = entity.headArmorItem.item
	let feet = entity.feetArmorItem.item
	let pieces = 0
	if (head == items.hat || head == items.babaHat) pieces++
	if (entity.chestArmorItem.item == items.robes) pieces++
	if (feet == items.slippers || feet == items.icySlippers) pieces++
	if (pieces <= 0) return

	let resistance = Math.min(pieces * 0.3, 0.9)
	e.setNewDamage(e.getNewDamage() * (1.0 - resistance))
})

// Witchs and Warlocks will not target a player wearing a full set of witch armor
NativeEvents.onEvent('net.neoforged.neoforge.event.entity.living.LivingChangeTargetEvent', e => {
	let mob = e.entity
	if (mob.level.isClientSide()) return
	if (!WITCH_NEUTRAL_MOBS.includes(String(mob.type))) return

	let target = e.newAboutToBeSetTarget
	if (target == null || !target.isPlayer()) return
	// If a player has baba yaga's hat, they are not targeted by crones, no matter what they do
	let mobType = String(mob.type)
	let immuneToCrone = mobType === 'goety:crone' && target.headArmorItem.item == global.getWitchArmorItems().babaHat
	if (!immuneToCrone) {
		if (!global.isWearingWitchArmor(target)) return
		if (mob.getLastHurtByMob() == target) return
	}

	if (String(e.targetType) === 'MOB_TARGET') {
		e.setNewAboutToBeSetTarget(null)
	} else {
		e.setCanceled(true)
	}
})

// Same as above, but this triggers when the armor is equipped
NativeEvents.onEvent('net.neoforged.neoforge.event.entity.living.LivingEquipmentChangeEvent', e => {
	let player = e.entity
	if (player.level.isClientSide() || !player.isPlayer()) return

	let slot = String(e.slot.name())
	if (slot !== 'HEAD' && slot !== 'CHEST' && slot !== 'FEET') return

	let wearingBabaHat = player.headArmorItem.item == global.getWitchArmorItems().babaHat
	if (!global.isWearingWitchArmor(player) && !wearingBabaHat) return

	let nearby = player.level.getEntitiesWithin(player.boundingBox.inflate(48))
	for (let i = 0; i < nearby.size(); i++) {
		let mob = nearby.get(i)
		let mobType = String(mob.type)
		if (!WITCH_NEUTRAL_MOBS.includes(mobType)) continue
		if (mob.target != player) continue

		if (mobType === 'goety:crone' && wearingBabaHat) {
			mob.setTarget(null)
		} else if (global.isWearingWitchArmor(player) && mob.getLastHurtByMob() != player) {
			mob.setTarget(null)
		}
	}
})