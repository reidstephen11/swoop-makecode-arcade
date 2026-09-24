# FLIPSIDE - delivery verification

Verified on desktop, 6 September 2026. This is an alternate activity; the existing
SWOOP project and resources were not changed.

## Delivered projects

- Starter and checkpoint compile against MakeCode Arcade **4.1.17** with the
  MakeCode CLI. The final generated checkpoint source was compiled again after
  its editor export.
- Both project PNGs were exported by the real MakeCode editor and imported via
  **Import > Import File** into separate fresh browser contexts.
- Imported `main.ts` matched the respective delivered source **exactly**.
- Both projects contain **zero unsupported TypeScript blocks**.
- At 1366 x 768 the starter exposes both tuning values and the robot image as
  its first three on-start actions. Top-level event rectangle checks found no
  overlapping stacks. Panning is necessary for the remaining events.
- Default gameplay is quiet. No project was published or shared publicly.

Evidence: `editor-opening.png`, `editor-bounds.json`, `reopened-starter.png`,
`reopened-checkpoint.png`. The replay script is `../tools/editor_verify.mjs`.

## Gameplay and extension checks

All eight test configurations compiled: starter, controlled protection,
checkpoint, combined checkpoint/bonus route, B brake, countdown, extra lives and
score-2 win. Nine runtime scenarios were then completed in the real simulator.

| Check | Result |
|---|---|
| Hold A | One flip; robot reaches and stays at ceiling |
| Rapid second tap | Mid-flight direction reverses |
| Rail limits | Robot stays within the two rail boundaries |
| Two simultaneous enemy overlaps | Life 3 to 2 |
| Charge during recovery | Score increases by 1; life stays 2 |
| Another enemy during recovery | Life stays 2 |
| Enemy after recovery expires | Life decreases to 1 |
| Starter survival run | Controller followed safe rails for 16 seconds, retained 3 lives and measured score 7 |
| Checkpoint | Actual YOU WIN screen at score 10 |
| Checkpoint plus duplicated bonus event | Actual YOU WIN screen at score 10 |
| B brake | An existing enemy's vx changes to -25 |
| Countdown | Actual GAME OVER screen with 00:00 and lives remaining |
| Five-life option | Simulator starts with 5 lives |
| Score-2 event | Actual YOU WIN screen at score 2 |
| Physical keyboard mapping | Playwright keypress Space flips; X activates the B-brake variant |

`runtime/results.json` holds the final summaries. Per-case JSON contains sampled
positions and velocities; matching screenshots show the final visible screens.
The final sample can precede the end-game score update: for example a log can
say 9 while the end-game screen correctly shows 10. Screenshots are taken just
after the measurement window and can show a slightly later score.

Controller input selects the rail opposite the nearest approaching drone. It is
not a model of novice behaviour. Scores, survival and win times are observations
from individual random runs, not performance promises. The controlled collision
scenario deliberately creates overlapping test sprites to isolate the guard.
No test instrumentation is included in either delivered project.

### Issues found and resolved

The original off-screen x=170 spawns were destroyed before entering the screen;
all moving objects now spawn at x=160. The robot moved from x=32 to x=48 so OUCH!
speech clears the life HUD. Both fixes precede the passing export/import tests.

Two early control-test attempts depended on host-side timing and a screenshot
paused the driver's input sequence. They were rejected as test failures. The
final driver runs inside the simulator page, separately from screenshot capture,
and uses the simulator's elapsed time. Its Enemy-kind lookup was also corrected
from Projectile (1001) to Enemy (1002). Earlier diagnostic files are retained in
`earlier-harness/` and are not passing evidence.

The first checkpoint export timed out after an editor switch. Reloading the
saved editor before export resolved it; both subsequent fresh imports passed.

## Print verification

- Mission cards: **3 A4 portrait pages**, six half-page cards.
- Teacher run sheet: **2 A4 portrait pages**.
- All pages were rendered with Poppler and visually inspected after final
  layout edits. Early overflowing layouts were replaced before delivery.
- Card screenshots are actual MakeCode editor renders, including the complete
  bonus event and B-brake event. Core steps remain written in text.
- Print at 100%, single-sided. Cut each card sheet at 148.5 mm.
- HTML image references resolve. The print sources and images are included.

The gameplay GIF consists of 85 frames captured directly from the real starter
simulator, played with controller input. It is a preview and contains no
importable project payload.

## Still requires school rehearsal

Managed-profile/network access, real laptop performance and trackpad gestures,
student-file collection and return, actual printed readability, and a novice
walkthrough. Desktop tests do not establish those conditions or guarantee the
50-minute completion rate.

`delivered-sha256.json` identifies the delivered projects, sources, printables
and preview. Rebuild scripts are included under `../tools/`; dependencies are
kept in scratch space rather than shipped with the activity.


### Hit message update - 7 September 2026

Changed the hit message to `OUCH!` in both TypeScript and Blocks sources, both importable project PNG payloads, the generators, README and teacher HTML/PDF. The one-second damage guard is unchanged. Both PNG payloads were decoded again after saving and matched the intended replacement byte-for-byte; embedded TypeScript matches the delivered sources. The teacher PDF was visually checked; rendered changes are confined to the replaced word and page 2 is pixel-identical. No new simulator or browser-import run was performed for this wording change. The historical protection screenshot showed the superseded label and was archived with the pre-edit backup in `C:\Users\sreid111\AppData\Local\Temp\flipside-before-ouch-yx43sfri`. Earlier runtime results remain historical evidence.
