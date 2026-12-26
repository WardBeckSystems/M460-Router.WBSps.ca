/*! Copyright (c) 2016 Tony Kuzub, contributor and maintainer (i@like.audio). Licensed under the Apache License, Version 2.0 (http://www.apache.org/licenses/LICENSE-2.0). Ward-Beck Systems is a trademark (Ward-Beck.com - Ward-Beck.ca). */
/**
 * M460-MX Crosspoint Router Matrix module.
 *
 * Displays all eight M460 input channels (rows) against all thirteen broadcast destinations
 * (programme, subgroups, auxiliary sends, foldback, and interruptible foldback) with authentic
 * Ward-Beck rectangular illuminated crosspoint keys, bi-directionally synchronised with the bus
 * and send switches on every M460 channel strip. Includes routing presets, undo, and four console
 * memory snapshots (A through D).
 */

import { DESTINATIONS, countActiveCrosspoints } from './state.ts';
import type { ConsoleState, RoutingPresetName } from './types.ts';
import { escapeMarkup } from '../../src/core/escape-markup.ts';

const PRESET_BUTTONS: readonly { readonly preset: RoutingPresetName; readonly label: string }[] = [
  { preset: 'broadcast', label: 'BROADCAST' },
  { preset: 'mix-minus', label: 'MIX-MINUS' },
  { preset: 'one-to-one', label: '1:1 DIRECT' },
  { preset: 'all-program', label: 'ALL PGM' },
  { preset: 'clear', label: 'CLEAR' },
];

const SNAPSHOT_SLOTS: readonly ('A' | 'B' | 'C' | 'D')[] = ['A', 'B', 'C', 'D'];

/** Renders the complete M460-MX crosspoint router matrix module. */
export function renderRouterMatrix(state: ConsoleState, canUndo: boolean): string {
  const activeCount = countActiveCrosspoints(state);

  const columnHeaders = DESTINATIONS.map((descriptor) => {
    const master = state.destinations.find((item) => item.identifier === descriptor.identifier);
    const mutedClass = master?.muted ? ' is-muted' : '';
    const interruptClass = master?.interruptActive ? ' is-interrupt' : '';
    return `
      <th scope="col" class="m460-mx-colhead ${descriptor.accentClass}${mutedClass}${interruptClass}">
        <div class="m460-mx-col-short">${escapeMarkup(descriptor.shortLabel)}</div>
        <div class="m460-mx-col-group">${escapeMarkup(descriptor.group.toUpperCase())}</div>
      </th>`;
  }).join('');

  const rows = state.channels
    .map((channel, channelIndex) => {
      const cells = DESTINATIONS.map((descriptor) => {
        const active = channel.busAssignments[descriptor.identifier];
        const send = channel.sendControls[descriptor.identifier];
        const toneClass = descriptor.group === 'bus' ? 'm460-xpt-white' : 'm460-xpt-yellow';
        const modeTag = descriptor.group === 'bus' ? '' : send.beforeFader ? 'P' : 'F';
        return `
          <td class="m460-mx-cell">
            <button type="button"
              class="m460-xpt-key ${toneClass}${active ? ' lit' : ''}"
              data-action="toggle-crosspoint"
              data-channel="${channelIndex}"
              data-destination="${descriptor.identifier}"
              aria-pressed="${active ? 'true' : 'false'}"
              title="CH ${channel.channelNumber} (${escapeMarkup(channel.label)}) -> ${escapeMarkup(descriptor.fullName)}">
              <span class="m460-xpt-led" aria-hidden="true"></span>
              <span class="m460-xpt-tag">${active ? (modeTag || 'ON') : ''}</span>
            </button>
          </td>`;
      }).join('');

      return `
        <tr class="m460-mx-row${channel.channelOn ? ' is-live' : ''}">
          <th scope="row" class="m460-mx-rowhead">
            <span class="m460-mx-signal-led" data-row-signal="${channelIndex}" aria-hidden="true"></span>
            <span class="m460-mx-chnum">CH ${channel.channelNumber}</span>
            <span class="m460-mx-chname">${escapeMarkup(channel.label)}</span>
            <span class="m460-mx-chvar">${channel.variant}</span>
          </th>
          ${cells}
        </tr>`;
    })
    .join('');

  const presetControls = PRESET_BUTTONS.map(
    (entry) => `
      <button type="button" class="m460-toolbar-key"
        data-action="apply-preset" data-preset="${entry.preset}">${entry.label}</button>`
  ).join('');

  const snapshotControls = SNAPSHOT_SLOTS.map((slot) => {
    const saved = Boolean(state.snapshots[slot]);
    return `
      <div class="m460-snap-pair">
        <button type="button" class="m460-toolbar-key${saved ? ' lit-amber' : ''}"
          data-action="recall-snapshot" data-slot="${slot}"
          title="${saved ? `Recall memory ${slot}` : `Memory ${slot} is empty`}">MEM ${slot}</button>
        <button type="button" class="m460-toolbar-mini"
          data-action="save-snapshot" data-slot="${slot}"
          title="Store current console and router state into memory ${slot}">STO</button>
      </div>`;
  }).join('');

  return `
    <section class="m460-panel m460-matrix-module" aria-label="M460-MX Crosspoint Router Matrix">
      <div class="m460-module-head">
        <span>WBS</span>
        <i class="m460-screw" aria-hidden="true"></i>
        <span>M460-MX CROSSPOINT ROUTER</span>
      </div>

      <div class="m460-matrix-toolbar">
        <div class="m460-toolbar-group">
          <span class="m460-toolbar-label">PRESETS</span>
          ${presetControls}
        </div>
        <div class="m460-toolbar-group">
          <span class="m460-toolbar-label">SNAPSHOTS</span>
          ${snapshotControls}
        </div>
        <div class="m460-toolbar-group">
          <button type="button" class="m460-toolbar-key" data-action="undo"${canUndo ? '' : ' disabled'} title="Undo last routing change (Ctrl+Z)">UNDO</button>
          <span class="m460-dot-counter">${activeCount} XPT</span>
        </div>
      </div>

      <div class="m460-matrix-wrap">
        <table class="m460-mx-table">
          <thead>
            <tr>
              <th scope="col" class="m460-mx-corner">INPUT &rarr; DEST</th>
              ${columnHeaders}
            </tr>
          </thead>
          <tbody>${rows}</tbody>
        </table>
      </div>

      <div class="m460-module-foot">
        <span>8 &times; 13 BUS / AUX / FB / IFB MATRIX</span>
        <i class="m460-screw" aria-hidden="true"></i>
      </div>
    </section>`;
}
