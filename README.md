# M460-Router.WBSps.ca

<!-- made:top -->
| Module | What it does | Live module | Archive document | Core code |
|---|---|---|---|---|
| **M460 M460 Input & Bus Assign Strip** | MIC/LINE PREAMP, HPF, PAN, FADER AND BUS/AUX/FB/IFB ROUTING | [#m460](https://xtm.wbsps.ca/#m460) | [M460](https://github.com/WardBeckSystems/MODULES.INPUT-PRE-AMPS.M460-Input-Module) | [web/m460-strip.ts](https://github.com/WardBeckSystems/M460-Router.WBSps.ca/blob/main/web/m460-strip.ts) |
| **M460A M460A Production Input Strip** | INPUT PREAMP WITH 3-BAND EQUALIZER AND STEREO BUS ROUTING | [#m460](https://xtm.wbsps.ca/#m460) | [M460A](https://github.com/WardBeckSystems/MODULES.INPUT-PRE-AMPS.M460A-Input-Module) | [web/m460-strip.ts](https://github.com/WardBeckSystems/M460-Router.WBSps.ca/blob/main/web/m460-strip.ts) |
| **M460M M460M Input & Equalizer Module** | 4-110 PREAMP, 40-250 HZ HPF, 4-BAND 4-126 EQ AND SR DIRECT OUT | [#m460](https://xtm.wbsps.ca/#m460) | [M460M](https://github.com/WardBeckSystems/MODULES.INPUT-PRE-AMPS.M460M-Input-Module) | [web/m460-strip.ts](https://github.com/WardBeckSystems/M460-Router.WBSps.ca/blob/main/web/m460-strip.ts) |
| **M460-MX M460 Crosspoint Router Matrix** | 8-INPUT CROSSPOINT MATRIX TO BUSES, AUXES, FOLDBACK AND IFB | [#m460](https://xtm.wbsps.ca/#m460) | new; from [M460](https://github.com/WardBeckSystems/MODULES.INPUT-PRE-AMPS.M460-Input-Module) | [web/router-matrix.ts](https://github.com/WardBeckSystems/M460-Router.WBSps.ca/blob/main/web/router-matrix.ts) |
| **M460-BUS M460 Bus, Aux, Foldback & IFB Master** | MASTER OUTPUTS, METERS, IFB INTERRUPT TALKBACK AND TAP OUTPUT MAP | [#m460](https://xtm.wbsps.ca/#m460) | new; from [M460](https://github.com/WardBeckSystems/MODULES.INPUT-PRE-AMPS.M460-Input-Module) | [web/master-buses.ts](https://github.com/WardBeckSystems/M460-Router.WBSps.ca/blob/main/web/master-buses.ts) |
<!-- /made:top -->

The Ward-Beck **M460 / M460A / M460M console and crosspoint router**. It has eight input strips, an 8 × 13 router
matrix and a master module with buses, aux sends, foldback and IFB (interruptible foldback).

The module runs in two ways:

| Way | Where | Sound |
|---|---|---|
| **XTM rack** | The XTM (Ward-Beck console), group **MIXERS**, view **M460** | The Audio Tap only. The browser makes no sound and the needles do not move. |
| **Standalone page** | `http://localhost:4600`, or the files in `dist/` | The browser DSP (digital signal processing) engine. The Audio Tap is optional. |

## How to use

<!-- made:use -->
Open the XTM at [#m460](https://xtm.wbsps.ca/#m460). The [Ward-Beck Audio Tap](https://github.com/WardBeckSystems/Ward-Beck-Audio-Tap) must run on the same computer.

**M460 M460 Input & Bus Assign Strip**

1. PICK MIC or LINE at the input.
2. TURN SENS for a healthy level.
3. PUSH a BUS ASSIGN key to route.
4. PUSH ON and raise the fader.
5. WATCH the meter needle swing.

**M460A M460A Production Input Strip**

1. PUSH IN to engage the equalizer.
2. TURN LF, MF and HF to shape.
3. PUSH PGM or SUB 1 to assign.
4. LISTEN to the voice on PGM.

**M460M M460M Input & Equalizer Module**

1. TURN HPF from OFF to roll off lows.
2. PUSH IN for the 4-band equalizer.
3. PUSH SR for the direct output.
4. LISTEN as the low rumble falls away.

**M460-MX M460 Crosspoint Router Matrix**

1. PUSH a crosspoint key to route a channel.
2. PICK BROADCAST or MIX-MINUS for a preset.
3. PUSH STO and A to store a snapshot.
4. WATCH the switch light on the M460 strip.

**M460-BUS M460 Bus, Aux, Foldback & IFB Master**

1. SET LEVEL on PGM, SUB, AUX and IFB.
2. HOLD INTERRUPT on IFB 1 to talk.
3. PICK an RTR slot for the Tap router.
4. PUSH AFL on a destination.
5. LISTEN on the monitor bus.
<!-- /made:use -->

1. On the standalone page, push **START AUDIO**.
2. On a strip, pick the module type (M460, M460A or M460M) and the source.
3. Set the input selector to **MIC**, **PAD** or **LINE**. Turn **SENS** for the level.
4. Push **CH ON**. Raise the fader.
5. Push a **BUS ASSIGN** key, or a key in the matrix. The two show the same routing.
6. Turn a send knob left for PRE (before the fader) or right for POST (after the fader). Push the knob to set the send off or on.

Controls:

- **Knobs:** drag up or down, or use the mouse wheel or the arrow keys. Hold Shift for fine steps with the mouse.
- **Double-click a knob:** set the default value. On a send knob, change between PRE and POST.
- **PFL** (pre-fader listen), **AFL** (after-fader listen) and **SOLO** on a strip. **AFL** on a master. **CLEAR PFL/AFL** puts them all off.
  They act in the standalone page only. In the XTM's rack this console makes routes only and hears nothing: there the
  keys are dead and say NOT ACTING. The PFL, AFL and SOLO of the console that mixes are on the FADERS.
- **INTERRUPT** on an IFB master latches. It lowers the programme feed by `-12`, `-18`, `-24` dB or `CUT`.
- **TB → FB 1/2** sends the talkback to the two foldback buses. The talkback is a test tone, not a microphone.
- **Presets:** BROADCAST, MIX-MINUS, 1:1 DIRECT, ALL PGM, CLEAR.
- **STO** stores a memory. **MEM A** to **MEM D** recall it. **UNDO** or Ctrl+Z goes back (40 steps).
- **EXPORT** (standalone) downloads the console state as `m460-router-console.json`.

The browser keeps the state in the storage key `wbs.m460Router.consoleState.v1`.

## Ins and outs

<!-- made:io -->
| Module |  | Flow | Channels | Rate |
|---|---|---|---|---|
| M460 | in | the MXL flow that you pick | 1, 6 | – |
| M460 | out | `wbs-router-out-<n>` | 1, 6 | – |
| M460A | in | the MXL flow that you pick | 1, 6 | – |
| M460A | out | `wbs-router-out-<n>` | 1, 6 | – |
| M460M | in | the MXL flow that you pick | 1, 6 | – |
| M460M | out | `wbs-router-out-<n>` | 1, 6 | – |
| M460-MX | in | the MXL flow that you pick | 1, 6 | – |
| M460-MX | out | `wbs-router-out-<n>` | 1, 6 | – |
| M460-BUS | in | the MXL flow that you pick | 1, 6 | – |
| M460-BUS | out | `wbs-router-out-<n>` | 1, 6 | – |
<!-- /made:io -->

## API

<!-- made:api -->
The Tap answers on `http://localhost:8467`. The answers below are from a Tap with no settings, cut where "…" stands. Send a body with `curl -s localhost:8467/<route> -d '<body>'`. The plugin `router` of the Tap answers here; its code is not in this repo.

**`GET /api/router`**

```json
{
  "outputs": [
    {
      "out": 1,
      "flow": "wbs-router-out-1",
      "label": "ROUTER OUT 1",
      "kind": "out",
      "n": 1,
      "…": "4 more keys"
    },
    "… 147 more"
  ],
  "tick_ms": 1,
  "latency_samples": 0
}
```

**`POST /api/router`**. The answer is the new state, as `GET` gives it.

```jsonc
{"out":1,"inputs":["wbs-flow-ref-tone"]}
```
<!-- /made:api -->

## Hooks and handles

<!-- made:hooks -->
### Face

<details>
<summary>42 exports</summary>

| Export | File | What it is |
|---|---|---|
| `class M460AudioEngine` | [web/audio-engine.ts](web/audio-engine.ts) | Standalone Web Audio console engine implementing all eight M460 channels and thirteen destinations. |
| `escapeText(rawText)` | [web/controls.ts](web/controls.ts) | Escapes untrusted text before placing it inside markup attributes or text nodes. |
| `normalisedToAngle(normalised)` | [web/controls.ts](web/controls.ts) | Converts a normalised value (0..1) into a knob pointer angle between -135 and +135 degrees. |
| `decibelsToNeedleAngle(decibels)` | [web/controls.ts](web/controls.ts) | Maps a live meter reading in decibels onto a volume unit meter needle angle (-44 to +44 degrees). |
| `renderElmaKnob(options)` | [web/controls.ts](web/controls.ts) | Renders a fluted Ward-Beck Elma rotary knob with a coloured cap and pointer line. |
| `renderAnalogMeter(meterIdentifier, caption, compact)` | [web/controls.ts](web/controls.ts) | Renders a cream-faced square Ward-Beck analog volume unit meter with animated needle. |
| `updateAnalogMeterElement(element, reading)` | [web/controls.ts](web/controls.ts) | Updates an already-mounted analog meter element with a new live level reading. |
| `bindRotaryKnobs(container, onAdjust)` | [web/controls.ts](web/controls.ts) | Binds vertical pointer drag and mouse wheel interaction to every Elma knob inside a container. |
| `mountM460Router(container, options)` | [web/index.ts](web/index.ts) | Mounts the Ward-Beck M460 Console and Router inside the given container element: the standalone page, or the XTM's bucket (`options.rack`). |
| `renderChannelStrip(channel, channelIndex, tapFlows)` | [web/m460-strip.ts](web/m460-strip.ts) | Renders one complete vertical Ward-Beck M460 / M460A / M460M channel strip column. |
| `applyStripKnobAdjustment(channel, knobName, deltaNormalised, resetToDefault, destination?)` | [web/m460-strip.ts](web/m460-strip.ts) | Handles rotary knob adjustments emitted from any M460 channel strip. |
| `renderMasterBuses(state)` | [web/master-buses.ts](web/master-buses.ts) | Renders the complete M460-BUS master output, control-room monitor, and talkback module. |
| `applyMasterKnobAdjustment(currentLevel, deltaNormalised, resetToDefault, defaultLevel)` | [web/master-buses.ts](web/master-buses.ts) | Handles rotary knob adjustments for master destination levels, control room monitor, and talkback. |
| `renderRouterMatrix(state, canUndo)` | [web/router-matrix.ts](web/router-matrix.ts) | Renders the complete M460-MX crosspoint router matrix module. |
| `const STATE_SCHEMA_VERSION` | [web/state.ts](web/state.ts) | – |
| `const CHANNEL_COUNT` | [web/state.ts](web/state.ts) | – |
| `const MAXIMUM_UNDO_STEPS` | [web/state.ts](web/state.ts) | – |
| `const STORAGE_KEY` | [web/state.ts](web/state.ts) | – |
| `const DESTINATIONS` | [web/state.ts](web/state.ts) | Ordered list of all thirteen broadcast destinations across buses, auxiliaries, foldback, and interruptible foldback. |
| `const SEND_DESTINATIONS` | [web/state.ts](web/state.ts) | Destinations that appear in the per-channel rotary send section (auxiliary, foldback, and interruptible foldback). |
| `const BUS_DESTINATIONS` | [web/state.ts](web/state.ts) | Destinations that appear in the per-channel direct bus assign matrix (program and subgroups). |
| `clampNumber(value, minimum, maximum)` | [web/state.ts](web/state.ts) | Clamps a numeric value inside inclusive lower and upper bounds. |
| `decibelsToLinear(decibels)` | [web/state.ts](web/state.ts) | Converts a decibel value to a linear amplitude ratio. |
| `faderPositionToDecibels(position)` | [web/state.ts](web/state.ts) | Converts a normalised vertical fader position (0..1) into decibels (-infinity to +10 decibels, unity at 0.75). |
| `formatDecibels(decibels)` | [web/state.ts](web/state.ts) | Formats a decibel gain reading for scribble-strip and faceplate readouts. |
| `createDefaultChannel(channelIndex)` | [web/state.ts](web/state.ts) | Creates a default M460 channel strip configured for broadcast studio operation. |
| `createDefaultDestinations()` | [web/state.ts](web/state.ts) | Creates the default master strip state for each of the thirteen destinations. |
| `createInitialState()` | [web/state.ts](web/state.ts) | Creates a complete initial standalone M460 console and router state. |
| `setCrosspointAssignment(state, channelIndex, destination, assigned)` | [web/state.ts](web/state.ts) | Sets or clears a crosspoint connecting one channel to any bus, auxiliary, foldback, or interruptible foldback destination. |
| `updateChannelSend(state, channelIndex, destination, patch)` | [web/state.ts](web/state.ts) | Updates one channel's rotary send level or pre-fader switch for an auxiliary, foldback, or interruptible foldback destination. |
| `updateChannelStrip(state, channelIndex, updater)` | [web/state.ts](web/state.ts) | Updates arbitrary non-routing properties on one M460 channel strip. |
| `updateDestinationMaster(state, destination, updater)` | [web/state.ts](web/state.ts) | Updates one destination master strip (level, mute, listen, interrupt, dim depth, or Tap output slot). |
| `applyRoutingPreset(state, presetName)` | [web/state.ts](web/state.ts) | Applies one of the built-in broadcast routing presets across all eight channels. |
| `saveSnapshot(state, slot, label?)` | [web/state.ts](web/state.ts) | Saves the current channels and destinations into one of the four snapshot memory slots. |
| `recallSnapshot(state, slot)` | [web/state.ts](web/state.ts) | Recalls a saved snapshot memory slot if populated. |
| `computeInterruptibleDuckGain(master)` | [web/state.ts](web/state.ts) | Computes the effective gain multiplier for a destination when interruptible foldback talkback is active. |
| `buildTapRouterCommands(state)` | [web/state.ts](web/state.ts) | Builds Audio Tap router commands for all destinations mapped to a Tap router output slot (1..12). |
| `countActiveCrosspoints(state)` | [web/state.ts](web/state.ts) | Counts active crosspoints currently assigned across the whole 8x13 matrix. |
| `loadPersistedState()` | [web/state.ts](web/state.ts) | Loads persisted console state from browser storage, falling back safely to defaults. |
| `persistState(state)` | [web/state.ts](web/state.ts) | Persists the current console state into browser storage. |
| `class ConsoleStore` | [web/state.ts](web/state.ts) | Reactive console state store with bounded undo history. |
| `class TapRouterBridge` | [web/tap-bridge.ts](web/tap-bridge.ts) | Manages discovery polling and debounced crosspoint writes to an optional Audio Tap daemon. |

</details>

`data-*` handles (the code looks for them): `data-action`, `data-channel`, `data-decibels`, `data-destination`, `data-knob`, `data-meter-id`, `data-mode`, `data-preset`, `data-row-signal`, `data-slot`, `data-variant`, `data-view`.

`data-*` marks (the face writes them; the XTM's shell or CSS reads them): `data-channel-strip`, `data-rack-units`, `data-tap`.
<!-- /made:hooks -->

## Build with it

<!-- made:build -->
Build and test:

```sh
# the face, in the XTM
git clone --recurse-submodules https://github.com/WardBeckSystems/XTM.WBSps.ca && cd XTM.WBSps.ca
npm install && npx vite
```
<!-- /made:build -->

## Reuse it

<!-- made:reuse -->
- **Its engine** is the plugin `router` of the [Ward-Beck Audio Tap](https://github.com/WardBeckSystems/Ward-Beck-Audio-Tap): use it through the routes above.
- **As a face**: the XTM mounts this repo as `M460-Router.WBSps.ca/`. The face imports the parts that it shares (the module shell, the dot screens) from the `src/` of the XTM, so it runs inside the XTM or a page with that folder. The XTM uses it so (`src/app.ts`):

  ```ts
  mountLazy(document.getElementById('m460Stage'), () => import('../M460-Router.WBSps.ca/web'), (router, stage) => router.mountM460Router(stage, { rack: { tapBase: tapBase() } }));
  ```
<!-- /made:reuse -->

## Test

<!-- made:test -->
The tests and the procedure by hand: [TEST.md](TEST.md). From the XTM's folder:

```sh
node tools/module-test.mjs M460-Router.WBSps.ca
```
<!-- /made:test -->

## Modules

| Model | Job | Source |
|---|---|---|
| **M460** | Input module: preamplifier, `OFF / MIC / PAD / LINE`, HPF (high-pass filter), pan, fader, routing. No equalizer. | `web/m460-strip.ts` |
| **M460A** | M460 with a 3-band equalizer | `web/m460-strip.ts` |
| **M460M** | M460 with a 4-band 4-126 equalizer and the `SR` (sound reinforcement) direct output | `web/m460-strip.ts` |
| **M460-MX** | 8 × 13 router matrix, presets, undo, memories A to D | `web/router-matrix.ts` |
| **M460-BUS** | Master levels, mute, AFL (after-fader listen), control room monitor, IFB talkback, Audio Tap output map | `web/master-buses.ts` |

The 13 destinations are: `PGM`, `SUB 1` to `SUB 4`, `AUX 1` to `AUX 4`, `FB 1`, `FB 2`, `IFB 1`, `IFB 2`.

## Audio Tap API (application programming interface)

The module has no Audio Tap plugin of its own. It is a client of two Tap paths. The Tap port is 8467.

| Request | Use |
|---|---|
| `GET /api/mxl?fields=flow_id,id,label,format,media_type,active` | Lists the MXL (Media eXchange Layer) flows, each 5 s |
| `POST /api/router` | Sets the inputs of one router output |

Body of `POST /api/router`:

```json
{ "out": 1, "inputs": ["<flow identifier>"] }
```

- In the XTM, the module uses the XTM's Tap. On the standalone page, type the Tap address, for example `http://127.0.0.1:8467`.
- Each master has an output map: `LOCAL` (not sent) or `RTR 1` to `RTR 12`. The default maps `PGM` to `IFB 1` on `RTR 1` to `RTR 12`.
- The Tap receives the routing only. Levels, equalizer and pan stay in the browser.
- A channel is in `inputs` when it has a Tap flow, is on, is not `OFF`, and has the destination assigned.

> **Caution:** when the Tap answers, the module writes all mapped outputs. It does this without a key push.
> An output with no channel gets an empty list. This replaces the routing that the router output had.

## MIDI 2.0

The draft profile is in [`midi/README.md`](midi/README.md) and `midi/profile.json` (plugin `router`). It publishes no
parameter. Both files are generated: do not edit them by hand.

## Build, test, install

The scripts use the `node_modules` folder of the XTM. Get the XTM with its submodules first.

```bash
cd XTM.WBSps.ca && npm install
cd M460-Router.WBSps.ca
npm run dev        # standalone page on http://localhost:4600
npm run typecheck  # TypeScript check
npm test           # unit tests
npm run build      # standalone page in dist/
```

- **XTM:** no separate step. The XTM build and deploy include this module (`src/app.ts` loads it).
- **Standalone:** copy the contents of `dist/` to a web server. The paths are relative.

The automated and hand tests are in [`TEST.md`](TEST.md).

## Files

| File | Job |
|---|---|
| `web/index.ts` | Mounts the console (rack or standalone) and handles the controls |
| `web/main.ts` | Starts the standalone page |
| `web/m460-strip.ts` | Draws an input strip |
| `web/router-matrix.ts` | Draws the router matrix |
| `web/master-buses.ts` | Draws the master module |
| `web/controls.ts` | Knobs and meters |
| `web/state.ts` | Console state, presets, undo, memories, Tap commands |
| `web/types.ts` | Shared types |
| `web/audio-engine.ts` | Browser audio engine (standalone page only) |
| `web/tap-bridge.ts` | Reads the Tap flows and writes the Tap routing |
| `web/m460-router.css`, `web/standalone.css` | Styles of the module and of the standalone page |
| `module.json` | Module cards for the XTM |
| `test/m460-router.test.mjs` | Unit tests |

## Licence

Apache License 2.0. © 2016 Tony Kuzub, contributor and maintainer.
