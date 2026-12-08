BlockEvents.rightClicked('goety:dark_altar', e => {
    global.runGoetyRitualInstability(e, {
        recipe: 'decursio_companion:*_vis_crystal',
        duration: 80,
        rain: false,
        thunder: false,
        clearWeatherAfter: false,

        messages: [
            { afterSeconds: 5, text: 'Oh...this is gonna go really bad...' },
            { afterSeconds: 40, text: "This can't possibly end weeell!!!" }
        ],

        stages: {
            early: {
                delay: 20,
                flux: 0.5,
                spread: 0.8,
                fumes: 10,
                smoke: 6,
                taintSplosion: 0,
                lightningChance: 0.1,
                doubleBoltChance: 0,
                explosionChance: 0,
                explosionPower: 1.0
            },
            mid: {
                delay: 14,
                flux: 1.0,
                spread: 1.4,
                fumes: 18,
                smoke: 12,
                taintSplosion: 10,
                lightningChance: 0.3,
                doubleBoltChance: 0,
                explosionChance: 0.2,
                explosionPower: 2.0
            },
            late: {
                delay: 14,
                flux: 1.5,
                spread: 2.0,
                fumes: 28,
                smoke: 18,
                taintSplosion: 20,
                lightningChance: 0.5,
                doubleBoltChance: 0,
                explosionChance: 0.4,
                explosionPower: 3.2
            }
        },

        finale: {
            flux: 0,
            fluxLightning: true,
            visualBolts: 3,
            explosionVisual: true
        }
    })

    global.runGoetyRitualInstability(e, {
        recipe: 'decursio_companion:ritual/thaumonomicon',
        duration: 80,
        rain: true,
        thunder: true,
        clearWeatherAfter: true,

        messages: [
            { afterSeconds: 5, text: 'The pages begin to hum with forbidden knowledge...' },
            { afterSeconds: 45, text: "It's too much... THE SKY IS TEARING OPEN!!!" }
        ],

        stages: {
            early: {
                delay: 20,
                flux: 0.5,
                spread: 1.0,
                fumes: 12,
                smoke: 8,
                taintSplosion: 0,
                lightningChance: 0.15,
                doubleBoltChance: 0,
                explosionChance: 0,
                explosionPower: 1.5
            },
            mid: {
                delay: 14,
                flux: 1.2,
                spread: 1.6,
                fumes: 22,
                smoke: 14,
                taintSplosion: 12,
                lightningChance: 0.4,
                doubleBoltChance: 0.1,
                explosionChance: 0.25,
                explosionPower: 2.2
            },
            late: {
                delay: 10,
                flux: 1.8,
                spread: 2.2,
                fumes: 32,
                smoke: 22,
                taintSplosion: 24,
                lightningChance: 0.65,
                doubleBoltChance: 0.3,
                explosionChance: 0.5,
                explosionPower: 3.2
            }
        },

        finale: {
            flux: 10,
            fluxLightning: true,
            visualBolts: 4,
            explosionVisual: true
        }
    })
})