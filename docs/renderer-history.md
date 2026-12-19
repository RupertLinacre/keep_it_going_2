# Railway prototypes and renderer benchmarks

These development notes describe the seeded and fixed-loop prototypes as
of commit 72b93ba. The preview links, shortcuts and timings below apply to
that revision only. The published game uses the question-powered world tour.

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

## Tour lighting performance

Large scenery batches are split into 24-unit cells. Each batch keeps bounds
in its joints' local coordinates. The renderer transforms these once per pose
and tests them separately for the main camera, reflections, moon and headlamp.
Offscreen scenery can still cast a shadow into the scene. The clustered grid
rejects a light only when its entire sphere of influence is outside the view.

High and Balanced use a compact set of broad sources for the irradiance
volume. Eco uses the full set. Each source can reach at most 16 vertical
slices at the current spacing, including during the tree climb. The floor
and model lighting shaders specialise for each world.

Median milliseconds per frame against `cfc8faa` in Chrome, with 35% ambient
light. Each run alternated the two renderers over 40 equally spaced poses
per world, waiting for the GPU with a pixel readback at the end of each
batch. High and Balanced used seven batches per version, Eco five.

| View and drawing buffer | Lapland before | After | Fairground before | After |
| --- | ---: | ---: | ---: | ---: |
| Desktop High, 2385 × 1341 | 8.33 | 7.68 | 6.36 | 6.01 |
| Portrait Balanced, 780 × 970 | 4.50 | 2.76 | 3.28 | 2.18 |
| Portrait Eco, 780 × 970 | 3.39 | 2.56 | 2.40 | 1.88 |

All runs used the same desktop GPU, including the portrait camera tests.
These figures exclude world loading, shader compilation and display pacing.
Across 75 matched frames covering all tiers, the largest mean absolute RGB
channel difference was 0.0086 on a 0–255 scale. Regrouping instances can
change individual pixels at overlapping surfaces.

## Four-light shading and Waltzer smoke

The fragment shader fetches four adjacent pairs of light records together.
It clamps the attenuation at the light radius and keeps the accumulation
order, including partial groups at the end of each cell. This avoids waiting
for a distance test between the position and radiance reads.

Each puff now uses an octagon around its circular footprint. The shader
shrinks the octagon as the puff fades. At normalised radius r the maximum
opacity is bounded by 3 × density × (1 − r²)², so even the brightest
turbulence sample cannot pass the original cutoff outside that footprint.
The number of puffs, lighting, turbulence and depth softening are unchanged.

The renderer also uses per-view box tests for the moving scene and shares
vertices where position and normal agree. Single-channel colour attachments
save 13.7 MiB across the two shadow targets without changing depth resolution.

Median rendering time in milliseconds versus `50c6541`, measured in Chrome
with the same paired method as above, seven batches of 40 poses per version.
The Waltzer column samples seconds 42–47 of the fairground tour.

| View and drawing buffer | Lapland | Fairground | Waltzer |
| --- | ---: | ---: | ---: |
| Desktop High, 2385 × 1341 | 7.36 → 6.52 | 6.00 → 5.41 | 6.76 → 5.97 |
| Portrait Balanced, 780 × 970 | 2.93 → 2.23 | 2.22 → 1.82 | 2.49 → 1.95 |
| Portrait Eco, 780 × 970 | 2.60 → 2.10 | 1.99 → 1.67 | 2.12 → 1.75 |

Portrait uses the phone camera on the desktop GPU. Display pacing and
startup are excluded. In 222 matched image comparisons across both layouts
and the three quality levels, the largest mean absolute channel difference
was 0.0013 on a 0–255 scale. At most two pixels per sampled frame differed by
more than eight levels in any channel.

## Hybrid transport on the playable tours

The earlier closed-loop lighting data did not match the playable tours.
`bake/tours.mjs` now exports the actual tour meshes and samples the distance
clock. The shared C++17 tracer builds a triangle hierarchy for the scenery
and another one for the five cars at each sampled position.

Per world the compiler launches 16.2 million static paths, samples 36 sky
directions at each of 864 × 768 ground texels and traces 24,000 paths per
train pose. The probe volumes store square-root RGB radiance and the first
vertical moment of the incoming light. Ground texels store indirect light
and sky visibility. Channel differences compress with gzip to 1.95 MB for
Lapland and 1.11 MB for the fairground.

The browser checks the version, world, route length, pose count and payload
size before creating the textures. A 144 × 20 × 128 grid covers the model
town. The train atlas stores a 16 × 8 × 16 volume per pose. The shader moves
both neighbouring volumes to the live middle car, interpolates their decoded
radiance and fades out before sampling outside the tile. Direct lights and
shadows remain independent of the bake.

Median milliseconds per frame against `7ed68a0` in Chrome on the same
desktop GPU. Seven alternating batches per version sampled 40 poses each at
35% background light, with a readback after each batch. The Waltzer sample
covers seconds 42–47. These are rendering costs after loading, excluding
display pacing. The portrait case uses the phone layout on desktop hardware.

| Drawing buffer | Lapland | Fairground | Waltzer |
| --- | ---: | ---: | ---: |
| Desktop High, 2385 × 1341 | 6.82 → 6.91 | 5.78 → 5.76 | 6.20 → 6.34 |
| Portrait Balanced, 780 × 970 | 2.29 → 2.35 | 1.84 → 1.89 | 2.07 → 2.14 |

## Compiled shadows and direct light

The default renderer replaces both shadow draws with offline visibility
maps. A 3072 × 3072 height map stores the upper envelope of static
geometry along the moon direction. Each lead car pose has a 48 × 48
headlamp depth map. Depth comparisons happen before interpolation.

Each distinct bulb profile gets a 32 × 32 tile of square-root radiance
indexed by horizontal distance and height. The compiler integrates 125
samples per texel. Rotational symmetry lets 22 tiles in Lapland and 24
in the fairground cover all light types. The existing animated light
field accumulates each bulb's colour and direction using its tile. This
replaces CPU cell binning, both GPU list passes and the variable-length
per-pixel loop. A profile mismatch falls back to clustered lighting.

The geometry pass keeps both ten-bit normal coordinates and the four-bit
zone. It stores these in RGB8 and log emission in the remaining byte.
The resolve and smoke shaders sample the existing depth attachment.
Positive HDR colours use R11G11B10F. Bloom is combined with scattering
at half resolution. An experiment with forward shading increased Lapland
render time, so the renderer still shades only visible surfaces.

### Timings

Chrome on an Apple M4. Median milliseconds per frame after loading,
with 35% background light and matching poses. Each row compares the
previous hybrid path with the default fast path. Portrait uses the mobile
camera on the desktop GPU. The figures exclude display pacing.

| Drawing buffer | Lapland | Fairground | Waltzer smoke |
| --- | ---: | ---: | ---: |
| Desktop High, 2385 × 1341 | 6.86 → 4.35 | 5.67 → 3.71 | 6.30 → 4.06 |
| Portrait Balanced, 780 × 970 | 2.28 → 1.45 | 1.95 → 1.14 | 2.07 → 1.28 |

During development, replacing only the shadow passes gave approximately
6.5 ms in Lapland and 5.4 ms in the fairground. Adding the bulb volumes
brought these to 5.4 and 4.5 ms. Packing HDR targets and moving the bloom
mix gave 4.6 and 3.9 ms. Compact material storage supplied the final
improvement. Timings vary with machine load.

Run `npm run dev` and open `/tests/lighting-benchmark.html` at 1920 × 1080
or `/tests/lighting-benchmark.html?portrait` at 578 × 719 with pixel ratio
1. Keep the tab in front. Both paths warm up before seven alternating
batches of 40 poses, with one WebGL readback at the end of each batch.
The Waltzer sample spans seconds 42–47. The page reports the actual
drawing buffer dimensions and exposes all samples in `window.results`.
