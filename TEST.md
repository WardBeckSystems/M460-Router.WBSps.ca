# M460-Router.WBSps.ca — Test Procedure

## Automated Checks

Run all checks from `XTM.WBSps.ca/M460-Router.WBSps.ca`:

```bash
# 1. Strict TypeScript check
npm run typecheck

# 2. Unit test suite (variants, crosspoints, presets, IFB ducking, snapshots, Tap payloads)
npm test

# 3. Standalone production build
npm run build

# 4. Workspace expanded-variable naming rule check
python3 ../../tools/expanded_variable_sweep.py --check web/*.ts vite.config.ts test/*.mjs
```

## Manual Verification Procedure

1. Launch `npm run dev` (or serve `dist/`) and open the page in a browser.
2. Push **START AUDIO** in the top header rail. Confirm the analog VU meters on live channels (`HOST 1`, `GUEST A`, `REMOTE 1`, `PLAYBACK`) and `PGM` / `CONTROL ROOM` swing smoothly.
3. Switch a channel between **M460**, **M460A**, and **M460M** at its variant bar. Confirm the equalizer block updates from `PREAMP ONLY` → `3-BAND EQ` → `4-126 EQ` (4-band + `SR` direct out).
4. Click any white (`PGM`, `SUB 1–4`) or yellow (`AUX 1–4`, `FB 1–2`, `IFB 1–2`) rectangular assign key at the top of a channel strip and confirm the matching crosspoint lights immediately in the **M460-MX Crosspoint Router** matrix (and vice versa).
5. Push **MIX-MINUS** in the router toolbar; confirm `REMOTE 1` is excluded from `IFB 1` and `REMOTE 2` is excluded from `IFB 2`. Press **Ctrl+Z** (or **UNDO**) to revert.
6. Push **AFL** on `IFB 1`, then push **INTERRUPT** on `IFB 1`; confirm the `IFB 1` program feed ducks by the chosen dim depth (`-12`, `-18`, `-24`, or `CUT`) while producer talkback injects.
7. **Caution:** this step changes the router of the Tap. Use a test Tap. Optionally enter a running Audio Tap URL (e.g. `http://127.0.0.1:8467`) in the header field to discover live MXL flows and mirror mapped `RTR 1–12` outputs via `POST /api/router`.

## Last test by hand

Not tested.
Automated: 2026-12-24, `node --test test/m460-router.test.mjs`, 8 of 8 passed.
