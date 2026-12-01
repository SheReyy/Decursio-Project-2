const WerewolfTransformationAttachment = Java.loadClass('dev.sterner.witchery.feature.transformation.TransformationPlayerAttachment')
const WerewolfInventoryLockManager = Java.loadClass('dev.sterner.witchery.feature.inventory_lock.InventoryLockManager')
const WerewolfItemStack = Java.loadClass('net.minecraft.world.item.ItemStack')
const WerewolfEquipmentSlot = Java.loadClass('net.minecraft.world.entity.EquipmentSlot')
const WerewolfPlayerAttachment = Java.loadClass('dev.sterner.witchery.feature.affliction.werewolf.WerewolfPlayerAttachment')
const WerewolfMobEffects = Java.loadClass('net.minecraft.world.effect.MobEffects')
const WerewolfAttributes = Java.loadClass('net.minecraft.world.entity.ai.attributes.Attributes')
const WerewolfAttributeModifier = Java.loadClass('net.minecraft.world.entity.ai.attributes.AttributeModifier')
const WerewolfAttributeOperation = Java.loadClass('net.minecraft.world.entity.ai.attributes.AttributeModifier$Operation')
const WerewolfResourceLocation = Java.loadClass('net.minecraft.resources.ResourceLocation')

const WEREWOLF_DAMAGE_MODIFIER_ID = WerewolfResourceLocation.parse('decursio:werewolf_bonus_damage')
const WEREWOLF_DAMAGE_BONUSES = {
    lvl2: 2.0,
    lvl5: 3.0,
    lvl10: 5.0
}

const WEREWOLF_ARMOR_EQUIP_SLOTS = [
    WerewolfEquipmentSlot.FEET,
    WerewolfEquipmentSlot.LEGS,
    WerewolfEquipmentSlot.CHEST,
    WerewolfEquipmentSlot.HEAD
]
const WEREWOLF_LAST_SYNCED_FORM = {}

let WerewolfAbilityAttachment = null
let WerewolfMinecraft = null
let WerewolfScreen = null
let WerewolfContainerScreen = null
let werewolfTidyConflicts = null
let werewolfRefillPaused = false
let werewolfSavedTidySorting = false

if (Platform.isClientEnvironment()) {
    WerewolfAbilityAttachment = Java.loadClass('dev.sterner.witchery.feature.ability.AbilityPlayerAttachment')
    WerewolfMinecraft = Java.loadClass('net.minecraft.client.Minecraft')
    WerewolfScreen = Java.loadClass('net.minecraft.client.gui.screens.Screen')
    WerewolfContainerScreen = Java.loadClass('net.minecraft.client.gui.screens.inventory.AbstractContainerScreen')
    try {
        werewolfTidyConflicts = Java.loadClass('io.github.profetgit.tidypockets.config.Conflicts')
    } catch (err) { }
}

global.insertIntoMainInventory = (player, stack) => {
    let playerInventory = player.getInventory()
    let startCount = stack.count

    for (let i = 9; i <= 35 && !stack.empty; i++) {
        let target = playerInventory.getItem(i)
        if (!target.empty && WerewolfItemStack.isSameItemSameComponents(target, stack)) {
            let space = target.maxStackSize - target.count
            if (space > 0) {
                let add = Math.min(space, stack.count)
                target.grow(add)
                stack.shrink(add)
                playerInventory.setChanged()
            }
        }
    }

    for (let i = 9; i <= 35 && !stack.empty; i++) {
        if (playerInventory.getItem(i).empty) {
            playerInventory.setItem(i, stack.copy())
            stack.count = 0
        }
    }

    return startCount - stack.count
}

global.moveOrDrop = (player, stack) => {
    if (stack.empty) return
    let moving = stack.copy()
    global.insertIntoMainInventory(player, moving)
    if (!moving.empty) {
        player.drop(moving, false)
    }
}

global.evacuateArmor = (player) => {
    for (let i = 0; i < WEREWOLF_ARMOR_EQUIP_SLOTS.length; i++) {
        let eqSlot = WEREWOLF_ARMOR_EQUIP_SLOTS[i]
        let stack = player.getItemBySlot(eqSlot)
        if (stack.empty) continue
        let copy = stack.copy()
        player.setItemSlot(eqSlot, WerewolfItemStack.EMPTY)
        global.moveOrDrop(player, copy)
    }
}

global.evacuateHotbarAndOffhand = (player) => {
    let playerInventory = player.getInventory()
    for (let i = 0; i <= 8; i++) {
        let stack = playerInventory.getItem(i)
        if (stack.empty) continue
        let copy = stack.copy()
        playerInventory.setItem(i, WerewolfItemStack.EMPTY)
        global.moveOrDrop(player, copy)
    }

    let offhand = player.getItemBySlot(WerewolfEquipmentSlot.OFFHAND)
    if (!offhand.empty) {
        let copy = offhand.copy()
        player.setItemSlot(WerewolfEquipmentSlot.OFFHAND, WerewolfItemStack.EMPTY)
        global.moveOrDrop(player, copy)
    }
}

global.unlockWerewolfSlots = (player, sync) => {
    if (!player) return
    let slotLocker = WerewolfInventoryLockManager.INSTANCE
    slotLocker.unlockArmor(player)
    slotLocker.unlockHotbar(player)
    slotLocker.unlockSlot(player, 40)
    if (sync) slotLocker.sync(player)
}

global.clearWerewolfSyncCache = (player, lastSyncedForm) => {
    let formCache = lastSyncedForm || WEREWOLF_LAST_SYNCED_FORM
    if (player) {
        delete formCache[player.stringUuid]
        return
    }
    for (let uuid in formCache) {
        delete formCache[uuid]
    }
}

global.syncWerewolfBuffs = (player, form) => {
    if (!player || player.level.clientSide) return

    // 1) Night Vision infinit (-1) in WOLF sau WEREWOLF
    if (form == 'WOLF' || form == 'WEREWOLF') {
        if (!player.potionEffects.isActive(WerewolfMobEffects.NIGHT_VISION)) {
            player.potionEffects.add(WerewolfMobEffects.NIGHT_VISION, -1, 0, true, false)
        }
    } else {
        player.removeEffect(WerewolfMobEffects.NIGHT_VISION)
    }

    // 2) Bonus generic.attack_damage EXCLUSIV in WEREWOLF (lvl 2 / 5 / 10)
    let damageAttr = player.getAttributes().getInstance(WerewolfAttributes.ATTACK_DAMAGE)
    if (!damageAttr) return

    damageAttr['removeModifier(net.minecraft.resources.ResourceLocation)'](WEREWOLF_DAMAGE_MODIFIER_ID)

    if (form == 'WEREWOLF') {
        let level = WerewolfPlayerAttachment.getData(player).level
        let bonus = 0
        if (level >= 10) bonus = WEREWOLF_DAMAGE_BONUSES.lvl10
        else if (level >= 5) bonus = WEREWOLF_DAMAGE_BONUSES.lvl5
        else if (level >= 2) bonus = WEREWOLF_DAMAGE_BONUSES.lvl2

        if (bonus > 0) {
            damageAttr.addTransientModifier(
                new WerewolfAttributeModifier(WEREWOLF_DAMAGE_MODIFIER_ID, bonus, WerewolfAttributeOperation.ADD_VALUE)
            )
        }
    }
}

global.preventWerewolfNightVisionRemoval = (e) => {
    let entity = e.entity
    if (!entity || !entity.player || entity.level.clientSide) return
    if (e.effect != WerewolfMobEffects.NIGHT_VISION) return

    let form = String(WerewolfTransformationAttachment.getData(entity).transformationType.name())
    if (form == 'WOLF' || form == 'WEREWOLF') {
        e.canceled = true
    }
}

global.syncWerewolfLocks = (player, lastSyncedForm) => {
    if (!player || player.isCreative() || player.level.clientSide) return

    let formCache = lastSyncedForm || WEREWOLF_LAST_SYNCED_FORM
    let uuid = player.stringUuid
    let form = String(WerewolfTransformationAttachment.getData(player).transformationType.name())
    global.syncWerewolfBuffs(player, form)

    if (formCache[uuid] == form) return

    formCache[uuid] = form
    let slotLocker = WerewolfInventoryLockManager.INSTANCE

    if (form == 'WEREWOLF') {
        slotLocker.unlockHotbar(player)
        slotLocker.unlockSlot(player, 40)
        global.evacuateArmor(player)
        slotLocker.lockArmor(player)
    } else if (form == 'WOLF') {
        player.sendData('witchery_pause_refill', { paused: true })
        global.evacuateArmor(player)
        global.evacuateHotbarAndOffhand(player)
        slotLocker.lockArmor(player)
        slotLocker.lockHotbar(player)
        slotLocker.lockSlot(player, 40)
        player.server.scheduleInTicks(3, () => player.sendData('witchery_pause_refill', { paused: false }))
    } else {
        global.unlockWerewolfSlots(player, false)
    }

    slotLocker.sync(player)
    player.getInventory().setChanged()
    player.inventoryMenu.sendAllDataToRemote()
}

global.scheduleWerewolfSync = (server, player, lastSyncedForm) => {
    if (!server || !player) return
    server.scheduleInTicks(5, () => global.syncWerewolfLocks(player, lastSyncedForm))
}

global.preventWerewolfArmorRightClick = (e) => {
    let player = e.player
    if (!player || player.isCreative() || player.level.clientSide) return

    let form = String(WerewolfTransformationAttachment.getData(player).transformationType.name())
    if (form != 'WEREWOLF' && form != 'WOLF') return

    if (player.getEquipmentSlotForItem(e.item).armor) {
        e.cancel()
    }
}

global.handleWerewolfGameModeChange = (e, lastSyncedForm) => {
    let player = e.entity
    if (!player || player.level.clientSide) return
    global.clearWerewolfSyncCache(player, lastSyncedForm)
    if (String(e.newGameMode.name()) == 'CREATIVE') {
        global.unlockWerewolfSlots(player, true)
    } else {
        global.scheduleWerewolfSync(player.server, player, lastSyncedForm)
    }
}

global.sendIfFormAbilitySelected = (client) => {
    if (!Platform.isClientEnvironment() || !WerewolfMinecraft) return
    let mc = client || WerewolfMinecraft.getInstance()
    let player = mc.player
    if (!player || player.isCreative() || mc.screen != null) return

    let ability = WerewolfAbilityAttachment.INSTANCE.getSelectedAbility(player)
    if (!ability) return

    let id = String(ability.id)
    if (id == 'witchery:wolf_form' || id == 'witchery:werewolf_form') {
        player.sendData('witchery_sync_form', {})
    }
}

global.handleWerewolfMouseButton = (e) => {
    if (e.button == 1 && e.action == 1) global.sendIfFormAbilitySelected()
}

global.interceptWerewolfArmorClick = (e) => {
    if (!Platform.isClientEnvironment() || !WerewolfMinecraft) return
    let player = WerewolfMinecraft.getInstance().player
    if (!player || player.isCreative() || !WerewolfScreen.hasShiftDown()) return

    let form = String(WerewolfTransformationAttachment.getData(player).transformationType.name())
    if (form != 'WOLF' && form != 'WEREWOLF') return

    let screen = e.screen
    if (!(screen instanceof WerewolfContainerScreen)) return
    if (screen.menu != player.inventoryMenu) return

    let slot = screen.slotUnderMouse
    if (!slot || !slot.hasItem()) return

    if (player.getEquipmentSlotForItem(slot.item).armor) {
        e.canceled = true
    }
}

global.handleWerewolfPauseRefill = (e) => {
    if (!Platform.isClientEnvironment() || !werewolfTidyConflicts) return
    if (e.data.getBoolean('paused')) {
        if (!werewolfRefillPaused) {
            werewolfSavedTidySorting = werewolfTidyConflicts.sorting
            werewolfRefillPaused = true
        }
        werewolfTidyConflicts.sorting = true
    } else if (werewolfRefillPaused) {
        werewolfTidyConflicts.sorting = werewolfSavedTidySorting
        werewolfRefillPaused = false
    }
}

global.getWitcheryLevel = (player, affliction) => {
    return player.nbt
        .getCompound('neoforge:attachments')
        .getCompound(`witchery:${affliction}`)
        .getInt('level')
}

global.syncWitcheryAbilities = (player) => {
    if (getWitcheryLevel(player, 'vampire') > 0) {
        WerewolfLeveling.INSTANCE.syncAbilities(player)
        VampireLeveling.INSTANCE.syncAbilities(player)
    } else {
        VampireLeveling.INSTANCE.syncAbilities(player)
        WerewolfLeveling.INSTANCE.syncAbilities(player)
    }
}