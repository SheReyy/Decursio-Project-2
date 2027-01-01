ServerEvents.recipes(e => {
  e.custom({
    type: 'lychee:block_crushing',
    ghost: true, // only for jei - the conversion logic is in custom_events/tiab_crafting.js
    landing_block: 'oritech:black_hole_block',
    if: {
      type: 'location',
      offsetY: -2,
      predicate: {
        block: {
          blocks: 'cookingforblockheads:milk_jar'
        }
      }
    },
    post: [
      'place *',
      {
        type: 'drop_item',
        id: 'tiab:time_in_a_bottle'
      }
    ]
  }).id('decursio_companion:lychee_block_crushing/time_in_a_bottle')
})