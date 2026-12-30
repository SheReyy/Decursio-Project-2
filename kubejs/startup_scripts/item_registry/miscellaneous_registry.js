// Custom Items (Ported from KubeJS Studio)
const CUSTOM_ITEMS = [
    {
        id: 'embers:unfired_caminite_brick',
        displayName: 'Unfired Caminite Brick',
        texture: 'embers:item/unfired_caminite_brick',
        maxStackSize: null,
        tags: []
    },
    {
        id: 'overgeared:heated_bronze_ingot',
        displayName: 'Heated Bronze Ingot',
        texture: 'overgeared:item/heated_bronze_ingot',
        maxStackSize: null,
        tags: ['overgeared:heated_metals']
    },
    {
        id: 'embers:lead_sword_blade',
        displayName: 'Lead Sword Blade',
        texture: 'embers:item/lead_sword_blade',
        maxStackSize: null,
        tags: []
    },
    {
        id: 'embers:silver_sword_blade',
        displayName: 'Silver Sword Blade',
        texture: 'embers:item/silver_sword_blade',
        maxStackSize: null,
        tags: []
    },
    {
        id: 'embers:lead_pickaxe_head',
        displayName: 'Lead Pickaxe_Head',
        texture: 'embers:item/lead_pickaxe_head',
        maxStackSize: null,
        tags: []
    },
    {
        id: 'embers:silver_pickaxe_head',
        displayName: 'Silver Pickaxe Head',
        texture: 'embers:item/silver_pickaxe_head',
        maxStackSize: null,
        tags: []
    },
    {
        id: 'embers:lead_axe_head',
        displayName: 'Lead Axe Head',
        texture: 'embers:item/lead_axe_head',
        maxStackSize: null,
        tags: []
    },
    {
        id: 'embers:silver_axe_head',
        displayName: 'Silver Axe Head',
        texture: 'embers:item/silver_axe_head',
        maxStackSize: null,
        tags: []
    },
    {
        id: 'embers:lead_shovel_head',
        displayName: 'Lead Shovel Head',
        texture: 'embers:item/lead_shovel_head',
        maxStackSize: null,
        tags: []
    },
    {
        id: 'embers:silver_shovel_head',
        displayName: 'Silver Shovel Head',
        texture: 'embers:item/silver_shovel_head',
        maxStackSize: null,
        tags: []
    },
    {
        id: 'embers:lead_hoe_head',
        displayName: 'Lead Hoe Head',
        texture: 'embers:item/lead_hoe_head',
        maxStackSize: null,
        tags: []
    },
    {
        id: 'embers:silver_hoe_head',
        displayName: 'Silver Hoe Head',
        texture: 'embers:item/silver_hoe_head',
        maxStackSize: null,
        tags: []
    },
    {
        id: 'overgeared:heated_lead_ingot',
        displayName: 'Heated Lead Ingot',
        texture: 'overgeared:item/heated_copper_ingot',
        maxStackSize: null,
        tags: ['overgeared:heated_metals']
    },
    {
        id: 'undergarden:unfired_clay_jug',
        displayName: 'Unfired Clay Jug',
        texture: 'decursio_companion:item/unfired_clay_jug',
        maxStackSize: 16,
        tags: []
    },
    {
        id: 'embers:tin_aspectus',
        displayName: 'Tin Aspectus',
        texture: 'embers:item/aspectus_tin',
        maxStackSize: null,
        tags: ['embers:aspectus/iron']
    },
    {
        id: 'overgeared:heated_gold_ingot',
        displayName: 'Heated Gold Ingot',
        texture: 'overgeared:item/heated_gold_ingot',
        maxStackSize: null,
        tags: ['overgeared:heated_metals']
    },
    {
        id: 'goety:ember_balm',
        displayName: 'Ember Balm',
        texture: 'goety:item/ember_balm',
        maxStackSize: 16,
        tags: []
    },
    {
        id: 'goety:concord_paste',
        displayName: 'Concord Paste',
        texture: 'goety:item/concord_paste',
        maxStackSize: 16,
        tags: []
    },
    {
        id: 'goety:ashen_unguent',
        displayName: 'Ashen Unguent',
        texture: 'goety:item/ashen_unguent',
        maxStackSize: 16,
        tags: []
    },
    {
        id: 'irons_jewelry:yellow_garnet',
        displayName: 'Yellow Garnet',
        texture: 'irons_jewelry:item/yellow_garnet',
        maxStackSize: null,
        tags: ['c:gems/yellow_garnet']
    },
    {
        id: 'techreborn:limestone_dust',
        displayName: 'Limestone Dust',
        texture: 'techreborn:item/dust/quartz_dust',
        maxStackSize: null,
        tags: ['c:dusts/limestone']
    },
    {
        id: 'techreborn:raw_rubber',
        displayName: 'Raw Rubber',
        texture: 'oritech:item/raw_silicon',
        maxStackSize: null,
        tags: []
    }
]

StartupEvents.registry('item', e => {
    CUSTOM_ITEMS.forEach(cfg => {
        let item = e
            .create(cfg.id)
            .displayName(cfg.displayName)
            .texture(cfg.texture)
        if (cfg.maxStackSize) item.maxStackSize(cfg.maxStackSize)
        if (cfg.tags) cfg.tags.forEach(t => item.tag(t))
    })
})