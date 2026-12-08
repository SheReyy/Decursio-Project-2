ServerEvents.recipes(e => {
    e.remove({ id: /integrateddynamics:drying_basin\/convenience\/.*/ })
    e.remove({ id: /integrateddynamics:mechanical_drying_basin\/convenience\/.*/ })
    e.remove({
        id: /integrateddynamics:squeezer\/ore\/.*/, not: [
            { id: 'integrateddynamics:squeezer/ore/flint' },
            { id: 'integrateddynamics:squeezer/ore/cobbblestone' },
            { id: 'integrateddynamics:squeezer/ore/cracked_stone_bricks' },
            { id: 'integrateddynamics:squeezer/ore/gravel' },
            { id: 'integrateddynamics:squeezer/ore/gravel_nether' },
            { id: 'integrateddynamics:squeezer/ore/magma_cream' },
            { id: 'integrateddynamics:squeezer/ore/red_sand' },
            { id: 'integrateddynamics:squeezer/ore/sand' },
        ]
    })
    e.remove({
        id: /integrateddynamics:mechanical_squeezer\/ore\/.*/, not: [
            { id: 'integrateddynamics:mechanical_squeezer/ore/flint' },
            { id: 'integrateddynamics:mechanical_squeezer/ore/cobbblestone' },
            { id: 'integrateddynamics:mechanical_squeezer/ore/cracked_stone_bricks' },
            { id: 'integrateddynamics:mechanical_squeezer/ore/gravel' },
            { id: 'integrateddynamics:mechanical_squeezer/ore/gravel_nether' },
            { id: 'integrateddynamics:mechanical_squeezer/ore/magma_cream' },
            { id: 'integrateddynamics:mechanical_squeezer/ore/red_sand' },
            { id: 'integrateddynamics:mechanical_squeezer/ore/sand' },
        ]
    })
})
