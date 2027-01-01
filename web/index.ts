/*! Copyright (c) 2016 Tony Kuzub, contributor and maintainer (i@like.audio). Licensed under the Apache License, Version 2.0 (http://www.apache.org/licenses/LICENSE-2.0). Ward-Beck Systems is a trademark (Ward-Beck.com - Ward-Beck.ca). */
/**
 * Public entry module for the standalone Ward-Beck M460 Console and Crosspoint Router.
 *
 * Mounts the full eight-channel M460 / M460A / M460M console bay alongside the M460-MX
 * crosspoint router matrix and M460-BUS master output / foldback / interruptible foldback
 * controller. Works completely offline with the built-in browser DSP (Digital Signal Processing)
 * engine and optionally mirrors routed outputs to an Audio Tap server.
 */

import './m460-router.css';
import { M460AudioEngine } from './audio-engine.ts';
import { bindRotaryKnobs, updateAnalogMeterElement } from './controls.ts';
import { applyStripKnobAdjustment, renderChannelStrip } from './m460-strip.ts';
import { applyMasterKnobAdjustment, rackClearKey, renderMasterBuses } from './master-buses.ts';
import { renderRouterMatrix } from './router-matrix.ts';
import {
  ConsoleStore,
  DESTINATIONS,
  applyRoutingPreset,
  recallSnapshot,
  saveSnapshot,
  setCrosspointAssignment,
  updateChannelSend,
  updateChannelStrip,
  updateDestinationMaster,
} from './state.ts';
import { startRackRouting } from './rack-routing.ts';
import { TapRouterBridge } from './tap-bridge.ts';
import type {
  ChannelSourceKind,
  ConsoleViewMode,
  DestinationIdentifier,
  InputSelectorMode,
  ModuleVariant,
  RoutingPresetName,
} from './types.ts';
import { escapeMarkup } from '../../src/core/escape-markup.ts';
import { tapOrHold, type HeldKey } from '../../src/core/tap-or-hold.ts';
import { boardSource } from '../../src/modules/board-parts.ts';

export interface MountedM460Router {
  readonly store: ConsoleStore;
  readonly audioEngine: M460AudioEngine;
  readonly tapBridge: TapRouterBridge;
  readonly dispose: () => void;
}

/**
 * How the console is mounted. `rack`: inside the XTM (Ward-Beck XTM console), as rack modules (a WBS (Ward-Beck
 * Systems) top with the model on each: M460 / M460A / M460M strips, M460-MX, M460-BUS), with the Tap at `tapBase`.
 *
 * Why (user, 2026-12-20: "Rack view, Tap audio"): in the XTM the levels and the routing come from the Tap only, so the
 * rack has no browser engine (no tones, no noise, no microphone) and no needle moves that the Tap did not measure. The
 * standalone page keeps its engine.
 */
export interface MountOptions { readonly rack?: { readonly tapBase: string; readonly listenKeys?: ConsoleListenKeys } }

/**
 * The listen keys of the console, as the console hands them to the rack (XTM issue 404). `lit` gives the words for what
 * is lit (`PFL 3, 7; SOLO 12`), or '' for nothing. `clear` is SOLO CLEAR: it gives false when the Tap did not take it.
 * `onChange` calls the listener when a key of the console changed.
 *
 * Why: this module must still build alone, so it does not import the client of the console.
 */
export interface ConsoleListenKeys { lit(): string; clear(): Promise<boolean>; onChange(listener: () => void): void }

/** The words at the foot of each rack module (what it does). */
const RACK_DOES: Record<string, string> = { M460: 'M460 INPUT', M460A: 'M460A INPUT', M460M: 'M460M INPUT/EQ' };

/** Wraps `inner` as one rack module of the XTM: the WBS top with `model`, `units` wide, what it does at the foot. */
const rackModule = (model: string, units: number, does: string, inner: string, extraClass = ''): string =>
  `<section class="wbs-mod m460-rack-mod ${extraClass}" data-rack-units="${units}" style="--rack-units:${units}" aria-label="${escapeMarkup(`${model} ${does}`)}">
    <div class="wbs-mod-top"><span>WBS</span><i class="wbs-screw"></i><span>${escapeMarkup(model)}</span></div>
    ${inner}
    <div class="wbs-mod-does">${escapeMarkup(does)}</div>
  </section>`;

/** Tells the circuit boards about the strips of the rack: each shows its routing there (m460-circuit.ts). */
function shareBoards(container: HTMLElement, store: ConsoleStore, tapBridge: TapRouterBridge, tapBase: string): void {
  boardSource({
    root: container,
    of: (moduleElement) => {
      const strip = moduleElement.querySelector<HTMLElement>('[data-channel-strip]');
      if (!strip) return null;
      const index = Number(strip.dataset.channelStrip), channel = store.getState().channels[index]!;
      const sourceName = (): string => {
        const current = store.getState().channels[index]!;
        if (current.sourceKind !== 'tap-flow') return current.sourceKind.toUpperCase();
        return tapBridge.getSnapshot().flows.find((flow) => flow.flowIdentifier === current.tapFlowIdentifier)?.label ?? (current.tapFlowIdentifier || 'NO SOURCE');
      };
      return { model: channel.variant, copy: index + 1, open: async () => (await import('./m460-circuit.ts')).routingBoardExtra(store, index, tapBase, sourceName) };
    },
  });
}

/** Mounts the Ward-Beck M460 Console and Router inside the given container element: the standalone page, or the XTM's rack (`options.rack`). */
export function mountM460Router(container: HTMLElement, options: MountOptions = {}): MountedM460Router {
  const rack = options.rack;
  // the rack shows the routing that the console started (rack-routing.ts); the standalone page has its own
  const { store, tapBridge } = rack ? startRackRouting(rack.tapBase) : { store: new ConsoleStore(), tapBridge: new TapRouterBridge() };
  const audioEngine = new M460AudioEngine();

  const ownTapAddress = rack ? '' : store.getState().tapBaseAddress;
  if (ownTapAddress) {
    tapBridge.configure(ownTapAddress);
  }

  let animationHandle: number | null = null;

  const renderAll = (): void => {
    const state = store.getState();
    const tapSnapshot = tapBridge.getSnapshot();
    const stripsMarkup = state.channels
      .map((channel, index) => renderChannelStrip(channel, index, tapSnapshot.flows, !rack))
      .join('');

    if (rack) {
      // the rack: one module for each strip, then the matrix and the master (each with its model on the top)
      const strips = state.channels
        .map((channel, index) => rackModule(channel.variant, 2, RACK_DOES[channel.variant] ?? 'INPUT', renderChannelStrip(channel, index, tapSnapshot.flows, !rack), 'm460-rack-strip'))
        .join('');
      container.innerHTML = `<div class="wbs-bay m460-rack-bay" data-view="split">${strips}${rackModule('M460-MX', 5, 'ROUTER MATRIX', renderRouterMatrix(state, store.canUndo()), 'm460-rack-matrix')}${rackModule('M460-BUS', 5, 'BUS & IFB MASTER', renderMasterBuses(state, false, rackClearKey(rack.listenKeys ? rack.listenKeys.lit() : null)), 'm460-rack-master')}</div>`;
      return;
    }

    container.innerHTML = `
      <div class="m460-shell" data-view="${state.viewMode}">
        <header class="m460-topbar">
          <div class="m460-brand-block">
            <div class="m460-logo-badge">WBS</div>
            <div>
              <div class="m460-brand-title">M460 Console &amp; Crosspoint Router</div>
              <div class="m460-brand-sub">Standalone M460 / M460A / M460M Strips &middot; Buses, Auxes, Foldback &amp; IFB</div>
            </div>
          </div>
          <div class="m460-topbar-controls">
            <div class="m460-segmented" role="group" aria-label="Workspace view">
              <button type="button" data-action="set-view" data-view="split" class="${state.viewMode === 'split' ? 'active' : ''}">Split</button>
              <button type="button" data-action="set-view" data-view="console" class="${state.viewMode === 'console' ? 'active' : ''}">M460 Strips</button>
              <button type="button" data-action="set-view" data-view="router" class="${state.viewMode === 'router' ? 'active' : ''}">Router &amp; Buses</button>
            </div>
            <button type="button" class="m460-power-btn${state.audioRunning ? ' lit' : ''}" data-action="toggle-audio">
              ${state.audioRunning ? 'AUDIO LIVE' : 'START AUDIO'}
            </button>
            <input type="text" class="m460-tap-input" data-action="set-tap-address"
              value="${escapeMarkup(state.tapBaseAddress)}"
              placeholder="Tap URL (optional)"
              aria-label="Optional Audio Tap server address" />
            <span class="m460-tap-pill${tapSnapshot.online ? ' online' : ''}">${escapeMarkup(tapSnapshot.lastSyncText)}</span>
            <button type="button" class="m460-toolbar-key" data-action="export-json" title="Download console state file">EXPORT</button>
          </div>
        </header>

        <main class="m460-workspace">
          <div class="m460-console-bay" aria-label="M460 Input Channels">${stripsMarkup}</div>
          <div class="m460-router-bay">
            ${renderRouterMatrix(state, store.canUndo())}
            ${renderMasterBuses(state, !rack)}
          </div>
        </main>
      </div>`;
  };

  const handleStateSync = (): void => {
    const state = store.getState();
    if (!rack) { audioEngine.applyState(state); void tapBridge.syncRouting(state); }
    else void import('./m460-circuit.ts').then((circuit) => circuit.syncTrackFeeds(rack.tapBase, state.channels));
    renderAll();
  };

  const unsubscribeStore = store.subscribe(handleStateSync);
  if (rack) {
    // what the strips have at the start: the track feeds then follow each change (m460-circuit.ts)
    void import('./m460-circuit.ts').then((circuit) => circuit.syncTrackFeeds(rack.tapBase, store.getState().channels));
    shareBoards(container, store, tapBridge, rack.tapBase);
    rack.listenKeys?.onChange(() => renderAll());
  }
  const unsubscribeTap = tapBridge.subscribe(() => {
    renderAll();
    if (!rack) void tapBridge.syncRouting(store.getState());
  });

  /** The listen keys of a strip: the action of the key, and the field of the channel that it sets. */
  const STRIP_LISTEN_FIELDS: Record<string, 'beforeFaderListen' | 'afterFaderListen' | 'soloActive'> = { 'toggle-pfl': 'beforeFaderListen', 'toggle-channel-afl': 'afterFaderListen', 'toggle-solo': 'soloActive' };
  /** Gives the held key of the listen key under `target`, or null: another key, or a dead key (the XTM's rack). */
  const listenKeyAt = (target: Element): HeldKey | null => {
    const button = target.closest<HTMLButtonElement>('[data-action]');
    if (!button || button.disabled) return null;
    const action = button.dataset.action ?? '', channelIndex = Number(button.dataset.channel ?? -1);
    const destination = button.dataset.destination as DestinationIdentifier | undefined;
    const field = STRIP_LISTEN_FIELDS[action];
    if (field && channelIndex >= 0) {
      return {
        name: `m460/${channelIndex + 1}/${field}`,
        manner: 'tap_or_hold',
        lit: !!store.getState().channels[channelIndex]?.[field],
        turn: (on) => store.update((state) => updateChannelStrip(state, channelIndex, (channel) => ({ ...channel, [field]: on })), false),
      };
    }
    if (action === 'toggle-afl' && destination) {
      return {
        name: `m460/master/${destination}/afterFaderListen`,
        manner: 'tap_or_hold',
        lit: !!store.getState().destinations.find((master) => master.identifier === destination)?.afterFaderListen,
        turn: (on) => store.update((state) => updateDestinationMaster(state, destination, (master) => ({ ...master, afterFaderListen: on })), false),
      };
    }
    return null;
  };

  // Event delegation for clicks across strips, matrix, and master bus controls.
  const onClick = (event: MouseEvent): void => {
    const button = (event.target as HTMLElement | null)?.closest<HTMLButtonElement>('[data-action]');
    if (!button) return;
    const action = button.dataset.action ?? '';
    const channelIndex = Number(button.dataset.channel ?? -1);
    const destination = button.dataset.destination as DestinationIdentifier | undefined;

    if (action === 'set-view') {
      const nextView = (button.dataset.view ?? 'split') as ConsoleViewMode;
      store.setViewMode(nextView);
      return;
    }

    if (action === 'toggle-audio') {
      const currentlyRunning = store.getState().audioRunning;
      if (currentlyRunning) {
        void audioEngine.stop().then(() => {
          store.update((state) => ({ ...state, audioRunning: false }), false);
        });
      } else {
        void audioEngine.start(store.getState()).then(() => {
          store.update((state) => ({ ...state, audioRunning: true }), false);
        });
      }
      return;
    }

    if (action === 'export-json') {
      const blob = new Blob([JSON.stringify(store.getState(), null, 2)], { type: 'application/json' });
      const address = URL.createObjectURL(blob);
      const anchor = document.createElement('a');
      anchor.href = address;
      anchor.download = 'm460-router-console.json';
      anchor.click();
      URL.revokeObjectURL(address);
      return;
    }

    if (action === 'toggle-crosspoint' && channelIndex >= 0 && destination) {
      store.update((state) => {
        const current = state.channels[channelIndex]?.busAssignments[destination] ?? false;
        return setCrosspointAssignment(state, channelIndex, destination, !current);
      });
      return;
    }

    if (action === 'set-variant' && channelIndex >= 0) {
      const variant = (button.dataset.variant ?? 'M460') as ModuleVariant;
      store.update((state) =>
        updateChannelStrip(state, channelIndex, (channel) => ({
          ...channel,
          variant,
          equaliser: {
            ...channel.equaliser,
            enabled: variant !== 'M460' ? true : false,
          },
        }))
      );
      return;
    }

    if (action === 'set-input-mode' && channelIndex >= 0) {
      const mode = (button.dataset.mode ?? 'LINE') as InputSelectorMode;
      store.update((state) =>
        updateChannelStrip(state, channelIndex, (channel) => ({ ...channel, inputMode: mode }))
      );
      return;
    }

    if (action === 'toggle-phase' && channelIndex >= 0) {
      store.update((state) =>
        updateChannelStrip(state, channelIndex, (channel) => ({
          ...channel,
          phaseInverted: !channel.phaseInverted,
        }))
      );
      return;
    }

    if (action === 'toggle-hpf' && channelIndex >= 0) {
      store.update((state) =>
        updateChannelStrip(state, channelIndex, (channel) => ({
          ...channel,
          highPassEnabled: !channel.highPassEnabled,
        }))
      );
      return;
    }

    if (action === 'toggle-eq' && channelIndex >= 0) {
      store.update((state) =>
        updateChannelStrip(state, channelIndex, (channel) => ({
          ...channel,
          equaliser: { ...channel.equaliser, enabled: !channel.equaliser.enabled },
        }))
      );
      return;
    }

    if (action === 'toggle-direct-out' && channelIndex >= 0) {
      store.update((state) =>
        updateChannelStrip(state, channelIndex, (channel) => ({
          ...channel,
          soundReinforcementDirectOut: !channel.soundReinforcementDirectOut,
        }))
      );
      return;
    }

    if (action === 'toggle-pan' && channelIndex >= 0) {
      store.update((state) =>
        updateChannelStrip(state, channelIndex, (channel) => ({
          ...channel,
          panEnabled: !channel.panEnabled,
        }))
      );
      return;
    }

    if (action === 'toggle-channel-on' && channelIndex >= 0) {
      store.update((state) =>
        updateChannelStrip(state, channelIndex, (channel) => ({
          ...channel,
          channelOn: !channel.channelOn,
        }))
      );
      return;
    }

    if (action === 'apply-preset') {
      const preset = (button.dataset.preset ?? 'broadcast') as RoutingPresetName;
      store.update((state) => applyRoutingPreset(state, preset));
      return;
    }

    if (action === 'save-snapshot') {
      const slot = (button.dataset.slot ?? 'A') as 'A' | 'B' | 'C' | 'D';
      store.update((state) => saveSnapshot(state, slot), false);
      return;
    }

    if (action === 'recall-snapshot') {
      const slot = (button.dataset.slot ?? 'A') as 'A' | 'B' | 'C' | 'D';
      store.update((state) => recallSnapshot(state, slot));
      return;
    }

    if (action === 'undo') {
      store.undo();
      return;
    }

    if (action === 'toggle-dest-mute' && destination) {
      store.update((state) =>
        updateDestinationMaster(state, destination, (master) => ({
          ...master,
          muted: !master.muted,
        }))
      );
      return;
    }

    if (action === 'toggle-ifb-interrupt' && destination) {
      store.update((state) =>
        updateDestinationMaster(state, destination, (master) => ({
          ...master,
          interruptActive: !master.interruptActive,
        }))
      );
      return;
    }

    if (action === 'set-ifb-dim' && destination) {
      const decibels = Number(button.dataset.decibels ?? -18);
      store.update((state) =>
        updateDestinationMaster(state, destination, (master) => ({
          ...master,
          interruptDimDecibels: decibels,
        }))
      );
      return;
    }

    if (action === 'toggle-monitor-dim') {
      store.update((state) => ({ ...state, monitorDimmed: !state.monitorDimmed }), false);
      return;
    }

    if (action === 'toggle-tb-foldback') {
      store.update((state) => ({ ...state, talkbackToFoldback: !state.talkbackToFoldback }), false);
      return;
    }

    if (action === 'clear-listen' && rack) {
      // In the console the key is a door to the one SOLO CLEAR: no step for UNDO here, and the lamp follows the Tap.
      void rack.listenKeys?.clear().then(renderAll);
      return;
    }

    if (action === 'clear-listen') {
      store.update((state) => ({
        ...state,
        channels: state.channels.map((channel) => ({ ...channel, beforeFaderListen: false, afterFaderListen: false, soloActive: false })),
        destinations: state.destinations.map((master) => ({ ...master, afterFaderListen: false })),
      }));
    }
  };

  // Event delegation for faders, selects, scribble strip labels, and Tap server address.
  const onChange = (event: Event): void => {
    const element = event.target as HTMLInputElement | HTMLSelectElement | null;
    if (!element || !element.dataset.action) return;
    const action = element.dataset.action;
    const channelIndex = Number(element.dataset.channel ?? -1);
    const destination = element.dataset.destination as DestinationIdentifier | undefined;

    if (action === 'set-source' && channelIndex >= 0) {
      const sourceKind = element.value as ChannelSourceKind;
      store.update((state) =>
        updateChannelStrip(state, channelIndex, (channel) => ({ ...channel, sourceKind }))
      );
      return;
    }

    if (action === 'set-tap-flow' && channelIndex >= 0) {
      const tapFlowIdentifier = element.value;
      store.update((state) =>
        updateChannelStrip(state, channelIndex, (channel) => ({ ...channel, tapFlowIdentifier }))
      );
      return;
    }

    if (action === 'set-label' && channelIndex >= 0) {
      const nextLabel = element.value.trim().toUpperCase() || `CH ${channelIndex + 1}`;
      store.update((state) =>
        updateChannelStrip(state, channelIndex, (channel) => ({ ...channel, label: nextLabel }))
      );
      return;
    }

    if (action === 'set-tap-output' && destination) {
      const outputSlot = Number(element.value);
      store.update((state) =>
        updateDestinationMaster(state, destination, (master) => ({
          ...master,
          tapRouterOutput: Number.isFinite(outputSlot) ? outputSlot : 0,
        }))
      );
      return;
    }

    if (action === 'set-tap-address') {
      const address = element.value.trim();
      store.update((state) => ({ ...state, tapBaseAddress: address }), false);
      tapBridge.configure(address);
    }
  };

  const onInput = (event: Event): void => {
    const element = event.target as HTMLInputElement | null;
    if (!element || element.dataset.action !== 'set-fader') return;
    const channelIndex = Number(element.dataset.channel ?? -1);
    const level = Number(element.value);
    if (channelIndex < 0 || !Number.isFinite(level)) return;
    store.update(
      (state) => updateChannelStrip(state, channelIndex, (channel) => ({ ...channel, faderLevel: level })),
      false
    );
  };

  const onKeyDown = (event: KeyboardEvent): void => {
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'z') {
      const activeTag = document.activeElement?.tagName ?? '';
      if (activeTag === 'INPUT' || activeTag === 'TEXTAREA') return;
      event.preventDefault();
      store.undo();
    }
  };

  // PFL, AFL and SOLO of a strip and AFL of a master: a tap latches, a hold is momentary (the console's one rule for
  // listen keys, XTM issue 405). They make no undo step: a listen key is of the moment.
  tapOrHold(container, listenKeyAt);
  container.addEventListener('click', onClick);
  container.addEventListener('change', onChange);
  container.addEventListener('input', onInput);
  window.addEventListener('keydown', onKeyDown);

  bindRotaryKnobs(container, (knobElement, deltaNormalised, resetToDefault) => {
    const knobName = knobElement.dataset.knob ?? '';
    const channelIndex = Number(knobElement.dataset.channel ?? -1);
    const destination = knobElement.dataset.destination as DestinationIdentifier | undefined;

    if (knobName === 'master-level' && destination) {
      store.update(
        (state) =>
          updateDestinationMaster(state, destination, (master) => ({
            ...master,
            level: applyMasterKnobAdjustment(master.level, deltaNormalised, resetToDefault),
          })),
        false
      );
      return;
    }

    if (knobName === 'monitor-level') {
      store.update(
        (state) => ({
          ...state,
          monitorLevel: applyMasterKnobAdjustment(state.monitorLevel, deltaNormalised, resetToDefault, 0.75),
        }),
        false
      );
      return;
    }

    if (knobName === 'talkback-level') {
      store.update(
        (state) => ({
          ...state,
          talkbackLevel: applyMasterKnobAdjustment(state.talkbackLevel, deltaNormalised, resetToDefault, 0.8),
        }),
        false
      );
      return;
    }

    if (channelIndex >= 0) {
      store.update(
        (state) =>
          updateChannelStrip(state, channelIndex, (channel) =>
            applyStripKnobAdjustment(channel, knobName, deltaNormalised, resetToDefault, destination)
          ),
        false
      );
    }
  });

  // Live animation loop updating every channel, destination, and control room meter needle (the browser engine's
  // readings: the standalone page only; in the rack nothing is measured here, so the needles rest).
  const tickMeters = (): void => {
    const frame = audioEngine.readMeters();
    for (let channelIndex = 0; channelIndex < frame.channelMeters.length; channelIndex += 1) {
      const reading = frame.channelMeters[channelIndex];
      const meterElement = container.querySelector(`[data-meter-id="channel-${channelIndex}"]`);
      updateAnalogMeterElement(meterElement, reading);
      const signalLight = container.querySelector<HTMLElement>(`[data-row-signal="${channelIndex}"]`);
      if (signalLight) signalLight.classList.toggle('lit', reading.signalPresent);
    }
    for (const descriptor of DESTINATIONS) {
      const meterElement = container.querySelector(`[data-meter-id="destination-${descriptor.identifier}"]`);
      updateAnalogMeterElement(meterElement, frame.destinationMeters[descriptor.identifier]);
    }
    updateAnalogMeterElement(container.querySelector('[data-meter-id="monitor-bus"]'), frame.monitorMeter);
    animationHandle = window.requestAnimationFrame(tickMeters);
  };

  renderAll();
  if (!rack) animationHandle = window.requestAnimationFrame(tickMeters);

  return {
    store,
    audioEngine,
    tapBridge,
    dispose: () => {
      if (animationHandle !== null) window.cancelAnimationFrame(animationHandle);
      container.removeEventListener('click', onClick);
      container.removeEventListener('change', onChange);
      container.removeEventListener('input', onInput);
      window.removeEventListener('keydown', onKeyDown);
      unsubscribeStore();
      unsubscribeTap();
      if (!rack) tapBridge.dispose(); // the routing of the console goes on without the faces
      audioEngine.dispose();
    },
  };
}

export * from './types.ts';
export * from './state.ts';
