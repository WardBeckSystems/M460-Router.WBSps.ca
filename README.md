# M460-Router.WBSps.ca

Standalone **Ward-Beck M460 / M460A / M460M Console & Crosspoint Router** — an independent broadcast console alternative featuring authentic Ward-Beck M460 hardware panels, rectangular white/yellow bus-assign banks, fluted Elma rotary knobs, Penny & Giles vertical faders, analog VU meters, and full routing to **Buses**, **Aux Sends**, **Foldback**, and **IFB**.

## Included Modules

| Model | Role | Source |
|---|---|---|
| **M460** | Original 1976 Input Module (4-110 preamp, `OFF/MIC/PAD/LINE`, HPF, pan, fader, bus/aux/FB/IFB routing) | `web/m460-strip.ts` |
| **M460A** | Production Input Module (+ 3-band Ward-Beck equalizer) | `web/m460-strip.ts` |
| **M460M** | 1974 Input / Equalizer Module (+ 40–250 Hz sweep HPF, 4-band 4-126 EQ, 5A14-054 SR Direct Out) | `web/m460-strip.ts` |
| **M460-MX** | 8 × 13 Crosspoint Router Matrix (bi-directionally synced with all channel strips + presets, undo, snapshots A–D) | `web/router-matrix.ts` |
| **M460-BUS** | Master Output, Control Room Monitor, Foldback & IFB Interrupt Talkback controller (`PGM`, `SUB 1–4`, `AUX 1–4`, `FB 1–2`, `IFB 1–2`) | `web/master-buses.ts` |

## Routing Architecture

- **Program & Subgroup Buses:** `PGM` (stereo), `SUB 1`, `SUB 2`, `SUB 3`, `SUB 4`
- **Auxiliary Sends:** `AUX 1`, `AUX 2`, `AUX 3`, `AUX 4` (per-channel rotary level + `PRE / POST` fader switch)
- **Studio Foldback:** `FB 1`, `FB 2` (per-channel rotary level + `PRE / POST` + `TB → FB 1/2` talkback)
- **Interruptible Foldback:** `IFB 1`, `IFB 2` (per-channel level + `PRE / POST` + `INTERRUPT` producer talkback with `-12 / -18 / -24 / CUT` dim depth)
- **Audio Engine:** Runs standalone offline with Web Audio DSP (built-in voice pulse, 1 kHz / 400 Hz tones, pink noise, and microphone input) and optionally bridges to a live Audio Tap daemon (`/api/mxl` + `POST /api/router`).

## Quick Start

```bash
cd XTM.WBSps.ca/M460-Router.WBSps.ca
npm run dev      # standalone dev server on http://localhost:4600
npm run build    # production bundle in dist/
npm test         # automated unit tests
```
