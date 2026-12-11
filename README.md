# clauderepositoryforkutns

A Blender project for making 3D videos.

> **Status:** just getting started. Replace this line with a short description of the video: what it shows, its length and who it's for.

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

Then open the main scene in Blender, for example `scenes/main.blend`.

## Project structure

```
.
├── assets/
│   ├── models/     # 3D models (.blend, .fbx, .obj, .glb)
│   ├── textures/   # image textures and materials
│   ├── hdri/       # environment lighting (.hdr, .exr)
│   └── audio/      # music and sound effects
├── scenes/         # main Blender scene files
├── scripts/        # Blender Python scripts
├── renders/        # render output (not tracked by Git)
└── docs/           # storyboards, notes and references
```

## Rendering

From Blender: set the output folder to `//../renders/` in **Output Properties**, then use **Render → Render Animation**.

From the command line (no Blender window):

```bash
blender -b scenes/main.blend -o //../renders/frame_#### -a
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
- **Don't commit renders.** The `renders/` folder is ignored. Share finished videos through [GitHub Releases](https://github.com/kutns/clauderepositoryforkutns/releases) or a video site instead.
- **Blender backups are ignored.** `.blend1` and `.blend2` files stay on your computer only.
- **Use relative paths.** In Blender, turn on **File → External Data → Make Paths Relative** so textures still load on another computer.
- **Link, don't copy.** Use **File → Link** to bring models from `assets/` into scenes, so each asset is stored once.
- **Avoid two people editing the same .blend file.** Blender files can't be merged. When working with others, lock a file before editing it with `git lfs lock scenes/main.blend` and unlock it with `git lfs unlock scenes/main.blend` when done.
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
