// Used after the Devourere of Gods was defeated
// it makes the drops float in space
global.makeFloatingInvincibleDrop = (entity, allowedDimensions, glow) => {
    if (!entity || !entity.level || entity.level.isClientSide()) return

    if (allowedDimensions && allowedDimensions.length > 0) {
        let dim = String(entity.level.dimension)
        if (allowedDimensions.indexOf(dim) === -1) return
    }

    let safeY = Math.max(entity.y, entity.level.getMinBuildHeight() + 16)
    entity.setPos(entity.x, safeY, entity.z)
    entity.setDeltaMovement(0, 0, 0)
    entity.setNoGravity(true)
    entity.setUnlimitedLifetime()
    entity.setInvulnerable(true)
    if (glow !== false) {
        entity.setGlowingTag(true)
    }
}