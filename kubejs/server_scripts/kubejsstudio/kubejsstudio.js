// kubejsstudio custom: immersiveengineering:crafting/raw_hammercrushing_aluminum
ServerEvents.generateData('after_mods', event => {
    event.json(
      'immersiveengineering:recipe/crafting/raw_hammercrushing_aluminum',
      {
        "type": "immersiveengineering:hammer_crushing",
        "input": {"tag":"c:raw_materials/aluminum"},
        "result": {"item":"emendatusenigmatica:bauxite_dust"}
      }
    )
})
// kubejsstudio custom: modern_industrialization:compressor/ostrum_ingot_to_plate
ServerEvents.generateData('after_mods', event => {
    event.json(
      'modern_industrialization:recipe/compressor/ostrum_ingot_to_plate',
      {
        "fabric:load_conditions": [
          {
            "condition": "fabric:all_mods_loaded",
            "values": ["modern_industrialization"]
          }
        ],
        "neoforge:conditions": [
          {
            "type": "almostunified:conditional",
            "conditions_met": true,
            "original_conditions": [
              {
                "type": "neoforge:mod_loaded",
                "modid": "modern_industrialization"
              }
            ]
          }
        ],
        "type": "modern_industrialization:compressor",
        "duration": 200,
        "eu": 2,
        "item_inputs": [{"amount":1,"tag":"c:ingots/ostrum"}],
        "item_outputs": [{"amount":1,"item":"emendatusenigmatica:ostrum_plate"}]
      }
    )
})
// kubejsstudio custom: modern_industrialization:compressor/calorite_ingot_to_plate
ServerEvents.generateData('after_mods', event => {
    event.json(
      'modern_industrialization:recipe/compressor/calorite_ingot_to_plate',
      {
        "fabric:load_conditions": [
          {
            "condition": "fabric:all_mods_loaded",
            "values": ["modern_industrialization"]
          }
        ],
        "neoforge:conditions": [
          {
            "type": "almostunified:conditional",
            "conditions_met": true,
            "original_conditions": [
              {
                "type": "neoforge:mod_loaded",
                "modid": "modern_industrialization"
              }
            ]
          }
        ],
        "type": "modern_industrialization:compressor",
        "duration": 200,
        "eu": 2,
        "item_inputs": [{"amount":1,"tag":"c:ingots/calorite"}],
        "item_outputs": [{"amount":1,"item":"emendatusenigmatica:calorite_plate"}]
      }
    )
})
// kubejsstudio custom: modern_industrialization:compressor/desh_ingot_to_plate
ServerEvents.generateData('after_mods', event => {
    event.json(
      'modern_industrialization:recipe/compressor/desh_ingot_to_plate',
      {
        "fabric:load_conditions": [
          {
            "condition": "fabric:all_mods_loaded",
            "values": ["modern_industrialization"]
          }
        ],
        "neoforge:conditions": [
          {
            "type": "almostunified:conditional",
            "conditions_met": true,
            "original_conditions": [
              {
                "type": "neoforge:mod_loaded",
                "modid": "modern_industrialization"
              }
            ]
          }
        ],
        "type": "modern_industrialization:compressor",
        "duration": 200,
        "eu": 2,
        "item_inputs": [{"amount":1,"tag":"c:ingots/desh"}],
        "item_outputs": [{"amount":1,"item":"emendatusenigmatica:desh_plate"}]
      }
    )
})
// kubejsstudio custom: kubejsstudio:redstone_from_cinnabar
ServerEvents.generateData('after_mods', event => {
    event.json(
      'kaleidoscope_cookery:recipe/millstone/redstone_from_cinnabar',
      {
        "type": "kaleidoscope_cookery:millstone",
        "result": {"count":10,"id":"minecraft:redstone"},
        "ingredient": {"item":"thaumaturge:raw_cinnabar"}
      }
    )
})
