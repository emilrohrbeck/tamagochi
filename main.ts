radio.onReceivedNumber(function (receivedNumber) {
    Numero = receivedNumber
})
input.onSound(DetectedSound.Loud, function () {
    radio.sendNumber(1)
    Numero = 1
})
input.onLogoEvent(TouchButtonEvent.Touched, function () {
    radio.sendNumber(0)
    Numero = 0
})
let Numero = 0
input.setSoundThreshold(SoundThreshold.Loud, 255)
radio.setGroup(255)
if ((0 as any) == (1 as any)) {
    for (let index = 0; index < 2; index++) {
        basic.showLeds(`
            . # # # .
            # . . . #
            # . # . #
            # . . . #
            . # # # .
            `)
        basic.showLeds(`
            . . . . .
            . . . . .
            # # # # .
            . . . . .
            . . . . .
            `)
    }
    basic.showLeds(`
        . # # # .
        # . . . #
        # . # . #
        # . . . #
        . # # # .
        `)
    Numero = 100
}
basic.forever(function () {
    basic.showLeds(`
        . . . . .
        . . . . .
        # # # # #
        . . . . .
        . . . . .
        `)
    music.play(music.createSoundExpression(WaveShape.Sine, 3041, 3923, 59, 255, 500, SoundExpressionEffect.Vibrato, InterpolationCurve.Linear), music.PlaybackMode.InBackground)
    Numero = 100
    basic.pause(100)
    basic.showLeds(`
        . # # # .
        # . . . #
        # . # . .
        # . . . #
        . # # # .
        `)
    if (Numero == 0) {
    	
    }
    if (Numero == 1) {
        basic.showLeds(`
            . . . . .
            . # # # .
            # . . . #
            . # # # .
            . . . . .
            `)
        music.play(music.builtinPlayableSoundEffect(soundExpression.sad), music.PlaybackMode.UntilDone)
        Numero = 100
        basic.showLeds(`
            . # # # .
            # . . . #
            # . # . #
            # . . . #
            . # # # .
            `)
    }
})
