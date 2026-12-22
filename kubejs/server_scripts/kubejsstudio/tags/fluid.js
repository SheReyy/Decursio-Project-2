// kubejsstudio fluid tags; re-apply merges by tag id
ServerEvents.tags('fluid', event => {
    event.remove('minecraft:water', 'thaumaturge:flowing_purifying', 'thaumaturge:purifying', 'firstworks:flowing_tannin_solution', 'firstworks:tannin_solution')
    event.remove('c:creosote', 'railcraft:creosote')
    event.remove('c:biodiesel', 'oritech:still_biofuel')
    event.remove('c:high_power_biodiesel', 'oritech:still_fuel')
    event.remove('railcraft:diesel_locomotive_fuel', 'oritech:still_biofuel')
    event.add('c:oil', 'techreborn:oil')
})
