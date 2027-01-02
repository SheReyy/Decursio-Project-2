let welcomeActive = false
let questKey = null

function getQuestKey() {
  if (questKey !== null) return questKey
  let mappings = Client.options.keyMappings
  for (let i = 0; i < mappings.length; i++) {
    if (String(mappings[i].name) == 'key.ftbquests.quests') {
      questKey = mappings[i]
      break
    }
  }
  return questKey
}

NetworkEvents.dataReceived('welcome_screen_show', e => {
  welcomeActive = true
})

ClientEvents.loggedOut(e => {
  welcomeActive = false
})

ClientEvents.tick(e => {
  if (!welcomeActive || !e.player) return
  let qk = getQuestKey()
  if (Client.isKeyDown(259) || (qk && !qk.isUnbound() && Client.isKeyMappingDown(qk))) {
    welcomeActive = false
    e.player.sendData('welcome_screen_dismiss', {})
  }
})
