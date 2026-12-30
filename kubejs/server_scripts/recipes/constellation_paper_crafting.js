ServerEvents.modifyRecipeResult('no_celestial_note_duplicates', e => {
  let seen = {}
  for (let i = 0; i < e.grid.size(); i++) {
    let stack = e.grid.getItem(i)
    if (stack.id == 'thaumaturge:celestial_notes') {
      let body = String(stack.get('thaumaturge:celestial_body') || 'SUN')
      if (seen[body]) {
        e.success(Item.empty)
      }
      seen[body] = true
    }
  }
  e.success()
})