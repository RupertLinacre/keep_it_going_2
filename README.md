# Keep it going! · Miniature railways

Practise times tables on a miniature rollercoaster through a Christmas village,
a night fairground and a lakeside fireworks festival. Works on desktop, tablet and phone browsers with
WebGL 2 and floating-point colour buffers.

## Running locally

Use Node 24 or newer. Run `npm ci`, then `npm run dev`. To host the game
on a static site, run `npm run build` and upload the contents of `dist/`. Asset
paths are relative. Use `npm run preview` to inspect the build. No backend or
remote assets are needed.

## Lapland by moonlight

Open [lighting.html](lighting.html) for nine lighting and tree designs.
Switch the grid between Clock square, Skating rink and Wide view. Select
a design to play the first 23 seconds of the village ride or drag the
comparison divider against the original. The arrow buttons switch designs
at the same point in the ride. The URL records the design and camera view.
The main game uses **Sapphire moon** in Lapland. The gallery's Original
view retains the previous lighting and mixed tree colours.

The gallery loads stills first. Play loads one WebGL renderer shared by
all nine designs. The village shadow and bounce data are compiled for
Sapphire moon, so shadows from the other fir shapes are approximate.
The sky fill, directional moonlight, fog, tree bulbs and local light change
in the live renderer. The game and gallery share `src/sapphire.ts`.

After changing the designs, refresh the stills with the Vite dev server
running on port 4298 (`npm run dev -- --host 127.0.0.1 --port 4298`).
Use a WebGL 2 browser with HDR support and the WebP command-line tools.

```sh
mkdir -p output/playwright/moon/frames public/lighting
npx --yes --package @playwright/cli playwright-cli open --headed
npx --yes --package @playwright/cli playwright-cli run-code "$(cat bake/gallery.js)"
npx --yes --package @playwright/cli playwright-cli close
for file in output/playwright/moon/frames/*.png; do
  cwebp -quiet -q 87 -sharp_yuv "$file" -o "public/lighting/$(basename "$file" .png).webp"
done
```

## Play the times tables ride

By default, rides start in the Christmas village. The sleigh waits at the
station until you answer the first sum correctly. Keep
answering to boost the train or sleigh. Build up speed before a climb.
Gravity eases as you slow down on a climb, giving you time for another
answer. A drop can still carry you above the powered speed limit. The
yellow momentum bar turns red when the track ahead would bring you to
a stop in less than three seconds.

- Answer again in under **2.5 seconds** to chain quick answers. Each
  extra answer adds 20% to the energy of the boost, up to +80%, and
  raises the powered speed limit from 19 m/s to as much as 23 m/s.
  The chime keeps rising for the entire chain. A slower answer starts
  a new chain without breaking your accuracy streak.
- The **Settings** cog opens the times tables picker. Tables 2–12 are
  selected by default. Only selecting the 1 table allows 1 in either
  position. A single table starts with its lowest multiplier (for
  example, 2 × 12), then shuffles the remaining questions.
- Difficulty changes how quickly momentum drains. Changing the tables
  or difficulty starts a new ride. Opening Settings pauses the game.
  Your selection, sound preference and records stay on this device.
- Type digits or tap the equation to open the number pad. Correct answers
  boost immediately. Backspace deletes a digit and Escape clears the entry.
  Enter or the tick checks an answer. A wrong submission resets your
  streak and leaves the same question up for another try.
- **P** or **Space** pauses and resumes. Switching tabs pauses a live run.
  When momentum runs out you can see the missed fact and play again.
  Best distance is tracked separately for each difficulty and table set.

On a phone or tablet digits register on touch-down. The keypad sits
below the track in portrait and
beside it in landscape. You can rotate mid-answer. An amber underline
warns when momentum is low. Speed and the solved count stay beside the railway.
Choose **Settings → Display settings** to adjust lighting quality
and background light. Auto starts at Balanced on touch devices and
High on desktop, then adapts to frame time.

## Sound effects

Use **Settings → Sound** to mute the ride. Sound starts with your first
input. The game remembers your choice on this device. The answer chime
rises with a quick chain, and the background dips briefly each time you
answer. A pair of soft clicks marks the moment the momentum bar turns red.

The 74 files in `public/audio/` are edited Sound recordings. The 15
continuous sounds use mono WAV for seamless loops. Short effects use MP3.
`src/ride-audio.ts` loads the answer sounds first, then the current world.
It preloads the next world as its scenery comes into view. All mixing,
filtering and stereo movement happen locally with Web Audio. The loader
handles up to four background files at a time. Immediate sounds can jump
the queue. The loader holds pending requests while the page is hidden.
Where supported, offline decoders keep most loops at up to 16 kHz.
Water, fire and spark loops use up to 24 kHz. Short effects use up to
their original 32 kHz. Output stays at the device rate.

`src/listener.ts` positions the listener in the centre carriage and uses
the camera angles from `src/tour-view.ts`. The clock, arcade stalls, boats
and individual firework bursts stay at their world coordinates as the
camera turns. Distant effects lose volume and high frequencies. Stereo
panners and low-pass filters handle the movement without a 3D audio
library. The mixer stops inaudible loops and skips tiny parameter changes.

The skater, helter-skelter mat and pendulum riders share their movement
with the scenery. Each featured launch travels from the mortar up the
same arc as its light. The whistle fades as the shell bursts, even when
a boost speeds up the display. Only active sounds need position updates.
The mixer measures how quickly the distance to each source changes.
Passing sounds rise in pitch on approach and fall as they recede. A
limit on the Doppler shift keeps fast rockets and rotating rides gentle.
The delay and direction of firework echoes depend on where the shell bursts.

`src/track-bend.ts` samples the track every 2.5 metres and caches the
curvature of each route. On tight turns the wind moves to the inside,
while steel wheels or snow spray build on the outside. The strength of
this effect increases with speed squared. The mixer varies the start
of each friction loop so successive bends sound different.

Hoofbeats, lift chains and rail joints respond to speed. Larger boosts
add a rush of air, while answers at the speed limit keep the chime clear.
Fast rides get shorter variants of selected firework bursts. Slight
changes in pitch on repeat visits leave the question shuffle untouched.

The latch releases at departure. A steep descent brings up the wind.
As the train loses momentum, the background eases back over its last
1.65 seconds of predicted travel. Answering in time restores it with
a short boost sound. Otherwise the brakes hiss, the carriage settles
and any new record rings out.

Pause fades out over 180 ms and opening Settings takes 140 ms. Mute
and tab hiding silence the game in 32 ms. Switching tabs saves loop
positions immediately so the beat carries on when you resume, even if
the browser suspends background timers. A quick resume reverses the
fade in place. `src/audio-envelope.ts` handles interrupted fades and
the attack and release of individual sounds.

`src/soundscape.ts` mixes each scene from the train's position and speed.
As the train passes under a station roof, the outgoing and incoming
worlds crossfade over 24 metres on either side. The 120 BPM midway
beat keeps its tempo as its higher frequencies fade with distance.
The bonfire pans as you circle it, and waves rise near the lakeside.
In Lapland the wind drops away inside the ice cave.

`src/ride-cues.ts` places individual sounds on the same timeline as the
lights and animations. The rockets, bursts and finale follow
`src/fire-score.ts`. Changing speed or pausing between a launch and its
burst keeps the sound in time with the display. The lighting gallery
stays silent.

## World tour

Twilight Lapland leads into Midnight Midway, then Bonfire Night, then back
to Lapland. Each world has a fixed open track.
It folds back through the scenery before reaching a covered station. The
train goes through the station into the next world, repeating the tour indefinitely.
Distance and streak continue through the station. Your answers set the pace.

- **Midnight Midway** opens with a corkscrew past the Sizzler and a high
  banked turn around the helter-skelter. The train dives into a diagonal
  loop before Miami Surf, then loops around the Ferris wheel.
  It returns between the pendulum and Waltzer, crosses the square and
  banks around the Waveswinger. Each ride keeps running once the train
  activates it. A fresh visit starts with the rides at rest.
- **Twilight Lapland** starts in the village. The sleigh circles a clock
  tower above the shops and inns. As the hands reach midnight the bell
  swings and the star lights up. A corkscrew carries the sleigh across
  the front of the village. In the ice cave a wave of blue light travels
  through the crystals and icicles. The sleigh loops over the ridge and
  spirals down the outside of a giant snow globe. Inside, Santa and
  his reindeer circle the rooftops and land on the snowy high street
  as the train reaches the base. A miniature sleigh circles the village
  clock above the shops and two skaters trace loops on the pond.
  After the Christmas tree spiral and summit fireworks, the sleigh
  sweeps through the lantern festival
  before meeting the reindeer for a flight over the village. The team
  carries the sleigh up for free, preserving any extra speed you earned.
  Gravity and friction resume at the summit.
- **[Bonfire Night](https://rupertlinacre.com/keep_it_going_2/?start=bonfire)**
  starts in firelight. The lead car triggers the first rail-mounted rocket
  on the approach to the bonfire spiral. The train loops around a Catherine
  wheel, climbs a ridge above falling sparks and rolls through burning hoops.
  A second loop fires rockets out over the lake. The promenade corkscrew
  launches opposing pairs before the finale. High quality adds reflections
  of the fireworks on the water.

The bonfire spiral opens with copper chrysanthemums. The Catherine wheel
has gold palms, the ridge has weeping willows, and the lake loop has blue
bursts with silver centres. Ruby crossettes split into four on the corkscrew
before the gold brocade finale. The shell and colour assignments live in
`displays` in `src/fire-score.ts`. Shells pass their velocity to the stars
when they burst. The renderer uses linear drag and gravity to animate both
the stars and the sparks trailing behind them.

The Lapland station walk leads past the skating pond to the clock square.
Narrower lanes join the market stalls and all 24 village doorsteps.
Windows, eaves and market stalls light up on the sleigh's first pass
and stay lit until the next visit. The same distance cues turn on the
window light on the snow. Under Sapphire moon, blue glints catch the
unlit firs. Each first pass sends gold and ivory lights up the branches
to the star. The lighting compiler leaves their changing light out of the
static bake. In `aurora.ts`, the sleigh's five downlights share a colour
that shifts with track distance. In `crystals.ts`, slow blue point lights
sample the shaded snow and dim in bright patches. A single instanced pass
uses depth and surface normals to light the snow, branches and nearby
objects. Each point has its own 7.5–12.5 second cycle on the ride clock.
Blue lamps shine up through the ice, the skaters leave fading
trails and two fires flicker by the rink.
`snow-lanes.ts` draws the paths into a shared distance map so the cobbles
and snowbanks receive the same window and sleigh light as the snow.
`fells.ts` draws the surrounding hills, pines and distant hamlets in one
batch, with their window light baked into the hillside vertices.

At the festival, 256 paper lanterns light in waves as the sleigh approaches.
All quality levels draw the lanterns in one instanced batch and feed their
moving flames into the shared lighting volume.

The Ferris wheel loop fires golden spark fountains along the outer rail as
the lead car passes, with a larger burst from the star at the top. The
sparks and their light follow the train distance through pauses and boosts.

Only the Sizzler, Miami Surf and pendulum release coloured smoke. Paired jets,
low fog and backlit plumes follow the same distance clock as each ride.
The Waltzer also takes over the two sweeping spotlights as the train
approaches. Visible smoke across the whole park shares one instanced draw.
Eco uses fewer puffs and skips the rear jets. Balanced and High soften the
smoke against scene depth and catch the sweeping beams and headlight.
High also samples the light field around each puff.

The ice floor reflects the cave on High. The globe refracts the image on
Balanced and High, reusing the same half-resolution buffer. All levels
keep the ice sparkles, glass highlights and swirling snow.

`tour.ts` defines the route, ride positions and activation distances.
`promenade.ts` lays out the fairground paths, stalls and queues.
`tour-scenery.ts` places the remaining scenery.
`bonfire-route.ts` lays out the festival, with its scenery in `bonfire.ts`.
`fire-score.ts` places effects by distance along the rails. The route clock
converts each trigger to the instant the lead car reaches it. `fire-show.ts`
evaluates particle positions from elapsed ride time on the GPU so the show
pauses and restarts with the train. Eco and Balanced reduce particle counts.
Six local lights follow fires, jets and bursts, tinting the track and town.

Each world shares one ground
lightmap across its districts. The camera and local lighting follow the
train in both horizontal axes, keeping the whole layout available for
return passes. The next world replaces it inside the covered station.
Each station matches the next one in gauge, direction and speed. A short
iris transition covers the change between the coaster and sleigh.

## Keeping the keypad responsive

The page handles taps, questions, audio and ride physics. Where available,
a worker draws the 3D scene on an OffscreenCanvas. Only one frame can be
in flight. If drawing falls behind, the next frame uses the latest train
position. Auto quality measures the scene's drawing rate.

Browsers without worker WebGL draw on the page. After a tap the board
gets a chance to paint first, with extra time for the next digit when
drawing is slow.

## Tour lighting

The default fast renderer starts with live lighting. Workers download the
current world's indirect light and shadow data in parallel. The indirect
light fades in over 450 ms. The next world loads during the final 15 seconds
of the ride. These textures are reused on later visits. Missing or
incompatible data falls back to live rendering.

For comparison, append `?lighting=hybrid` for the previous renderer with
baked bounce and fully dynamic shadows and point lights, or `?lighting=live`
to skip the downloads entirely. The fairground accepts the same options,
for example `?start=fairground&lighting=hybrid`.

Run `npm run bake:tours` after editing the track, fixed scenery, steady
lights or train. To update only Bonfire Night use `npm run bake:tours -- --bonfire`.
This requires Node 24 and a C++17 compiler (`CXX` defaults
to `c++`). Commit both `src/gi/tour-*.bin` and `src/gi/visibility-*.bin`.
Use `npm run bake:fast` to rebuild just the shadows and lamp profiles when
changing the direct light model. GitHub Pages serves the generated files
directly. The separate `npm run bake` command rebuilds the earlier closed loops.

- The exporter uses the same geometry and five-car poses as gameplay.
  The offline tracer computes up to four diffuse bounces, a ground map
  of indirect light and sky visibility, and a 3D grid of directional
  illumination for the models. It excludes moving attractions and staged
  lighting cues from the stationary scene.
- The browser blends adjacent train volumes in linear light using distance
  along the open route. There are 512 poses in Lapland and 288 each in the
  fairground and Bonfire Night. Both endpoint poses are independent. Eco keeps the ground
  map and moving train light but skips the scenery volume lookup.
- The fast renderer projects the stationary scenery into a moon shadow
  map and ray traces headlamp depth at each train pose offline. During
  play it compares the two nearest poses and blends their visibility.
  Moving models receive those shadows and retain screen-space contact
  shading. They do not cast long moving moon shadows or block the
  precomputed headlamp. Very thin shadows are softer on tight turns.
- On Balanced and High, the compiler's lamp profiles replace the per-pixel
  point light loop. The browser moves each lamp's illumination with its
  joint and accumulates it in a directional grid. Tree activation, ride
  chases, glitter, smoke, lanterns and answer boosts remain live. Small
  pools and highlights can merge when bulbs are close together.
- The visibility maps add 1.04 MB for Lapland, 0.56 MB for the fairground
  and 1.01 MB for Bonfire Night.
  Camera, geometry and output resolution are unchanged. See the
  [benchmark](docs/renderer-history.md#compiled-shadows-and-direct-light)
  for measurements and instructions to reproduce them.

See the [lighting review](docs/lighting-review.md) for the three-world
frame timings, image comparisons and instructions for comparing the
current renderer with a previous checkout. The follow-up
[lighting fidelity tests](docs/lighting-fidelity.md) cover contact shadows,
headlamp filtering and the stability of light pools as the camera moves.

## Publishing

Push to `main` to publish [the game](https://rupertlinacre.com/keep_it_going_2/).
The [Pages workflow](.github/workflows/pages.yml) tests the game, builds it
and publishes `dist/` only if both checks pass. Keep the repository's
Pages source set to **GitHub Actions**. The build uses relative URLs to
support project sites.

See [renderer history](docs/renderer-history.md) for the earlier route
generators, lighting comparisons and performance measurements.
