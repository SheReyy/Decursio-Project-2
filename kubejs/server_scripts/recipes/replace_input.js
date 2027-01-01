ServerEvents.recipes(e => {
  e.replaceInput(
    { mod: 'astikorcartsredux', input: 'minecraft:hopper' },
    'minecraft:hopper',
    'horsepowered:wooden_hopper'
  )
  e.replaceInput(
    { input: 'culturaldelights:mint' },
    'culturaldelights:mint',
    'born_in_chaos_v1:river_mint'
  )
  e.replaceInput(
    { input: '#c:ores/aluminum' },
    '#c:ores/aluminum',
    '#c:ores/bauxite'
  )
  e.replaceInput(
    { input: '#c:raw_materials/aluminum' },
    '#c:raw_materials/aluminum',
    '#c:raw_materials/bauxite'
  )
  e.replaceInput(
    {
      input: 'minecraft:honeycomb',
      not: [
        { id: 'horsepowered:pressing/honeycomb_to_honey' },
        { id: 'minecraft:honeycomb_block' },
        { id: 'minecraft:beehive' },
        { id: 'ytech:beeswax' },
        { id: 'goety:focus/mauling_focus' },
        { id: 'goety:thrall/summon_bear_servant_thrall' },
        { id: 'oritech:assembler/slime' }
      ]
    },
    'minecraft:honeycomb',
    'complicated_bees:beeswax'
  )

  let COMB_INPUT_RECIPES = [
    'horsepowered:pressing/honeycomb_to_honey',
    'goety:focus/mauling_focus',
    'goety:thrall/summon_bear_servant_thrall',
    'oritech:assembler/slime'
  ]

  COMB_INPUT_RECIPES.forEach(id => {
    e.replaceInput({ id: id }, 'minecraft:honeycomb', '#complicated_bees:comb')
  })
})