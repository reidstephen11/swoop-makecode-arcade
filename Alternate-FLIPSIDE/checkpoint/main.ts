namespace SpriteKind {
    export const Battery = SpriteKind.create()
}
// Tap once. A second tap reverses the flight immediately.
controller.A.onEvent(ControllerButtonEvent.Pressed, function () {
    ceiling = !(ceiling)
    robot.image.flipY()
    if (ceiling) {
        robot.vy = -180
    } else {
        robot.vy = 180
    }
    robot.startEffect(effects.trail, 180)
})
info.onScore(10, function () {
    game.over(true)
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.Battery, function (sprite, otherSprite) {
    otherSprite.destroy(effects.warmRadial, 100)
    info.changeScoreBy(1)
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.Enemy, function (sprite, otherSprite) {
    otherSprite.destroy()
    if (game.runtime() >= safeUntil) {
        safeUntil = game.runtime() + 1000
        info.changeLifeBy(-1)
        sprite.sayText("OUCH!", 1000, false)
        sprite.startEffect(effects.coolRadial, 1000)
        scene.cameraShake(2, 100)
    }
})
let bonus: Sprite = null
let charge: Sprite = null
let drone: Sprite = null
let safeUntil = 0
let ceiling = false
let robot: Sprite = null
// MISSION 1 + 2: start here. Change one thing, restart, test.
let gateEvery = 2000
let scrollSpeed = 72
robot = sprites.create(img`
    . . . . . . 9 9 . . . . . . . . 
    . . . . . . 8 9 . . . . . . . . 
    . . . f f f f f f f f f . . . . 
    . . f d 1 1 1 1 1 1 1 d f . . . 
    . f d 1 1 1 1 1 1 1 1 1 d f . . 
    . f 1 1 8 8 8 8 8 8 8 1 1 f . . 
    . f 1 8 8 9 9 8 9 9 8 8 1 f . . 
    . f 1 8 8 9 9 8 9 9 8 8 1 f . . 
    . f 1 1 8 8 8 8 8 8 8 1 1 f . . 
    . f d 1 1 1 1 1 1 1 1 1 d f . . 
    . . f d d d 5 5 5 d d d f . . . 
    . . . f f f 4 5 4 f f f . . . . 
    . . . f 8 f f f f f 8 f . . . . 
    . . . f 9 f . . . f 9 f . . . . 
    . . f 9 9 f . . . f 9 9 f . . . 
    . . f f f f . . . f f f f . . . 
    `, SpriteKind.Player)
robot.setPosition(48, 94)
robot.z = 5
scene.setBackgroundImage(img`
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    8888888888888888888888888888888888888888888888888888888888888888888888888888888888888888888888888888888888888888888888888888888888888888888888888888888888888888
    8888888888888888888888888888888888888888888888888888888888888888888888888888888888888888888888888888888888888888888888888888888888888888888888888888888888888888
    6666666888888888666666688888888866666668888888886666666888888888666666688888888866666668888888886666666888888888666666688888888866666668888888886666666888888888
    8888888888888888888888888888888888888888888888888888888888888888888888888888888888888888888888888888888888888888888888888888888888888888888888888888888888888888
    8888888888888888888888888888888888888888888888888888888888888888888888888888888888888888888888888888888888888888888888888888888888888888888888888888888888888888
    9999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    fffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffccccccccfffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffccccccccffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffccccccccffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffccccccccbfffffffffffffffffffffffffffffffffffffffffffffffff
    fffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffcccccccbbffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffccccccbbbfffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffff8fcffffffffffffffffffffffffffffffffffffffffffccccccbbbffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffff8fffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffccccccbbbffffffffffffffffffffffffffffffffffffffffffcffffffffff
    ffffffffffffcffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffccccccbbbffffffffffffffffffffffffffffffffffffffffffffffffffffff
    fffffffffffffffffcfffffffffffffffffffffffffffffffffffffffffff8cfffffffffffffffffffffffffffffffffccccccbbbbffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffcfffffffffffffffffffffffffffffffffffffffffffffffffccccccbbbffffffffffffffffffffffffffffffff8ffffffffffffffffffffff
    ffffffffffffffffff8ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffccccccbbbbfffffffffffffffffffffffffffffffffffffffffffffffffffffff
    fffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffccccccbbbbfffffffffffffffffffffffffffffffffffffcfffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff8fffffffffffccccccbbbbffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffccccccbbbbffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    fffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff8ffffffffffffffffffffffffffffffccccccbbbbffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    fffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffccccccbbbbbffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    fffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffccccccbbbbbffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    fffffffffffffffffffffffffffffff8fffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffccccccbbbbbffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    fffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffccccccbbbbbffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    fffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffccccccbbbbbffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    fffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffccccccbbbbbbfffffffffffffffffffffffffffffffffffffffffffffffffffffff
    fffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffccccccbbbbbbfffffffffffffffffffffffffffffffffffffffffffffffffffffff
    fffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff6ffffffffffcccccccbbbbbbffffffffffffffffffffffffffffffffffffff6fffcffffffffffff
    fffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff6fffffffffffcccccccbbbbbbfffffffffffffffffffffffffffffffffffff6ff8fffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffcfffffffffffffffffffffffffffffffffffffff6fffffffffffccccccbbbbbbffffffffffffffffffffffffffffffffffff6fffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff66fffcffffffccccccbbbbbbbffffffffffffffffffffffffffffffffff66fffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffff8fffffffffffffffffffffffffffffffffff6fffffffffcccccccbbbbbbbffffffffffffffffffffffffffffffff6fffffffffffffffffff
    fffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff66ffffffffccccccbbbbbbbbfffffffffffffffffffffffffffff66ffffffffffffffffffff
    fffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff66ffffffcccccccbbbbbbbbffffffffffffffffffffffffff66ffffffffffffffffffffff
    ffffffffffffffffffffccccccccffffffffffffffffffffffffffffffffffffffffffffff8ffffffffffffff666ffffccccccbbbbbbbbbffffffffffffffffffffcf666ffffffffffffffffffffffff
    ffffffffffffffffffffccccccccffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff6666cccccccbbbbbbbbbfffffffffffffffff6666fffcffffcffffffffffffffffff
    ffffffffffffffffffffccc8ccccffffffffffffffffffffffccccccccfffffffffffffffffffffffffffffcffffffff6666666cbbbbbbbbbbffffffff6666666cffffffffffffffffffffffffffffff
    ffffffffffccccccccffccccccccffffffffffffffffffffffccccccccffffffffffffccccccccff8fffffffffffffffffccccc6666666666666666666fffbbbcfffffffffffffffffff8cffffffffff
    ccccccccffccccccccffccccccccffffffffffffffffffffffccc8ccccfffffffffffcccccccccfffffffffffffffffffffcccccccbbbbbbbbbbbbbbbbbbbbbcffccccccccffffffffffffffffffffff
    ccccccccffccc8ccccffccccccccffffffffff8fffffffffffccccccccffffffffffffccc8ccccffffffffffffffffffffffccccccccbbbbbbbbbbbbbbbbbccfffccccccccffffffffffffffcfffffff
    ccc8ccccffccccccccffccccccccffccccccccffffffffffffccccccccffffffffffffccccccccffffffffffffffffffffffccccccccccbbbbbbbbbbbbbcccffffccc8ccccffffffffffffccccccccff
    ccccccccffccccccccffccc8ccccffccccccccffffffffffffccccccccffccccccccffccccccccffffffffffffffffffffffccccccccccccbbbbbbbbbccccfffffccccccccffffffffffffccccccccff
    ccccccccffccccccccffccccccccffccc8ccccffffffffffffccccccccffccccccccffccccccccffccccccccffffffffffffccc8cccccccccccccccccccfffffffccccccccffffffffffffccc8ccccff
    ccccccccffccccccccfcccccccccffccccccccffccccccccffccc8ccccffccc8ccccffcccccccc8fccccccccffffffffffffcccccccccccccccccccccfffffffffccccccccffffffffffffccccccccff
    ccccccccffccc8ccccffccccccccffccccccccffccccccccffccccccccffccccccccffccc8ccccffccc8ccccffffffffffffccccccccfcccc8ccccffffffffffffccccccccffffffffffcfccccccccff
    ccc8ccccffccccccccffccccccccffccccccccffccc8ccccffccccccccffccccccccffccccccccffccccccccfffffcffffffccccccccffccccccccffccccccccffccc8ccccfffffffffcffccccccccff
    ccccccccffccccccccffccc8ccccffccccccccffccccccccffccccccccffccccccccffccccccccffccccccccffffffffffffccccccccffccccccccffccccccccffccccccccffccccccccffccccccccff
    ccccccccffccccccccffccccccccffccc8ccccffccccccccffccccccccffccccccccffccccccccffccccccccffccccccccffccc8ccccffccccccccffccc8ccccffccccccccffccccccccffccc8ccccff
    ccccccccffccccccccffccccccccffccccccccffccccccccffccc8ccccffccc8ccccffccccccccffccccccccffccccccccffccccccccffccccccccffccccccccffccccccccffccc8ccccffccccccccff
    ccccccccffccc8ccccffccccccccffccccccccffccccccccffccccccccffccccccccffccc8ccccfcccc8ccccffccc8ccccffccccccccffccc8ccccffccccccccffccccccccffccccccccffccccccccff
    ccccccccffccccccccffccccccccffccccccccffccccccccffccccccccffccccccccffccccccccffccccccccffccccccccffccccccccffccccccccffccccccccffccccccccffccccccccffccccccccff
    ccccccccffccccccccffccccccccffccccccccffccccccccffccccccccffccccccccffccccccccffccccccccffccccccccffccccccccffccccccccffccccccccffccccccccffccccccccffccccccccff
    ccccccccffccccccccffccccccccffccccccccffccccccccffccccccccffccccccccffccccccccffccccccccffccccccccffccccccccffccccccccffccccccccffccccccccffccccccccffccccccccff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    3333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333
    cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
    cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
    cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
    cccccaaaaaaacccccccccaaaaaaacccccccccaaaaaaacccccccccaaaaaaacccccccccaaaaaaacccccccccaaaaaaacccccccccaaaaaaacccccccccaaaaaaacccccccccaaaaaaacccccccccaaaaaaacccc
    cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
    cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff666f6fff666f66ff666f666f66ff666fffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff6fff6ffff6ff6f6f6ffff6ff6f6f6fffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff66ff6ffff6ff66ff666ff6ff6f6f66ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff6fff6ffff6ff6fffff6ff6ff6f6f6fffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff6fff666f666f6fff666f666f66ff666fffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff
    `)
info.setLife(3)
info.setScore(0)
let firstCharge = sprites.create(img`
    . . . . f f f f . . . . 
    . . . f 5 5 5 5 f . . . 
    . . f 5 5 1 1 5 5 f . . 
    . f 5 5 1 1 5 5 5 5 f . 
    . f 5 1 1 1 1 1 1 5 f . 
    . f 5 5 5 5 1 1 5 5 f . 
    . . f 5 5 1 1 5 5 f . . 
    . . . f 5 5 5 5 f . . . 
    . . . . f f f f . . . . 
    `, SpriteKind.Battery)
firstCharge.setPosition(80, 94)
firstCharge.vx = 0 - scrollSpeed
firstCharge.setFlag(SpriteFlag.AutoDestroy, true)
robot.sayText("A: FLIP", 1500, false)
// Magnetic boots stop at either rail.
game.onUpdate(function () {
    if (robot.y < 26) {
        robot.y = 26
        robot.vy = 0
    }
    if (robot.y > 94) {
        robot.y = 94
        robot.vy = 0
    }
})
// Each gate has a drone on one rail and a charge on the safe rail.
forever(function () {
    pause(gateEvery)
    drone = sprites.create(img`
        . . . . . f 2 f . . . . . 
        . . f . . f 2 f . . f . . 
        . f 2 f f 2 2 2 f f 2 f . 
        f 2 2 2 2 2 3 2 2 2 2 2 f 
        . f 2 2 f f f f f 2 2 f . 
        . . f 3 f 1 f 1 f 3 f . . 
        . f 2 2 f f f f f 2 2 f . 
        f 2 2 2 2 2 3 2 2 2 2 2 f 
        . f 2 f f 2 2 2 f f 2 f . 
        . . f . . f 2 f . . f . . 
        . . . . . f 2 f . . . . . 
        `, SpriteKind.Enemy)
    drone.x = 160
    if (Math.percentChance(50)) {
        drone.y = 26
    } else {
        drone.y = 94
    }
    drone.vx = 0 - scrollSpeed
    drone.setFlag(SpriteFlag.AutoDestroy, true)
    charge = sprites.create(img`
        . . . . f f f f . . . . 
        . . . f 5 5 5 5 f . . . 
        . . f 5 5 1 1 5 5 f . . 
        . f 5 5 1 1 5 5 5 5 f . 
        . f 5 1 1 1 1 1 1 5 f . 
        . f 5 5 5 5 1 1 5 5 f . 
        . . f 5 5 1 1 5 5 f . . 
        . . . f 5 5 5 5 f . . . 
        . . . . f f f f . . . . 
        `, SpriteKind.Battery)
    charge.setPosition(160, 120 - drone.y)
    charge.vx = 0 - scrollSpeed
    charge.setFlag(SpriteFlag.AutoDestroy, true)
})
// MISSION 4: duplicate this whole event for another stream of charges.
game.onUpdateInterval(6000, function () {
    bonus = sprites.create(img`
        . . . . f f f f . . . . 
        . . . f 5 5 5 5 f . . . 
        . . f 5 5 1 1 5 5 f . . 
        . f 5 5 1 1 5 5 5 5 f . 
        . f 5 1 1 1 1 1 1 5 f . 
        . f 5 5 5 5 1 1 5 5 f . 
        . . f 5 5 1 1 5 5 f . . 
        . . . f 5 5 5 5 f . . . 
        . . . . f f f f . . . . 
        `, SpriteKind.Battery)
    bonus.setPosition(160, 60)
    bonus.vx = 0 - scrollSpeed
    bonus.setFlag(SpriteFlag.AutoDestroy, true)
})
