ServerEvents.recipes(e => {
    e.remove({ mod: 'emendatusenigmatica', input: 'emendatusenigmatica:enigmatic_hammer' })
    e.remove({ type: 'minecraft:crafting_shapeless', output: /emendatusenigmatica:.*_plate/ })
    e.remove({ type: 'minecraft:crafting_shaped', output: /emendatusenigmatica:.*_plate/ })
    e.remove({ type: 'minecraft:crafting_shaped', output: /modern_industrialization:materials\/.*\/craft\/large_plate/ })
    e.remove({ type: 'minecraft:crafting_shaped', output: /emendatusenigmatica:.*_rod/ })
    e.remove({ type: 'minecraft:crafting_shaped', output: /emendatusenigmatica:.*_gear/ })
})
