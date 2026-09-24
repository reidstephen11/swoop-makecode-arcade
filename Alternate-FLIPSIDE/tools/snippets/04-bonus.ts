namespace SpriteKind { export const Battery = SpriteKind.create() }
let bonus: Sprite = null
let scrollSpeed = 58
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
