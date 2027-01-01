/*! Copyright (c) 2016 Tony Kuzub, contributor and maintainer (i@like.audio). Licensed under the Apache License, Version 2.0 (http://www.apache.org/licenses/LICENSE-2.0). Ward-Beck Systems is a trademark (Ward-Beck.com - Ward-Beck.ca). */
/**
 * M460-BUS Master Output, Foldback, and Interruptible Foldback Talkback module.
 *
 * Provides master output strips with live square analog meters, master gain knobs, mute and
 * after-fader listen keys, Audio Tap router output slot mapping (outputs 1 through 12), and
 * dedicated interruptible foldback producer talkback controls with configurable programme dim
 * depth (-12, -18, -24, and full cut).
 */

import { renderAnalogMeter, renderElmaKnob } from './controls.ts';
import { clampNumber, faderPositionToDecibels, formatDecibels } from './state.ts';
import type { ConsoleState, DestinationGroup, DestinationMasterState } from './types.ts';
import { escapeMarkup } from '../../src/core/escape-markup.ts';

const GROUP_SECTIONS: readonly { readonly group: DestinationGroup; readonly heading: string }[] = [
  { group: 'bus', heading: 'PROGRAM & SUBGROUP BUSES' },
  { group: 'auxiliary', heading: 'AUXILIARY SENDS (AUX 1-4)' },
  { group: 'foldback', heading: 'STUDIO FOLDBACK (FB 1-2)' },
  { group: 'interruptible', heading: 'INTERRUPTIBLE FOLDBACK (IFB 1-2)' },
];

const DIM_DEPTH_OPTIONS: readonly { readonly decibels: number; readonly label: string }[] = [
  { decibels: -12, label: '-12' },
  { decibels: -18, label: '-18' },
  { decibels: -24, label: '-24' },
  { decibels: -96, label: 'CUT' },
];

/** Renders one master destination card (Program, Subgroup, Auxiliary, Foldback, or interruptible foldback). */
function renderDestinationCard(master: DestinationMasterState, assignedChannels: number, listenActs: boolean): string {
  const decibels = faderPositionToDecibels(master.level);
  const capTone: 'red' | 'amber' | 'blue' | 'white' =
    master.identifier === 'program'
      ? 'red'
      : master.group === 'interruptible'
        ? 'amber'
        : master.group === 'foldback'
          ? 'blue'
          : 'white';

  const masterKnob = renderElmaKnob({
    label: 'LEVEL',
    valueText: master.muted ? 'MUTED' : formatDecibels(decibels),
    normalised: master.level,
    capTone,
    small: true,
    dataAttributes: `data-knob="master-level" data-destination="${master.identifier}"`,
  });

  const routerSlotOptions = Array.from({ length: 13 }, (_, slotIndex) => {
    const label = slotIndex === 0 ? 'LOCAL' : `RTR ${slotIndex}`;
    return `<option value="${slotIndex}"${master.tapRouterOutput === slotIndex ? ' selected' : ''}>${label}</option>`;
  }).join('');

  const interruptControls =
    master.group === 'interruptible'
      ? `
        <div class="m460-ifb-box">
          <button type="button" class="m460-talk-key${master.interruptActive ? ' lit' : ''}"
            data-action="toggle-ifb-interrupt" data-destination="${master.identifier}"
            aria-pressed="${master.interruptActive ? 'true' : 'false'}"
            title="Interrupt ${escapeMarkup(master.shortLabel)}: duck programme feed and inject producer talkback">
            ${master.interruptActive ? 'TALKING' : 'INTERRUPT'}
          </button>
          <div class="m460-dim-bar" role="group" aria-label="IFB dim depth">
            ${DIM_DEPTH_OPTIONS.map(
              (option) => `
                <button type="button" class="m460-mini-pill${master.interruptDimDecibels === option.decibels ? ' lit' : ''}"
                  data-action="set-ifb-dim" data-destination="${master.identifier}" data-decibels="${option.decibels}">${option.label}</button>`
            ).join('')}
          </div>
        </div>`
      : '';

  return `
    <div class="m460-dest-card m460-group-${master.group}${master.muted ? ' is-muted' : ''}${master.interruptActive ? ' is-interrupt' : ''}">
      <div class="m460-dest-head">
        <span class="m460-dest-name">${escapeMarkup(master.shortLabel)}</span>
        <span class="m460-dest-count">${assignedChannels} IN</span>
      </div>
      ${renderAnalogMeter(`destination-${master.identifier}`, master.shortLabel, true)}
      <div class="m460-dest-controls">
        ${masterKnob}
        <div class="m460-dest-buttons">
          <button type="button" class="m460-cue-key${listenActs && master.afterFaderListen ? ' lit-amber' : ''}"
            data-action="toggle-afl" data-destination="${master.identifier}"
            aria-pressed="${listenActs && master.afterFaderListen ? 'true' : 'false'}"
            title="${listenActs ? 'After-Fader Listen on monitor bus' : 'Not acting: this M460 makes routes only'}"${listenActs ? '' : ' disabled'}>AFL</button>
          <button type="button" class="m460-cue-key${master.muted ? ' lit-red' : ''}"
            data-action="toggle-dest-mute" data-destination="${master.identifier}"
            aria-pressed="${master.muted ? 'true' : 'false'}"
            title="Mute destination output">MUTE</button>
          <select class="m460-rtr-select" data-action="set-tap-output" data-destination="${master.identifier}"
            aria-label="Audio Tap router output for ${escapeMarkup(master.shortLabel)}">
            ${routerSlotOptions}
          </select>
        </div>
      </div>
      ${interruptControls}
    </div>`;
}

/** The clear key of the standalone page: it clears the listen keys of this page's own console. */
const STANDALONE_CLEAR_KEY = '<button type="button" class="m460-toolbar-key" data-action="clear-listen">CLEAR PFL/AFL</button>';

/**
 * Gives the SOLO CLEAR key of the M460 in the console (XTM (Ward-Beck XTM console) issue 404). `words`: what is lit in
 * the console, as the console names it (`PFL 3, 7; SOLO 12`), '' for nothing, or null when the console gave the rack
 * no listen keys: the key is then dead and says why.
 *
 * Why: the key is a door to the one SOLO CLEAR of the console, so it is lit from the console and never from this page.
 */
export function rackClearKey(words: string | null): string {
  if (words === null) return '<button type="button" class="m460-toolbar-key" data-action="clear-listen" disabled title="SOLO CLEAR: the console gave this rack no listen keys">SOLO CLEAR</button>';
  const name = words ? `SOLO CLEAR: ${words}` : 'SOLO CLEAR: no SOLO, PFL or AFL is on';
  return `<button type="button" class="m460-toolbar-key${words ? ' lit-amber' : ''}" data-action="clear-listen" aria-label="${escapeMarkup(name)}" title="${escapeMarkup(name)}">SOLO CLEAR</button>`;
}

/** Renders the complete M460-BUS master output, control-room monitor, and talkback module. */
export function renderMasterBuses(state: ConsoleState, listenActs: boolean, clearKey: string = STANDALONE_CLEAR_KEY): string {
  const sections = GROUP_SECTIONS.map((section) => {
    const cards = state.destinations
      .filter((master) => master.group === section.group)
      .map((master) => {
        const assignedCount = state.channels.filter(
          (channel) => channel.busAssignments[master.identifier]
        ).length;
        return renderDestinationCard(master, assignedCount, listenActs);
      })
      .join('');
    return `
      <div class="m460-dest-group">
        <div class="m460-group-heading">${section.heading}</div>
        <div class="m460-dest-grid">${cards}</div>
      </div>`;
  }).join('');

  const monitorKnob = renderElmaKnob({
    label: 'MON LVL',
    valueText: state.monitorDimmed ? 'DIM -18' : formatDecibels(faderPositionToDecibels(state.monitorLevel)),
    normalised: state.monitorLevel,
    capTone: 'white',
    small: true,
    dataAttributes: 'data-knob="monitor-level"',
  });

  const talkbackKnob = renderElmaKnob({
    label: 'TB LVL',
    valueText: `${Math.round(state.talkbackLevel * 100)}%`,
    normalised: state.talkbackLevel,
    capTone: 'amber',
    small: true,
    dataAttributes: 'data-knob="talkback-level"',
  });

  const listeningLabel = (() => {
    if (!listenActs) return 'PFL · AFL: NOT ACTING HERE';
    const beforeChannel = state.channels.find((channel) => channel.beforeFaderListen);
    if (beforeChannel) return `PFL: CH ${beforeChannel.channelNumber} (${beforeChannel.label})`;
    const afterChannel = state.channels.find((channel) => channel.afterFaderListen);
    if (afterChannel) return `AFL: CH ${afterChannel.channelNumber} (${afterChannel.label})`;
    const afterBus = state.destinations.find((master) => master.afterFaderListen);
    if (afterBus) return `AFL: ${afterBus.shortLabel}`;
    return 'MONITOR: PGM STEREO';
  })();

  return `
    <section class="m460-panel m460-master-module" aria-label="M460-BUS Master Outputs and IFB Control">
      <div class="m460-module-head">
        <span>WBS</span>
        <i class="m460-screw" aria-hidden="true"></i>
        <span>M460-BUS MASTER / AUX / FB / IFB</span>
      </div>

      <div class="m460-control-room-bar">
        <div class="m460-cr-meter-box">
          ${renderAnalogMeter('monitor-bus', 'CONTROL ROOM', false)}
          <div class="m460-cr-status">${escapeMarkup(listeningLabel)}</div>
        </div>
        <div class="m460-cr-knobs">
          ${monitorKnob}
          ${talkbackKnob}
        </div>
        <div class="m460-cr-keys">
          <button type="button" class="m460-toolbar-key${state.monitorDimmed ? ' lit-amber' : ''}"
            data-action="toggle-monitor-dim" aria-pressed="${state.monitorDimmed ? 'true' : 'false'}">DIM -18</button>
          <button type="button" class="m460-toolbar-key${state.talkbackToFoldback ? ' lit-red' : ''}"
            data-action="toggle-tb-foldback" aria-pressed="${state.talkbackToFoldback ? 'true' : 'false'}">TB &rarr; FB 1/2</button>
          ${clearKey}
        </div>
      </div>

      <div class="m460-dest-sections">${sections}</div>

      <div class="m460-module-foot">
        <span>MASTER BUSES, SENDS &amp; INTERRUPTIBLE FOLDBACK</span>
        <i class="m460-screw" aria-hidden="true"></i>
      </div>
    </section>`;
}

/** Handles rotary knob adjustments for master destination levels, control room monitor, and talkback. */
export function applyMasterKnobAdjustment(
  currentLevel: number,
  deltaNormalised: number,
  resetToDefault: boolean,
  defaultLevel = 0.78
): number {
  if (resetToDefault) return defaultLevel;
  return Math.round(clampNumber(currentLevel + deltaNormalised, 0, 1) * 1000) / 1000;
}
