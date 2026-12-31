/*! Copyright (c) 2016 Tony Kuzub, contributor and maintainer (i@like.audio). Licensed under the Apache License, Version 2.0 (http://www.apache.org/licenses/LICENSE-2.0). Ward-Beck Systems is a trademark (Ward-Beck.com - Ward-Beck.ca). */
/**
 * Ward-Beck M460 / M460A / M460M vertical console channel strip module.
 *
 * Styled directly after the real Ward-Beck console rack hardware:
 *   - Upper Routing Assign Bank: two neat columns of horizontal rectangular backlit pushbuttons
 *     (white rectangular keys for programme and subgroup buses, amber/yellow rectangular keys for
 *     auxiliary, foldback, and interruptible foldback sends) separated from the preamp strip by a brushed silver rail.
 *   - Lower M460 Input Module: red-capped Elma preamp gain knob, input selector,
 *     phase invert, high-pass filter, variant-accurate equaliser (M460 none, M460A 3-band, M460M 4-band
 *     plus Sound Reinforcement direct out), one rotary knob a send (left before the fader, right after it, OFF at the bottom, a push switch), panner,
 *     square analog meter, Penny & Giles vertical fader, listen/solo, and red illuminated ON switch.
 */

import { renderAnalogMeter, renderElmaKnob } from './controls.ts';
import {
  BUS_DESTINATIONS,
  SEND_DESTINATIONS,
  clampNumber,
  faderPositionToDecibels,
  formatDecibels,
} from './state.ts';
import type {
  ChannelSourceKind,
  ChannelStripState,
  DestinationIdentifier,
  InputSelectorMode,
  ModuleVariant,
  TapFlowSummary,
} from './types.ts';
import { escapeMarkup } from '../../src/core/escape-markup.ts';

const VARIANT_CHOICES: readonly ModuleVariant[] = ['M460', 'M460A', 'M460M'];
const INPUT_MODES: readonly InputSelectorMode[] = ['OFF', 'MIC', 'PAD', 'LINE'];

const SOURCE_OPTIONS: readonly { readonly value: ChannelSourceKind; readonly label: string }[] = [
  { value: 'silent', label: 'SILENT' },
  { value: 'voice-pulse', label: 'VOICE PULSE' },
  { value: 'tone-1000', label: '1 KHZ TONE' },
  { value: 'tone-400', label: '400 HZ TONE' },
  { value: 'pink-noise', label: 'PINK NOISE' },
  { value: 'microphone', label: 'MIC INPUT' },
  { value: 'tap-flow', label: 'TAP MXL FLOW' },
];

/** Renders the upper rectangular white + yellow Ward-Beck router assign key bank for one channel. */
function renderRoutingAssignBank(channel: ChannelStripState, channelIndex: number): string {
  const busButtons = BUS_DESTINATIONS.map((descriptor) => {
    const active = channel.busAssignments[descriptor.identifier];
    return `
      <button type="button"
        class="m460-rect-key m460-rect-white${active ? ' lit' : ''}"
        data-action="toggle-crosspoint"
        data-channel="${channelIndex}"
        data-destination="${descriptor.identifier}"
        aria-pressed="${active ? 'true' : 'false'}"
        title="Route CH ${channel.channelNumber} (${escapeMarkup(channel.label)}) to ${escapeMarkup(descriptor.fullName)}">
        <span>${escapeMarkup(descriptor.shortLabel)}</span>
      </button>`;
  }).join('');

  const sendButtons = SEND_DESTINATIONS.map((descriptor) => {
    const active = channel.busAssignments[descriptor.identifier];
    return `
      <button type="button"
        class="m460-rect-key m460-rect-yellow${active ? ' lit' : ''}"
        data-action="toggle-crosspoint"
        data-channel="${channelIndex}"
        data-destination="${descriptor.identifier}"
        aria-pressed="${active ? 'true' : 'false'}"
        title="Route CH ${channel.channelNumber} (${escapeMarkup(channel.label)}) to ${escapeMarkup(descriptor.fullName)}">
        <span>${escapeMarkup(descriptor.shortLabel)}</span>
      </button>`;
  }).join('');

  return `
    <div class="m460-assign-bank">
      <div class="m460-module-head">
        <span>WBS</span>
        <i class="m460-screw" aria-hidden="true"></i>
        <span>CH ${channel.channelNumber}</span>
      </div>
      <div class="m460-bank-section-label">BUS ASSIGN</div>
      <div class="m460-rect-grid m460-rect-grid-bus">${busButtons}</div>
      <div class="m460-bank-section-label">AUX / FB / IFB</div>
      <div class="m460-rect-grid m460-rect-grid-send">${sendButtons}</div>
    </div>`;
}

/** Renders the variant-specific equaliser section (hidden on base M460, 3-band on M460A, 4-band on M460M). */
function renderEqualiserSection(channel: ChannelStripState, channelIndex: number): string {
  if (channel.variant === 'M460') {
    return `
      <div class="m460-strip-block m460-eq-slot m460-eq-blank">
        <div class="m460-block-title">PREAMP ONLY</div>
        <div class="m460-block-note">4-110 TRANSFORMER STAGE</div>
      </div>`;
  }

  const equaliser = channel.equaliser;
  const dimmedClass = equaliser.enabled ? '' : ' m460-dimmed';
  const lowKnob = renderElmaKnob({
    label: 'LF',
    valueText: formatDecibels(equaliser.lowDecibels),
    normalised: (equaliser.lowDecibels + 12) / 24,
    capTone: 'white',
    small: true,
    dataAttributes: `data-knob="eq-low" data-channel="${channelIndex}"`,
  });
  const lowMidKnob =
    channel.variant === 'M460M'
      ? renderElmaKnob({
          label: 'LMF',
          valueText: formatDecibels(equaliser.lowMidDecibels),
          normalised: (equaliser.lowMidDecibels + 12) / 24,
          capTone: 'white',
          small: true,
          dataAttributes: `data-knob="eq-low-mid" data-channel="${channelIndex}"`,
        })
      : '';
  const highMidKnob = renderElmaKnob({
    label: channel.variant === 'M460M' ? 'HMF' : 'MF',
    valueText: formatDecibels(equaliser.highMidDecibels),
    normalised: (equaliser.highMidDecibels + 12) / 24,
    capTone: 'white',
    small: true,
    dataAttributes: `data-knob="eq-high-mid" data-channel="${channelIndex}"`,
  });
  const highKnob = renderElmaKnob({
    label: 'HF',
    valueText: formatDecibels(equaliser.highDecibels),
    normalised: (equaliser.highDecibels + 12) / 24,
    capTone: 'white',
    small: true,
    dataAttributes: `data-knob="eq-high" data-channel="${channelIndex}"`,
  });

  const directOutButton =
    channel.variant === 'M460M'
      ? `<button type="button" class="m460-round-key${channel.soundReinforcementDirectOut ? ' lit-amber' : ''}"
            data-action="toggle-direct-out" data-channel="${channelIndex}"
            aria-pressed="${channel.soundReinforcementDirectOut ? 'true' : 'false'}"
            title="5A14-054 Sound Reinforcement Direct Output">SR</button>`
      : '';

  return `
    <div class="m460-strip-block m460-eq-slot">
      <div class="m460-block-row">
        <span class="m460-block-title">${channel.variant === 'M460M' ? '4-126 EQ' : '3-BAND EQ'}</span>
        <div class="m460-round-cluster">
          <button type="button" class="m460-round-key${equaliser.enabled ? ' lit-green' : ''}"
            data-action="toggle-eq" data-channel="${channelIndex}"
            aria-pressed="${equaliser.enabled ? 'true' : 'false'}"
            title="Equalizer Insert">IN</button>
          ${directOutButton}
        </div>
      </div>
      <div class="m460-knob-grid${dimmedClass}">
        ${lowKnob}${lowMidKnob}${highMidKnob}${highKnob}
      </div>
    </div>`;
}

/** Renders the bipolar send knobs (before the fader to the left, after it to the right) for auxiliary, foldback, and interruptible foldback destinations. */
function renderSendSection(channel: ChannelStripState, channelIndex: number): string {
  const rows = SEND_DESTINATIONS.map((descriptor) => {
    const send = channel.sendControls[descriptor.identifier];
    const decibels = faderPositionToDecibels(send.level);
    const tone: 'amber' | 'blue' | 'grey' =
      descriptor.group === 'interruptible'
        ? 'amber'
        : descriptor.group === 'foldback'
          ? 'blue'
          : 'grey';
    const side = send.level <= 0 ? 'off' : send.beforeFader ? 'pre' : 'post';
    const place = side === 'off' ? 0 : (send.beforeFader ? -1 : 1) * send.level;
    return `
      <div class="m460-send-row${send.assigned ? ' active' : ' m460-dimmed'}" data-tap="${side}">
        <div class="m460-send-knob">
          <svg class="m460-send-scale" viewBox="-24 -24 48 48" aria-hidden="true"><path class="m460-send-pre" d="M-8 20.5A22 22 0 0 1 -14.7 -16.4"/><path class="m460-send-post" d="M8 20.5A22 22 0 0 0 14.7 -16.4"/></svg>
          ${renderElmaKnob({
            label: descriptor.shortLabel,
            valueText: !send.assigned || side === 'off' ? 'OFF' : `${side.toUpperCase()} ${formatDecibels(decibels)}`,
            normalised: send.level,
            angle: 180 - place * 150,
            capTone: tone,
            small: true,
            dataAttributes: `data-knob="send-level" data-channel="${channelIndex}" data-destination="${descriptor.identifier}"`,
          })}
          <button type="button" class="m460-send-push"
            data-action="toggle-crosspoint" data-channel="${channelIndex}" data-destination="${descriptor.identifier}"
            aria-pressed="${send.assigned ? 'true' : 'false'}"
            title="Push: ${escapeMarkup(descriptor.fullName)} off or on. Turn left PRE, right POST; double-click: the other tap"></button>
        </div>
      </div>`;
  }).join('');

  return `
    <div class="m460-strip-block">
      <div class="m460-block-title">SEND LEVELS</div>
      <div class="m460-send-grid">${rows}</div>
    </div>`;
}

/** Why the listen keys do nothing in the XTM (Ward-Beck XTM console) rack: there this console makes routes only, and hears nothing. */
const NOT_ACTING = 'Not acting: this M460 makes routes only. PFL, AFL and SOLO that act on sound are on the FADERS';

/**
 * Gives the PFL (pre-fader listen), AFL (after-fader listen) and SOLO keys of a strip. They act in the browser DSP
 * (digital signal processing) engine of the standalone page. In the XTM's rack (`listenActs` false) they are dead and
 * unlit, and say so.
 */
function listenKeys(channel: ChannelStripState, channelIndex: number, listenActs: boolean): string {
  const key = (action: string, label: string, lit: boolean, colour: string, title: string) =>
    `<button type="button" class="m460-cue-key${listenActs && lit ? ` lit-${colour}` : ''}" data-action="${action}" data-channel="${channelIndex}"
      aria-pressed="${listenActs && lit}" title="${listenActs ? title : NOT_ACTING}"${listenActs ? '' : ' disabled'}>${label}</button>`;
  return `<div class="m460-transport-keys">
          ${key('toggle-pfl', 'PFL', channel.beforeFaderListen, 'amber', 'Pre-Fader Listen to monitor bus')}
          ${key('toggle-channel-afl', 'AFL', channel.afterFaderListen, 'amber', 'After-Fader Listen to monitor bus')}
          ${key('toggle-solo', 'SOLO', channel.soloActive, 'blue', 'Solo in place')}
        </div>${listenActs ? '' : `<small class="m460-not-acting" title="${NOT_ACTING}">PFL · AFL · SOLO: NOT ACTING</small>`}`;
}

/** Renders one complete vertical Ward-Beck M460 / M460A / M460M channel strip column. */
export function renderChannelStrip(
  channel: ChannelStripState,
  channelIndex: number,
  tapFlows: readonly TapFlowSummary[], listenActs: boolean): string {
  const variantButtons = VARIANT_CHOICES.map(
    (variant) => `
      <button type="button" class="m460-variant-key${channel.variant === variant ? ' active' : ''}"
        data-action="set-variant" data-channel="${channelIndex}" data-variant="${variant}"
        aria-pressed="${channel.variant === variant ? 'true' : 'false'}">${variant}</button>`
  ).join('');

  const inputModeButtons = INPUT_MODES.map(
    (mode) => `
      <button type="button" class="m460-mode-key${channel.inputMode === mode ? ' active' : ''}"
        data-action="set-input-mode" data-channel="${channelIndex}" data-mode="${mode}"
        aria-pressed="${channel.inputMode === mode ? 'true' : 'false'}">${mode}</button>`
  ).join('');

  const sourceSelectOptions = SOURCE_OPTIONS.map(
    (option) =>
      `<option value="${option.value}"${channel.sourceKind === option.value ? ' selected' : ''}>${option.label}</option>`
  ).join('');

  const tapFlowPicker =
    channel.sourceKind === 'tap-flow'
      ? `<select class="m460-dot-select" data-action="set-tap-flow" data-channel="${channelIndex}" aria-label="Audio Tap flow for channel ${channel.channelNumber}">
          <option value="">PICK TAP FLOW</option>
          ${tapFlows
            .map(
              (flow) =>
                `<option value="${escapeMarkup(flow.flowIdentifier)}"${channel.tapFlowIdentifier === flow.flowIdentifier ? ' selected' : ''}>${escapeMarkup(flow.label)}</option>`
            )
            .join('')}
        </select>`
      : '';

  const gainKnob = renderElmaKnob({
    label: 'SENS',
    valueText: formatDecibels(channel.gainDecibels),
    normalised: (channel.gainDecibels + 20) / 50,
    capTone: 'red',
    dataAttributes: `data-knob="gain" data-channel="${channelIndex}"`,
  });

  const highPassKnob = renderElmaKnob({
    label: 'HPF',
    valueText: channel.highPassEnabled ? `${Math.round(channel.highPassHertz)} Hz` : 'OFF',
    normalised: (channel.highPassHertz - 40) / 210,
    capTone: 'grey',
    small: true,
    dataAttributes: `data-knob="hpf" data-channel="${channelIndex}"`,
  });

  const panText =
    Math.abs(channel.panPosition) < 0.04
      ? 'CENTER'
      : channel.panPosition < 0
        ? `L ${Math.round(Math.abs(channel.panPosition) * 100)}`
        : `R ${Math.round(channel.panPosition * 100)}`;

  const panKnob = renderElmaKnob({
    label: 'PAN',
    valueText: channel.panEnabled ? panText : 'BYP',
    normalised: (channel.panPosition + 1) / 2,
    capTone: 'white',
    small: true,
    dataAttributes: `data-knob="pan" data-channel="${channelIndex}"`,
  });

  const faderDecibels = faderPositionToDecibels(channel.faderLevel);
  const faderPercentage = clampNumber(channel.faderLevel, 0, 1) * 100;

  return `
    <section class="m460-strip" data-channel-strip="${channelIndex}" data-variant="${channel.variant}">
      ${renderRoutingAssignBank(channel, channelIndex)}
      <div class="m460-aluminium-rail" aria-hidden="true"></div>
      <div class="m460-input-module">
        <div class="m460-module-head">
          <span>WBS</span>
          <i class="m460-screw" aria-hidden="true"></i>
          <span class="m460-model-tag">${channel.variant}</span>
        </div>

        <div class="m460-variant-bar" role="group" aria-label="Module variant">${variantButtons}</div>

        <div class="m460-strip-block">
          <div class="m460-block-title">SOURCE &amp; PREAMP</div>
          <select class="m460-dot-select" data-action="set-source" data-channel="${channelIndex}" aria-label="Audio source for channel ${channel.channelNumber}">
            ${sourceSelectOptions}
          </select>
          ${tapFlowPicker}
          <div class="m460-mode-bar" role="group" aria-label="Input selector">${inputModeButtons}</div>
          <div class="m460-preamp-row">
            ${gainKnob}
            <div class="m460-preamp-side">
              ${highPassKnob}
              <div class="m460-round-cluster">
                <button type="button" class="m460-round-key${channel.phaseInverted ? ' lit-amber' : ''}"
                  data-action="toggle-phase" data-channel="${channelIndex}"
                  aria-pressed="${channel.phaseInverted ? 'true' : 'false'}"
                  title="Polarity Invert (180 degrees)">&Oslash;</button>
                <button type="button" class="m460-round-key${channel.highPassEnabled ? ' lit-green' : ''}"
                  data-action="toggle-hpf" data-channel="${channelIndex}"
                  aria-pressed="${channel.highPassEnabled ? 'true' : 'false'}"
                  title="High-Pass Filter SW17">HP</button>
              </div>
            </div>
          </div>
        </div>

        ${renderEqualiserSection(channel, channelIndex)}
        ${renderSendSection(channel, channelIndex)}

        <div class="m460-strip-block">
          <div class="m460-pan-row">
            ${panKnob}
            <button type="button" class="m460-round-key${channel.panEnabled ? ' lit-green' : ''}"
              data-action="toggle-pan" data-channel="${channelIndex}"
              aria-pressed="${channel.panEnabled ? 'true' : 'false'}"
              title="Pan Pot Insert">PAN</button>
          </div>
        </div>

        <div class="m460-meter-slot">
          ${renderAnalogMeter(`channel-${channelIndex}`, `CH ${channel.channelNumber}`, true)}
        </div>

        <div class="m460-fader-stage">
          <div class="m460-fader-scale" aria-hidden="true">
            <span>+10</span><span>0</span><span>-10</span><span>-20</span><span>-40</span><span>&infin;</span>
          </div>
          <div class="m460-fader-track-wrap">
            <input type="range" class="m460-fader-input" min="0" max="1" step="0.005"
              value="${channel.faderLevel.toFixed(3)}"
              data-action="set-fader" data-channel="${channelIndex}"
              aria-label="Channel ${channel.channelNumber} fader"
              style="--fader-fill:${faderPercentage.toFixed(1)}%" />
            <div class="m460-fader-readout">${escapeMarkup(formatDecibels(faderDecibels))}</div>
          </div>
        </div>

        ${listenKeys(channel, channelIndex, listenActs)}

        <button type="button" class="m460-chon-key${channel.channelOn ? ' lit' : ''}"
          data-action="toggle-channel-on" data-channel="${channelIndex}"
          aria-pressed="${channel.channelOn ? 'true' : 'false'}">
          ${channel.channelOn ? 'CH ON' : 'OFF'}
        </button>

        <input type="text" class="m460-scribble-tape" maxlength="10"
          value="${escapeMarkup(channel.label)}"
          data-action="set-label" data-channel="${channelIndex}"
          aria-label="Channel ${channel.channelNumber} scribble strip name" />

        <div class="m460-module-foot">
          <span>${channel.variant}</span>
          <i class="m460-screw" aria-hidden="true"></i>
        </div>
      </div>
    </section>`;
}

/** Handles rotary knob adjustments emitted from any M460 channel strip. */
export function applyStripKnobAdjustment(
  channel: ChannelStripState,
  knobName: string,
  deltaNormalised: number,
  resetToDefault: boolean,
  destination?: DestinationIdentifier
): ChannelStripState {
  if (knobName === 'gain') {
    const nextGain = resetToDefault ? 0 : clampNumber(channel.gainDecibels + deltaNormalised * 50, -20, 30);
    return { ...channel, gainDecibels: Math.round(nextGain * 2) / 2 };
  }
  if (knobName === 'hpf') {
    const nextHertz = resetToDefault ? 80 : clampNumber(channel.highPassHertz + deltaNormalised * 210, 40, 250);
    return { ...channel, highPassEnabled: true, highPassHertz: Math.round(nextHertz) };
  }
  if (knobName === 'pan') {
    const nextPan = resetToDefault ? 0 : clampNumber(channel.panPosition + deltaNormalised * 2, -1, 1);
    return { ...channel, panPosition: Math.round(nextPan * 100) / 100 };
  }
  if (knobName.startsWith('eq-')) {
    const adjustBand = (current: number): number =>
      resetToDefault ? 0 : Math.round(clampNumber(current + deltaNormalised * 24, -12, 12) * 2) / 2;
    const equaliser = { ...channel.equaliser, enabled: true };
    if (knobName === 'eq-low') equaliser.lowDecibels = adjustBand(equaliser.lowDecibels);
    if (knobName === 'eq-low-mid') equaliser.lowMidDecibels = adjustBand(equaliser.lowMidDecibels);
    if (knobName === 'eq-high-mid') equaliser.highMidDecibels = adjustBand(equaliser.highMidDecibels);
    if (knobName === 'eq-high') equaliser.highDecibels = adjustBand(equaliser.highDecibels);
    return { ...channel, equaliser };
  }
  if (knobName === 'send-level' && destination) {
    const currentSend = channel.sendControls[destination];
    // One place from -1 (PRE) through 0 (OFF) to +1 (POST). A double-click keeps the level and takes the other tap.
    const place = (currentSend.beforeFader ? -1 : 1) * currentSend.level;
    const turned = place === 0 ? deltaNormalised : clampNumber(place + deltaNormalised, -1, 1);
    const nextPlace = Math.abs(turned) < 0.01 ? 0 : turned;
    const nextLevel = resetToDefault ? currentSend.level : Math.abs(nextPlace);
    const nextBeforeFader = resetToDefault ? !currentSend.beforeFader : nextPlace === 0 ? currentSend.beforeFader : nextPlace < 0;
    return {
      ...channel,
      busAssignments: { ...channel.busAssignments, [destination]: true },
      sendControls: {
        ...channel.sendControls,
        [destination]: {
          ...currentSend,
          assigned: true,
          level: Math.round(nextLevel * 1000) / 1000,
          beforeFader: nextBeforeFader,
        },
      },
    };
  }
  return channel;
}
