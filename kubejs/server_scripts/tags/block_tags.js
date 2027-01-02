// block_tags.js (Ported from KubeJS Studio)
ServerEvents.tags('block', e => {
  e.add('undergarden:needs_forgotten_tool', '#c:ores/rogdorium')
  e.removeAll('undergarden:portal_frame_blocks')
  e.remove(
    'firstworks:ochre_sources',
    'minecraft:clay',
    'minecraft:coarse_dirt',
    'minecraft:red_sand',
    'minecraft:terracotta'
  )
  e.remove(
    'firstworks:plant_fibre_sources',
    'minecraft:fern',
    'minecraft:short_grass'
  )
  e.remove(
    'firstworks:double_plant_fibre_sources',
    'minecraft:large_fern',
    'minecraft:tall_grass'
  )
  e.remove(
    'firstworks:resin_trees',
    'minecraft:jungle_log',
    'minecraft:jungle_wood',
    'minecraft:spruce_log',
    'minecraft:spruce_wood',
    'minecraft:stripped_jungle_log',
    'minecraft:stripped_jungle_wood',
    'minecraft:stripped_spruce_log',
    'minecraft:stripped_spruce_wood',
    'mowziesmobs:clawed_log'
  )
  e.remove('ytech:aurochs_raid_blocks', 'minecraft:wheat')
  e.remove('ytech:deer_raid_blocks', 'minecraft:wheat')
  e.remove(
    'ytech:fire_source',
    'minecraft:blast_furnace',
    'minecraft:campfire',
    'minecraft:fire',
    'minecraft:furnace',
    'minecraft:lantern',
    'minecraft:torch',
    'minecraft:wall_torch',
    'ytech:fire_pit',
    'ytech:primitive_alloy_smelter',
    'ytech:primitive_smelter'
  )
  e.remove('ytech:fowl_raid_blocks', 'minecraft:beetroots')
  e.remove(
    'ytech:mouflon_raid_blocks',
    'minecraft:attached_melon_stem',
    'minecraft:attached_pumpkin_stem',
    'minecraft:beetroots',
    'minecraft:melon_stem',
    'minecraft:pumpkin_stem',
    'minecraft:wheat'
  )
  e.removeAll('ytech:soul_fire_source')
  e.removeAll('ytech:require_valid_tool')
  e.add('framedblocks:frameable', 'goety:shade_glass')
  e.add(
    'minecraft:mineable/hoe',
    'farmersdelight:straw_bale_stairs',
    'farmersdelight:straw_bale_slab'
  )
  e.remove('artifacts:mineable/digging_claws', 'embers:raw_caminite_block')
  e.add('overgeared:iron_anvil_bases', 'emendatusenigmatica:bronze_block')
  e.remove('overgeared:iron_anvil_bases', 'minecraft:anvil')
  e.add(
    'embers:world_bottom',
    'minecraft:obsidian',
    'undergarden:dreadrock',
    'undergarden:depthrock'
  )
  e.remove('embers:world_bottom', 'minecraft:bedrock')
  e.add(
    'decursio_companion:budding_certus',
    'ae2:small_quartz_bud',
    'ae2:large_quartz_bud',
    'ae2:medium_quartz_bud',
    'ae2:quartz_cluster'
  )
  e.add(
    'oritech:blackhole_blacklist',
    'avaritia:neutron_collector',
    'cookingforblockheads:milk_jar',
    '#minecraft:anvil',
    'oritech:transparent_item_pipe',
    'oritech:item_pipe'
  )
  e.add('minecraft:mineable/pickaxe', 'oritech:machine_core_hidden')
  e.add('decursio_companion:ceiling_blocks', 'undergarden:dreadrock')
  e.add(
    'decursio_companion:incorrect_for_sharp_stone_tool',
    '#minecraft:incorrect_for_wooden_tool',
    '#c:ores',
    '#minecraft:coal_ores'
  )
})
