# SOP: changing Green Screen Trip

Everything lives in `index.html`. `main` is what the live link
(https://lowriskbtc.github.io/green-screen-trip/) serves. Every push to `main`
reaches it within 1–2 minutes, including on the streamer's machine.

## Golden rules
- **Never touch the `backup-2026-12-12` branch.** It's the frozen backup.
- Check every change in **16:9, 9:16 and on a phone-sized screen** before pushing.
- **Don't change what the stream setup relies on** (default output, Live input
  behaviour on desktop, key bindings) without saying so.
- **No console errors.** A shader compile error blanks every scene.
- **Flash safety (photosensitive viewers).** Never more than 3 flashes a second,
  and no fast on/off flicker. Beat flashes go through the flash guard in the
  frame loop (`BT` re-fires at most every 500 ms, so 2 a second at most, and ramps up over ~50 ms);
  use `BT` for flashes, never your own instant jumps. Big whole-screen flashes
  (like Storm's lightning, `LS`, at most every 1.6 s, or Stage's pyro, `PY`, every
  4th beat and at most every 1.8 s) need their own slower limit. Check with
  `node tools/flash-check.js index.html <sceneIndex>`: `maxPerSec` must be 3 or less.

## Adding a new scene (checklist)
1. **Shader.** Add `vec3 myScene(vec2 p)` in the `fs` script, above `void main()`.
   - `p` is centred, with height running from -0.5 to 0.5.
   - Use `B`, `M`, `H` (bass, mids, highs), `BT` (beat flash), `BC` (beat count),
     `T` (time, which speeds up with the music) and `pal()` (the current palette).
   - **Handle tall frames:** `float asp=R.x/R.y,pt=smoothstep(1.1,.6,asp);`,
     then use `pt` to narrow, zoom or rearrange the scene so it fits 9:16.
2. **Register it** in five places:
   - the scene chain in `main()`: `...:SC<N.5?prev(p):myScene(p);`
   - `SCENES` (the button label)
   - `BEST_MIR` (one entry per scene; see step 3)
   - `BEST_FX` (one `[trails, glow, speed]` entry per scene; see step 3b)
   - a key in the `keydown` handler
   - the `<kbd>` help line
3. **Pick the best mirror. Required, never skip it.**
   ```
   node tools/mirror-sheet.js index.html /tmp/mirror <sceneIndex>
   ```
   Open `/tmp/mirror/sheet.png`. It shows Off, Mirror and Quad in both 16:9 and 9:16.
   Choose using these rules:
   - **Off** for anything with a subject or direction: logos, text, faces, a
     winding road, a single planet or sun, slanted rain. Mirroring doubles the
     subject or leaves a seam down the middle.
   - **Mirror** when left/right symmetry looks better and there's no visible seam:
     tunnels, fractal flythroughs, organic shapes.
   - **Quad** for patterns that are already radial or kaleidoscopic, when it
     reads well in **both** 16:9 and 9:16.

   Put the index in `BEST_MIR` (0 Off, 1 Mirror, 2 Quad) and add a row to the
   table below with the reason.
3b. **Tune trails, glow and speed. Required.** Render the scene on the demo beat
   and pick values for `BEST_FX`:
   - **Trails:** low (0.2–0.3) for crisp detail, logos and fine lines; high
     (0.5–0.65) for liquid, flowing or tunnel motion.
   - **Glow:** lower it if the screen washes out to white or looks milky; raise
     it for dark neon scenes.
   - **Speed:** 0.8–0.9 for dense or detailed scenes; 1.1–1.15 for travel scenes.
   Add a row to the effects table below.
   **Scenes that remember earlier frames** (Warp, Alive, Oil, Fire) don't draw from scratch.
   Warp ping-pongs between `FB[4]` and `FB[5]` (shader `fs4`). Alive runs
   `fs5` several times per frame on its own grid, `RDB`, which packs each value
   into two 8-bit channels so it works without float textures. Oil is a real
   fluid simulation: shader `fs7` runs an incompressible solver (move the water,
   divergence + swirl, about 20 pressure steps, then remove the divergence) on a
   small grid, `OG[0..4]`, with every value packed into two 8-bit channels like
   Alive. Shader `fs6` then carries the oil (colour in RGB, amount in alpha) on
   that flow in `OG[5]`/`OG[6]`, keeping the edges crisp with an Allen-Cahn
   surface-tension step. The oil buffers have their own size, so a resolution
   change doesn't wipe them. Fire uses the same solver (`fluid()` in the frame
   loop) on its own grid set, `FGS`; shader `fs8` carries heat (red) and smoke
   (green), and `BU` adds buoyancy from the heat and opens the top and bottom of
   the box so hot air can rise through. Since 4.38 Fire draws its flames in
   `fireS` and that simulation is switched off (`FLUID_FIRE`). The rest only run
   while the scene is on screen or fading out (`need(n)` in the frame loop).
   A new scene of this kind needs its own buffer and a `need()` block.
   **Hologram** is a particle scene: `HOLO` works out the dancer's joints on the CPU, shader `hvs` places every particle
   from them (nothing is stored between frames, so no float textures are needed), and they are drawn into their own
   buffer, which `holoS` in `fs` puts on the stage. New dance moves go in `HOLO`'s `MV` list, and their order in `ORD`.
   His rituals are in the same place (`lesser`, `ruby`, `pillar`): each is a function of the beat (0 to 128) that returns his pose,
   the way he faces, the camera and a list of signs to draw. Signs are point clouds made once in `shape` and drawn by shader `rvs`.
   He faces East (toward the viewer), so South is on his right (x-). Pentagram strokes are in `STK`; keep them, and the order of the
   quarters, as they are written in the sources. `flash-check.js` only covers 7 seconds: check a changed ritual along its whole length.
4. **Test** (Playwright with Chromium; swiftshader is fine):
   - simulation scenes (Warp, Alive, Oil, Fire) depend on frame time, and swiftshader
     runs at only a few frames per second, so drive them with a fixed 60 fps
     virtual clock (override `requestAnimationFrame` and `performance.now`) and
     check over at least a minute of virtual time (`tools/sim-shots.js` does this)
   - no page or console errors
   - `tools/flash-check.js` reports `maxPerSec` of 3 or less
   - screenshots in 16:9, 9:16 and a phone size; not washed out to white, not too dark
   - it reacts to the demo beat, and the transition into and out of the scene looks right
5. **Docs:** update the scene count and description in `README.md`, the keys
   tables in `README.md` and `TESTING.md`, and the scene list in TESTING.md
   section 2.
6. **Ship:** commit and push to `main`, then update the Claude artifact copy.
   Tell the user what changed and what wasn't tested on real hardware.

## Best-mirror decisions
| # | Scene | Best | Why |
|---|---|---|---|
| 0 | Mandala | Off | Already a kaleidoscope; extra mirroring adds nothing |
| 1 | Tunnel | Off | A real 3D tunnel with bends; mirroring would cut the bends in half |
| 2 | Spiral | Off | Mirroring cancels the spiral's rotation |
| 3 | Melt | Mirror | Organic; the mirror makes Rorschach shapes with no seam |
| 4 | Fractal | Mirror | Symmetric flythrough looks better |
| 5 | Coral | Mirror | Organic, seamless |
| 6 | Portal | Off | Mirror splits the bright core into two "eyes"; Off keeps the swirl |
| 7 | Circuit | Off | Mirroring makes the board look copy-pasted |
| 8 | Torus | Quad | Ribbons form a strong four-way pattern |
| 9 | Galaxy | Off | The sun, planets and travel direction double up when mirrored |
| 10 | Rainbow Highway | Off | Mirror pinches the bends and loses the planet; Quad turns into stripes |
| 11 | Stealie | Off | It's a logo: Mirror makes the bolt an "M", Quad makes a four-eyed skull |
| 12 | Rain | Off | The slanted rain makes a V-seam, and the reflections double |
| 13 | Warp | Mirror | Symmetric smoke looks designed and psychedelic, with no seam (like MilkDrop's symmetric presets) |
| 14 | Hyperbolic | Off | Mirroring cuts a seam through the moving tiling |
| 15 | Alive | Off | Free growth is the point; mirroring adds a center line in 9:16 |
| 16 | Oil | Mirror | Turns the oil into a symmetric Rorschach-style light show and fills the frame more evenly than Off |
| 17 | Fire | Off | Fire rises from the bottom and has a direction; Mirror doubles the plumes with a seam, Quad puts flames upside down |
| 18 | Storm | Off | A landscape with a ground and a single bolt; Mirror doubles the bolt, Quad puts the hills in the sky |
| 19 | Stage | Off | A stage and a crowd with a floor; any mirror puts people in the sky or splits the stage |
| 20 | Logo | Off | Text: any mirror flips or doubles the letters |
| 21 | Visionary | Off | A 3D fly-through: a mirror would show the seam down the middle |
| 22 | Trip Room | Off | A room seen in perspective: a mirror would split the window and the lamp down the middle |
| 23 | Aztec Eye | Off | Already symmetric around its centre: a mirror would only double the mask's features |
| 24 | Volcano | Off | A 3D landscape: a mirror would split the mountain down the middle |
| 25 | Hologram | Off | A single figure: Mirror merges the dancer into a two-headed shape, Quad stands one on its head (sheet checked 2026-12-21) |
| 26 | Kaleidoscope | Off | It has its own exact mirrors: another one would cut a seam through the globe and the lattice (sheet checked 2026-12-22) |
| 27 | Liquid Metal | Off | One mass over a pool: Mirror splits it down the middle and Quad loses the pool (sheet checked 2026-12-22) |
| 28 | Deep Sea | Off | One animal with a right way up, off-centre in some shots: mirroring fuses two of them (sheet checked 2026-12-22) |
| 29 | Black Hole | Off | One tilted subject, brighter on the side turning toward you: mirroring breaks the disc at a seam (sheet checked 2026-12-22) |
| 30 | Jungle | Off | A photograph with a direction: mirrored it stops looking real and the stream splits (sheet checked 2026-12-23) |
| 31 | Fibonacci | Off | One spiral that turns one way: mirroring turns it into rings and hides the golden spiral (sheet checked 2026-12-23) |
| 32 | Sacred Geometry | Off | Already symmetric; mirroring breaks the turning crystal and the drawing's own geometry (sheet checked 2026-12-23) |
| 33 | Crystal Temple | Off | A place with one sun: Mirror makes two suns and Quad hides the sun (sheet checked 2026-12-25) |
| 34 | DMT Waiting Room | Off | It has a sign to read: Mirror turns the words into nonsense and Quad hides the room (sheet checked 2026-12-25) |
| 35 | Tie-Dye | Off | Already round; Mirror and Quad squash the middle into a double knot and break the spiral (sheet checked 2026-12-25) |

All rows were checked against `tools/mirror-sheet.js` sheets on 2026-12-12.
Re-run the sheet whenever you change a scene.

## Best trails / glow / speed (`BEST_FX`)
Used when "Auto: best trails, glow and speed" is ticked. Moving one of those
sliders turns Auto off and saves that setting for that scene only (`S.fxMan`).
Values ease in during the transition.

| # | Scene | Trails | Glow | Speed | Why |
|---|---|---|---|---|---|
| 0 | Mandala | .35 | .6 | .9 | Fine kaleidoscope detail; light trails |
| 1 | Tunnel | .12 | .55 | 1 | The ribs and veins carry fine detail; long trails smear it |
| 2 | Spiral | .35 | .55 | 1 | Shorter trails keep the fine weave readable |
| 3 | Melt | .65 | .5 | .8 | Liquid smear; slow and syrupy |
| 4 | Fractal | .45 | .75 | 1 | Neon edges glow; medium trails |
| 5 | Coral | .25 | .35 | .8 | Already bright and soft; less glow keeps contrast |
| 6 | Portal | .6 | .8 | 1 | The zoom looks best smeared and glowing |
| 7 | Circuit | .2 | .65 | .9 | Crisp board detail |
| 8 | Torus | .4 | .55 | .9 | Thin strands blur away with heavy trails |
| 9 | Galaxy | .55 | .65 | 1.1 | Trails stretch the star streaks; glow kept below sun blowout |
| 10 | Rainbow Highway | .25 | .75 | 1.15 | Crisp lanes, a sense of speed |
| 11 | Stealie | .2 | .55 | .9 | It's a logo, so keep it sharp |
| 12 | Rain | .35 | .85 | 1 | Neon glow; light trails lengthen the streaks |
| 13 | Warp | .1 | .35 | 1 | Has its own feedback; extra trails and glow saturate it to white |
| 14 | Hyperbolic | .2 | .45 | 1 | Thin neon edges; more glow washes out the center |
| 15 | Alive | .15 | .45 | 1 | Speed sets simulation steps per frame; low glow keeps the cells defined |
| 16 | Oil | .1 | .45 | 1 | The oil already persists in its own buffer; trails would smear the sharp oil edges |
| 17 | Fire | .1 | .6 | 1 | The flames already carry the motion; extra glow gives the flames their bloom without washing them out |
| 18 | Storm | .2 | .7 | 1 | Glow makes the bolts and lit clouds bloom; light trails let each flash linger like an afterimage |
| 19 | Stage | .12 | .75 | 1 | Glow makes the lasers and blinders bloom in the haze; a little trail smooths the sweeping beams without smearing the crowd |
| 20 | Logo | .08 | .35 | 1 | Low glow keeps the chrome crisp and high-contrast; almost no trail so the letters stay sharp when they pump |
| 21 | Visionary | .15 | .6 | 1 | A little trail softens the glitch cuts; medium glow makes the neon seams bloom without washing out the black |
| 22 | Trip Room | .12 | .7 | 1 | A touch of trail smooths the rolling rug; strong glow sells the blacklight and the lava lamp without washing out the walls |
| 23 | Aztec Eye | .08 | .45 | 1 | Crisp black outlines are the look, so very little trail; moderate glow lifts the neon without blurring the lines |
| 24 | Volcano | .15 | .6 | 1 | A little trail smooths the flying lava bombs; medium glow makes the lava and crater bloom without hazing the night sky |
| 25 | Hologram | 0 | .55 | 1 | The dancer carries its own motion trails; the feedback trail would only drag streaks from the bright portal toward the centre |
| 26 | Kaleidoscope | .06 | .42 | 1 | Cut glass should stay crisp, so almost no trail; low glow keeps the bright gems from washing out |
| 27 | Liquid Metal | .06 | .45 | 1 | Chrome needs sharp reflections, so almost no trail; medium-low glow for the highlights |
| 28 | Deep Sea | .22 | .55 | 1 | A little trail suits the drifting tentacles; more glow would hide the ribs and organs |
| 29 | Black Hole | .12 | .6 | 1 | Fine streaks in the disc need a short trail; the glow suits the hot inner edge |
| 30 | Jungle | .04 | .34 | 1 | Almost no trail keeps the leaves sharp; low glow, or the mist turns milky |
| 31 | Fibonacci | .06 | .5 | 1 | A short trail keeps the inlay and petal edges crisp |
| 32 | Sacred Geometry | .12 | .55 | 1 | Low trails keep the thin gold lines sharp; a little glow for the crystal's heart |
| 33 | Crystal Temple | .08 | .45 | 1 | Short trails keep the glitter as points; the glow is for the sun |
| 34 | DMT Waiting Room | .06 | .35 | 1 | Hardly any trail, so the stripes stay razor sharp; a little glow for the neon |
| 35 | Tie-Dye | .15 | .25 | 1 | A short trail softens the dye; little glow, so the colours stay deep |

## The Jungle scene's pictures (`jungle.js`)
About 2 MB, so they sit in their own file, loaded when the scene is first shown (on a computer also in the background after 9 seconds).
It is a script holding data URIs, not image files, so it also works when the page is opened from disk. **Always ship it with `index.html`**,
in the Claude artifact too. If it is missing, Jungle shows mist and a message, and auto rotation skips it.
- `c`: the photo (2688x1512). `p`: what is behind the near plants (top half), then behind the two big trunks as well (bottom half).
- `d`: grey 1344x3780. Two full-size cut-outs (near plants, trunks), then half-size pairs: near and trunk closeness, background closeness
  and water, glow and leaves, normal x and y, daylight and original closeness, where `p` replaces `c` (near, trunks). Closeness is 5/z.
Camera moves (`JSHOT`) have to stay small: only a little was painted in behind each plant.

## Embedded images (Logo scene and like/subscribe pop-ups)
Apart from Jungle (below), the app stays one file, so these two images are embedded as data URIs in `index.html`
(a separate file would not load as a WebGL texture when the page is opened from disk).
- `LOGO_PNG`: the Logo scene's letters, cut out of the supplied picture. RGB channels are
  data, not colour: R = chrome shading, G = letter mask, B = bevel depth.
- `CTA_WEBP`: the three pop-up graphics side by side (448 px tiles with transparency), in the
  order Hit That Sub, Double Tap, Sub Life. To change one, cut it out of its black
  background, keep the same tile order and size, and re-encode the strip as WebP
  (about 165 KB). The pop-up timing and placement live in `ctaVals()` and the frame loop.

## Undoing the 4.38 scene upgrades

Version 4.38 rebuilt 12 scenes and moved the Volcano camera back, each scene in its own commits.

- One scene: `git log --oneline` shows the commits starting with its name (`Storm: ...`; Stage and Rainbow Highway have more than one). `git revert` them, newest first, which brings the old one back and leaves the rest. Then put its row in this file and in `README.md` back too.
- Everything: the branch `backup-2026-12-23-v4.37` is an exact copy of 4.37. Don't change that branch.
