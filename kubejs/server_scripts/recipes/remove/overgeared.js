ServerEvents.recipes(e => {
    e.remove({
        mod: 'overgeared', type: 'overgeared:forging', not: [
            { id: 'overgeared:iron_tong' }
        ]
    })
})
