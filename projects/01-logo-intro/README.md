# 01 – HBZ logo intro and end screen

A reusable logo animation for the start and end of every HBZ video.

## Brief

- **Goal:** a premium, recognizable opening for all HBZ videos
- **Length:** intro 3 s, end screen 4–5 s
- **Formats:** 16:9, 9:16 and 1:1, with a transparent-background version for overlays
- **Style:** see [the brand guide](../../assets/branding/README.md)

## Shots

| # | Shot | Length | Notes |
|---|------|--------|-------|
| 1 | Building outline draws in on warm white | 1.5 s | Thin gold lines trace the two building shapes |
| 2 | "HBZ" letters rise into place | 1 s | Black letters, soft shadow |
| 3 | Gold glint across the letters, "CONSTRUCTIONS" fades in | 0.5–1 s | Hold on the full logo |
| 4 | End screen | 4–5 s | Logo, website, phone number, "Build with HBZ" |

## Steps in Blender

1. Get the vector logo (`hbz-logo.svg`) and import it: **File → Import → Scalable Vector Graphics**.
2. Give the letters depth: select the curves and set **Extrude** in **Object Data Properties**.
3. Materials: matte black for the letters, metallic gold (Metallic 1.0, Roughness about 0.25) for the accent lines.
4. Make the outline draw in: set the outline curves' **Fill Mode** to None, give them a small **Bevel Depth**, then animate **Start & End Mapping → End** from 0 to 1.
5. Animate the letters' position and the light for the gold glint.
6. Render to PNG frames with a transparent background (**Render Properties → Film → Transparent**).

## Checklist

- [ ] Vector logo received from the designer
- [ ] Logo imported and extruded
- [ ] Outline draw-in animated
- [ ] Letters and gold glint animated
- [ ] End screen with contact details
- [ ] Rendered in 16:9, 9:16 and 1:1, plus a transparent version
