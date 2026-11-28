// Apparently, ftb quests does not have a break task? mmmmyup.
BlockEvents.broken(e => {
    if (e.block.id != 'firstworks:charcoal_pile') return

    let player = e.player
    let questData = FTBQuests.getServerDataFromPlayer(player)

    questData.addProgress('05848EADB9006F29', 1)
})