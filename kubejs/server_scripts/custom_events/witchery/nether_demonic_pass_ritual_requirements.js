// Witchery does not have dimension and coordonates checks, so this is done with a custom script
// + directional recipe support (there are 4 recipes - 3 are hidden in remove_jei_recipes.js - here are just checks for every possible position)
const NETHER_PASS_PATTERN = [
    '____LLLLL____',
    '__LL__R__LL__',
    '_L____R____L_',
    '_L___R_R___L_',
    'L_RRRRRRRRR_L',
    'L__RR___RR__L',
    'L___RRGRR___L',
    'L___R_R_R___L',
    'L__R_RRR_R__L',
    '_L_RR___RR_L_',
    '_L_R_____R_L_',
    '__LL_____LL__',
    '____LLLLL____'
]

const NETHER_PASS_ROTATIONS = [[], [], [], []]
{
    let half = Math.floor(NETHER_PASS_PATTERN.length / 2)
    for (let row = 0; row < NETHER_PASS_PATTERN.length; row++) {
        let line = NETHER_PASS_PATTERN[row]
        for (let col = 0; col < line.length; col++) {
            let ch = line.charAt(col)
            if (ch === '_' || ch === 'G') continue
            let dx = col - half
            let dz = row - half
            let dist = dx * dx + dz * dz
            NETHER_PASS_ROTATIONS[0].push({ dx: dx, dz: dz, key: ch, dist: dist })   // 0° (Nord)
            NETHER_PASS_ROTATIONS[1].push({ dx: -dz, dz: dx, key: ch, dist: dist })  // 90° (Est)
            NETHER_PASS_ROTATIONS[2].push({ dx: -dx, dz: -dz, key: ch, dist: dist }) // 180° (Sud)
            NETHER_PASS_ROTATIONS[3].push({ dx: dz, dz: -dx, key: ch, dist: dist })  // 270° (Vest)
        }
    }
    NETHER_PASS_ROTATIONS.forEach(rot => rot.sort((a, b) => a.dist - b.dist))
}

let netherPassBlocks = null

function getNetherPassBlocks() {
    if (netherPassBlocks === null) {
        netherPassBlocks = {
            R: Block.getBlock('witchery:infernal_chalk'),
            L: Block.getBlock('witchery:ritual_chalk')
        }
    }
    return netherPassBlocks
}

function matchesRotation(level, centerPos, offsets, blocks) {
    for (let i = 0; i < offsets.length; i++) {
        let o = offsets[i]
        if (level.getBlockState(centerPos.offset(o.dx, 0, o.dz)).block != blocks[o.key]) {
            return false
        }
    }
    return true
}

function matchesNetherPassPattern(level, centerPos) {
    let blocks = getNetherPassBlocks()
    for (let r = 0; r < NETHER_PASS_ROTATIONS.length; r++) {
        if (matchesRotation(level, centerPos, NETHER_PASS_ROTATIONS[r], blocks)) return true
    }
    return false
}

BlockEvents.rightClicked('witchery:golden_ritual_chalk', e => {
    if (e.level.isClientSide()) return
    if (!matchesNetherPassPattern(e.level, e.block.pos)) return

    let inUndergarden = String(e.level.dimension) === 'undergarden:undergarden'
    let inDreadrockLayer = e.block.y <= 0

    if (!inUndergarden) {
        if (e.hand === 'MAIN_HAND') {
            e.player.statusMessage = Text.translatable('This ritual can only be performed in the depths of the Undergarden!')
        }
        e.cancel()
        return
    }

    if (!inDreadrockLayer) {
        if (e.hand === 'MAIN_HAND') {
            e.player.statusMessage = Text.translatable('This ritual must be performed deeper, in the Dreadrock layer!')
        }
        e.cancel()
    }
})