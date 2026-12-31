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

## Manual

<!-- made:manual -->
The same manual is in the console: put the pointer on the module and press **?**.

- M460 M460 Input & Bus Assign Strip
- M460A M460A Production Input Strip
- M460M M460M Input & Equalizer Module
- M460-MX M460 Crosspoint Router Matrix
- M460-BUS M460 Bus, Aux, Foldback & IFB Master

### M460 M460 Input & Bus Assign Strip

#### What it is for

This strip routes one flow to up to thirteen destinations with one key each. Use it for a source that needs no tone control, such as a remote line.

#### How it works

The M460 is the plain variant: it has no equalizer, and shows PREAMP ONLY. The console sends its routes to the ROUTER of the Audio Tap, and the Tap carries the sound. A route exists when CH ON is lit, the input is TAP MXL FLOW with a flow, and a destination key is lit.

#### On the face

| No. | Control | What it does |
|---|---|---|
| 1 | **PGM, SUB 1 to SUB 4** | Connect the channel to that destination, or disconnect it. PGM is the programme. |
| 2 | **AUX 1 to AUX 4, FB 1, FB 2, IFB 1, IFB 2** | Do the same for the aux, foldback and IFB destinations. IFB (Interruptible Foldback) is the sound in the ear of a presenter. |
| 3 | **M460, M460A, M460M** | Turn this strip into one of the other two variants. The routes stay. |
| 4 | **Input list** | Selects what the channel takes. For a route, it must be TAP MXL FLOW. OFF or another input makes no route. |
| 5 | **PICK TAP FLOW** | Selects the flow of the Audio Tap that the channel routes. |
| 6 | **OFF, MIC, PAD, LINE** | Select the type of input. OFF takes the channel out of all routes. The other three change no sound in this bucket. |
| 7 | **SENS** | Shows a sensitivity from −20 to +30 dB. In this bucket it changes no sound: the module only makes routes. |
| 8 | **HPF** | Shows the frequency of a high-pass filter, 40 to 250 Hz. It changes no sound here. |
| 9 | **Ø** | Marks the polarity as reversed. It changes no sound here. |
| 10 | **HP** | Marks the high-pass filter as on. It changes no sound here. |
| 11 | **PREAMP ONLY** | Tells you that this variant has no equalizer. |
| 12 | **SEND LEVELS** | Eight knobs, for AUX, FB and IFB: left of the centre is PRE, right is POST. A turn also makes the connection. The level itself changes no sound here. |
| 13 | **PAN** | The knob shows the place from left to right, and its key puts it in or out. They change no sound here. |
| 14 | **Meter** | Stays at rest in this bucket, because the sound does not pass through the module. |
| 15 | **Fader** | Shows a level from off to +10 dB. It changes no sound here. |
| 16 | **PFL, AFL and SOLO** | Change no sound here: PFL, AFL and SOLO that act on sound are on the FADERS. In the console these keys are dead. |
| 17 | **Circuit board routing** | On the circuit board: hold the model number for 0.6 s. Shows the routes of this strip, the presets and the multitrack outs TRACK 1 to TRACK 32. |
| 18 | **CH ON** | Puts the channel in all its routes, or takes it out. Channels 1, 3, 5 and 7 start on. |
| 19 | **Tape** | Holds the name of the channel, 10 characters at most. The crosspoint matrix shows the same name. |

#### How to send a remote line to the programme

1. Select TAP MXL FLOW in the input list.
2. Pick the flow of the line at PICK TAP FLOW.
3. Push PGM until it lights.
4. Push CH ON until it lights.

**Result:** The flow comes out of the router output of PGM. At the start this is RTR 1.

#### How to stop all the routes of a channel

1. Push CH ON until it is dark.
2. Look at the crosspoint matrix.

**Result:** The flow leaves all destinations. The keys keep their positions for later.

#### If something is wrong

| What you see or hear | Why | What to do |
|---|---|---|
| PGM is lit, but no sound comes out. | The input is not TAP MXL FLOW, or CH ON is out. | Set the input list, pick a flow and push CH ON. |
| SENS and the fader do not change the level. | The module makes routes and does not process sound. | Set the level at the sender, or on a channel of the FADERS bucket. |

#### Good to know

- The strip has eight positions. Channels 6 and 7, REMOTE 1 and REMOTE 2, start with this variant.

### M460A M460A Production Input Strip

#### What it is for

This strip routes a source to the programme, the sub groups, the aux buses, the foldback and the IFB. It is for a production desk with guests and playback.

#### How it works

The M460A differs from the M460 by the three bands of its equalizer: LF, MF and HF. The console sends its routes to the ROUTER of the Audio Tap, and the Tap carries the sound. A route exists when CH ON is lit, the input is TAP MXL FLOW with a flow, and a destination key is lit. The equalizer is a picture of the unit and does not process the sound.

#### On the face

| No. | Control | What it does |
|---|---|---|
| 1 | **PGM, SUB 1 to SUB 4** | Connect the channel to that destination, or disconnect it. PGM is the programme. |
| 2 | **AUX 1 to AUX 4, FB 1, FB 2, IFB 1, IFB 2** | Do the same for the aux, foldback and IFB destinations. IFB (Interruptible Foldback) is the sound in the ear of a presenter. |
| 3 | **M460, M460A, M460M** | Turn this strip into one of the other two variants. The routes stay. |
| 4 | **Input list** | Selects what the channel takes. For a route, it must be TAP MXL FLOW. OFF or another input makes no route. |
| 5 | **PICK TAP FLOW** | Selects the flow of the Audio Tap that the channel routes. |
| 6 | **OFF, MIC, PAD, LINE** | Select the type of input. OFF takes the channel out of all routes. The other three change no sound in this bucket. |
| 7 | **SENS** | Shows a sensitivity from −20 to +30 dB. In this bucket it changes no sound: the module only makes routes. |
| 8 | **HPF** | Shows the frequency of a high-pass filter, 40 to 250 Hz. It changes no sound here. |
| 9 | **Ø** | Marks the polarity as reversed. It changes no sound here. |
| 10 | **HP** | Marks the high-pass filter as on. It changes no sound here. |
| 11 | **EQ** | Puts the equalizer in or out on the face. It changes no sound here. |
| 12 | **LF, MF and HF** | Show three bands of ±12 dB: a shelf at 100 Hz, a bell at 2.8 kHz and a shelf at 9.5 kHz. They change no sound here. |
| 13 | **SEND LEVELS** | Eight knobs, for AUX, FB and IFB: left of the centre is PRE, right is POST. A turn also makes the connection. The level itself changes no sound here. |
| 14 | **PAN** | The knob shows the place from left to right, and its key puts it in or out. They change no sound here. |
| 15 | **Meter** | Stays at rest in this bucket, because the sound does not pass through the module. |
| 16 | **Fader** | Shows a level from off to +10 dB. It changes no sound here. |
| 17 | **PFL, AFL and SOLO** | Change no sound here: PFL, AFL and SOLO that act on sound are on the FADERS. In the console these keys are dead. |
| 18 | **Circuit board routing** | On the circuit board: hold the model number for 0.6 s. Shows the routes of this strip, the presets and the multitrack outs TRACK 1 to TRACK 32. |
| 19 | **CH ON** | Puts the channel in all its routes, or takes it out. Channels 1, 3, 5 and 7 start on. |
| 20 | **Tape** | Holds the name of the channel, 10 characters at most. The crosspoint matrix shows the same name. |

#### How to give a guest a foldback of the host

1. Go to the strip of the host.
2. Push FB 1 until it lights.
3. Make sure that CH ON of the host is lit.
4. Pick the router output of FB 1 as the source of the guest's headphones.

**Result:** The guest hears the host, and the programme route does not change.

#### How to name a channel

1. Click the tape at the bottom.
2. Write the name of the guest.
3. Look at the same row of the crosspoint matrix.

**Result:** The strip and the matrix show the same name.

#### If something is wrong

| What you see or hear | Why | What to do |
|---|---|---|
| The guest hears nothing in FB 1. | The channel is off, or the destination is muted. | Push CH ON, and look at MUTE of FB 1 on the bus master module. |
| The equalizer makes no difference. | The strip does not process sound. | Use the equalizer of the CONSOLE EQ bucket on a console channel. |

#### Good to know

- GUEST A, GUEST B and PLAYBACK start with this variant.

### M460M M460M Input & Equalizer Module

#### What it is for

This strip routes the microphones of the hosts to their destinations. It has the largest set of controls of the three variants.

#### How it works

The M460M has four equalizer bands and an SR key, and the other variants do not. The console sends its routes to the ROUTER of the Audio Tap, and the Tap carries the sound. A route exists when CH ON is lit, the input is TAP MXL FLOW with a flow, and a destination key is lit. The bands and SR show their positions only.

#### On the face

| No. | Control | What it does |
|---|---|---|
| 1 | **PGM, SUB 1 to SUB 4** | Connect the channel to that destination, or disconnect it. PGM is the programme. |
| 2 | **AUX 1 to AUX 4, FB 1, FB 2, IFB 1, IFB 2** | Do the same for the aux, foldback and IFB destinations. IFB (Interruptible Foldback) is the sound in the ear of a presenter. |
| 3 | **M460, M460A, M460M** | Turn this strip into one of the other two variants. The routes stay. |
| 4 | **Input list** | Selects what the channel takes. For a route, it must be TAP MXL FLOW. OFF or another input makes no route. |
| 5 | **PICK TAP FLOW** | Selects the flow of the Audio Tap that the channel routes. |
| 6 | **OFF, MIC, PAD, LINE** | Select the type of input. OFF takes the channel out of all routes. The other three change no sound in this bucket. |
| 7 | **SENS** | Shows a sensitivity from −20 to +30 dB. In this bucket it changes no sound: the module only makes routes. |
| 8 | **HPF** | Shows the frequency of a high-pass filter, 40 to 250 Hz. It changes no sound here. |
| 9 | **Ø** | Marks the polarity as reversed. It changes no sound here. |
| 10 | **HP** | Marks the high-pass filter as on. It changes no sound here. |
| 11 | **EQ** | Puts the equalizer in or out on the face. It changes no sound here. |
| 12 | **LF, LMF, HMF and HF** | Show four bands of ±12 dB. The lower middle band is at 600 Hz. They change no sound here. |
| 13 | **SR** | Lights when you push it. It has no action. |
| 14 | **SEND LEVELS** | Eight knobs, for AUX, FB and IFB: left of the centre is PRE, right is POST. A turn also makes the connection. The level itself changes no sound here. |
| 15 | **PAN** | The knob shows the place from left to right, and its key puts it in or out. They change no sound here. |
| 16 | **Meter** | Stays at rest in this bucket, because the sound does not pass through the module. |
| 17 | **Fader** | Shows a level from off to +10 dB. It changes no sound here. |
| 18 | **PFL, AFL and SOLO** | Change no sound here: PFL, AFL and SOLO that act on sound are on the FADERS. In the console these keys are dead. |
| 19 | **Circuit board routing** | On the circuit board: hold the model number for 0.6 s. Shows the routes of this strip, the presets and the multitrack outs TRACK 1 to TRACK 32. |
| 20 | **CH ON** | Puts the channel in all its routes, or takes it out. Channels 1, 3, 5 and 7 start on. |
| 21 | **Tape** | Holds the name of the channel, 10 characters at most. The crosspoint matrix shows the same name. |

#### How to put the host on the programme and in the ear of a remote

1. Select TAP MXL FLOW and pick the flow of the microphone.
2. Push PGM and IFB 1 until they light.
3. Push CH ON until it lights.

**Result:** The host is on the programme output and on the IFB 1 output.

#### How to change a strip to another variant

1. Push M460A or M460 at the variant keys.
2. Look at the equalizer part of the strip.

**Result:** The strip shows the other controls. Its flow and its routes stay.

#### If something is wrong

| What you see or hear | Why | What to do |
|---|---|---|
| The host is not on the programme. | The input list still shows a test signal or MIC INPUT. | Select TAP MXL FLOW. Then pick the flow of the microphone. |
| HMF turns, but you hear no change. | The bands have no effect on a routed flow. | Use a channel of the FADERS bucket when you need an equalizer. |

#### Good to know

- HOST 1, HOST 2 and STINGERS start with this variant.

### M460-MX M460 Crosspoint Router Matrix

#### What it is for

The matrix shows all the routes of the eight channels at one time. Use it to make or remove a route with one push, and to change the whole set with a preset or a memory.

#### How it works

Each row is a channel and each column is one of the thirteen destinations. A lit crosspoint is a connection. The console sends the routes to the Audio Tap from its start, also when this bucket is not open. The Tap routes the picked flows to the router outputs. The keys of the strips and this matrix show the same routes. The browser keeps the routes, the memories and the names.

#### On the face

| No. | Control | What it does |
|---|---|---|
| 1 | **BROADCAST** | Sets a start routing for a broadcast. |
| 2 | **MIX-MINUS** | Sends all channels but CH 5 to IFB 1, and all channels but CH 6 to IFB 2. Thus a remote guest does not hear the own voice. |
| 3 | **1:1 DIRECT** | Sends each channel to one destination of its own: CH 1 to SUB 1, up to CH 8 to AUX 4. |
| 4 | **ALL PGM** | Sends all channels to the programme. |
| 5 | **CLEAR** | Removes all connections. |
| 6 | **MEM A to MEM D** | Bring back a stored set of strips and destinations. A memory with contents is lit. |
| 7 | **STO** | Stores the present set in the memory beside it. |
| 8 | **UNDO** | Takes back the last change, 40 steps at most. Control + Z does the same. |
| 9 | **XPT counter** | Shows how many crosspoints are on. |
| 10 | **Row heads** | Show the number, the name and the variant of the channel, with a lamp. |
| 11 | **Crosspoint keys** | Connect or disconnect a channel and a destination. A key shows ON, or P (before the fader) or F (after the fader) for a send. |

#### How to send clean returns to two remote guests

1. Put the first guest on CH 5 and the second on CH 6.
2. Push MIX-MINUS.
3. Send the router output of IFB 1 to the first guest.
4. Select a router output for IFB 2 on the bus master module.
5. Send that output to the second guest.

**Result:** Each guest hears all channels but the own one.

#### How to keep a routing and bring it back

1. Make the routes that you need.
2. Push STO beside MEM A.
3. Make sure that MEM A is lit.
4. Push MEM A when you need the routes again.

**Result:** The strips and destinations are as they were when you pushed STO.

#### If something is wrong

| What you see or hear | Why | What to do |
|---|---|---|
| All routes changed with one push. | Somebody pushed a preset key. | Push UNDO until the routes are back. |
| A crosspoint is lit, but the output is silent. | The channel is off or has no flow, or the destination is muted. | Look at CH ON, at PICK TAP FLOW and at MUTE. |
| The outputs of the ROUTER changed when the console started. | The M460 sends its complete routing for router outputs 1 to 12 when the console starts and when the Tap comes back. | Set the RTR lists of the destinations to LOCAL when you use the ROUTER by itself. |
| A route made on the ROUTER is lost after a restart. | The routes of the M460 replace it, because its destination has that RTR number. | Set the RTR list of that destination to LOCAL. |

#### Good to know

- Router outputs 1 to 12 belong to this module while its destinations use them.

### M460-BUS M460 Bus, Aux, Foldback & IFB Master

#### What it is for

This module has a card for each of the thirteen destinations. Use it to select the router output of a destination and to mute the destination.

#### How it works

A destination collects the flows of all its crosspoints and sends them to one output of the ROUTER, RTR 1 to RTR 12. MUTE takes all inputs away from that output. The other controls belong to the monitoring of the unit. In this bucket they keep their positions, but the meters rest and the levels change no sound.

#### On the face

| No. | Control | What it does |
|---|---|---|
| 1 | **CONTROL ROOM meter** | Stays at rest in this bucket. |
| 2 | **Status line** | Shows what the control room part listens to. |
| 3 | **MON LVL** | Shows the level of the monitor. It changes no sound here. |
| 4 | **TB LVL** | Shows the level of the talkback. It starts at 80 % and changes no sound here. |
| 5 | **DIM -18** | Lights when you push it. It changes no sound here. |
| 6 | **TB → FB 1/2** | Lights when you push it. It changes no sound here. |
| 7 | **CLEAR PFL/AFL** | Puts out all the PFL and AFL keys. |
| 8 | **IN counter** | Shows how many channels go to the destination. |
| 9 | **LEVEL** | Shows the level of the destination. It changes no sound here. A double-click sets the start value. |
| 10 | **AFL** | Lights when you push it. It changes no sound here. |
| 11 | **MUTE** | Takes all inputs away from the router output of the destination. |
| 12 | **RTR list** | Selects the router output of the destination: LOCAL (none) or RTR 1 to RTR 12. PGM starts on RTR 1, IFB 1 on RTR 12 and IFB 2 on LOCAL. |
| 13 | **INTERRUPT** | Shows TALKING while it is in. It stays in until you push it again, and changes no sound here. |
| 14 | **-12, -18, -24, CUT** | Select how far the programme goes down in an interrupt. They start at −18 dB and change no sound here. |

#### How to take a destination to a router output

1. Find the card of the destination.
2. Select a free RTR number in its list.
3. Make sure that MUTE is dark.
4. Look at the IN counter: it must show 1 or more.
5. Open the ROUTER bucket and listen to that output.

**Result:** The output carries all the channels of the destination.

#### How to silence one destination

1. Push MUTE on its card.
2. Make sure that the key is lit.

**Result:** The router output has no input. The crosspoints stay as they are.

#### If something is wrong

| What you see or hear | Why | What to do |
|---|---|---|
| IFB 2 has crosspoints, but no output has its sound. | IFB 2 starts on LOCAL. | Select a free RTR number in its list. |
| Two destinations come out of one output. | They have the same RTR number. | Give each destination its own number. |
| INTERRUPT is lit, but the talkback is not heard. | The interrupt has no effect on a routed flow. | Use an IFB module of the COMS buckets for a talkback into an ear. |
<!-- /made:manual -->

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
