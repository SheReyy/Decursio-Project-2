// fluid_tags.js (Ported from KubeJS Studio)
ServerEvents.tags('fluid', e => {
  e.remove(
    'minecraft:water',
    'thaumaturge:flowing_purifying',
    'thaumaturge:purifying',
    'firstworks:flowing_tannin_solution',
    'firstworks:tannin_solution'
  )
  e.remove('c:creosote', 'railcraft:creosote')
  e.remove('c:biodiesel', 'oritech:still_biofuel')
  e.add('c:high_power_biodiesel', 'techreborn:nitro_diesel')
  e.remove('railcraft:diesel_locomotive_fuel', 'oritech:still_biofuel')
  e.add('c:oil', 'techreborn:oil')
  e.add('c:hydrogen', 'techreborn:hydrogen')
  e.remove(
    'ad_astra:fuel',
    'immersiveengineering:biodiesel',
    'oritech:still_diesel',
    'ad_astra:cryo_fuel'
  )
})