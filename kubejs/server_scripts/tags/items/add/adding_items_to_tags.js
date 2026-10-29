// Listen to the block tag event
ServerEvents.tags('item', e => {
    // Add tall grass to the climbable tag. This does make it climbable!
    e.add('tide:cookable_fish', '#starcatcher:starcaught_fishable_fish')
    e.add('c:dusts/salt', 'hexalia:salt')
})