# Keep it going! · Miniature railways

Two complete circuits for recent desktop browsers with WebGL 2 and floating-point
colour buffers. Midnight Midway has a train-driven Sizzler. Twilight Lapland
winds between chalets and climbs around a Christmas tree. The original game
remains a separate project.

## Running locally

Use Node 24 or newer. Run `npm ci`, then `npm run dev`. To host the showcase
on a static site, run `npm run build` and upload the contents of `dist/`. Asset
paths are relative. Use `npm run preview` to inspect the build. No backend or
remote assets are needed.

## Comparing lighting and motion

- Select **Fairground** or **Christmas**. Each has its own looping railway.
  Links ending in `#fairground` and `#lapland` open those scenes directly.
- **Space** pauses or resumes, **R** replays and **F** toggles full screen.
  Use the timeline to scrub and the speed buttons for 0.5×, 1× or 2× playback.
- Pause and press **G** to see how much light the lamps, windows and ride
  throw onto their surroundings. The bulbs, bloom, moonlight and fairground
  reflections stay visible for comparison. **D** toggles the depth of field.
  Both settings start enabled.

## How it works

- `motion.ts` parameterises two closed 3D curves by arc length. Gravity changes
  speed on hills. The five cars share a path with fixed spacing. The Sizzler
  engages gradually as the train approaches. During each pass the arms turn
  twice and the three clusters each make six opposite revolutions.
- `kit.ts` groups instances by shape. Each uses a fixed local transform and
  references an animated parent matrix. The same geometry supplies the lights.
- `irradiance.ts` rasterises light from bulbs and strips into 16 horizontal
  layers. Two HDR textures store incoming colour and its dominant direction.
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
  the speed profile and Sizzler motion. These are graphics showcases with
  playback controls. There are no maths questions or multiplayer sessions.

## Performance sample

Chrome on Apple M4 using Metal, 1,440 × 900 viewport, 1,944 × 1,215 render
buffer. Each production run sampled 22 seconds of animation callbacks after
warm-up at normal speed, covering a complete loop.

| Loop | Mean fps | 95th percentile | 99th percentile | Intervals above 25 ms |
| --- | ---: | ---: | ---: | ---: |
| Midnight Midway | 60.0 | 17.6 ms | 18.6 ms | 0 / 1,320 |
| Twilight Lapland | 60.0 | 17.6 ms | 17.7 ms | 0 / 1,320 |

These results apply to this machine and exclude page load and initial shader compilation.
