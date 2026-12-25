# Testing Green Screen Trip on a Mac with OBS

Nothing here goes live. OBS only sends to YouTube when you click **Start Streaming**, so as long as you don't press it, everything stays on your Mac.

## 1. Open it in Chrome
- Go to **https://lowriskbtc.github.io/green-screen-trip/**
- If that link doesn't load yet, click **Code → Download ZIP** on this repo, unzip it, and open `index.html` in Chrome.
- Use Chrome, not Safari.

## 2. Check that the visuals move
- Click **Demo beat**. You should hear a beat and see the visuals pulse with it.
- Try scenes **1–9**, **0**, **-**, **=**, **R**, **W**, **Y**, **A**, **L**, **I**, **T**, **S**, **N**, **G**, **P**, **E**, **X**, **D**, **K**, **Q**, **J**, **Z**, **.**, **,**, **;**, **[**, **]** and **/** (Tie-Dye is the slash, DMT Waiting Room is the right square bracket, Crystal Temple is the left one, Sacred Geometry is the semicolon, Fibonacci is the comma, Jungle is the full stop, Fractal is 5, Coral is 6, Portal is 7, Circuit is 8, Torus is 9, Galaxy is 0, Rainbow Highway is -, Stealie is =, Rain is R, Warp is W, Hyperbolic is Y, Alive is A, Oil is L, Fire is I, Storm is T, Stage is S, Logo is N, Visionary is G, Trip Room is P, Aztec Eye is E, Volcano is X, Hologram is D, Kaleidoscope is K, Liquid Metal is Q, Deep Sea is J, Black Hole is Z), press **M** to change the mirror (this turns off **Auto: best mirror for each scene**; tick it again to go back), press **C** to change the colours, and press **O** to switch between Full picture, Green screen and Blue screen.
- **Tie-Dye:** press **/** and watch for a minute with a fast song: the colours should pour outwards and speed up on kicks without flashing, and a new pattern in new colours should soak in from the middle every 16 beats (or after 9 seconds in a passage with no beat).
- **DMT Waiting Room:** press **]** and watch at least three rooms go by: the doors should open before you reach them, the next room should already show in its own colours, and nothing should jump as you pass through. The sign must read WAITING ROOM the right way round (Mirror Off).
- **Crystal Temple:** press **[** and watch for a minute: the walk should be smooth with no jumps, the sun should stay ahead, and the floor should sparkle more on hi-hats.
- **Sacred Geometry:** press **;** and watch for at least 64 beats (about 30 seconds): all four drawings should take turns, each opening from the middle, and the crystal should change shape smoothly.
- **Fibonacci:** press **,** and watch for at least 32 beats: the zoom should never jump or restart, and the staircase and the flower should take turns, each growing out of the middle of the other.
- **Jungle:** press **.** The first time, dark mist shows for a moment while its pictures load (about 2 MB). Leaves, trunks and stones should slide past each other cleanly as the camera moves.
- **Hologram rituals:** on Hologram (D), a **Hologram: what he does** row appears under the scenes. Try LBRP, LIRP, Star Ruby and Middle Pillar (each takes 128 beats, about a minute). With **Dance + rituals** the first one starts within about 40 beats, and auto rotation waits for it to finish.
- Press **U** a few times (wait about 8 seconds between presses): Hit That Sub and Sub Life should pop in at the bottom left, Double Tap at the bottom right, each on a beat. Switch the Canvas to **9:16** and press **U** again: Double Tap should sit on the right side about halfway down (by YouTube's Like button on a phone) and the subscribe ones at the lower left. In Green screen output the pop-up should show over the green, with no see-through holes in the Sub Life letters.
- Click **Demo beat** again to stop it.

## 3. Connect your audio interface
- Click **Live input**, and when Chrome asks, click **Allow**.
- If nothing happens, open **System Settings → Privacy & Security → Microphone**, turn on **Google Chrome**, then quit and reopen Chrome.
- Pick your interface from the drop-down that appears, then play something. The **Bass / Mids / Highs** bars should move.
- If the visuals barely react, raise **Sensitivity**. If they go wild, lower it.
- **Beat sync** is Off (kick detect) by default, which is how it has always worked. If the beats drop out in half-time or swung songs, try **Auto BPM lock** (it shows the BPM once it locks, after a few seconds of music), or **Tap tempo**: tap **B** 4 times on the beat, starting on the "1". If the flashes feel early or late, nudge **Beat offset**.
- Your interface stays usable in OBS at the same time, because macOS lets both apps share it.

## 4. Add it to OBS
- Leave the Chrome window large but not fullscreen. On a Mac, fullscreen moves it to its own Space, which is harder to capture.
- Press **H** to hide the control panel. Press **H** again to bring it back.
- In OBS, add a source with **+ → macOS Screen Capture**, set **Method** to **Window Capture**, and pick the Chrome window.
  - If the Chrome window doesn't show up in the list, open **System Settings → Privacy & Security → Screen & System Audio Recording**, turn on **OBS**, then restart OBS.
- Crop off Chrome's tabs and address bar: hold **Option** and drag the top edge of the source down in the OBS preview. Then right-click the source and choose **Transform → Fit to screen**.

## 5. Key out the green
- In the visualizer, choose **Output → Green screen**, then pick a shape: **Frame** puts the visuals around the edges and **Halo** puts a ring around you.
- In OBS, put this source **above** your camera, then right-click it → **Filters → + → Chroma Key**, with **Key Color Type** set to **Green**. The green should disappear and leave only the visuals over your camera.
- If your own green screen is also green, you can use **Blue screen** in the visualizer instead and key **Blue** on this source.
- Or put the visuals **behind** you instead: see section 5a.

## 5a. Visuals behind you (with a real green screen)

If there's a green screen behind you, the visuals can replace it. You, your keyboard and anything else that isn't green stay in front.

### Setup
1. In the visualizer, set **Output** to **Full picture**. The visuals fill the window with no green of their own.
2. In OBS, order the sources so the camera is on top of the visualizer:
   ```
   Camera        ← top
   Visualizer    ← bottom (the Chrome window capture)
   ```
3. Put the **Chroma Key** filter on the **camera**, not on the visualizer: right-click the camera → **Filters** → **+** → **Chroma Key**, with **Key Color Type** set to **Green**.
4. In the filter, raise **Similarity** until all the green is gone, then raise **Smoothness** a little to soften your edges. Stop as soon as your hair or shoulders start to go see-through.

### Getting a clean key
- **Light the green screen evenly.** Shadows and creases on it are the main reason keys look patchy. A light or two aimed at the screen itself (not at you) helps a lot.
- **Keep some distance from the screen.** A metre or more stops green light bouncing onto your shoulders and hair. If you still see green fringes, raise **Key Color Spill Reduction** in the filter.
- **No green on you or your gear.** A green shirt, green lights on the keyboard, or green stickers will turn see-through and the visuals will show through them.
- **Shiny things reflect green.** Glossy keyboard surfaces, glasses and metal can pick up the screen's colour. If spots flicker through, raise **Similarity** a little, or tilt the reflective thing slightly.
- **Check from your playing position.** Sit or stand exactly as you will on stream, play for a minute, and watch the preview. Arms and hands moving over the keyboard are where problems show up.

### Make yourself stand out
- Busy visuals right behind someone can be hard to watch. For a backdrop, lower **Glow** and **Trails** a bit, or pick a calmer scene like **Melt** or **Portal**.
- Colours that contrast with your clothes and skin separate you best. Try a few with **C**.
- Turn **Mirror** off if the symmetry pattern lines up oddly with your body.

### Visuals in front and behind
- Open the visualizer in a **second Chrome window**, set to **Green screen** mode with **Frame** or **Halo**.
- Add that window to OBS **above** the camera, with its own **Chroma Key** filter (green).
- Keep the first window in **Full picture** below the camera, so the visuals surround you as well as sitting behind you.
- Two windows is twice the work for the Mac, so leave auto resolution on in both, and use a light scene (Mandala, Spiral or Portal) for one of them.

## 5b. Vertical video (Shorts, TikTok, Reels)
- In the visualizer, set **Canvas** to **9:16** (or press **V**). The visuals become a tall strip in the middle of the window.
- In OBS, open **Settings → Video** and set both **Base (Canvas) Resolution** and **Output (Scaled) Resolution** to **1080x1920**.
- Crop the Chrome capture to the tall strip (hold **Option** and drag the edges), then right-click it and choose **Transform → Fit to screen**.
- Set **Settings → Video** back to **1920x1080** before a normal landscape stream.

## 6. Test privately before going live

### Practice in OBS (nothing leaves your Mac)
- Don't click **Start Streaming** while you're testing. Everything you see in the OBS preview is local.
- Click **Start Recording** and play a song or your instrument for a few minutes, the way you would on stream. Then click **Stop Recording** and watch the file (**File → Show Recordings**). This is exactly what viewers would see and hear.
- While watching it back, check:
  - the green is fully gone, with no green edges around the visuals or around you
  - the visuals hit on the beat and don't lag behind the sound
  - OBS reported no dropped frames (bottom right of the OBS window)
- If something's off, adjust it and record again. Repeat until you're happy with it.

### Fixes
- **Green edges:** in the Chroma Key filter, raise **Similarity** a little, then **Smoothness**.
- **Choppy, or the Mac runs hot:** leave **Lower resolution automatically if it stutters** on, or lower the **Resolution** slider yourself. The line under it shows the current render size.
- **Want it sharper:** turn auto off and set **Resolution** to 100%, then check OBS for dropped frames. Fractal, Coral and Circuit are the heaviest scenes, so test each on its own.
- **Too smeary or too bright:** lower **Trails** or **Glow**.
- **Scene changes feel too slow or too fast:** adjust **Transition** (0 is an instant cut). Both scenes render during a transition, so a heavy-to-heavy change (Fractal ↔ Coral ↔ Circuit) is the moment most likely to stutter.
- **Visuals late compared to the sound:** add a **Render Delay** filter to the camera source and nudge it until they line up.

### Optional: a full dry run on YouTube that nobody sees
- In **YouTube Studio → Create → Go live**, set up a stream with visibility **Private** and connect OBS to it.
- Click **Start Streaming** and watch it from YouTube Studio. This checks the bitrate and how YouTube's compression treats the visuals. Psychedelic patterns are hard to compress, so if it looks blocky, raise the bitrate in **OBS → Settings → Output**.
- Only switch the visibility to **Public** when you're happy with how it looks.

## Keys
| Key | Action |
| --- | --- |
| 1–9, 0, -, =, R, W, Y, A, L, I, T, S, N, G, P, E, X, D, K, Q, J, Z, ., ,, ;, [, ], / | Switch scene (/ Tie-Dye, ] DMT Waiting Room, [ Crystal Temple, ; Sacred Geometry, , (comma) Fibonacci, . Jungle, 0 Galaxy, - Rainbow Highway, = Stealie, R Rain, W Warp, Y Hyperbolic, A Alive, L Oil, I Fire, T Storm, S Stage, N Logo, G Visionary, P Trip Room, E Aztec Eye, X Volcano, D Hologram, K Kaleidoscope, Q Liquid Metal, J Deep Sea, Z Black Hole) |
| V | Canvas: fill, 16:9, 9:16 |
| M | Mirror: off, mirror, quad (turns Auto off) |
| C | Next colour set |
| O | Next output mode |
| B | Tap tempo (4 taps on the beat; switches Beat sync to Tap tempo) |
| U | Show the next like/subscribe pop-up now |
| H | Hide or show the controls |
| F | Fullscreen |
| Space | Play or pause a song file |

These steps were written for macOS Ventura or later and OBS 30. On older versions some menu names may differ slightly.
