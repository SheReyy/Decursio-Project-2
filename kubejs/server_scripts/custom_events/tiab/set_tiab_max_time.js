BlockEvents.rightClicked(e => {
    if (e.item.id == 'tiab:time_in_a_bottle') {
        global.refillTiab(e.item)
    }
})