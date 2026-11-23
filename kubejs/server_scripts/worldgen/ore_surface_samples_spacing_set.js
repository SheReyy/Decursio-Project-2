// Save generated deposit positions in the current world's persistent data.
ServerEvents.tick(e => {
    global.decursioSaveDepositSpacing(e.server)
})

ServerEvents.unloaded(e => {
    global.decursioForgetDepositWorld(e.server)
})
