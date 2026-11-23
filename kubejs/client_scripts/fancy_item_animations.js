NetworkEvents.dataReceived('decursio_companion:gps_animation', e => {
  Client.gameRenderer.displayItemActivation(Item.of('decursio_companion:gps'))
})
NetworkEvents.dataReceived('decursio_companion:dioptra_animation', e => {
  Client.gameRenderer.displayItemActivation(Item.of('decursio_companion:portable_dioptra'))
})