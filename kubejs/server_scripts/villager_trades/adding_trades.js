const $BasicItemListing = Java.loadClass(
  'net.neoforged.neoforge.common.BasicItemListing'
) // Needed for Advanced Loot Manager

MoreJS.villagerTrades(e => {
  e.addTrade(
    'minecraft:cartographer',
    1,
    new $BasicItemListing(
      Item.of('minecraft:emerald', 2),
      Item.of('totemic:eagle_feather'),
      Item.of('antique_atlas_reborn:empty_atlas'),
      2,
      2,
      0.05
    )
  )
  e.addTrade(
    'inkbound:archivist',
    5,
    new $BasicItemListing(
      Item.of('minecraft:emerald', 16),
      Item.of('inkbound:homeward_seal'),
      Item.of(
        'inkbound:surveyed_biome[minecraft:custom_data={Biome:"decursio_companion:quantum_fields"}]'
      ),
      3,
      30,
      0.05
    )
  )
})

MoreJS.wandererTrades(e => {
  e.addTrade(
    1,
    new $BasicItemListing(
      Item.of('minecraft:emerald', 5),
      Item.of('inkbound:homeward_seal'),
      Item.of('decursio_companion:red_parrot_egg'),
      4,
      5,
      0.05
    )
  )
  e.addTrade(
    1,
    new $BasicItemListing(
      Item.of('minecraft:emerald', 4),
      Item.of('inkbound:homeward_seal'),
      Item.of('decursio_companion:blue_parrot_egg'),
      4,
      5,
      0.05
    )
  )
  e.addTrade(
    1,
    new $BasicItemListing(
      Item.of('minecraft:emerald', 6),
      Item.of('inkbound:homeward_seal'),
      Item.of('decursio_companion:lime_parrot_egg'),
      4,
      5,
      0.05
    )
  )
  e.addTrade(
    1,
    new $BasicItemListing(
      Item.of('minecraft:emerald', 5),
      Item.of('inkbound:homeward_seal'),
      Item.of('decursio_companion:aqua_parrot_egg'),
      4,
      5,
      0.05
    )
  )
  e.addTrade(
    1,
    new $BasicItemListing(
      Item.of('minecraft:emerald', 3),
      Item.of('inkbound:homeward_seal'),
      Item.of('decursio_companion:gray_parrot_egg'),
      4,
      5,
      0.05
    )
  )
})
