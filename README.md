# Green Screen Trip

A psychedelic visualizer for live music streams that reacts to sound. It's a single HTML file with no build step and no dependencies apart from Google Fonts.

## Scenes and looks
- **Twenty-five scenes:** Volcano (a 3D volcano at night: lava runs down its gullies in pulses and lights the rock, the crater is a churning lava pool, an old lava plain glows through its cracks, and a billowing smoke plume rises lit orange from below; lava bombs fly out in 3D with a fresh burst on every kick, small lightning bolts crackle in the plume on every 4th kick, embers rise with the highs and heat shimmer wobbles the air over the crater), Aztec Eye (a hallucinogenic Aztec sun-stone mandala in a bold-outline visionary style: rings of stepped pyramids, step-fret spirals, jade discs, sun rays, feathers and eyes flow outward forever, each ring turning the other way, around a sun mask with a feather crown and a third eye that glows with the highs and opens wide on the kick; eyes look around together, some blink on the beat, and everything breathes with the bass), Trip Room (a blacklight bedroom that's alive: poured-paint marble walls creep and breathe, French doors look out on a swirling nebula and a ringed planet whose stars twinkle with the highs, a lava lamp's wax rises and swells on the kick, and a 3D shag rug where every colour stripe is its own roll: a wave runs along each roll out of step with the other colours, taller with the bass, each kick pops the next colour up, the colours turn a step on every kick and a ring of colour rolls out from the lamp; low UV tubes along the walls make the rug glow neon), Visionary (an endless alien temple of nested spheres with an iridescent, bismuth-like sheen in the style of psychedelic live-show visuals: the bass makes it breathe, neon veins in the seams light up with the kick and highs, and a few strips glitch sideways on every 2nd beat), Logo (the Austin Litz chrome logo standing in a dark studio on a glossy floor: it pumps toward you on the kick, a light sweep runs across the chrome every 4 beats, a star glint flares on a letter tip every 2nd beat, light rays fan out behind it with the bass, and coloured studio lights that change every 8 beats are reflected in the metal), Stage (a big concert seen from the crowd: dense sheets and fans of laser beams cut through the haze from the stage and the truss and snap to a new angle every second beat, with the left and right rigs mirroring each other, moving-head spotlights swing overhead, a row of warm blinders lights the stage, and a packed crowd with hands in the air sways on the beat in silhouette; the laser look changes every 8 beats, and on the big beats, at most once every 1.8 seconds, flame jets shoot up from the stage), Storm (a dark, glowing thunderstorm at night: a churning ceiling of billowing clouds with drooping pouches underneath, glowing softly from below; on the beat, at most once every 1.6 seconds, a branching lightning bolt strikes the hills in one smooth flash that lights the clouds from inside; the highs make sheet lightning glow slowly deep in the clouds, the mids churn the clouds, and the rain and wet hills catch every flash), Fire (a real fire simulation: a wall of flames rises from the bottom, licking and curling as the heat rises and cools; each flame's height follows its part of the music, with the bass in the middle and the highs at the edges, every beat sends a fireball rolling up, the highs throw off embers, and hot air shimmers above the flames), Oil (a 1960s liquid light show built on a real fluid simulation: glossy drops of coloured oil land in dark water on every beat, push the older oil aside, and get stirred into curling, stretching, merging blobs with crisp edges, lens-like highlights and a thin rainbow sheen; every beat gives the water a stir, the mids keep it turning, the highs add small drips, and crowded oil breaks open into water bubbles so the screen never floods), Warp (the classic MilkDrop look: the song's live waveform drawn as a neon line over smoky feedback trails that zoom, swirl and change colour with the music; the shape changes every 8 beats and the motion every 16), Hyperbolic (an infinite Escher-style disk of tiles shrinking toward the rim, sliding through itself; beats send light pulses outward and the tile pattern changes every 32 beats), Alive (a living reaction-diffusion simulation that grows cells, coral, mazes and worms; every beat plants a new seed and the pattern type drifts as the song goes on), Rain (a rainy neon night: rain streaks over dark water that reflects glowing neon lights, with drops rippling the surface; more drops land as the music gets busier, the lights pulse with the bass, mids and highs, and every beat drops a big splash ring), Stealie (a neon lightning-bolt skull in a circle, filled with flowing red and blue lava, in front of a fiery explosion that bursts outward on every beat; the bolt flashes white-hot and the eyes glow with the highs), Rainbow Highway (a glowing seven-lane rainbow road winding through space toward a glowing planet, with lane pulses on the bass and sparkles on the highs), Galaxy (a flight through space past a spiral galaxy and a flaring sun: warp-speed stars stream past faster on the bass, nebula clouds drift by, and the camera glides, tilts and zooms around the orbiting planets and star systems that light up on the beat), Torus (bundles of thin multicolour strands swirling around a dark vortex on black, with an oil-slick sheen), Circuit (a glowing 3D microchip city seen from above; every component's height follows a frequency band, so the board moves like a 3D equalizer), Portal (nested, wavy star-shaped layers with a ribbed texture and rainbow edges, endlessly zooming into a bright core), Fractal (a raymarched 3D tunnel of neon-edged fractal blocks you fly through), Coral (a round, organic 3D fractal of iridescent bubbles), Mandala (a kaleidoscope with a spectrum ring), Tunnel, Spiral and Melt.
- **Like & subscribe pop-ups (on by default):** the channel's three call-to-action graphics (Hit That Sub, Double Tap, Sub Life) pop in over any scene on a beat, pulse with the bass for about 8 seconds, then shrink away. The first shows 2 minutes in, then one every 10 minutes (5, 10, 15 or 20 in the settings), taking turns Hit That Sub, Double Tap, Sub Life, Double Tap. Subscribe graphics sit bottom left, under which YouTube shows the Subscribe button on desktop; Double Tap sits bottom right, above the Like button. With the 9:16 canvas they move to the phone layout: Double Tap just left of the Like button on the right edge, the subscribe ones above the channel name at the bottom left. They also show in Green screen and Blue screen output (the key colour is taken out of the art). **Pop-up size** makes them bigger or smaller. Press **U** or **Show one now** to show the next one right away.
- **Effects on every scene:** Mirror (off, left-right, or four-way; the **Auto** tick box, on by default, picks the best one for each scene), Trails (light streaks that linger), and Glow (bloom plus a colour-fringe split that kicks on the beat).
- **Smooth transitions:** changing scene or mirror dissolves into the new look through flowing shapes with a soft glowing edge, and colour sets fade into each other. **Transition** sets the length (0 = hard cut, default 1.5 s).
- **Five colour sets.**
- **Auto effects:** each scene has tuned trails, glow and speed (tick **Auto: best trails, glow and speed**, on by default). Move one of those sliders and it remembers your own setting for that scene; the others keep theirs. Ticking Auto again goes back to the tuned values without deleting your settings.
- **Reacts to the music:** the bass drives the pulsing and zoom, the mids drive the warping and the highs make it shimmer. Each beat shifts the colours, and it can switch to the next scene every 8, 16, 32, 64 or 128 beats. You choose which scenes are in the rotation, and the colours can switch on their own beat count too.
- **Beat sync (optional, off by default):** under the sound controls. **Off (kick detect)** is the normal behaviour: a beat fires whenever the kick hits. **Auto BPM lock** finds the song's tempo and locks to its beat grid, so beats keep coming through half-time sections, swing, syncopation and breakdowns, and every 4th beat lands on the "1"; it shows the BPM once locked. **Tap tempo** (or press **B**) takes 4 taps on the beat, the first tap being the "1", then follows the music. Both fire slightly early so the flash peaks right when the beat is heard; the **Beat offset** slider fine-tunes this by ear (+ makes the visuals earlier).
- **Fast loading:** each scene is its own small graphics program, holding only the code that scene uses. The scene on screen is built first and the rest are built quietly in the background, so the page opens in about a second however many scenes there are; if one scene can't be built on a weak phone it shows Mandala instead and every other scene keeps working.

## Output modes
- **Green screen / Blue screen:** the visuals are drawn over pure `#00ff00` or `#0000ff` so you can key that colour out in OBS. Green (or blue) is removed from the visuals' own colours so the keyer won't cut holes in them. Pick where the visuals go: **Frame** (around the edges), **Halo** (a ring around you in the centre) or **Cutout** (a pattern across the screen).
- **Full picture:** the visuals fill the screen, for use as a background behind a keyed camera.
- **Canvas:** Fill window, 16:9, or 9:16 vertical for Shorts, TikTok and Reels. Outside the canvas the page shows the key colour (or black), so the bars key out too.

## Sound sources
- **Live input:** a microphone or audio interface, chosen from a device list.
- **Tab audio:** sound from another browser tab.
- **Song file:** pick one or drag it in.
- **Demo beat:** a built-in beat at 124 bpm.

## Going live

For a step-by-step Mac and OBS walkthrough, including how to test privately before going live, see [TESTING.md](TESTING.md).
1. Open `index.html` in Chrome. Live input and tab audio need the file opened directly, not embedded in another page.
2. Press **Live input** and pick your audio interface.
3. Choose a scene and an output mode, then press **F** for fullscreen. The controls fade out while sound is coming in; move the mouse to bring them back.
4. In OBS, add a **Window Capture** of the Chrome window.
   - Green screen or Blue screen mode: put it above your camera and add a **Chroma Key** filter set to that colour.
   - Full picture mode: put it below your camera instead.

## On a phone or tablet
Open **https://lowriskbtc.github.io/green-screen-trip/** in Safari (iPhone/iPad) or Chrome (Android).

- **Install it as an app** for true fullscreen with no browser bars:
  - iPhone/iPad: **Share → Add to Home Screen**
  - Android: **⋮ menu → Add to Home screen** (or **Install app**)
- **Tap the screen** to hide or show the controls.
- **Sound:** Demo beat, Song file (picks from Files), or **Phone mic**. Tab audio isn't available on phones.
- **Phone mic** listens to whatever is playing in the room (speakers, a live band, a party) and uses it for the beat:
  1. Tap **Phone mic** and allow the microphone when asked.
  2. **Auto level** (on by default on phones) adapts to how loud the room is, so it reacts whether the music is quiet or loud. Turn it off and use **Sensitivity** if you'd rather set it by hand.
  3. Point the bottom of the phone (where the mic is) toward the speakers. The Bass/Mids/Highs bars show what it hears.
  4. If you refused the mic by mistake: iPhone, tap **aA** in the address bar, then **Website Settings → Microphone → Allow**; Android, tap the icon left of the address, then **Permissions → Microphone**.
  The mic only works from the github.io link, not inside the Claude preview.
- **Bluetooth headphones:** use **Song file** or **Demo beat**, not Phone mic. While a page listens through a Bluetooth headset's mic, the headset switches to phone-call mode: music in it sounds low quality and the bass is cut, and the headset mic can't hear music playing in your ears anyway. If it happens, the page says so and offers **Play a song file instead** (turns the mic off, so the headset goes back to full quality) or the phone's own mic; meanwhile the beat is read from the low mids so the visuals still pulse. Music from another app such as Spotify can't be read on a phone except through the mic, so play it on a speaker for Phone mic, or on a computer use Spotify in a Chrome tab with **Tab audio**.
- The screen stays awake while sound is running.
- Phones start in **Full picture**, and auto resolution keeps the heavy scenes (Fractal, Coral, Circuit) smooth. Lighter scenes look sharpest on older phones.
- **iPhone:** if Demo beat or a song is silent, check the ring/silent switch.

## Keys
| Key | Action |
| --- | --- |
| 1–9, 0, -, =, R, W, Y, A, L, I, T, S, N, G, P | Switch scene (0 Galaxy, - Rainbow Highway, = Stealie, R Rain, W Warp, Y Hyperbolic, A Alive, L Oil, I Fire, T Storm, S Stage, N Logo, G Visionary, P Trip Room, E Aztec Eye, X Volcano) |
| V | Canvas: fill, 16:9, 9:16 |
| M | Mirror: off, mirror, quad (turns Auto off) |
| C | Next colour set |
| O | Next output mode |
| B | Tap tempo (4 taps on the beat; switches Beat sync to Tap tempo) |
| U | Show the next like/subscribe pop-up now |
| H | Hide or show the controls |
| F | Fullscreen |
| Space | Play or pause a song file |

If the visuals barely move, raise **Sensitivity**. It renders at your display's full sharpness, including Retina, and **Lower resolution automatically if it stutters** (on by default) backs off only as far as needed to stay smooth. The line under the slider shows the current render size. For the sharpest picture, turn auto off and set **Resolution** to 100%, but watch OBS for dropped frames. Fractal, Coral and Circuit are the heaviest scenes.
