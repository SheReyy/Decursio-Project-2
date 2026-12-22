// Functions made by Gemini

// ============================================================================
// 1. These are loaded on both client and server
// ============================================================================
const werewolfTransformationAttachment = Java.loadClass('dev.sterner.witchery.feature.transformation.TransformationPlayerAttachment')
const werewolfInventoryLockManager = Java.loadClass('dev.sterner.witchery.feature.inventory_lock.InventoryLockManager')
const werewolfItemStack = Java.loadClass('net.minecraft.world.item.ItemStack')
const werewolfEquipmentSlot = Java.loadClass('net.minecraft.world.entity.EquipmentSlot')
const werewolfPlayerAttachment = Java.loadClass('dev.sterner.witchery.feature.affliction.werewolf.WerewolfPlayerAttachment')
const werewolfMobEffects = Java.loadClass('net.minecraft.world.effect.MobEffects')
const werewolfAttributes = Java.loadClass('net.minecraft.world.entity.ai.attributes.Attributes')
const werewolfAttributeModifier = Java.loadClass('net.minecraft.world.entity.ai.attributes.AttributeModifier')
const werewolfAttributeOperation = Java.loadClass('net.minecraft.world.entity.ai.attributes.AttributeModifier$Operation')
const werewolfResourceLocation = Java.loadClass('net.minecraft.resources.ResourceLocation')
const werewolfBlockTags = Java.loadClass('net.minecraft.tags.BlockTags')

// Claw mining speeds in WEREWOLF form (level 3+): Diamond Shovel = 8.0, Stone Pickaxe = 4.0
const WEREWOLF_SHOVEL_SPEED = 4.0
const WEREWOLF_PICKAXE_SPEED = 8.0
const WEREWOLF_CLAW_DIGGING_LEVEL = 3 // The Werewolf level, not the tool harvest level
const WEREWOLF_CLAW_MINING_LEVEL = 5 // The Werewolf level, not the tool harvest level

// Extra attack damage applied exclusively in WEREWOLF form (stacks on top of Witchery's default +0.75)
const WEREWOLF_DAMAGE_MODIFIER_ID = werewolfResourceLocation.parse('decursio:werewolf_bonus_damage')
const WEREWOLF_DAMAGE_BONUSES = {
    lvl2: 2.0,
    lvl5: 3.0,
    lvl10: 5.0
}

// Armor slots evacuated and locked when transformed
const WEREWOLF_ARMOR_EQUIP_SLOTS = [
    werewolfEquipmentSlot.FEET,
    werewolfEquipmentSlot.LEGS,
    werewolfEquipmentSlot.CHEST,
    werewolfEquipmentSlot.HEAD
]

// Tracks each player's last synced transformation form (UUID -> form name)
const WEREWOLF_LAST_SYNCED_FORM = {}

// ============================================================================
// 2. CLIENT-ONLY IMPORTS & STATE (Guarded so dedicated servers don't crash) - apparently
// ============================================================================
let werewolfAbilityAttachment = null
let werewolfMinecraft = null
let werewolfScreen = null
let werewolfContainerScreen = null
let werewolfTidyConflicts = null
let werewolfRefillPaused = false
let werewolfSavedTidySorting = false

if (Platform.isClientEnvironment()) {
    werewolfAbilityAttachment = Java.loadClass('dev.sterner.witchery.feature.ability.AbilityPlayerAttachment')
    werewolfMinecraft = Java.loadClass('net.minecraft.client.Minecraft')
    werewolfScreen = Java.loadClass('net.minecraft.client.gui.screens.Screen')
    werewolfContainerScreen = Java.loadClass('net.minecraft.client.gui.screens.inventory.AbstractContainerScreen')
    try {
        // Optional TidyPockets integration to pause auto-refill during hotbar evacuation
        // Hopefully no issues appear with tidy - and no one switches to something else
        werewolfTidyConflicts = Java.loadClass('io.github.profetgit.tidypockets.config.Conflicts')
    } catch (err) { }
}

// ============================================================================
// 3. INVENTORY EVACUATION HELPERS (Server)
// ============================================================================

// Tries to merge or place an ItemStack into main inventory slots (9..35); returns moved item count
global.insertIntoMainInventory = (player, stack) => {
    let playerInventory = player.getInventory()
    let startCount = stack.count

    // First pass: stack into existing matching items
    for (let i = 9; i <= 35 && !stack.empty; i++) {
        let target = playerInventory.getItem(i)
        if (!target.empty && werewolfItemStack.isSameItemSameComponents(target, stack)) {
            let space = target.maxStackSize - target.count
            if (space > 0) {
                let add = Math.min(space, stack.count)
                target.grow(add)
                stack.shrink(add)
                playerInventory.setChanged()
            }
        }
    }

    // Second pass: place any remainder into empty main inventory slots
    for (let i = 9; i <= 35 && !stack.empty; i++) {
        if (playerInventory.getItem(i).empty) {
            playerInventory.setItem(i, stack.copy())
            stack.count = 0
        }
    }

    return startCount - stack.count
}

// Moves stack into main inventory, or drops the overflow at the player's feet if full
global.moveOrDrop = (player, stack) => {
    if (stack.empty) return
    let moving = stack.copy()
    global.insertIntoMainInventory(player, moving)
    if (!moving.empty) {
        player.drop(moving, false)
    }
}

// Unequips all 4 armor slots into main inventory (or drops them)
global.evacuateArmor = (player) => {
    for (let i = 0; i < WEREWOLF_ARMOR_EQUIP_SLOTS.length; i++) {
        let eqSlot = WEREWOLF_ARMOR_EQUIP_SLOTS[i]
        let stack = player.getItemBySlot(eqSlot)
        if (stack.empty) continue
        let copy = stack.copy()
        player.setItemSlot(eqSlot, werewolfItemStack.EMPTY)
        global.moveOrDrop(player, copy)
    }
}

// Clears hotbar (0..8) and offhand into main inventory (or drops them) for WOLF form
global.evacuateHotbarAndOffhand = (player) => {
    let playerInventory = player.getInventory()
    for (let i = 0; i <= 8; i++) {
        let stack = playerInventory.getItem(i)
        if (stack.empty) continue
        let copy = stack.copy()
        playerInventory.setItem(i, werewolfItemStack.EMPTY)
        global.moveOrDrop(player, copy)
    }

    let offhand = player.getItemBySlot(werewolfEquipmentSlot.OFFHAND)
    if (!offhand.empty) {
        let copy = offhand.copy()
        player.setItemSlot(werewolfEquipmentSlot.OFFHAND, werewolfItemStack.EMPTY)
        global.moveOrDrop(player, copy)
    }
}

// ============================================================================
// 4. SLOT LOCKING & CACHE HELPERS (Server)
// ============================================================================

// Unlocks armor, hotbar, and offhand (slot 40); optionally syncs to client
global.unlockWerewolfSlots = (player, sync) => {
    if (!player) return
    let slotLocker = werewolfInventoryLockManager.INSTANCE
    slotLocker.unlockArmor(player)
    slotLocker.unlockHotbar(player)
    slotLocker.unlockSlot(player, 40)
    if (sync) slotLocker.sync(player)
}

// Clears cached form for one player, or clears the entire cache if player is omitted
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

// ============================================================================
// 5. WEREWOLF BUFFS: NIGHT VISION & BONUS ATTACK DAMAGE (Server)
// ============================================================================

// Applies/removes infinite Night Vision (WOLF & WEREWOLF) and level-scaled attack damage (WEREWOLF only)
global.syncWerewolfBuffs = (player, form) => {
    if (!player || player.level.clientSide) return

    // Night Vision: infinite (-1) with no particles while transformed; removed on revert
    if (form == 'WOLF' || form == 'WEREWOLF') {
        if (!player.potionEffects.isActive(werewolfMobEffects.NIGHT_VISION)) {
            player.potionEffects.add(werewolfMobEffects.NIGHT_VISION, -1, 0, true, false)
            player.persistentData.putBoolean('werewolf_nv_applied', true)
        }
    } else if (player.persistentData.getBoolean('werewolf_nv_applied')) {
        player.removeEffect(werewolfMobEffects.NIGHT_VISION)
        player.persistentData.remove('werewolf_nv_applied')
    }

    // Bonus generic.attack_damage: WEREWOLF form only, scaled at levels 2 / 5 / 10
    let damageAttr = player.getAttributes().getInstance(werewolfAttributes.ATTACK_DAMAGE)
    if (!damageAttr) return

    damageAttr['removeModifier(net.minecraft.resources.ResourceLocation)'](WEREWOLF_DAMAGE_MODIFIER_ID)

    if (form == 'WEREWOLF') {
        let level = werewolfPlayerAttachment.getData(player).level
        let bonus = 0
        if (level >= 10) bonus = WEREWOLF_DAMAGE_BONUSES.lvl10
        else if (level >= 5) bonus = WEREWOLF_DAMAGE_BONUSES.lvl5
        else if (level >= 2) bonus = WEREWOLF_DAMAGE_BONUSES.lvl2

        if (bonus > 0) {
            damageAttr.addTransientModifier(
                new werewolfAttributeModifier(WEREWOLF_DAMAGE_MODIFIER_ID, bonus, werewolfAttributeOperation.ADD_VALUE)
            )
        }
    }
}

// Prevents milk or other cures from stripping Night Vision while in WOLF/WEREWOLF form
// The clanker really tough about everything (hopefully)
global.preventWerewolfNightVisionRemoval = (e) => {
    let entity = e.entity
    if (!entity || !entity.player || entity.level.clientSide) return
    if (e.effect != werewolfMobEffects.NIGHT_VISION) return

    let form = String(werewolfTransformationAttachment.getData(entity).transformationType.name())
    if (form == 'WOLF' || form == 'WEREWOLF') {
        e.canceled = true
    }
}

// Boosts mining speed in WEREWOLF form (level 3+) without granting tool drops:
// shovel blocks -> Diamond Shovel speed (8.0), pickaxe blocks -> Stone Pickaxe speed (4.0)
global.handleWerewolfBreakSpeed = (e) => {
    let player = e.entity
    if (!player || player.isCreative() || !player.mainHandItem.empty) return

    let form = String(werewolfTransformationAttachment.getData(player).transformationType.name())
    if (form != 'WEREWOLF') return

    let level = werewolfPlayerAttachment.getData(player).level
    if (level < WEREWOLF_CLAW_DIGGING_LEVEL && level < WEREWOLF_CLAW_MINING_LEVEL) return

    let state = e.state
    let hasTag = (tag) => state['is(net.minecraft.tags.TagKey)'](tag)
    let clawSpeed = 0
    let canVirtualToolHarvest = false

    if (hasTag(werewolfBlockTags.MINEABLE_WITH_SHOVEL) && level >= WEREWOLF_CLAW_DIGGING_LEVEL) {
        clawSpeed = WEREWOLF_SHOVEL_SPEED
        canVirtualToolHarvest = true
    } else if (hasTag(werewolfBlockTags.MINEABLE_WITH_PICKAXE) && level >= WEREWOLF_CLAW_MINING_LEVEL) {
        clawSpeed = WEREWOLF_PICKAXE_SPEED
        // Stone Pickaxe tier: anything below Iron/Diamond tier
        canVirtualToolHarvest = !hasTag(werewolfBlockTags.NEEDS_IRON_TOOL) && !hasTag(werewolfBlockTags.NEEDS_DIAMOND_TOOL)
    }

    if (clawSpeed <= 0) return

    // Compensate Minecraft's 100/30 penalty when holding no valid tool, so break time matches
    // the real tool speed without dropping stone/ores
    if (canVirtualToolHarvest && !player.hasCorrectToolForDrops(state)) {
        clawSpeed = clawSpeed * (100.0 / 30.0)
    }

    // Set the final speed
    let finalSpeed = clawSpeed * e.originalSpeed
    if (finalSpeed > e.newSpeed) {
        e.setNewSpeed(finalSpeed)
    }
}

// ==================================================================================
// 6. MAIN FORM SYNC & SERVER EVENT HANDLERS (Called from werewolves_addendum.js)
// =================================================================================

// Synchronizes buffs, item evacuation, and inventory slot locks with the player's current form
global.syncWerewolfLocks = (player, lastSyncedForm) => {
    if (!player || player.isCreative() || player.level.clientSide) return

    let formCache = lastSyncedForm || WEREWOLF_LAST_SYNCED_FORM
    let uuid = player.stringUuid
    let form = String(werewolfTransformationAttachment.getData(player).transformationType.name())

    // Always refresh buffs first (handles level-ups while already transformed)
    global.syncWerewolfBuffs(player, form)

    // Skip inventory lock/evacuation work if form hasn't changed
    if (formCache[uuid] == form) return

    formCache[uuid] = form
    let slotLocker = werewolfInventoryLockManager.INSTANCE

    if (form == 'WEREWOLF') {
        // Werewolf: allow hotbar/offhand, evacuate & lock armor
        slotLocker.unlockHotbar(player)
        slotLocker.unlockSlot(player, 40)
        global.evacuateArmor(player)
        slotLocker.lockArmor(player)
    } else if (form == 'WOLF') {
        // Wolf: pause TidyPockets refill, evacuate & lock armor, hotbar, and offhand
        player.sendData('witchery_pause_refill', { paused: true })
        global.evacuateArmor(player)
        global.evacuateHotbarAndOffhand(player)
        slotLocker.lockArmor(player)
        slotLocker.lockHotbar(player)
        slotLocker.lockSlot(player, 40)
        player.server.scheduleInTicks(5, () => player.sendData('witchery_pause_refill', { paused: false }))
    } else {
        // Human / normal form: unlock everything
        global.unlockWerewolfSlots(player, false)
    }

    slotLocker.sync(player)
    player.getInventory().setChanged()
    player.inventoryMenu.sendAllDataToRemote()
}

// Schedules a form/lock sync 10 ticks later (gives Witchery time to finish updating transformation state)
global.scheduleWerewolfSync = (server, player, lastSyncedForm) => {
    if (!server || !player) return
    server.scheduleInTicks(10, () => global.syncWerewolfLocks(player, lastSyncedForm))
}

// Blocks right-clicking armor items from hand while in WOLF or WEREWOLF form
global.preventWerewolfArmorRightClick = (e) => {
    let player = e.player
    if (!player || player.isCreative() || player.level.clientSide) return

    let form = String(werewolfTransformationAttachment.getData(player).transformationType.name())
    if (form != 'WEREWOLF' && form != 'WOLF') return

    if (player.getEquipmentSlotForItem(e.item).armor) {
        e.cancel()
    }
}

// Nothing for dispensers yet; might add something in the future (really scared of tick events)

// Unlocks all slots when entering Creative mode; re-syncs locks when leaving Creative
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

// ============================================================================
// 7. CLIENT INPUT INTERCEPTION & TIDYPOCKETS COMPAT (Called from intercept_werewolf_inputs.js)
// ============================================================================

// Notifies the server to sync form locks when right-clicking wolf_form or werewolf_form ability
global.sendIfFormAbilitySelected = (client) => {
    if (!Platform.isClientEnvironment() || !werewolfMinecraft) return
    let mc = client || werewolfMinecraft.getInstance()
    let player = mc.player
    if (!player || player.isCreative() || mc.screen != null) return

    let ability = werewolfAbilityAttachment.INSTANCE.getSelectedAbility(player)
    if (!ability) return

    let id = String(ability.id)
    if (id == 'witchery:wolf_form' || id == 'witchery:werewolf_form') {
        player.sendData('witchery_sync_form', {})
    }
}

// Right-click press listener (button 1 = RMB, action 1 = press)
global.handleWerewolfMouseButton = (e) => {
    if (e.button == 1 && e.action == 1) global.sendIfFormAbilitySelected()
}

// Blocks Shift-clicking armor inside the player inventory screen while transformed
global.interceptWerewolfArmorClick = (e) => {
    if (!Platform.isClientEnvironment() || !werewolfMinecraft) return
    let player = werewolfMinecraft.getInstance().player
    if (!player || player.isCreative() || !werewolfScreen.hasShiftDown()) return

    let form = String(werewolfTransformationAttachment.getData(player).transformationType.name())
    if (form != 'WOLF' && form != 'WEREWOLF') return

    let screen = e.screen
    if (!(screen instanceof werewolfContainerScreen)) return
    if (screen.menu != player.inventoryMenu) return

    let slot = screen.slotUnderMouse
    if (!slot || !slot.hasItem()) return

    if (player.getEquipmentSlotForItem(slot.item).armor) {
        e.canceled = true
    }
}

// Temporarily toggles TidyPockets' sorting conflict flag to stop auto-refill while evacuating hotbar
// Needs to be tested without tidy installed, but nothing should break since the class is loaded inside a try/catch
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