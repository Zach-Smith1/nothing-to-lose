# Art direction

Use matte, opaque gouache on rough paper, with readable silhouettes and layered
atmospheric perspective. Reserve sharp edges for the action and use drybrush
and broad pigment shapes for stone, timber and sky. The human world uses amber
`#bd7549`, umber `#664436` and slate `#294253`. Magic keeps the existing path
colors in `LOOK`: jade `#59b98f`, ember `#ff8a4a` and pale blue `#8fc4e8`.

## Backdrops

Prompt for a full-bleed 3:2 landscape with the scene's actual time of day, one
clear lighting direction, a foreground plane that can be aligned to the canvas
and the essential landmarks in the central half for phone crops. Describe which
details stay on the canvas. Leave figures, smoke, magic, fire, openable doors
and gates, the crown and other changing props out of the painting. Place the
painting by matching its features to game coordinates and inspect the composite
at 390×780 and 1280×800 before committing. Keep each WebP under 250 KB.

`backdrop()` requests an image from the local assets folder on first use.
Each scene draws a procedural backdrop while its image loads or if it fails.
The game can still open from disk. Animation and graphics use the existing
scene clock and reduced-motion setting.

The first pass reviewed all 27 scene canvases in the phone frame. Interiors
with big flat rectangles and minute figures needed the most work: home,
bedchamber, palace and nursery. The original crypt and title scene already had
a clear focal point. The maps' tight labels and hit areas need to stay fixed.

Chapter one uses paintings for the cottage, gate valley by day and before dawn,
ruined temple and title, burned valley, Malketh's chamber, snow line, Vharis's
hoard, sea approach, floating courtyard and wizard study. The moving stairs,
guard corridor, river camp and modest throne hall use canvas so their depth,
light and silhouettes can respond to the scene. Keep the door and portcullis
frames aligned to the live props across the crop.

Chapter two keeps the Atlas labels and hit targets anchored to the original
region coordinates. Its relief and tide marks are decoration. The tower and
sickroom paintings leave light, dawn, furniture and visitors live. Land scenes
use path-aware troops and weather, with architectural and terrain details
kept in canvas so battles and the terrain's reactions can still change.

Chapter three pairs warm plaster and lamplight with the white palace's pale
limestone, the feast's amber vaults, and the market's blue-gray roofs. The
painted windows, open roof, nursery fire and lanterns have separate canvas
effects. Portraits share the chapter's light and palette while retaining each
named character's profile, clothes and accessories.
