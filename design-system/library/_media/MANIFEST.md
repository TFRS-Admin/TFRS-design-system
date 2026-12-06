# Picture slots in the library

Parts that load pictures from someone else's web address look empty without internet, and those pictures are not ours to ship. Each slot below says what picture is needed so one stock photo can stand in. Light/dark: only Hero Section needs a pair. Everything else works with one picture.

How a swap will work (not built yet, see the open point at the bottom): a small file `map.json` in this folder pairs each original web address with a local file, and the viewer build swaps them in. The parts' code never changes.

File names below are the names to save the photo as in this folder.

| Part | Slots | What the picture is | Shape and size | Light/dark | Search words |
|---|---|---|---|---|---|
| Frosted Folder Lookbook | 4 (`folder-look-1..4.jpg`) | Fashion lookbook sheets: person in slate shell jacket; seated in pale blue knit; black cargo trousers mid stride; long translucent teal raincoat | Portrait 3:4, at least 900x1200 | one | fashion editorial, studio, full length, neutral backdrop |
| Reading Morph Card | 5 (`reading-scene-1..5.jpg`) | Moody fantasy scenes: lone figure on wet shore before ember fog; lantern-bearer on a stone causeway over fog; small boat under a sunken arch; lanterns across ash to a ruined lighthouse; ember light in a sea cave | Portrait 3:4 (card ratio 0.75), at least 1200x1600 | dark, warm ember tones | misty cliff dusk, lantern, sea cave, fog |
| Arc Gallery | 8 (`arc-1..8.jpg`) | Colourful movement/night photography: violet blur, orange dancers, spinning dress, green dancer, beach blur, stage dancers, neon crowd, yellow walk | Landscape or square, at least 1200x900. Used as WebGL texture, so power-of-two is not required but keep under 400 KB each | one | long exposure, dance, night market, motion blur |
| Product Rail Gallery | 30 (`rail-<product>-front/back/side.png`) | 10 garments on transparent background, three views each: heavyweight tee (bone), graphic tee, oxford shirt (sky), knit cardigan (olive), hoodie (heather), crewneck (lilac), polo (forest), henley (brick), breton long sleeve, oversized tee (ochre) | Portrait, about 2:3, transparent PNG or WebP, at least 800x1200, cut out with soft edge. Shown `object-contain` | one | flat lay or ghost mannequin garment, white or cut-out |
| Pendulum Wipe Hero | 1 (`pendulum-charm.png`) | A charm that hangs from a ring: transparent, ring centred at the top | Exactly the ratio 240x292, transparent PNG, at least 480x584 | one | pendant, charm, keychain on transparent |
| Liquid Glass Sidebar | 4 (`glass-scene-contour/spotlight/notched/sidebar.jpg`) | Wide full-bleed backdrop photos that show through the glass: colourful, with detail and some light and dark areas so the glass edge is visible | Landscape 16:9, at least 2400x1350; the sidebar one is cropped around the centre-left | the part reads the page theme; one photo works for both but a darker one is safer | abstract gradient, mountain lake, city lights bokeh |
| Hero Section | 2 (`hero-app-light.png`, `hero-app-dark.png`) | A screenshot of an app dashboard, one in light theme and one in dark theme | 1248x765 (ratio 1.63), PNG | **pair needed**: light and dark | dashboard UI screenshot |
| Notched Project Card (my adapted preview) | 3 (`notched-1..3.jpg`) | Project photos: sheriff vehicle upfit, quote-portal screen, product catalogue | Landscape 4:3, at least 1000x750 | one | police SUV upfit, web app UI, product grid |
| Coverflow Carousel (my preview data) | up to 8 | Square album-style photos | Square, at least 640x640 (served at 640) | one | any varied photographs |

Not picture-dependent: all other parts draw their own graphics or use plain colour blocks.

## Rules for the stand-in photos

- Use only photos whose licence lets us ship them to clients: Unsplash, Pexels or Pixabay licences allow use inside a product, but not repackaging the photos as a stock set, and the image alone is not to be resold. Keep the photos out of the public repo; store them only in the private viewer build.
- Match shape and ratio first (the parts crop to them), then mood, then size.
- Name files exactly as in the table.

## Open point

I cannot download pictures from this session (the network blocks image sites), so no photos are saved yet and the swap step is not built. To finish: either upload a zip of chosen photos named as above, or I search and list candidate pages for you to pick from, and you save the files. Then I wire `map.json` and rebuild.

## Open-source parts that point at pictures in their own repo (added 2026-12-06)

Some Motion Primitives, Cult UI and Kokonut UI examples load pictures from their repo's `public/` folder (about 44 distinct picture paths, for example cutout-card, dither-image, feature-carousel, onboarding, shift-card, mac-screen). The pictures are in the private `dsg-library-sources` copies but are not bundled into the viewer, so those spots show empty. Same plan as the table above: map each slot to a licence-clean stock photo of the same shape. Parts affected: apple-pro-display-xdr, cutout-card, dither-image, expandable-screen, feature-carousel, feature-sticky-section, floating-panel, mac-screen, minimal-card, onboarding, popover, shift-card.
