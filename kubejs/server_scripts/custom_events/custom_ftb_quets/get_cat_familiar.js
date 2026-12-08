FTBQuestsEvents.customTask('27AABBBA5E3D9F66', e => {
    e.maxProgress = 1
    e.checkTimer = 40
    e.enableButton = false

    e.check = (task, player) => {
        if (global.hasWitcheryFamiliar(player, 'minecraft:cat')) {
            task.progress = 1
        }
    }
})