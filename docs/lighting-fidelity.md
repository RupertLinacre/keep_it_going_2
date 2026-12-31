# Lighting stability and shadow detail

This pass compares the three tours with `e884ca7`, the snow globe descent.
It changes where the renderer samples light and depth. The resolution
budgets, number of lights, sample counts, exposure, reflections, bloom,
depth of field and animation cues stay in place. No lighting data needs
to be rebaked.

## What changed

**Contact shadows.** The horizontal bands are easiest to see on the hills
above the snow globe and on the foreground snow in portrait. The old
shader read the depth of the nearest pixel but reconstructed a point on a
slightly different viewing ray. This made even a smooth slope appear to
have bumps. The new shader picks one definite full-resolution pixel per
half-resolution fragment. It clamps each of the twelve neighbours to the
image and uses the same offset for the ray and depth lookup. It computes
the spiral once at shader assembly and measures the distances in camera
space. A degenerate normal at the viewport edge casts no shadow.

**Lamp pools.** As the train moved, the lighting grid used to slide
through stationary scenery. A small bulb could pass over the centre of
one probe and then fall between two, repeatedly changing the light at a
fixed point. The grid now advances by whole cells on both axes. The same
fractional correction goes into the volume and all its readers, including
reflections and smoke. The edge fade still tracks the camera smoothly,
and bilinear sampling stays inside the correct height slice. The grid
is anchored for tours, where the scenery has a common origin.

**Headlamp.** The compiled beam already tested four depths in each of two
poses. Giving all four results equal weight caused a visible jump when
the footprint moved one texel. The filter now weights the four visibility
tests by fractional position and stops at each pose boundary. The blend
between poses is unchanged. The live shadow map uses its own filter.

**Sky.** Drawing the sky at far depth after the ground lets depth testing
reject covered fragments. The moon, hills and aurora keep their original
order. With the other changes held fixed, 89 desktop and 89 portrait
frames gave identical RGB values with and without this optimisation.

## Controlled checks

[The WebGL fixtures](../tests/lighting-fidelity.html) run the production
shaders. These values are from Chrome 159 on an Apple M4 with ANGLE Metal.

| Measurement | Reference | Updated |
| --- | ---: | ---: |
| False shadow samples on a flat sloping plane, 702 × 1174 | 150,858 | 0 |
| Same plane, 1620 × 1125 | 38,818 | 0 |
| Same plane, 2385 × 1341 | 169,938 | 0 |
| Strongest shadow with a 0.32-unit step, out of 255 | 77 | 107 |
| Maximum error across a one-texel beam transition, out of 255 | 128 | 0 |
| Samples picking up the next beam tile | 0 | 0 |
| Red channel at a fixed receiver, over 128 poses | 76–206 | 113–113 |

The planes use the listed depth buffer sizes. Counts are from the
half-resolution shadow output. The step still produced 5,696 shaded
samples, so the flat-plane result also has a positive control. The beam
test sweeps 65 points across a hard blocker. The lamp test isolates one
plinth bulb, freezes its animation and samples a fixed receiver as the
camera follows the snow globe spiral. The final image also includes real
changes to illumination and reflections during the ride.

## Frame times

The median paired increase was **0.075 ms per frame** across 189 pairs
of batches. The median percentage change was **+1.5%** overall, **+0.5%**
on desktop High and **+4.3%** with the portrait camera. This is a small
cost for improved image quality. There was no consistent FPS gain.

The table gives the median change per pair. Positive values mean slower.
Each percentage was calculated within its own pair before taking the
median. The [raw timings](lighting-fidelity-samples.json) include both
versions for every batch.

| View | Lapland | Midway | Bonfire Night |
| --- | ---: | ---: | ---: |
| High, 2385 × 1341 | +0.387 ms (+4.0%) | +0.092 ms (+0.9%) | +0.183 ms (+1.7%) |
| Balanced, 2000 × 1125 | +0.046 ms (+0.6%) | +0.135 ms (+2.3%) | +0.140 ms (+2.2%) |
| Portrait Balanced, 780 × 970 | +0.096 ms (+3.3%) | +0.113 ms (+5.2%) | +0.304 ms (+9.4%) |
| High, repeated | -0.115 ms (-1.1%) | +0.231 ms (+2.7%) | +0.021 ms (+0.2%) |
| Portrait Balanced, reversed | +0.035 ms (+0.7%) | +0.098 ms (+4.2%) | +0.027 ms (+0.7%) |
| Balanced, reversed | -0.002 ms (0.0%) | -0.177 ms (-2.9%) | -0.173 ms (-1.8%) |
| High, reversed | -0.200 ms (-1.8%) | -0.013 ms (-0.1%) | -0.035 ms (-0.4%) |

Each renderer warmed up for 48 frames per world before nine alternating
pairs of 48 full-tour frames. Each batch ends with one GPU readback.
The reversed runs start each world with the new renderer. The system
load varied substantially, even within runs. The middle half of paired
changes ranged from −3.2% to +7.3%. These measurements cover uncapped
rendering throughput on a single desktop GPU, including for the portrait
camera. They do not measure display pacing or performance on a real phone.

Precomputing the contact spiral kept the full sample count. Trials with
manual loop unrolling, vectorising four taps at once and changing the
depth sampler did not consistently reduce total frame time across worlds.

## In-game checks

During development, 376 matched frame pairs covered Fast desktop High,
Fast portrait Eco, Live desktop High and Hybrid portrait Balanced. The
mean absolute change on Fast High was 0.31, 0.27 and 0.22 levels per
colour channel out of 255 in Lapland, Midway and Bonfire respectively.
Differences were larger on portrait Eco, reaching 1.15 on average in
Lapland. These differences locate areas for inspection. They cannot
measure image quality by themselves.

The final visual checks included the globe and its miniature town, the
ice cave, the village, the wheel and fireworks, plus the large portrait
differences near the Christmas tree, slide and lake. The bands on smooth
surfaces cleared while shadows from rails and posts, the coloured halos,
ice reflections and moving light cues remained visible.

## Reproducing the checks

Run `npm test` for the grid alignment and scene tests. To compare both
renderers locally, extract the reference tree into a fresh ignored
directory from the repository root and start Vite.

```sh
mkdir -p output/playwright/fidelity/reference
git archive e884ca7 src | tar -x -C output/playwright/fidelity/reference
npm run dev
```

* Open `/tests/lighting-fidelity.html` to run the controlled GPU checks
  on the current renderer. This page works without the reference tree.
* Open `/tests/lighting-comparison.html?fidelity&rounds=9&frames=48`
  for full-tour timings. Add `&quality=1` for Balanced or `&portrait`
  for the phone camera. Add `&reverse` to time the updated renderer first.
* Open `/tests/lighting-comparison.html?fidelity&pixels` to read back
  both images for every pose. Try `&portrait&quality=0`, `&lighting=live`
  or `&portrait&lighting=hybrid` for other paths. Inspect `window.results`
  for per-pose differences. Pixel changes are expected in this pass.
