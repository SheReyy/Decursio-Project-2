// Apparently Baykok is set to drop whatever's in its hand. This should fix it
EntityEvents.drops('totemic:baykok', e => {
    e.drops.removeIf(drop => drop.item.id == 'totemic:baykok_bow')
})
