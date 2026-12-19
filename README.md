# Keep it going! · Miniature railways

An endless ride through two miniature worlds for recent desktop browsers
with WebGL 2 and floating-point colour buffers. **World tour** is the default.
The original game remains a separate project.

## Running locally

Use Node 24 or newer. Run `npm ci`, then `npm run dev`. To host the showcase
on a static site, run `npm run build` and upload the contents of `dist/`. Asset
paths are relative. Use `npm run preview` to inspect the build. No backend or
remote assets are needed.

## Play the times tables ride

Choose **Fairground** or **Christmas**. The ride previews until you answer
the first sum correctly. That starts a solo run from the station. Keep
answering to boost the train or sleigh. The yellow momentum bar turns red
when you have less than three seconds left to coast.

- **Times tables** selects any combination of tables from 1 to 12. Each
  selected table includes every multiplier from 1 to 12 in a shuffled bag.
  The default selection is 2–12. Difficulty changes how quickly momentum
  drains. Your selection, sound preference and records stay on this device.
- Type digits or tap the equation to open the number pad. Correct answers
  boost immediately. Backspace deletes a digit and Escape clears the entry.
  Enter or the tick checks an answer. A wrong submission resets your
  streak and leaves the same question up for another try.
- **P** or **Space** pauses and resumes. Switching tabs pauses a live run.
  When momentum runs out you can see the missed fact and play again.
  Best distance is tracked separately for each difficulty and table set.

## Watch the world tour

Select **Just watch** or open `?watch=1#fairground` or `?watch=1#lapland`
to use the timeline and lighting controls. **Play maths** returns to the
game. Each world has a fixed open track.
It folds back through the scenery before reaching a covered station. The
train goes through the station into the next world, alternating indefinitely.
At 1× a complete trip through both worlds takes about 2 minutes 53 seconds.

- **Midnight Midway** takes about 66 seconds. The train passes the Sizzler
  and helter-skelter on its way to Miami Surf and the Ferris wheel loop.
  It returns between the pendulum and Waltzer, crosses the square and
  banks around the Waveswinger. Each ride keeps running once the train
  activates it. Seeking along the track restores the whole park to that
  point in the trip. A fresh visit starts with the rides at rest.
- **Twilight Lapland** takes about 107 seconds. The sleigh circles a clock
  tower above the shops and inns. As the hands reach midnight the bell
  swings and the star lights up. In the ice cave (27–33 seconds) a wave
  of blue light travels through the crystals and icicles. The track passes
  through a giant snow globe (38–44 seconds), stirring a snowstorm above
  a miniature bell tower. After the Christmas tree spiral and summit
  fireworks, the sleigh sweeps through the lantern festival (76–94 seconds)
  before meeting the reindeer for a flight over the village.

The Lapland station walk leads past the skating pond to the clock square.
Narrower lanes join the market stalls and all 24 village doorsteps.
`snow-lanes.ts` draws the paths into a shared distance map so the cobbles
and snowbanks receive the same window and sleigh light as the snow.
`fells.ts` draws the surrounding hills, pines and distant hamlets in one
batch, with their window light baked into the hillside vertices.

At the festival, 256 paper lanterns light in waves as the sleigh approaches.
Watch the pools of light on the snow at 1:23 and the skyline at 1:28.
All quality levels draw the lanterns in one instanced batch and feed their
moving flames into the shared lighting volume. The release follows the
tour clock so you can pause, slow down or rewind it.

The ice floor reflects the cave on High. The globe refracts the image on
Balanced and High, reusing the same half-resolution buffer. All levels
keep the ice sparkles, glass highlights and swirling snow.

The timeline and **R** replay the current world. Selecting the other world
starts a new tour there. Speed, background light and quality carry over
between worlds. **Space** pauses and **F** toggles full screen.

`tour.ts` defines the route, ride positions and activation distances.
`promenade.ts` lays out the fairground paths, stalls and queues.
`tour-scenery.ts` places the remaining scenery. Each world shares one ground
lightmap across its districts. The camera and local lighting follow the
train in both horizontal axes, keeping the whole layout available for
return passes. The next world replaces it inside the covered station.
Each station matches the next one in gauge, direction and speed. A short
iris transition covers the change between the coaster and sleigh.

Choose **Loop** or use `?loop=1#fairground` or `?loop=1#lapland` for the
original closed showcases and their baked lighting comparisons.

## Seeded railway

Choose **Seeded** for a random route. Enter a seed and press Enter,
shuffle for a different one, or share the resulting URL. Try
`?seed=night#fairground` and `?seed=night#lapland`. **R** restarts the
same course. Switching worlds keeps the seed and starts at zero.

Ordinary seeds insert one shared coaster element after each pair of regular
plots. Each group of five elements includes all five shapes in a seeded
order, with the same geometry and timing in either world. Ride plots keep
their own numbering so the sequence of attractions stays intact.

Use `?seed=thrills#fairground` or `?seed=thrills#lapland` to ride the five
elements back to back, then continue onto the regular route. At 1× the
opening sequence takes about 45 seconds.

| Time | Element | What to watch for |
| --- | --- | --- |
| 0–5 s | Heartline roll | The rails wrap around the riders as they roll through 360°. |
| 5–13 s | Zero-G stall | The train hangs upside down between the two overhead supports. |
| 13–20 s | Top hat | A powered climb, rounded summit and twisting vertical dive. |
| 20–30 s | Non-inverting loop | Two half rolls keep the riders upright at the crown. |
| 30–45 s | Batwing | Two inversions, a low return pass and a crossover. |

In the regular endless fairground, the first two rides share the track. At 1×
with seed `night`, the train inverts over the Ferris wheel around 6 seconds.
It passes between the wheel supports twice on separate lanes. The loop's
eight waves of light follow the pods. From about 14 to 28 seconds, the
train banks through two rising turns around the Waveswinger. The chairs
make four revolutions in the section and light up the outside of the track.

The spinning pendulum, Waltzer, helter-skelter, Miami Surf and Sizzler
follow. Every wheel and Waveswinger has a matching track section.
The other plots use the seeded route, including double loops and spirals.
Lapland keeps its hills, climbs, loops, spirals and slaloms between elements.

**Starlight Spiral** opens regular endless Lapland routes and returns every
seven regular plots. Try `?seed=night#lapland`. The lead sleigh climbs three
tightening turns around the tree. Each string of lights turns on at its
corresponding angle and stays lit. At 1× the star ignites about 18 seconds
in, sending a gold burst and two fans of coloured sparks over the summit.
The special `thrills` preview still plays its five elements before this climb.

**Reindeer Flight** starts immediately at `?seed=flight#lapland` and first
appears around 36 seconds into the regular `night` route. The reindeer
descend and attach their reins, pull the sleigh above the village under the
northern lights, then break away once the last sleigh has landed. At 1× the
encounter lasts about 14 seconds, including seven seconds in the air.
The preview moves the first flight ahead of the tree and keeps the shared
coaster elements in their usual slots.

For regular plots the generator computes bank angles once per section from
curvature, speed and gravity. It smooths the roll over several coach lengths.
The five shared elements in `elements.ts` specify the roll along the rail
explicitly. All sections return to level at every join.
The same local frame orients the rails, central spine,
lamps and individual coaches. Supports are checked against the space swept
by the cars, including the lower pass of a spiral. Playback speed changes
the simulation clock and leaves the track geometry unchanged.

- `journey.ts` gives each section a deterministic rail and separate scenery
  random stream. Regular 56-unit plots meet at a common height and tangent.
  The flight pairs two plots with a raised join for the sleigh and a
  separate continuous track beneath it.
  Distance, elapsed time and camera movement are separate. Speed varies with
  height, and each coach uses the full orientation of the rail.
- `tiles.ts` places the same cabins, trees, stalls and other models used in the
  showcases. Windows project warm light and each tile records local contact
  shading and diffuse pools during generation. This approximates the bounced
  light from the fixed loops without loading their precomputed GI files.
- `stream.ts` draws three sections, prepares the next one and releases the
  oldest geometry and lighting resources on a handover. The light grid stays
  close to the camera. Rides use local transforms driven by section distance.
  The sleigh trail samples the actual rails behind the train across joins.
- These are ride previews. There are no question prompts, answer boosts,
  multiplayer or power-ups in this project.

## Adaptive quality

The quality selector applies to all three modes. **Auto** starts at High. Two
consecutive 1.5-second windows with over 18% of frames slower than 22 ms
lower quality one step. Eight windows with less than 2.5% slow frames raise
it one step. A manual setting overrides adaptation. All settings retain the
same seeded course, animation, visible lights, glints and glitter.

| Setting | Pixel cap | Light falling on surfaces | Extra effects |
| --- | ---: | --- | --- |
| High | 3.2 M | Individual bulbs and all sleigh particles | Fairground reflection and headlamp shadows |
| Balanced | 2.25 M | Stable subset of nearby bulbs, fewer distant bulbs and 56 bright particles | Headlamp shadows |
| Economy | 1.44 M | Shared diffuse grid with 56 bright particles | Directional shadows |

**P** isolates the full individual bulb contribution for inspection, even on
Economy. All levels currently require WebGL 2 and HDR support.

### Generated course measurements

Headless Chrome on Apple M4, 2,560 × 1,440 viewport, seed `night`. Each tier
replayed the same first 859 metres including the double loop. After warm-up,
800 frames advanced the simulation 100 ms each with one pixel readback at
the end of each batch. These are throughput samples including section changes,
independent of display refresh.

| Mean time per frame | High | Balanced | Economy |
| --- | ---: | ---: | ---: |
| Fairground | 5.68 ms | 3.82 ms | 2.49 ms |
| Christmas | 5.32 ms | 3.83 ms | 2.38 ms |

In this run Chrome delivered 30 animation callbacks per second even on a
blank page. These timings measure rendering work on this M4, not displayed
frame rate. On a refresh-limited browser, Auto can step down unnecessarily.
Choose High manually to keep all lights active.

## Comparing lighting and motion on the fixed loops

- Select **Fairground** or **Christmas**. Each has its own looping railway.
  Links ending in `#fairground` and `#lapland` open those scenes directly.
- **Space** pauses or resumes, **R** replays and **F** toggles full screen.
  Use the timeline to scrub and the speed buttons for 0.5×, 1× or 2× playback.
- **Background light** adjusts the general illumination from 0% to 150%.
  The default is 35%. Click the moon or press **L** to compare your level
  with the previous 100% background and press again to return. The setting
  is shared across both worlds until reload. Local light sources, their
  bounced light, glitter and animated glints keep their own brightness.
- Press **C** to compare **Clustered + GI** (the default) with **Grid + GI**,
  the previous renderer. Pause near 15% for the Sizzler or 78% for the
  Waveswinger. In Christmas, look at the snow on the trees and the rails
  behind the sleighs.
- Press **P** for **Bulb spill only**. It hides the glowing bulbs, bloom,
  ambient light and other light sources so you can see the coloured light
  falling on geometry. Press **P** again to restore the previous view.
- Pause and press **G** to isolate the effect of bounced light. It switches
  between **Clustered + GI** and **Direct light**, keeping
  the camera, exposure, direct lights and sky visibility fixed. Watch the
  chalet walls, the undersides of the cars and the Sizzler platform.
- Press **B** to compare global illumination with the **Original** lighting
  model on the current geometry, without glitter or glints. **D** toggles depth of field.
  The top-right menu also selects any of the five lighting modes.

## Clustered lighting

The fixed fairground has 1,424 local sources, including 22 lamps under the cars
and chairs. Christmas has 1,071, including 193 individual tree lights and
650 particles. Each light follows its own animated parent or particle.

1. `clusters.ts` bins each light's sphere into a 64 × 18 × 40 world-space
   grid. Cells store offsets into a packed list of source IDs. The main
   camera and ground pass share it. The grid is rebuilt from the
   current pose so seeking needs no history.
2. A single GPU pass writes position, range, intensity, colour and falloff
   parameters into two floating-point textures. The lamp glass, glint and
   light use the same GLSL animation. A second pass gathers these records
   in cell order so surface pixels read consecutive texels directly.
3. Each surface pixel evaluates the lights in its cell, with a softened
   inverse-square falloff, smooth cutoff and individual specular highlights.
   The grid stores indices only. The diffuse volume still handles broad
   sources such as windows and strips, plus a reduced fill under the trees.
4. Individual bulbs cast direct light without their own shadow maps, so
   light can pass through thin objects. Twinkling does not update the
   precomputed diffuse bounces. The Sizzler retains a faint stylised streak
   behind each moving pool in the full view.

## Global illumination on the fixed loops

The browser combines dynamic HDR lighting with precomputed diffuse reflections.
The two compressed files in `src/gi/` ship with the project. Vite gives them
content-based filenames. Each loop loads its own file on first use, about
2.03 MB for Christmas or 3.32 MB for the fairground. The browser uses the
original lighting during loading or if the asset is unavailable.

To update the lighting after changing geometry, emitters, materials or motion,
run `npm run bake` before building. This optional step requires a C++17 compiler
(`c++` or the executable named by `CXX`) and uses six worker threads. Commit the
updated binaries alongside the source changes. Normal builds use Node alone.

1. `bake/export.mjs` builds the same models as the renderer using `src/world.ts`
   and exports triangles, linear colours, emissive surfaces and joint transforms.
2. `bake/transport.cpp` builds a bounding volume hierarchy and traces 10.5 million
   paths per static scene. It samples emitting triangles by area and intensity,
   follows up to four diffuse bounces and records the colour and vertical
   direction of reflected light in a 3D grid. Separate ground maps capture
   direct light, reflected light and sky visibility at eight samples per world unit.
3. The tracer also solves 240 train positions per loop and 96 Sizzler angles
   at 30,000 paths each. `bake/pack.mjs` quantises and compresses the data.
   `src/transport.ts` samples the adjacent 3D grids and blends the decoded
   light according to track distance and ride rotation, including when scrubbing.
4. The train and ride are solved separately against fixed scenery. They cannot
   block each other's baked light. Filtering can soften small details and leak
   light across thin surfaces. Direct light, soft headlamp shadows, moving
   spotlights and reflections still update in real time. The bake includes
   the Waveswinger base. Its moving parts, Sizzler marquee, glitter and
   variations in bulb brightness use real-time lighting only.

## How it works

- `motion.ts` parameterises two closed 3D curves by arc length. Gravity changes
  speed on hills. The five cars share a path with fixed spacing. The Sizzler
  engages gradually as the train approaches. During each pass the arms turn
  twice and the three clusters each make six opposite revolutions.
- `waveswinger.ts` uses the train's distance to rotate and lift the canopy.
  Ten chairs hang from fixed-length chains. The swing angle follows the
  conical pendulum equation, with a small phase offset and a tilting canopy.
  Coloured pools on the platform follow the actual seats. Scrub to 70–85%
  of the fairground loop for the widest swings.
- `sleigh.ts` samples both runners of the last sleigh at 1,600 points along
  the track. It reconstructs particles from emission time. All 650 contribute
  light in clustered mode and the brightest 56 in grid mode. `glints.ts` adds
  depth-tested glints to the HDR buffer before bloom. Bulbs use the same animation in the
  material, glint and light passes.
- `kit.ts` groups instances by shape. Each uses a fixed local transform and
  references an animated parent matrix. The same geometry supplies the lights.
- `irradiance.ts` rasterises broad sources (all lamps in grid mode) into 16 horizontal
  layers, or 28 near the Ferris wheel. Two HDR textures store incoming colour and its dominant direction.
  The material shader interpolates between layers. This is approximate and
  local light can leak through thin surfaces.
- `lightmap.ts` precomputes diffuse window spill, four-pane projections and
  contact shading at scene creation. The projection softens with distance.
  The pattern stays fixed while carriage light, the headlamp and falling snow
  are evaluated in real time.
- `renderer.ts` renders a directional shadow map and a separate depth map
  from the train lamp. The soft shadow filter estimates blocker distance.
  The fairground uses a half-resolution planar reflection pass. Snow uses
  cool diffuse shading, grain and glints. The lens pass uses depth for
  contact shading, shafts and selective focus before bloom and tone mapping.
  The main buffer is capped at 3.2 million pixels.
- `npm test` checks track closure, carriage alignment, support clearance,
  the speed profile, both rides, glitter continuity, lighting assets and
  cluster membership, including a stress case with 4,096 overlapping lights.

## Fullscreen rendering

The camera and geometry use the same 3.2 million pixel budget as before.
The renderer first stores depth, surface normal, material zone, colour and
emission for the frontmost model at each pixel. The lighting pass reconstructs
its world position and evaluates the lights once. The RG32F and RGBA16F
attachments use 16 bytes per pixel together, plus a depth buffer.

The ground uses one lighting sample per 2 × 2 block. A second draw restores
full-resolution plane depth for the models, glints and particles. The wet
floor reflects animated bulbs, glints and broad diffuse light, skipping a
second evaluation of clustered lighting and GI. The lens uses 12 depth-aware
blur samples. These shortcuts can soften fine snow grain, reflections and
shadow edges. The primary view retains all the lights and moving shadows.

## Fixed loop performance sample

Headless Chrome on Apple M4 using Metal, 2,560 × 1,440 viewport, 2,385 × 1,341
drawing buffer, **Clustered + GI** and 35% background light. The paired test
alternated the old and new renderers on the same page. Each batch drew 24
equally spaced poses over a lap followed by a single pixel readback to wait
for the GPU. Values are median elapsed milliseconds per frame over five
batches after warm-up. This measures rendering throughput without display
pacing or browser compositing.

| Loop | Previous (`d79ade4`) | Optimised | Speedup |
| --- | ---: | ---: | ---: |
| Midnight Midway | 15.32 ms | 6.97 ms | 2.20× |
| Twilight Lapland | 12.18 ms | 6.24 ms | 1.95× |

At 15% and 78.5% of the fairground loop and 9.5% and 43.6% of Christmas,
mean absolute channel differences from the previous renderer were 0.12–0.29
on an 8-bit RGB scale.

Each final fullscreen production run sampled 11 seconds of animation
callbacks after warm-up at 2× playback speed, covering a complete loop.

| Loop | Mean fps | 95th percentile | 99th percentile | Intervals above 25 ms |
| --- | ---: | ---: | ---: | ---: |
| Midnight Midway | 60.0 | 16.7 ms | 16.8 ms | 0 / 661 |
| Twilight Lapland | 60.0 | 16.7 ms | 16.8 ms | 0 / 661 |

Results vary with system load and the browser. These samples exclude startup
and shader compilation.
