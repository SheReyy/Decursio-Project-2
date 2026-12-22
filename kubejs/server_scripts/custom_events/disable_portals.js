NativeEvents.onEvent('net.neoforged.neoforge.event.level.BlockEvent$PortalSpawnEvent', e => {
  e.setCanceled(true)
})

BlockEvents.rightClicked(e => {
  let id = e.item.id
  if (id == 'undergarden:catalyst' || id == 'undergarden:crumbling_catalyst') {
    e.cancel()
  }
})

BlockEvents.rightClicked('minecraft:end_portal_frame', e => {
  if (e.item.id == 'minecraft:ender_eye') {
    e.cancel()
  }
})