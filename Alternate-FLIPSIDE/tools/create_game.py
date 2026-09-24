from pathlib import Path
import random,json
from PIL import Image,ImageDraw
ROOT=Path(__file__).resolve().parents[1]
rng=random.Random(7)
# Native 160x120 game art, authored directly as indexed pixels.
a=Image.new('P',(160,120),15);d=ImageDraw.Draw(a)
for i in range(53):
 x,y=rng.randrange(160),rng.randrange(39,83);d.point((x,y),fill=12 if i%3 else 8)
# Distant ringed moon and orbital city, deliberately subdued behind play.
d.ellipse((93,35,133,75),fill=12);d.ellipse((99,37,133,72),fill=11);d.ellipse((104,35,137,68),fill=15)
d.arc((81,48,143,68),0,180,fill=6,width=1)
for x in range(0,160,10):
 h=rng.randrange(5,19);d.rectangle((x,83-h,x+7,83),fill=12)
 for y in range(85-h,81,5):d.point((x+3,y),fill=8)
# Play surfaces: cyan ceiling, pink floor. Clear central lane.
d.rectangle((0,13,159,18),fill=8);d.line((0,18,159,18),fill=9)
d.rectangle((0,102,159,108),fill=12);d.line((0,102,159,102),fill=3)
for x in range(0,160,16):
 d.line((x,15,x+6,15),fill=6);d.line((x+5,106,x+11,106),fill=10)
# Tiny station ID; the game art itself remains uncluttered.
font={'F':['111','100','110','100','100'],'L':['100','100','100','100','111'],'I':['111','010','010','010','111'],'P':['110','101','110','100','100'],'S':['111','100','111','001','111'],'D':['110','101','101','101','110'],'E':['111','100','110','100','111']}
for i,ch in enumerate('FLIPSIDE'):
 for y,row in enumerate(font[ch]):
  for x,v in enumerate(row):
   if v=='1':d.point((64+i*4+x,113+y),fill=6)
def literal(im):return 'img`\n'+'\n'.join(' '.join(format(im.getpixel((x,y)),'x') if im.getpixel((x,y)) else '.' for x in range(im.width)) for y in range(im.height))+'\n`'
robot='''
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
'''
battery='''
. . . . f f f f . . . .
. . . f 5 5 5 5 f . . .
. . f 5 5 1 1 5 5 f . .
. f 5 5 1 1 5 5 5 5 f .
. f 5 1 1 1 1 1 1 5 f .
. f 5 5 5 5 1 1 5 5 f .
. . f 5 5 1 1 5 5 f . .
. . . f 5 5 5 5 f . . .
. . . . f f f f . . . .
'''
drone='''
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
'''
img=lambda s:'img`'+s+'`'
src='''namespace SpriteKind {
    export const Battery = SpriteKind.create()
}
// MISSION 1 + 2: start here. Change one thing, restart, test.
let gateEvery = 2400
let scrollSpeed = 58
let robot = sprites.create(ROBOT, SpriteKind.Player)
robot.setPosition(48, 94)
robot.z = 5
scene.setBackgroundImage(BACKGROUND)
info.setLife(3)
info.setScore(0)
let ceiling = false
let safeUntil = 0
let drone: Sprite = null
let charge: Sprite = null
let bonus: Sprite = null
let firstCharge = sprites.create(BATTERY, SpriteKind.Battery)
firstCharge.setPosition(80, 94)
firstCharge.vx = 0 - scrollSpeed
firstCharge.setFlag(SpriteFlag.AutoDestroy, true)
robot.sayText("A: FLIP", 1500, false)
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
// Each gate has a drone on one rail and a charge on the safe rail.
forever(function () {
    pause(gateEvery)
    drone = sprites.create(DRONE, SpriteKind.Enemy)
    drone.x = 160
    if (Math.percentChance(50)) {
        drone.y = 26
    } else {
        drone.y = 94
    }
    drone.vx = 0 - scrollSpeed
    drone.setFlag(SpriteFlag.AutoDestroy, true)
    charge = sprites.create(BATTERY, SpriteKind.Battery)
    charge.setPosition(160, 120 - drone.y)
    charge.vx = 0 - scrollSpeed
    charge.setFlag(SpriteFlag.AutoDestroy, true)
})
// MISSION 4: duplicate this whole event for another stream of charges.
game.onUpdateInterval(6000, function () {
    bonus = sprites.create(BATTERY, SpriteKind.Battery)
    bonus.setPosition(160, 60)
    bonus.vx = 0 - scrollSpeed
    bonus.setFlag(SpriteFlag.AutoDestroy, true)
})
'''.replace('ROBOT',img(robot)).replace('BACKGROUND',literal(a)).replace('BATTERY',img(battery)).replace('DRONE',img(drone))
palette=['000000','ffffff','ff2121','ff93c4','ff8135','fff609','249ca3','78dc52','003fad','87f2ff','8e2ec4','a4839f','5c406c','e5cdc4','91463d','000000']
a.putpalette([v for h in palette for v in bytes.fromhex(h)]);a.convert('RGB').resize((960,720),Image.Resampling.NEAREST).save(ROOT/'QA/background.png')
(ROOT/'game/main.ts').write_text(src)
(ROOT/'game/pxt.json').write_text(json.dumps({'name':'FLIPSIDE','version':'0.0.0','description':'Flip the magnetic robot. Collect charges. Dodge drones. Make it yours.','dependencies':{'device':'*'},'files':['main.blocks','main.ts','README.md','assets.json'],'supportedTargets':['arcade'],'preferredEditor':'blocksprj'},indent=4))
(ROOT/'game/main.blocks').write_text('')
(ROOT/'game/README.md').write_text('\n');(ROOT/'game/assets.json').write_text('')
# Retain small exact snippets for real editor mission-card screenshots.
S=ROOT/'tools/snippets';S.mkdir(exist_ok=True)
(S/'01-start.ts').write_text('let gateEvery = 2400\nlet scrollSpeed = 58\nlet robot = sprites.create('+img(robot)+', SpriteKind.Player)')
(S/'03-win.ts').write_text('info.onScore(2, function () {\n    game.over(true)\n})')
(S/'04-bonus.ts').write_text('namespace SpriteKind { export const Battery = SpriteKind.create() }\nlet bonus: Sprite = null\nlet scrollSpeed = 58\n'+src[src.index('game.onUpdateInterval(6000'):])
(S/'05-lives.ts').write_text('info.setLife(5)')
(S/'05-timer.ts').write_text('info.startCountdown(60)')
(S/'05-brake.ts').write_text('controller.B.onEvent(ControllerButtonEvent.Pressed, function () {\n    for (let value of sprites.allOfKind(SpriteKind.Enemy)) {\n        value.vx = -25\n    }\n})')
print('Wrote',len(src),'characters')
