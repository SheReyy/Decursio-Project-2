//priority: 100
// special thanks to Alexandr for this script
let PathFinder = Java.loadClass('net.minecraft.world.level.pathfinder.PathFinder')
let PathNavigationRegion = Java.loadClass('net.minecraft.world.level.PathNavigationRegion')
let FlyNodeEvaluator = Java.loadClass('net.minecraft.world.level.pathfinder.FlyNodeEvaluator')
let Path = Java.loadClass('net.minecraft.world.level.pathfinder.Path')
let Bee = Java.loadClass('net.minecraft.world.entity.animal.Bee')
let Set = Java.loadClass('java.util.Set')
let EntityType = Java.loadClass('net.minecraft.world.entity.EntityType')

global.calculateEntityEnclosure = (player, radius) => {
    let region = new PathNavigationRegion(
        player.level,
        player.blockPosition().above().offset(-radius, -radius, -radius),
        player.blockPosition().above().offset(radius, 400, radius)
    )
    let guineaPig = new Bee(EntityType.BEE, player.level)
    guineaPig.setPos(player.getPosition(0))
    guineaPig.setBaby(true)
    let evaluator = new FlyNodeEvaluator()
    let finder = new PathFinder(evaluator, 500)
    let pathPos = new BlockPos(player.blockPosition().x, 258, player.blockPosition().z)
    let path = finder.findPath(
        region,
        guineaPig,
        Set.of(pathPos),
        500,
        0,
        12
    )
    return path == null || path.getNodeCount() < 255 - player.blockPosition().above().y
}

// this one was made by ChatGPT
global.calculateBlockEnclosure = (block, radius) => {
    let level = block.level
    let position = block.pos
    let positionAbove = position.above()

    let region = new PathNavigationRegion(
        level,
        positionAbove.offset(-radius, -radius, -radius),
        positionAbove.offset(radius, 400, radius)
    )

    let guineaPig = new Bee(EntityType.BEE, level)

    guineaPig.setPos(
        position.getX() + 0.5,
        position.getY() + 1,
        position.getZ() + 0.5
    )

    guineaPig.setBaby(true)

    let evaluator = new FlyNodeEvaluator()
    let finder = new PathFinder(evaluator, 500)

    let pathPos = new BlockPos(
        position.getX(),
        258,
        position.getZ()
    )

    let path = finder.findPath(
        region,
        guineaPig,
        Set.of(pathPos),
        500,
        0,
        12
    )

    return path == null || path.getNodeCount() < 255 - positionAbove.getY()
}
