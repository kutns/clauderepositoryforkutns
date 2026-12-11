# 01 – HBZ logo intro and end screen

Reusable opening and closing for every HBZ video, at 9:16, 1080 × 1920 and 30 fps to match the other HBZ Reels and Shorts.

**Status:** done. Final videos are in `D:\HBZ Constructions\Video Creation - Claude\Final Output\`:

| File | Length | What happens |
|------|--------|--------------|
| `HBZ Logo Intro (9x16).mp4` | 3.5 s | Gold outlines draw the two buildings, the logo disc settles in with a slight 3D tilt, the lettering is revealed and a gold glint sweeps across "HBZ" |
| `HBZ End Screen (9x16).mp4` | 6 s | House photo rises in, then logo, "Talk to HBZ.", the four services, the phone number and "Calicut, Kerala" animate in, with a final gold glint |

Both have a silent audio track so they drop straight into an editor. Add music or a voiceover there.

The end screen is based on the earlier End Card, **without "Hidden, but essential."**

## How it's made

There's no Blender: the laptop's graphics are too weak for practical rendering. The animations are a web page rendered frame by frame:

- `scenes/index.html`: both scenes as HTML and CSS animations (`?scene=intro` or `?scene=end`)
- `scenes/render.mjs`: opens the page in headless Edge, steps through it frame by frame and saves PNGs
- `scenes/assets/`: the logo disc and letter mask cut from `Logo.jpeg`, and the house photo from the earlier End Card

## Changing and re-rendering

Edit the text, phone number or timing in `scenes/index.html`, then run these from `projects/01-logo-intro/scenes`:

```bash
node render.mjs --scene intro --duration 3.5 --out ../renders/intro
node render.mjs --scene end   --duration 6   --out ../renders/end
```

Check a single frame first with `--still <seconds>`, e.g. `node render.mjs --scene end --still 5.9 --out ../renders/check.png`.

Turn the frames into MP4 with ffmpeg:

```bash
ffmpeg -framerate 30 -i ../renders/end/f_%04d.png -f lavfi -i anullsrc=r=48000:cl=stereo \
  -c:v libx264 -preset slow -crf 16 -pix_fmt yuv420p -c:a aac -b:a 128k -shortest \
  -movflags +faststart ../renders/hbz-end.mp4
```

Needs Node 22 or newer, Edge or Chrome, ffmpeg, and an internet connection for the Google Fonts (Crimson Pro, Inter).

## Still to do

- [ ] 16:9 and 1:1 versions, if needed for YouTube or LinkedIn
- [ ] Add a website or social media handle to the end screen if HBZ has one
