// Apparently, ftb quests does not have a break task? mmmmyup.
BlockEvents.broken('firstworks:charcoal_pile', e => {
    let player = e.player
    let questData = FTBQuests.getServerDataFromPlayer(player)

    questData.addProgress('05848EADB9006F29', 1)
})
