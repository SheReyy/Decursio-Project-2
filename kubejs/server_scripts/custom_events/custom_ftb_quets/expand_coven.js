FTBQuestsEvents.customTask('322C9BBDA33F712A', e => {
    e.maxProgress = 6
    e.checkTimer = 40
    e.enableButton = false

    e.check = (task, player) => {
        task.progress = global.getWitcheryCovenSize(player)
    }
})