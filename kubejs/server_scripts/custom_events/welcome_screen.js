const STARTING_MOB_LOCK_STAGES = [
  'mobs_lock_embers',
  'mobs_lock_iron_age',
  'mobs_lock_witchery',
  'mobs_lock_goety',
  'mobs_lock_hard_mode'
]

PlayerEvents.loggedIn(e => {
  let player = e.player
  e.server.scheduleInTicks(1, () => {
    if (!player || player.isRemoved()) return
    if (player.persistentData.getBoolean('alreadyLogged')) return

    STARTING_MOB_LOCK_STAGES.forEach(stage => {
      DecursioStages.add(player, stage)
    })

    if (
      !STARTING_MOB_LOCK_STAGES.every(stage =>
        DecursioStages.has(player, stage)
      )
    )
      return

    player.persistentData.putBoolean('alreadyLogged', true)
    player.persistentData.putBoolean('welcomeTitleActive', true)

    let name = player.username
    e.server.runCommandSilent('title ' + name + ' times 20 100000 20')
    e.server.runCommandSilent(
      'title ' +
      name +
      ' title ["",{"text":"Welcome to","italic":true,"color":"#9A52FF"},{"text":" The Project <3","bold":true,"italic":true,"color":"white"}]'
    )
    e.server.runCommandSilent(
      'title ' +
      name +
      ' subtitle ["",{"text":"Press ","italic":true,"color":"#9A52FF"},{"text":"`Backspace`","bold":true,"italic":true,"color":"white"},{"text":" to open the quests menu","italic":true,"color":"#9A52FF"}]'
    )
    player.sendData('welcome_screen_show', {})
  })
})

NetworkEvents.dataReceived('welcome_screen_dismiss', e => {
  if (!e.player.persistentData.getBoolean('welcomeTitleActive')) return
  e.player.persistentData.putBoolean('welcomeTitleActive', false)

  let name = e.player.username
  e.server.runCommandSilent('title ' + name + ' clear')
  e.server.runCommandSilent('title ' + name + ' reset')
})
