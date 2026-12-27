# Lighting quality and frame time

The reference is `4668c2a` on the three-world tour. The earlier
[lighting benchmark](renderer-history.md#compiled-shadows-and-direct-light)
compares Hybrid and Fast. Here **both sides run Fast** unless a fallback
is explicitly selected. The screen resolution, quality tiers, cameras,
lights, baked data, sample counts, particle budgets and adaptive quality
thresholds are unchanged.

## Results

On desktop High, Lapland gained **9.8–10.6%** in uncapped rendering
throughput and Bonfire Night gained **4.8–6.1%** over two full-tour runs.
Both improved in every paired batch. Midway was effectively unchanged.
The gain in Lapland was concentrated on High, which renders the reflection.
On Balanced the two Lapland medians rose by 0.012 and 0.027 ms, both
within 1% and with mixed results across the individual pairs.

Median milliseconds per frame, reference → branch, in Chrome 159 on an
Apple M4 with ANGLE Metal. Lower is faster. Each pair of arrays in the
[raw batch timings](lighting-samples.json) covers nine batches of 48
frames per renderer. The portrait case uses the phone camera on the
desktop GPU. A physical phone may behave differently.

| View and drawing buffer | Lapland | Midway | Bonfire Night |
| --- | ---: | ---: | ---: |
| High, 2385 × 1341 | 4.677 → 4.260 | 3.756 → 3.744 | 4.360 → 4.162 |
| High, same test repeated | 5.456 → 4.933 | 4.392 → 4.385 | 5.283 → 4.979 |
| High, selected sequences | 4.040 → 3.873 | 3.669 → 3.642 | 5.108 → 4.867 |
| Balanced, 2000 × 1125 | 3.279 → 3.306 | 2.623 → 2.613 | 3.096 → 2.933 |
| Portrait Balanced, 780 × 970 | 1.773 → 1.785 | 1.142 → 1.142 | 1.325 → 1.271 |
| Portrait Eco, 780 × 970 | 1.779 → 1.763 | 1.131 → 1.123 | 1.296 → 1.244 |

The selected sequences are the ice cave, Ferris wheel and final fireworks.
The repeated High run illustrates how much absolute times vary with
machine load. Compare each version against its paired reference.
Throughput gain is the reference time divided by branch time, minus one.
The measurements exclude downloads, scene construction, initial shader
compilation and the display refresh cap.

### Playable game

At a 1920 × 1080 viewport on High, I answered six questions at roughly
one-second intervals on each opening stretch and counted the worker's
frame acknowledgements after the first ten. Both builds ran at the
display limit, about 60 FPS. This measures the game's draw cadence.
It cannot establish how many frames a compositor actually presented.

| World | Draws per second, reference → branch | 95th percentile draw interval |
| --- | ---: | ---: |
| Lapland | 59.8 → 59.8 | 17.6 → 18.0 ms |
| Midway | 60.0 → 59.8 | 17.7 → 18.3 ms |
| Bonfire Night | 59.8 → 59.8 | 18.5 → 18.3 ms |

These short runs showed no measurable increase in displayed smoothness.
The benefit on this machine is spare rendering time. I also exercised the
in-page fallback through four size and quality changes and rendered all
30 gallery views, including the original. There were no WebGL errors or
lost contexts.

## Visual checks

**All 700 final RGB comparisons matched exactly** on this GPU. Each of
six Fast runs compared 37 Lapland, 28 Midway and 24 Bonfire frames.
That covers High, Balanced and Eco in both desktop and portrait views.
A desktop High Live run and portrait Balanced Hybrid run added 83
frames apiece. The Fast samples include a forced live draw followed by
a return to compiled lighting. The script compares the entire drawing
buffer before the browser scales it for display. This checks the sampled
poses on one WebGL implementation. Other drivers can round differently.

I also checked the images side by side. The clock hands and window bars
stay legible against the glow, the ice reflects the lit crystals, and
the globe still refracts the village across its whole surface. The
Midway's smoke picks up colour from the lamps without obscuring the
train. The lake still carries the burst colours below the rockets.

## Where the work goes

The renderer already shades just the nearest model surface per pixel,
lights the ground at half width and height, and uses positive 32-bit HDR
targets on Fast. It uses two different kinds of lighting data.

* The baked maps supply sky visibility, moon and headlamp shadows,
  indirect light from stationary surfaces and a moving train volume.
  The headlamp compares depths at two neighbouring poses before blending.
  Changing the interpolation or shortening the blend can make occluders
  jump during a turn.
* The live field accumulates lamp colour and incoming direction across
  slices, including staged lights, sparkles and lanterns. The shader for
  the glass and its spill shares the same animation clock. The tours
  contain 9,730 light sources in Lapland, 4,379 on the Midway and 2,657
  on Bonfire Night, including sources that can be dark. A lamp outside
  the view may illuminate a visible surface or appear in a reflection.

In short diagnostic runs, bypassing the lens, bloom and final composite
together saved roughly 1 ms per desktop High frame. Replacing the
deferred lighting shader with a colour fetch saved about 0.5–0.7 ms,
and skipping the ground draw saved about 0.4–0.6 ms. These are separate
end-to-end comparisons. They overlap and cannot be added. Disabling a
pass also changes downstream inputs. All of these passes remain enabled.
The lens reads multiple mip levels for depth of field and rejects nearer
occluders. Its first downsample also feeds the glow chain.

## Findings and changes

### Twilight Lapland

The strongest saving comes from the ice. A sphere around the cave used
to trigger a second view of much of the village, although only a small
ribbon of ice could sample it. The renderer now projects a conservative
rectangle around the ribbon into the reflected camera. It pads the
bounds for ripple offsets, all three reflection taps, bilinear
filtering and rounding. The mirror keeps its original pixel grid.

A WebGL scissor rectangle limits writes and a second frustum rejects model batches.
The culling planes include room for animated embers. If a corner crosses
the eye plane the renderer keeps the entire target. The crop is removed
before the snow globe reuses that target. In a CPU simulation of 180 High
poses, average mirror model draws fell from 119 to 34, and submitted
mirror vertices fell from about 1.02 million to 0.40 million per pose.
The timing table includes the entire frame.

The glitter ribbon needs only the last sleigh. Sampling one coach at
81 distances replaces 405 coach poses per frame. The closed-loop
cache is built only for a closed loop. A separate CPU comparison found
the same point positions, flux, rays, probe centres and energy across
512 tour and 512 closed-loop frames. Median update time for this effect
went from 0.136 to 0.088 ms in 12 alternating batches.

The village still changes from blue snow and dim firs to warm windows
and fairy lights. Only glints with exactly zero emitted intensity are
rejected. The dark bulb itself remains in the geometry and depth buffer.
Checks cover the clock and skating rink, cave entrance and exit, globe
refraction, summit burst, lanterns, reindeer and aurora.

### Midnight Midway

The pair of coloured spotlights can be completely off. The renderer tests
their final colours after the Waltzer handover. With both dark the lens
skips two light-shaft calculations while keeping the train headlamp.
There is no brightness threshold. An extra branch in the surface and
smoke shaders cost about 0.06 ms per frame during the wheel loop in
the first nine-pair run. I removed it. Smoke still softens against scene
depth, bulbs still chase the rides and the wet paving still reflects the
full park on High. Pay particular attention to highlights during the
Ferris wheel loop and the transition between the pendulum and Waltzer.

### Bonfire Night

The surface shader only needs the train spotlight here and in Lapland.
The six firework and fire lights have their own loop and remain active.
Expired smoke puffs could still rasterise large transparent discs. The
vertex shader now clips them at exactly zero opacity. Firework trails,
reflection brightness and all shell timings are unchanged.

### Shared work

The camera now tests whether even the four corner rays hit the inside
of the floor between the near and far planes. In that case the opaque
floor completely covers the sky, including in many zoomed phone views.
The renderer can skip the sky draw and ground clear. The aurora, hills
and festival overlays still run. A broader change that also drew new
sky in some wide lake views changed the stars and horizon, so the
original composition is retained.

With compiled lighting available the renderer skips the live shadow
camera calculation. A preloaded world using the lamp profiles no longer
allocates the fallback cluster grid up front. A live start, missing
profiles or a switch to Eco can still initialise it. The renderer
leaves keypad input, the one-frame worker queue and display pacing
alone.

## What stayed out

* Packing 16 slice quads into one instance per lamp, a fullscreen triangle,
  extra render-target clears, flat interpolation and changes to mip limits
  showed small or inconsistent gains. A tighter slice prototype did not
  justify another set of buffers and dynamic light updates.
* Smaller scenery sectors increased draw counts. A second version using
  vertex counts to split large batches did save some time, but changed
  which surface won a few depth ties. Some pixels changed by more than
  90 levels on a 0–255 scale. The existing ordering stays intact.
* Compiling out more shader branches and adding more early exits changed
  some rounded channel values or slowed another world. Resolution,
  blur, shadow filtering, reflections and particle density all stay at
  their existing settings.

## Remaining limits

The baked headlamp and moon visibility still omit moving blockers.
Contact shading helps nearby objects, but very thin shadows soften on
turns. Nearby bulbs can share a pool in the directional grid. A faint
horizontal boundary can be visible in the far sky above the lake.
These are existing trade-offs. Changing the bake or the sky would need
a separate visual comparison. Large scene construction and shader
compilation can still interrupt the first frame or a world change.

## Reproducing the comparison

From the repository root, extract a separate reference tree under
the ignored output directory and start a fresh Vite process. Restart
the server after changing the source if the file watcher is unavailable.

```sh
mkdir -p output/playwright/lighting-baseline
git archive 4668c2a src | tar -x -C output/playwright/lighting-baseline
npm run dev -- --host 127.0.0.1
```

Open `/tests/lighting-comparison.html` in a foreground WebGL 2 browser.
The left canvas uses the reference and the right uses this checkout.
The page supplies explicit view dimensions and device density 1.
The comparison uses matching ride times and lighting textures and checks
drawing-buffer dimensions, WebGL errors and context loss. Raw samples
are available in `window.results`.

| Query | Coverage |
| --- | --- |
| `?rounds=9&frames=48` | Desktop High, evenly spaced poses over each tour |
| `?portrait&rounds=9&frames=48` | Phone camera on the same GPU, Balanced |
| `?highlights&rounds=9&frames=48` | Ice cave at 29–37 s, wheel at 42–47 s, fireworks at 85–97 s |
| `?pixels` | RGB readback for each fixed pose, boosts, ambient changes, GI blend, rewind, live fallback and restore |
| `?pixels&portrait&quality=0` | Portrait Eco. Quality 1 is Balanced and 2 is High |
| `?pixels&lighting=live` or `?pixels&lighting=hybrid&portrait` | Reference lighting modes, with and without baked indirect light |

The timing path warms each renderer for one full batch, alternates which
version runs first and waits for a GPU readback once per batch. The
reported time is the median batch duration divided by its frame count.
Pixel comparisons run separately. For a visual review, pause the page in
the draw loop at the same pose on each side. Run `npm test` for the
geometry, culling, trajectory and light-data checks and `npm run build`
for the production build.
