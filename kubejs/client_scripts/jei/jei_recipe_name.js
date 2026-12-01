const JeiTooltipPriority = Java.loadClass('net.neoforged.bus.api.EventPriority')
const JeiTooltipEither = Java.loadClass('com.mojang.datafixers.util.Either')

NativeEvents.onEvent(JeiTooltipPriority.LOWEST, 'net.neoforged.neoforge.client.event.RenderTooltipEvent$GatherComponents', e => {
    let lines = e.getTooltipElements()

    for (let i = 0; i < lines.size(); i++) {
        let line = lines.get(i).left().orElse(null)
        if (!line) continue

        let text = String(line.getString())

        if (text == 'Recipe By: Decursio_companion') {
            let modName = Text.of('Decursio Companion Mod').blue().italic()
            let replacement = Text.translatable('jei.tooltip.recipe.by', modName).gray()
            lines.set(i, JeiTooltipEither.left(replacement))
        }
    }
})
