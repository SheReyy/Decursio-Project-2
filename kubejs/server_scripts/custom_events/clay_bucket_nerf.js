// Apparently the ytech and firstworks clay buckets are not actual fluid containers, so we're repurposing the cloggrum bucket from the undergarden
const CloggrumBucket = Java.loadClass('quek.undergarden.item.bucket.UGBucketItem')
const FluidUtil = Java.loadClass('net.neoforged.neoforge.fluids.FluidUtil')
const FluidTags = Java.loadClass('net.minecraft.tags.FluidTags')

BlockEvents.rightClicked(e => {
    if (e.item.id != 'undergarden:cloggrum_bucket') return

    let player = e.player
    let block = e.block
    let bucket = e.item

    let hasFluid = FluidUtil.getFluidContained(bucket).present
    let isEmpty = CloggrumBucket.isBucketEmpty(bucket)

    if (!hasFluid && !isEmpty) return

    if (isEmpty && block.id == 'minecraft:lava_cauldron') {
        player.statusMessage = Text.translatable("This jug can't hold lava!")
        player.containerMenu.sendAllDataToRemote()
        e.cancel()
    }

    if (block.id == 'embers:fluid_transfer') return

    let fluidHandler = FluidUtil.getFluidHandler(e.level, block.pos, e.facing)

    if (!fluidHandler.present) return

    let tank = fluidHandler.get()

    if (hasFluid) {
        let result = FluidUtil.tryEmptyContainer(bucket, tank, 1000, player, true)

        if (result.success) {
            player.setItemInHand(e.hand, result.result)
            e.cancel()
        }

        return
    }

    let preview = FluidUtil.tryFillContainer(bucket, tank, 1000, player, false)

    if (!preview.success) return

    let previewFluid = FluidUtil.getFluidContained(preview.result)

    if (previewFluid.present && previewFluid.get().tags.anyMatch(tag => tag.equals(FluidTags.LAVA))) {
        player.statusMessage = Text.translatable("This jug can't hold lava!")
        player.containerMenu.sendAllDataToRemote()
        e.cancel()
    }

    let result = FluidUtil.tryFillContainer(bucket, tank, 1000, player, true)

    if (result.success) {
        player.setItemInHand(e.hand, result.result)
        e.cancel()
    }
})

ItemEvents.rightClicked(e => {
    if (e.item.id != 'undergarden:cloggrum_bucket') return

    let player = e.player
    let bucket = e.item

    let hasFluid = FluidUtil.getFluidContained(bucket).present
    let isEmpty = CloggrumBucket.isBucketEmpty(bucket)

    let target = player.pick(player.blockInteractionRange(), 1, true)

    if (String(target.type) != 'BLOCK') return

    if (isEmpty) {
        let fluid = e.level.getFluidState(target.blockPos)

        if (fluid.tags.anyMatch(tag => tag.equals(FluidTags.LAVA))) {
            player.statusMessage = Text.translatable("This jug can't hold lava!")
            player.containerMenu.sendAllDataToRemote()
            e.cancel()
        }

        return
    }

    if (hasFluid) {
        player.statusMessage = Text.translatable("Fudge! I can't place fluids with this thing..")
        player.containerMenu.sendAllDataToRemote()
        e.cancel()
    }
})