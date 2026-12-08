// Injects Overworld floor (Y = -59 obsidian) and Nether roof (undergarden:dreadrock)
// directly into TerraBlender's BEFORE_BEDROCK stage so vanilla-namespace biomes
// don't bypass the Lithostitched surface-rule modifiers
StartupEvents.postInit(event => {
    let SurfaceRuleManager = Java.loadClass('terrablender.api.SurfaceRuleManager')
    let RuleCategory = Java.loadClass('terrablender.api.SurfaceRuleManager$RuleCategory')
    let RuleStage = Java.loadClass('terrablender.api.SurfaceRuleManager$RuleStage')
    let SurfaceRules = Java.loadClass('net.minecraft.world.level.levelgen.SurfaceRules')
    let VerticalAnchor = Java.loadClass('net.minecraft.world.level.levelgen.VerticalAnchor')

    let obsidianBlock = Block.getBlock('minecraft:obsidian')
    let dreadrockBlock = Block.getBlock('undergarden:dreadrock')

    if (obsidianBlock && obsidianBlock.id != 'minecraft:air') {
        let overworldObsidianLayer = SurfaceRules.ifTrue(
            SurfaceRules.not(SurfaceRules.yBlockCheck(VerticalAnchor.aboveBottom(6), 0)),
            SurfaceRules.ifTrue(
                SurfaceRules.not(
                    SurfaceRules.verticalGradient(
                        'bedrock_floor',
                        VerticalAnchor.bottom(),
                        VerticalAnchor.aboveBottom(5)
                    )
                ),
                SurfaceRules.state(obsidianBlock.defaultBlockState())
            )
        )

        SurfaceRuleManager.addToDefaultSurfaceRulesAtStage(
            RuleCategory.OVERWORLD,
            RuleStage.BEFORE_BEDROCK,
            100,
            overworldObsidianLayer
        )
        console.info('[Decursio] Registered TerraBlender Overworld Y=-59 obsidian layer.')
    } else {
        console.warn('[Decursio] Failed to resolve minecraft:obsidian for Overworld surface rule.')
    }

    if (dreadrockBlock && dreadrockBlock.id != 'minecraft:air') {
        let netherDreadrockRoof = SurfaceRules.ifTrue(
            SurfaceRules.not(
                SurfaceRules.verticalGradient(
                    'bedrock_roof',
                    VerticalAnchor.belowTop(5),
                    VerticalAnchor.top()
                )
            ),
            SurfaceRules.state(dreadrockBlock.defaultBlockState())
        )

        SurfaceRuleManager.addToDefaultSurfaceRulesAtStage(
            RuleCategory.NETHER,
            RuleStage.BEFORE_BEDROCK,
            100,
            netherDreadrockRoof
        )
        console.info('[Decursio] Registered TerraBlender Nether dreadrock roof.')
    } else {
        console.warn('[Decursio] Failed to resolve undergarden:dreadrock for Nether surface rule.')
    }
})