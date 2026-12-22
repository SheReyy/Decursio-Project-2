ServerEvents.recipes(e => {
    e.replaceInput({ input: 'minecraft:diamond_pickaxe' }, 'minecraft:diamond_pickaxe', 'thaumaturge:thaumium_pickaxe')
    e.replaceInput({ input: '#c:ores/aluminum' }, '#c:ores/aluminum', '#c:ores/bauxite')
    e.replaceInput({ input: '#c:raw_materials/aluminum' }, '#c:raw_materials/aluminum', '#c:raw_materials/bauxite')
})