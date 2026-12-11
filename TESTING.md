# Testing Green Screen Trip on a Mac with OBS

Nothing here goes live. OBS only sends to YouTube when you click **Start Streaming**, so as long as you don't press it, everything stays on your Mac.

## 1. Open it in Chrome
- Go to **https://lowriskbtc.github.io/green-screen-trip/**
- If that link doesn't load yet, click **Code → Download ZIP** on this repo, unzip it, and open `index.html` in Chrome.
- Use Chrome, not Safari.

## 2. Check that the visuals move
- Click **Demo beat**. You should hear a beat and see the visuals pulse with it.
- Try scenes **1–7** (Fractal is 5, Coral is 6, Portal is 7, Circuit is 8), press **M** to change the mirror, press **C** to change the colours, and press **O** to switch between Full picture, Green screen and Blue screen.
- Click **Demo beat** again to stop it.

## 3. Connect your audio interface
- Click **Live input**, and when Chrome asks, click **Allow**.
- If nothing happens, open **System Settings → Privacy & Security → Microphone**, turn on **Google Chrome**, then quit and reopen Chrome.
- Pick your interface from the drop-down that appears, then play something. The **Bass / Mids / Highs** bars should move.
- If the visuals barely react, raise **Sensitivity**. If they go wild, lower it.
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
- Or use **Full picture** mode instead, place the source **below** your camera, and key your real green screen out of the camera. The visuals then become your background.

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
- **Visuals late compared to the sound:** add a **Render Delay** filter to the camera source and nudge it until they line up.

### Optional: a full dry run on YouTube that nobody sees
- In **YouTube Studio → Create → Go live**, set up a stream with visibility **Private** and connect OBS to it.
- Click **Start Streaming** and watch it from YouTube Studio. This checks the bitrate and how YouTube's compression treats the visuals. Psychedelic patterns are hard to compress, so if it looks blocky, raise the bitrate in **OBS → Settings → Output**.
- Only switch the visibility to **Public** when you're happy with how it looks.

## Keys
| Key | Action |
| --- | --- |
| 1–8 | Switch scene |
| V | Canvas: fill, 16:9, 9:16 |
| M | Mirror: off, mirror, quad |
| C | Next colour set |
| O | Next output mode |
| H | Hide or show the controls |
| F | Fullscreen |
| Space | Play or pause a song file |

These steps were written for macOS Ventura or later and OBS 30. On older versions some menu names may differ slightly.
