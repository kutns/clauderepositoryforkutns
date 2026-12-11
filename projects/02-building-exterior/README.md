# 02 – First building: exterior aerial orbit

The first marketing video: one HBZ building, modeled from scratch, shown in a slow aerial orbit at golden hour.

## Brief

- **Goal:** show HBZ's quality of work; a first clip for the website and social media
- **Building:** _fill in: which project, its address or name_
- **Length:** 20–30 seconds
- **Formats:** 16:9, 9:16 and 1:1
- **Style:** golden-hour light, slow camera, see [the brand guide](../../assets/branding/README.md)

## Shots

| # | Shot | Length | Notes |
|---|------|--------|-------|
| 1 | HBZ logo intro | 3 s | From `01-logo-intro` |
| 2 | Wide aerial approach | 6 s | Camera descends slowly toward the building |
| 3 | Orbit around the building | 10–12 s | Half circle, steady speed |
| 4 | Close-up of entrance or facade detail | 4 s | Shows material quality |
| 5 | End screen | 4 s | From `01-logo-intro` |

## Steps in Blender

1. Put photos, floor plans and measurements in `references/`.
2. Set **Scene Properties → Units** to Metric, meters.
3. Add the floor plan as a reference image and trace the walls.
4. Model walls, openings, slabs, roof and facade details. Use the **Array** modifier for repeating windows and railings.
5. Add materials (concrete, glass, metal, wood) from `assets/textures/`.
6. Add surroundings: ground, road, trees, cars and people from asset libraries.
7. Light with a golden-hour HDRI from `assets/hdri/`, plus a Sun light.
8. Animate the camera along a circle path (**Add → Curve → Circle**, then a **Follow Path** constraint on the camera).
9. Render with Cycles to PNG frames, then edit with the logo intro, music and end screen.

## Checklist

- [ ] References collected
- [ ] Building modeled at real size
- [ ] Materials done
- [ ] Surroundings added
- [ ] Lighting done
- [ ] Camera animated
- [ ] Rendered and edited in every format needed
