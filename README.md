# clauderepositoryforkutns

3D marketing videos for **HBZ Constructions**, made from scratch in Blender.

![HBZ Constructions logo](assets/branding/hbz-logo.jpg)

Every building, logo animation and scene is modeled here. Generic props (trees, people, cars, furniture) and textures come from free asset libraries. Brand colors, fonts and video rules are in the [brand guide](assets/branding/README.md).

## Videos

| # | Project | Status |
|---|---------|--------|
| 01 | [HBZ logo intro and end screen](projects/01-logo-intro/README.md) | Not started: needs the vector logo |
| 02 | [First building: exterior aerial orbit](projects/02-building-exterior/README.md) | Not started |

To start a new video, copy [`projects/_template`](projects/_template/README.md) to `projects/NN-short-name/` and fill in its brief.

## Requirements

- **Blender**: version _fill in, e.g. 4.x_. Open the scenes in this version or newer to avoid compatibility problems.
- **Git LFS**: required to download the scene files, models and textures. Without it you get small pointer files instead of the real files.

## Getting started

```bash
git lfs install
git clone https://github.com/kutns/clauderepositoryforkutns.git
cd clauderepositoryforkutns
```

If you cloned before installing Git LFS, run `git lfs pull` to download the real files.

Then open a project's scene in Blender, for example `projects/02-building-exterior/scenes/main.blend`.

## Project structure

```
.
├── assets/                 # shared by all videos
│   ├── branding/           # HBZ logo and brand guide
│   ├── models/             # reusable 3D models and props
│   ├── textures/           # materials: concrete, brick, glass, wood…
│   ├── hdri/               # sky and environment lighting
│   └── audio/              # music and sound effects
├── projects/               # one folder per video
│   ├── _template/          # copy this to start a new video
│   ├── 01-logo-intro/
│   └── 02-building-exterior/
│       ├── references/     # photos, floor plans, measurements
│       ├── scenes/         # Blender files
│       └── renders/        # render output (not tracked by Git)
├── scripts/                # Blender Python scripts
└── docs/                   # general notes and storyboards
```

## Rendering

From Blender: set the output folder to `//../renders/` in **Output Properties**, then use **Render → Render Animation**. This saves the frames in the project's `renders/` folder.

From the command line (no Blender window):

```bash
blender -b projects/02-building-exterior/scenes/main.blend -o //../renders/frame_#### -a
```

- `-b` runs Blender in the background.
- `-o` sets the output path. `//` means "relative to the .blend file" and `####` is replaced by the frame number.
- `-a` renders the whole animation.

### Render settings

| Setting     | Value        |
|-------------|--------------|
| Engine      | _Cycles / EEVEE_ |
| Resolution  | _1920 × 1080_ |
| Frame rate  | _24 fps_     |
| Output      | _PNG frames, then encoded to MP4_ |

Rendering to an image sequence (PNG or EXR) instead of straight to video means a crash only loses one frame, not the whole render.

## Working with Git and Blender

- **Large files go through Git LFS automatically.** `.gitattributes` lists which file types (`.blend`, models, textures, audio, video) are stored in LFS.
- **Don't commit renders.** Every project's `renders/` folder is ignored. Share finished videos through [GitHub Releases](https://github.com/kutns/clauderepositoryforkutns/releases) or a video site instead.
- **Blender backups are ignored.** `.blend1` and `.blend2` files stay on your computer only.
- **Use relative paths.** In Blender, turn on **File → External Data → Make Paths Relative** so textures still load on another computer.
- **Link, don't copy.** Use **File → Link** to bring models from `assets/` into scenes, so each asset is stored once.
- **Avoid two people editing the same .blend file.** Blender files can't be merged. When working with others, lock a file before editing it with `git lfs lock projects/02-building-exterior/scenes/main.blend` and unlock it with `git lfs unlock projects/02-building-exterior/scenes/main.blend` when done.
- **Commit at milestones,** for example "Finish character model" or "Lighting pass for shot 3".

### Storage limits

The free GitHub plan includes about 1 GB of Git LFS storage and 1 GB of downloads per month. Every saved version of a large file counts toward this, so commit big scene files at milestones rather than after every small change. Check usage under **GitHub Settings → Billing**.

## Credits

List any third-party models, textures, HDRIs or music here with their author and license.

| Asset | Author | License | Source |
|-------|--------|---------|--------|
| _example.hdr_ | _name_ | _CC0_ | _link_ |

## License

The project files are licensed under the MIT License. See [LICENSE](LICENSE). Third-party assets keep their own licenses, listed under [Credits](#credits).
