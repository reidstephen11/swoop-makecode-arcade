let gateEvery = 2400
let scrollSpeed = 58
let robot = sprites.create(img`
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