// Without the required tools, the player can still break obsidian, or dreadrock blocks
// they just don't get the block drops
// This is where this script comes in. It will cancel the block breaking even
// if the player doesn't have the required tool
BlockEvents.broken(['minecraft:obsidian', 'undergarden:dreadrock'], e => {
    if (e.player && e.player.isCreative()) return

    if (!e.player || !e.player.hasCorrectToolForDrops(e.block.blockState)) {
        if (e.player) {
            e.player.statusMessage = Text.red('I can\'t mine this yet!')
        }
        e.cancel()
    }
})