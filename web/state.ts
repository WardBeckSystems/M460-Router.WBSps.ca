/*! Copyright (c) 2016 Tony Kuzub, contributor and maintainer (i@like.audio). Licensed under the Apache License, Version 2.0 (http://www.apache.org/licenses/LICENSE-2.0). Ward-Beck Systems is a trademark (Ward-Beck.com - Ward-Beck.ca). */
/**
 * State management, routing presets, undo history, snapshots, and persistence for the
 * standalone Ward-Beck M460 Console and Crosspoint Router.
 *
 * All bus, auxiliary, foldback, and interruptible foldback assignments live in one canonical
 * structure so the M460 channel strips and the M460-MX crosspoint router matrix stay in lockstep.
 */

import type {
  ChannelSourceKind,
  ChannelStripState,
  ConsoleSnapshot,
  ConsoleState,
  ConsoleViewMode,
  DestinationDescriptor,
  DestinationIdentifier,
  DestinationMasterState,
  ModuleVariant,
  RoutingPresetName,
  SendControl,
  TapRouterCommand,
} from './types.ts';

export const STATE_SCHEMA_VERSION = 1;
export const CHANNEL_COUNT = 8;
export const MAXIMUM_UNDO_STEPS = 40;
export const STORAGE_KEY = 'wbs.m460Router.consoleState.v1';

/** Ordered list of all thirteen broadcast destinations across buses, auxiliaries, foldback, and interruptible foldback. */
export const DESTINATIONS: readonly DestinationDescriptor[] = [
  { identifier: 'program', shortLabel: 'PGM', fullName: 'Program Stereo Bus', group: 'bus', defaultBeforeFader: false, accentClass: 'm460-accent-program' },
  { identifier: 'subgroup-1', shortLabel: 'SUB 1', fullName: 'Subgroup Bus 1', group: 'bus', defaultBeforeFader: false, accentClass: 'm460-accent-bus' },
  { identifier: 'subgroup-2', shortLabel: 'SUB 2', fullName: 'Subgroup Bus 2', group: 'bus', defaultBeforeFader: false, accentClass: 'm460-accent-bus' },
  { identifier: 'subgroup-3', shortLabel: 'SUB 3', fullName: 'Subgroup Bus 3', group: 'bus', defaultBeforeFader: false, accentClass: 'm460-accent-bus' },
  { identifier: 'subgroup-4', shortLabel: 'SUB 4', fullName: 'Subgroup Bus 4', group: 'bus', defaultBeforeFader: false, accentClass: 'm460-accent-bus' },
  { identifier: 'auxiliary-1', shortLabel: 'AUX 1', fullName: 'Auxiliary Send 1', group: 'auxiliary', defaultBeforeFader: false, accentClass: 'm460-accent-auxiliary' },
  { identifier: 'auxiliary-2', shortLabel: 'AUX 2', fullName: 'Auxiliary Send 2', group: 'auxiliary', defaultBeforeFader: false, accentClass: 'm460-accent-auxiliary' },
  { identifier: 'auxiliary-3', shortLabel: 'AUX 3', fullName: 'Auxiliary Send 3', group: 'auxiliary', defaultBeforeFader: true, accentClass: 'm460-accent-auxiliary' },
  { identifier: 'auxiliary-4', shortLabel: 'AUX 4', fullName: 'Auxiliary Send 4', group: 'auxiliary', defaultBeforeFader: true, accentClass: 'm460-accent-auxiliary' },
  { identifier: 'foldback-1', shortLabel: 'FB 1', fullName: 'Foldback Studio 1', group: 'foldback', defaultBeforeFader: true, accentClass: 'm460-accent-foldback' },
  { identifier: 'foldback-2', shortLabel: 'FB 2', fullName: 'Foldback Studio 2', group: 'foldback', defaultBeforeFader: true, accentClass: 'm460-accent-foldback' },
  { identifier: 'interruptible-1', shortLabel: 'IFB 1', fullName: 'Interruptible Foldback 1', group: 'interruptible', defaultBeforeFader: true, accentClass: 'm460-accent-interruptible' },
  { identifier: 'interruptible-2', shortLabel: 'IFB 2', fullName: 'Interruptible Foldback 2', group: 'interruptible', defaultBeforeFader: true, accentClass: 'm460-accent-interruptible' },
] as const;

/** Destinations that appear in the per-channel rotary send section (auxiliary, foldback, and interruptible foldback). */
export const SEND_DESTINATIONS: readonly DestinationDescriptor[] = DESTINATIONS.filter(
  (descriptor) => descriptor.group !== 'bus'
);

/** Destinations that appear in the per-channel direct bus assign matrix (program and subgroups). */
export const BUS_DESTINATIONS: readonly DestinationDescriptor[] = DESTINATIONS.filter(
  (descriptor) => descriptor.group === 'bus'
);

const DEFAULT_CHANNEL_PROFILES: readonly {
  readonly variant: ModuleVariant;
  readonly label: string;
  readonly sourceKind: ChannelSourceKind;
  readonly inputMode: 'MIC' | 'LINE';
}[] = [
  { variant: 'M460M', label: 'HOST 1', sourceKind: 'voice-pulse', inputMode: 'MIC' },
  { variant: 'M460M', label: 'HOST 2', sourceKind: 'silent', inputMode: 'MIC' },
  { variant: 'M460A', label: 'GUEST A', sourceKind: 'tone-400', inputMode: 'MIC' },
  { variant: 'M460A', label: 'GUEST B', sourceKind: 'silent', inputMode: 'MIC' },
  { variant: 'M460', label: 'REMOTE 1', sourceKind: 'tone-1000', inputMode: 'LINE' },
  { variant: 'M460', label: 'REMOTE 2', sourceKind: 'silent', inputMode: 'LINE' },
  { variant: 'M460A', label: 'PLAYBACK', sourceKind: 'pink-noise', inputMode: 'LINE' },
  { variant: 'M460M', label: 'STINGERS', sourceKind: 'silent', inputMode: 'LINE' },
];

/** Clamps a numeric value inside inclusive lower and upper bounds. */
export function clampNumber(value: number, minimum: number, maximum: number): number {
  if (!Number.isFinite(value)) return minimum;
  return Math.min(maximum, Math.max(minimum, value));
}

/** Converts a decibel value to a linear amplitude ratio. */
export function decibelsToLinear(decibels: number): number {
  if (decibels <= -90) return 0;
  return Math.pow(10, decibels / 20);
}

/** Converts a normalised vertical fader position (0..1) into decibels (-infinity to +10 decibels, unity at 0.75). */
export function faderPositionToDecibels(position: number): number {
  const clamped = clampNumber(position, 0, 1);
  if (clamped <= 0.005) return -96;
  if (clamped >= 0.75) {
    return ((clamped - 0.75) / 0.25) * 10;
  }
  const ratio = clamped / 0.75;
  return -60 * Math.pow(1 - ratio, 1.85);
}

/** Formats a decibel gain reading for scribble-strip and faceplate readouts. */
export function formatDecibels(decibels: number): string {
  if (decibels <= -85) return '-INF';
  const rounded = Math.round(decibels * 10) / 10;
  return `${rounded > 0 ? '+' : ''}${rounded.toFixed(1)} dB`;
}

/** Builds the default destination assignment map for a channel. */
function buildEmptyAssignments(): Record<DestinationIdentifier, boolean> {
  const map = {} as Record<DestinationIdentifier, boolean>;
  for (const descriptor of DESTINATIONS) {
    map[descriptor.identifier] = false;
  }
  return map;
}

/** Builds the default send control map for a channel. */
function buildDefaultSendControls(): Record<DestinationIdentifier, SendControl> {
  const map = {} as Record<DestinationIdentifier, SendControl>;
  for (const descriptor of DESTINATIONS) {
    map[descriptor.identifier] = {
      assigned: false,
      level: 0.75,
      beforeFader: descriptor.defaultBeforeFader,
    };
  }
  return map;
}

/** Creates a default M460 channel strip configured for broadcast studio operation. */
export function createDefaultChannel(channelIndex: number): ChannelStripState {
  const profile = DEFAULT_CHANNEL_PROFILES[channelIndex] ?? {
    variant: 'M460' as ModuleVariant,
    label: `CH ${channelIndex + 1}`,
    sourceKind: 'silent' as ChannelSourceKind,
    inputMode: 'LINE' as const,
  };
  const busAssignments = buildEmptyAssignments();
  const sendControls = buildDefaultSendControls();

  // Default studio patch: hosts and playback feed Program and Subgroup 1; hosts feed foldback 1 and interruptible foldback 1.
  busAssignments.program = channelIndex < 6 || channelIndex === 6;
  if (channelIndex < 2) {
    busAssignments['subgroup-1'] = true;
    busAssignments['foldback-1'] = true;
    busAssignments['interruptible-1'] = true;
    sendControls['foldback-1'] = { assigned: true, level: 0.72, beforeFader: true };
    sendControls['interruptible-1'] = { assigned: true, level: 0.78, beforeFader: true };
  } else if (channelIndex < 4) {
    busAssignments['subgroup-2'] = true;
    busAssignments['foldback-2'] = true;
    busAssignments['interruptible-2'] = true;
    sendControls['foldback-2'] = { assigned: true, level: 0.72, beforeFader: true };
    sendControls['interruptible-2'] = { assigned: true, level: 0.78, beforeFader: true };
  } else if (channelIndex < 6) {
    busAssignments['subgroup-3'] = true;
    busAssignments['auxiliary-1'] = true;
    sendControls['auxiliary-1'] = { assigned: true, level: 0.68, beforeFader: false };
  } else {
    busAssignments['subgroup-4'] = true;
    busAssignments['auxiliary-2'] = true;
    sendControls['auxiliary-2'] = { assigned: true, level: 0.65, beforeFader: false };
  }

  return {
    channelNumber: channelIndex + 1,
    variant: profile.variant,
    label: profile.label,
    sourceKind: profile.sourceKind,
    tapFlowIdentifier: '',
    inputMode: profile.inputMode,
    gainDecibels: 0,
    phaseInverted: false,
    highPassEnabled: channelIndex < 4,
    highPassHertz: 80,
    equaliser: {
      enabled: profile.variant !== 'M460',
      lowDecibels: 0,
      lowMidDecibels: 0,
      highMidDecibels: 0,
      highDecibels: 0,
    },
    soundReinforcementDirectOut: false,
    panEnabled: true,
    panPosition: 0,
    faderLevel: 0.75,
    channelOn: channelIndex === 0 || channelIndex === 2 || channelIndex === 4 || channelIndex === 6,
    beforeFaderListen: false,
    soloActive: false,
    afterFaderListen: false,
    busAssignments,
    sendControls,
  };
}

/** Creates the default master strip state for each of the thirteen destinations. */
export function createDefaultDestinations(): DestinationMasterState[] {
  return DESTINATIONS.map((descriptor, index) => ({
    identifier: descriptor.identifier,
    shortLabel: descriptor.shortLabel,
    fullName: descriptor.fullName,
    group: descriptor.group,
    level: 0.78,
    muted: false,
    afterFaderListen: false,
    tapRouterOutput: index < 12 ? index + 1 : 0,
    interruptActive: false,
    interruptDimDecibels: -18,
    programFeedEnabled: descriptor.group === 'interruptible',
  }));
}

/** Creates a complete initial standalone M460 console and router state. */
export function createInitialState(): ConsoleState {
  return {
    version: STATE_SCHEMA_VERSION,
    viewMode: 'split',
    audioRunning: false,
    monitorLevel: 0.75,
    monitorDimmed: false,
    talkbackLevel: 0.8,
    talkbackToFoldback: false,
    tapBaseAddress: '',
    channels: Array.from({ length: CHANNEL_COUNT }, (_, channelIndex) => createDefaultChannel(channelIndex)),
    destinations: createDefaultDestinations(),
    snapshots: { A: null, B: null, C: null, D: null },
  };
}

/** Sets or clears a crosspoint connecting one channel to any bus, auxiliary, foldback, or interruptible foldback destination. */
export function setCrosspointAssignment(
  state: ConsoleState,
  channelIndex: number,
  destination: DestinationIdentifier,
  assigned: boolean
): ConsoleState {
  const channels = state.channels.map((channel, index) => {
    if (index !== channelIndex) return channel;
    const currentSend = channel.sendControls[destination];
    return {
      ...channel,
      busAssignments: {
        ...channel.busAssignments,
        [destination]: assigned,
      },
      sendControls: {
        ...channel.sendControls,
        [destination]: {
          ...currentSend,
          assigned,
        },
      },
    };
  });
  return { ...state, channels };
}

/** Updates one channel's rotary send level or pre-fader switch for an auxiliary, foldback, or interruptible foldback destination. */
export function updateChannelSend(
  state: ConsoleState,
  channelIndex: number,
  destination: DestinationIdentifier,
  patch: Partial<SendControl>
): ConsoleState {
  const channels = state.channels.map((channel, index) => {
    if (index !== channelIndex) return channel;
    const previousSend = channel.sendControls[destination];
    const nextSend: SendControl = {
      assigned: patch.assigned ?? previousSend.assigned,
      level: clampNumber(patch.level ?? previousSend.level, 0, 1),
      beforeFader: patch.beforeFader ?? previousSend.beforeFader,
    };
    return {
      ...channel,
      busAssignments: {
        ...channel.busAssignments,
        [destination]: nextSend.assigned,
      },
      sendControls: {
        ...channel.sendControls,
        [destination]: nextSend,
      },
    };
  });
  return { ...state, channels };
}

/** Updates arbitrary non-routing properties on one M460 channel strip. */
export function updateChannelStrip(
  state: ConsoleState,
  channelIndex: number,
  updater: (channel: ChannelStripState) => ChannelStripState
): ConsoleState {
  const channels = state.channels.map((channel, index) => (index === channelIndex ? updater(channel) : channel));
  return { ...state, channels };
}

/** Updates one destination master strip (level, mute, listen, interrupt, dim depth, or Tap output slot). */
export function updateDestinationMaster(
  state: ConsoleState,
  destination: DestinationIdentifier,
  updater: (master: DestinationMasterState) => DestinationMasterState
): ConsoleState {
  const destinations = state.destinations.map((master) =>
    master.identifier === destination ? updater(master) : master
  );
  return { ...state, destinations };
}

/** Applies one of the built-in broadcast routing presets across all eight channels. */
export function applyRoutingPreset(state: ConsoleState, presetName: RoutingPresetName): ConsoleState {
  const channels = state.channels.map((channel, channelIndex) => {
    const busAssignments = buildEmptyAssignments();
    const sendControls = buildDefaultSendControls();

    const assign = (destination: DestinationIdentifier, level = 0.75): void => {
      busAssignments[destination] = true;
      sendControls[destination] = {
        ...sendControls[destination],
        assigned: true,
        level,
      };
    };

    if (presetName === 'all-program') {
      assign('program', 0.75);
    } else if (presetName === 'one-to-one') {
      const target = DESTINATIONS[channelIndex + 1] ?? DESTINATIONS[0];
      assign(target.identifier, 0.75);
    } else if (presetName === 'mix-minus') {
      // Every channel feeds Program; Remote 1 (channel 4) gets everything except itself on interruptible foldback 1;
      // Remote 2 (channel 5) gets everything except itself on interruptible foldback 2; hosts get Studio Foldback 1.
      assign('program', 0.75);
      if (channelIndex !== 4) assign('interruptible-1', 0.78);
      if (channelIndex !== 5) assign('interruptible-2', 0.78);
      if (channelIndex >= 2) assign('foldback-1', 0.7);
      if (channelIndex < 2) assign('foldback-2', 0.7);
      if (channelIndex < 4) assign('auxiliary-1', 0.65);
    } else if (presetName === 'broadcast') {
      assign('program', 0.75);
      if (channelIndex < 2) {
        assign('subgroup-1', 0.75);
        assign('foldback-1', 0.72);
        assign('interruptible-1', 0.78);
      } else if (channelIndex < 4) {
        assign('subgroup-2', 0.75);
        assign('foldback-2', 0.72);
        assign('interruptible-2', 0.78);
      } else if (channelIndex < 6) {
        assign('subgroup-3', 0.75);
        assign('auxiliary-1', 0.68);
      } else {
        assign('subgroup-4', 0.75);
        assign('auxiliary-2', 0.68);
      }
    }
    // For 'clear', all assignments stay false.

    return {
      ...channel,
      busAssignments,
      sendControls,
    };
  });

  return { ...state, channels };
}

/** Saves the current channels and destinations into one of the four snapshot memory slots. */
export function saveSnapshot(state: ConsoleState, slot: 'A' | 'B' | 'C' | 'D', label?: string): ConsoleState {
  const snapshot: ConsoleSnapshot = {
    slot,
    savedAt: new Date().toISOString(),
    label: label ?? `MEMORY ${slot}`,
    channels: structuredClone(state.channels),
    destinations: structuredClone(state.destinations),
  };
  return {
    ...state,
    snapshots: {
      ...state.snapshots,
      [slot]: snapshot,
    },
  };
}

/** Recalls a saved snapshot memory slot if populated. */
export function recallSnapshot(state: ConsoleState, slot: 'A' | 'B' | 'C' | 'D'): ConsoleState {
  const snapshot = state.snapshots[slot];
  if (!snapshot) return state;
  return {
    ...state,
    channels: structuredClone(snapshot.channels),
    destinations: structuredClone(snapshot.destinations),
  };
}

/** Computes the effective gain multiplier for a destination when interruptible foldback talkback is active. */
export function computeInterruptibleDuckGain(master: DestinationMasterState): number {
  if (master.group !== 'interruptible' || !master.interruptActive) {
    return 1;
  }
  return decibelsToLinear(master.interruptDimDecibels);
}

/** Builds Audio Tap router commands for all destinations mapped to a Tap router output slot (1..12). */
export function buildTapRouterCommands(state: ConsoleState): TapRouterCommand[] {
  const commands: TapRouterCommand[] = [];
  for (const master of state.destinations) {
    if (master.tapRouterOutput < 1 || master.tapRouterOutput > 12) continue;
    const inputs: string[] = [];
    if (!master.muted) {
      for (const channel of state.channels) {
        if (!channel.channelOn || channel.inputMode === 'OFF') continue;
        if (!channel.busAssignments[master.identifier]) continue;
        if (channel.tapFlowIdentifier) {
          inputs.push(channel.tapFlowIdentifier);
        }
      }
    }
    commands.push({
      out: master.tapRouterOutput,
      inputs,
    });
  }
  return commands;
}

/** Counts active crosspoints currently assigned across the whole 8x13 matrix. */
export function countActiveCrosspoints(state: ConsoleState): number {
  let total = 0;
  for (const channel of state.channels) {
    for (const descriptor of DESTINATIONS) {
      if (channel.busAssignments[descriptor.identifier]) total += 1;
    }
  }
  return total;
}

/** Loads persisted console state from browser storage, falling back safely to defaults. */
export function loadPersistedState(): ConsoleState {
  const fallback = createInitialState();
  if (typeof localStorage === 'undefined') return fallback;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw) as Partial<ConsoleState>;
    if (!parsed || parsed.version !== STATE_SCHEMA_VERSION) return fallback;
    if (!Array.isArray(parsed.channels) || parsed.channels.length !== CHANNEL_COUNT) return fallback;
    if (!Array.isArray(parsed.destinations) || parsed.destinations.length !== DESTINATIONS.length) return fallback;
    return {
      ...fallback,
      ...parsed,
      audioRunning: false,
    };
  } catch {
    return fallback;
  }
}

/** Persists the current console state into browser storage. */
export function persistState(state: ConsoleState): void {
  if (typeof localStorage === 'undefined') return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...state, audioRunning: false }));
  } catch {
    // Ignore storage quota errors in restricted browsing modes.
  }
}

/** Reactive console state store with bounded undo history. */
export class ConsoleStore {
  private currentState: ConsoleState;
  private undoStack: ConsoleState[] = [];
  private listeners: Set<(state: ConsoleState) => void> = new Set();

  constructor(initialState?: ConsoleState) {
    this.currentState = initialState ?? loadPersistedState();
  }

  public getState(): ConsoleState {
    return this.currentState;
  }

  public canUndo(): boolean {
    return this.undoStack.length > 0;
  }

  public subscribe(listener: (state: ConsoleState) => void): () => void {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  }

  public update(mutator: (state: ConsoleState) => ConsoleState, recordUndo = true): void {
    const nextState = mutator(this.currentState);
    if (nextState === this.currentState) return;
    if (recordUndo) {
      this.undoStack.push(this.currentState);
      if (this.undoStack.length > MAXIMUM_UNDO_STEPS) {
        this.undoStack.shift();
      }
    }
    this.currentState = nextState;
    persistState(nextState);
    this.emit();
  }

  public undo(): boolean {
    const previousState = this.undoStack.pop();
    if (!previousState) return false;
    this.currentState = {
      ...previousState,
      audioRunning: this.currentState.audioRunning,
    };
    persistState(this.currentState);
    this.emit();
    return true;
  }

  public setViewMode(viewMode: ConsoleViewMode): void {
    this.update((state) => ({ ...state, viewMode }), false);
  }

  private emit(): void {
    for (const listener of this.listeners) {
      listener(this.currentState);
    }
  }
}
