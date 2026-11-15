const structureReplacementRegistry = Java.loadClass('net.minecraft.core.registries.BuiltInRegistries')
const structureReplacementResource = Java.loadClass('net.minecraft.resources.ResourceLocation')

let structureBlockReplacements = {
    'minecraft:white_bed': 'ytech:grass_bed',
    'minecraft:orange_bed': 'ytech:grass_bed',
    'minecraft:magenta_bed': 'ytech:grass_bed',
    'minecraft:light_blue_bed': 'ytech:grass_bed',
    'minecraft:yellow_bed': 'ytech:grass_bed',
    'minecraft:lime_bed': 'ytech:grass_bed',
    'minecraft:pink_bed': 'ytech:grass_bed',
    'minecraft:gray_bed': 'ytech:grass_bed',
    'minecraft:light_gray_bed': 'ytech:grass_bed',
    'minecraft:cyan_bed': 'ytech:grass_bed',
    'minecraft:purple_bed': 'ytech:grass_bed',
    'minecraft:blue_bed': 'ytech:grass_bed',
    'minecraft:brown_bed': 'ytech:grass_bed',
    'minecraft:green_bed': 'ytech:grass_bed',
    'minecraft:red_bed': 'ytech:grass_bed',
    'minecraft:black_bed': 'ytech:grass_bed',

    'minecraft:bookshelf': 'minecraft:stripped_oak_log',

    'minecraft:coal_ore': 'emendatusenigmatica:coal_ore',
    'minecraft:copper_ore': 'emendatusenigmatica:copper_ore',
    'minecraft:diamond_ore': 'emendatusenigmatica:diamond_ore',
    'minecraft:emerald_ore': 'emendatusenigmatica:emerald_ore',
    'minecraft:gold_ore': 'emendatusenigmatica:gold_ore',
    'minecraft:iron_ore': 'emendatusenigmatica:iron_ore',
    'minecraft:lapis_ore': 'emendatusenigmatica:lapis_ore',
    'minecraft:redstone_ore': 'emendatusenigmatica:redstone_ore',
    'minecraft:deepslate_coal_ore': 'emendatusenigmatica:coal_deepslate_ore',
    'minecraft:deepslate_copper_ore': 'emendatusenigmatica:copper_deepslate_ore',
    'minecraft:deepslate_diamond_ore': 'emendatusenigmatica:diamond_deepslate_ore',
    'minecraft:deepslate_emerald_ore': 'emendatusenigmatica:emerald_deepslate_ore',
    'minecraft:deepslate_gold_ore': 'emendatusenigmatica:gold_deepslate_ore',
    'minecraft:deepslate_iron_ore': 'emendatusenigmatica:iron_deepslate_ore',
    'minecraft:deepslate_lapis_ore': 'emendatusenigmatica:lapis_deepslate_ore',
    'minecraft:deepslate_redstone_ore': 'emendatusenigmatica:redstone_deepslate_ore',
    'minecraft:nether_gold_ore': 'emendatusenigmatica:gold_netherrack_ore',
    'minecraft:nether_quartz_ore': 'emendatusenigmatica:quartz_netherrack_ore',
    'goety:jade_ore': 'emendatusenigmatica:jade_ore',
    'ad_astra:moon_desh_ore': 'emendatusenigmatica:desh_moon_stone_ore',
    'eternal_starlight:voidstone_redstone_ore': 'emendatusenigmatica:redstone_voidstone_ore',
    'eternal_starlight:voidstone_saltpeter_ore': 'emendatusenigmatica:saltpeter_voidstone_ore',
    'eternal_starlight:voidstone_starcore_ore': 'emendatusenigmatica:starcore_voidstone_ore'
}

let immersiveVillageReplacements = {
    'immersiveengineering:treated_wood_horizontal': 'minecraft:spruce_planks',
    'immersiveengineering:treated_wood_vertical': 'minecraft:spruce_planks',
    'immersiveengineering:treated_wood_packaged': 'minecraft:spruce_planks',
    'immersiveengineering:stairs_treated_wood_horizontal': 'minecraft:spruce_stairs',
    'immersiveengineering:slab_treated_wood_horizontal': 'minecraft:spruce_slab',
    'immersiveengineering:crate': 'ytech:wooden_box'
}

let pneumaticVillageReplacements = {
    'pneumaticcraft:compressed_bricks': 'minecraft:deepslate_bricks',
    'pneumaticcraft:compressed_brick_tile': 'minecraft:deepslate_bricks',
    'pneumaticcraft:compressed_brick_pillar': 'minecraft:deepslate_bricks',
    'pneumaticcraft:compressed_brick_stairs': 'minecraft:deepslate_brick_stairs',
    'pneumaticcraft:compressed_brick_slab': 'minecraft:deepslate_brick_slab',
    'pneumaticcraft:compressed_stone_slab': 'minecraft:deepslate_brick_slab',
    'pneumaticcraft:compressed_brick_wall': 'minecraft:deepslate_brick_wall',
    'pneumaticcraft:drill_pipe': 'minecraft:deepslate_brick_wall'
}

MoreJS.structureLoad(e => {
    let structureId = String(e.id)

    e.forEachPalettes(palette => {
        palette.forEach(block => {
            let oldBlock = String(block.id)
            let isJigsaw = oldBlock == 'minecraft:jigsaw'
            let jigsawData = null
            let finalState = ''

            if (isJigsaw) {
                jigsawData = block.nbt
                if (!jigsawData) return

                finalState = String(jigsawData.getString('final_state'))
                oldBlock = finalState.split('[')[0]
            }

            let newBlock = structureBlockReplacements[oldBlock]

            if (structureId.startsWith('immersiveengineering:village/houses/') || structureId.startsWith('immersiveengineering:villages/houses/')) {
                if (immersiveVillageReplacements[oldBlock]) {
                    newBlock = immersiveVillageReplacements[oldBlock]
                }
            }

            if (structureId.startsWith('pneumaticcraft:village/mechanic_house_')) {
                if (pneumaticVillageReplacements[oldBlock]) {
                    newBlock = pneumaticVillageReplacements[oldBlock]
                }
            }

            if (!newBlock) return

            if (isJigsaw) {
                let targetId = structureReplacementResource.parse(newBlock)
                let targetBlock = structureReplacementRegistry.BLOCK.getOptional(targetId)
                if (!targetBlock.isPresent()) {
                    console.error('[Structure replacements] Block not found: ' + newBlock)
                    return
                }

                let propertyList = []
                let start = finalState.indexOf('[')

                if (start != -1 && finalState.endsWith(']')) {
                    let oldProperties = finalState.substring(start + 1, finalState.length - 1).split(',')
                    let targetProperties = targetBlock.get().getStateDefinition()

                    oldProperties.forEach(property => {
                        let parts = property.split('=')
                        let targetProperty = targetProperties.getProperty(parts[0])

                        if (targetProperty && targetProperty.getValue(parts[1]).isPresent()) {
                            propertyList.push(property)
                        }
                    })
                }

                let newState = newBlock
                if (propertyList.length > 0) {
                    newState += '[' + propertyList.join(',') + ']'
                }

                jigsawData.putString('final_state', newState)
                block.setNbt(jigsawData)
                return
            }

            let properties = block.properties
            block.setBlock(newBlock, properties)

            if (oldBlock == 'immersiveengineering:crate' || /^minecraft:.*_bed$/.test(oldBlock)) {
                block.setNbt(null)
            }
        })
    })
})
