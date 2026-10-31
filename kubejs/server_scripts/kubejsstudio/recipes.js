// kubejsstudio recipes; re-apply merges by recipe id
ServerEvents.generateData('after_mods', event => {
    event.json('emendatusenigmatica:recipe/dust/from_ore/ruby', {"type":"minecraft:crafting_shapeless","group":"emendatusenigmatica","category":"misc","ingredients":[{"tag":"c:gems/ruby"},{"item":"emendatusenigmatica:enigmatic_hammer"}],"result":{"id":"emendatusenigmatica:ruby_dust","count":1}})
})
ServerEvents.recipes(event => {
    event.remove({ id: 'thaumaturge:plate_thaumium' })
    event.remove({ id: 'ytech:golden_plate' })
    event.remove({ id: 'ytech:tin_plate' })
    event.remove({ id: 'ytech:copper_plate' })
    event.remove({ id: 'ytech:lead_plate' })
    event.remove({ id: 'ytech:bronze_plate' })
    event.remove({ id: 'ytech:iron_plate' })
    event.remove({ id: 'thaumaturge:plate_iron' })
    event.remove({ id: 'thaumaturge:plate_brass' })
})
