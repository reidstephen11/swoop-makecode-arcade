# FLIPSIDE

**A tiny robot. Two magnetic rails. One button to turn the world over.**

An alternate 50-minute STEM Launchpad activity for about 22 Year 5-6 students,
with one teacher and one browser-equipped school laptop each. Students work in
MakeCode Arcade Blocks. The game is preloaded, playable immediately and quiet
by default. No sign-in, importing or typed setup is part of the student session.

## Try it

Open [MakeCode Arcade](https://arcade.makecode.com/), choose **Import > Import
File**, and select **FLIPSIDE-starter.png**. This PNG contains the editable
project, not just a picture. Click the game, then tap **Space** or the simulator's
**A** button. The robot switches between the floor and ceiling; another tap can
reverse it mid-flight. Collect yellow lightning charges and dodge red drones.

Everything moves automatically. Each normal gate places a drone on one rail and
a charge on the other, so there is a readable safe route. Optional middle charges
reward timing. Three lives, a short flip trail, a pixel-art orbital city and a
one-second OUCH! recovery window provide the game feel. The starter is endless;
students add the score-based win.

`FLIPSIDE-preview.gif` shows an actual simulator run. It is a preview, not an
importable project. The optional B brake is not installed in the starter.

## Classroom files

- **FLIPSIDE-starter.png** - preload this for students. Pace: 2400 ms / 58 pixels
  per second; three lives; no score win yet.
- **FLIPSIDE-checkpoint.png** - a working recovery version: 2000 ms / 72 pixels
  per second and a win at 10. Save student work before importing it.
- **Printables/Mission Cards.pdf** - five missions and a help card, on three A4
  sheets. Print portrait, 100%, single-sided; cut each sheet at 148.5 mm.
- **Printables/Teacher Run Sheet.pdf** - two A4 pages: timing, navigation,
  differentiation, recovery and saving.
- **game/** and **checkpoint/** - editable project sources. `main.blocks` and
  its generated `main.ts` are both included.

For 22 individual card sets, print 66 A4 sheets. The matching HTML and real
MakeCode block screenshots are included as editable print sources.

## The design journey

| Mission | Small success | Further challenge |
|---|---|---|
| 1. Build your bot | Recolour a few robot pixels | Design a new silhouette and test collisions |
| 2. Find your rhythm | Predict, change one number, play 20 seconds | Compare two designs over equal play periods |
| 3. Power the station | Add a score-2 win and test it | Tune a final target with a partner |
| 4. Remix a route | Duplicate the bonus event and retime it | Choose a rail and test whether its rewards feel fair |
| 5. Invent your advantage | More lives or a countdown | Add the pictured B brake, then investigate a cooldown |

The first three actions in `on start` are the two tuning numbers and robot
creation. The copyable bonus event stands separately. Missions 1-3 are the
supported route, not a completion guarantee. Success means one owned change,
one prediction/test, and something each student can show or explain.

The B brake slows existing Enemy sprites to -25; charges and new drones retain
their normal speed. It deliberately creates another design problem: repeated
braking can bunch hazards. The advanced card includes the complete event, and
the teacher guide supplies a cooldown hint.

## The same 50-minute structure

| Time | Activity |
|---|---|
| 0-3 | Play immediately |
| 3-5 | Welcome, design brief and navigation |
| 5-10 | Personalise the robot |
| 10-18 | Predict, tune and test |
| 18-25 | Add and test a win |
| 25-37 | Choose a challenge or continue current work |
| 37-43 | Neighbour playtest and one refinement |
| 43-47 | Save each student's customised game |
| 47-50 | Celebrate varied successes and connect to future Meridan STEM work |

## Saving and school preparation

Use the Save icon beside the project name to download the original project PNG.
Reopen through Import > Import File, check an actual edit and play. Rehearse a
school-approved collection and take-home route; do not assume student email
access. If using approved share links, share again after edits.

Desktop verification covers compile, Blocks conversion, import round trips,
controls, collisions, extensions and the rendered PDFs. It does not establish
school-network access, managed-profile permissions, actual paper print quality
or novice completion times. Rehearse on a school device and with a novice before
delivery. No public project was published.

Official references: [saving project PNGs](https://arcade.makecode.com/publishing-games),
[importing and orientation](https://arcade.makecode.com/courses/csintro1/intro/makecode-orientation),
[sharing snapshots](https://arcade.makecode.com/share),
[button events](https://arcade.makecode.com/reference/controller/button/on-event).

## Maintenance

Keep the student `main.blocks` and generated `main.ts` synchronised through the
real editor. The two delivered projects were imported back into fresh browser
contexts and their full TypeScript compared exactly with the sources here.

Use a scratch MakeCode project with `makecode` and `playwright` installed; run
`makecode init arcade`, then copy the delivered project into it. Compile with
`makecode build -j`. `tools/build_checks.mjs` creates focused test variants and
restores the source afterwards. Run `makecode serve --no-watch --port 7792`, then
`tools/run_checks.mjs` from that scratch project. Copy `tools/snippets/` there
before building. Do not build variants with a watching server running.

`tools/editor_verify.mjs` accepts the absolute path to this activity folder,
exports both project PNGs through MakeCode, imports each into a fresh context,
and checks the generated source and unsupported blocks. It writes verification
artifacts and re-exports the checkpoint, so use it only when refreshing delivery.
`tools/capture_preview.mjs` records the simulator and verifies Space/X controls.

`tools/create_game.py` is the original pixel-art/source authoring script; it
resets `main.blocks` and therefore is not a one-step rebuild of the delivered
student project. After using it, regenerate Blocks in the real editor and rerun
the import checks. `tools/create_printables.py` regenerates both HTML sources.
Render PDFs with WeasyPrint and inspect all pages with Poppler before delivery.

See `QA/Verification.md` for evidence and test limitations. SWOOP remains unchanged.
