/*! Copyright (c) 2016 Tony Kuzub, contributor and maintainer (i@like.audio). Licensed under the Apache License, Version 2.0 (http://www.apache.org/licenses/LICENSE-2.0). Ward-Beck Systems is a trademark (Ward-Beck.com - Ward-Beck.ca). */
/**
 * Complete typed data model for the standalone Ward-Beck M460 Console and Crosspoint Router.
 * Every channel models one of the three historic Ward-Beck M460 input module revisions (M460, M460A,
 * and M460M) and routes into programme buses, subgroups, auxiliary sends, foldback sends, and
 * interruptible foldback destinations.
 */

/** Hardware revision selectable on each input channel strip. */
export type ModuleVariant = 'M460' | 'M460A' | 'M460M';

/** Input selector switch position matching the M460M rotary transformer selector. */
export type InputSelectorMode = 'OFF' | 'MIC' | 'PAD' | 'LINE';

/** Built-in standalone audio source or live Audio Tap flow bound to a channel. */
export type ChannelSourceKind =
  | 'silent'
  | 'tone-1000'
  | 'tone-400'
  | 'pink-noise'
  | 'voice-pulse'
  | 'microphone'
  | 'tap-flow';

/** Broadcast destination family in the router matrix and master bus section. */
export type DestinationGroup = 'bus' | 'auxiliary' | 'foldback' | 'interruptible';

/** Stable identifier for each of the thirteen broadcast routing destinations. */
export type DestinationIdentifier =
  | 'program'
  | 'subgroup-1'
  | 'subgroup-2'
  | 'subgroup-3'
  | 'subgroup-4'
  | 'auxiliary-1'
  | 'auxiliary-2'
  | 'auxiliary-3'
  | 'auxiliary-4'
  | 'foldback-1'
  | 'foldback-2'
  | 'interruptible-1'
  | 'interruptible-2';

/** Layout view mode for the standalone console and router shell. */
export type ConsoleViewMode = 'split' | 'console' | 'router';

/** Built-in routing presets applied across the crosspoint matrix. */
export type RoutingPresetName = 'broadcast' | 'mix-minus' | 'one-to-one' | 'all-program' | 'clear';

/** Four-band equaliser state (three bands active on M460A, four bands active on M460M). */
export interface EqualiserSettings {
  readonly enabled: boolean;
  readonly lowDecibels: number;
  readonly lowMidDecibels: number;
  readonly highMidDecibels: number;
  readonly highDecibels: number;
}

/** Per-channel send parameters for an auxiliary, foldback, or interruptible foldback bus. */
export interface SendControl {
  readonly assigned: boolean;
  readonly level: number;
  readonly beforeFader: boolean;
}

/** Complete state for one M460 / M460A / M460M channel strip. */
export interface ChannelStripState {
  readonly channelNumber: number;
  readonly variant: ModuleVariant;
  readonly label: string;
  readonly sourceKind: ChannelSourceKind;
  readonly tapFlowIdentifier: string;
  readonly inputMode: InputSelectorMode;
  readonly gainDecibels: number;
  readonly phaseInverted: boolean;
  readonly highPassEnabled: boolean;
  readonly highPassHertz: number;
  readonly equaliser: EqualiserSettings;
  readonly soundReinforcementDirectOut: boolean;
  readonly panEnabled: boolean;
  readonly panPosition: number;
  readonly faderLevel: number;
  readonly channelOn: boolean;
  readonly beforeFaderListen: boolean;
  readonly soloActive: boolean;
  /** AFL (after-fader listen) of this channel, in the browser DSP (digital signal processing) engine. */
  readonly afterFaderListen: boolean;
  readonly busAssignments: Readonly<Record<DestinationIdentifier, boolean>>;
  readonly sendControls: Readonly<Record<DestinationIdentifier, SendControl>>;
}

/** Master output strip state for each bus, auxiliary, foldback, or interruptible foldback output. */
export interface DestinationMasterState {
  readonly identifier: DestinationIdentifier;
  readonly shortLabel: string;
  readonly fullName: string;
  readonly group: DestinationGroup;
  readonly level: number;
  readonly muted: boolean;
  readonly afterFaderListen: boolean;
  readonly tapRouterOutput: number;
  readonly interruptActive: boolean;
  readonly interruptDimDecibels: number;
  readonly programFeedEnabled: boolean;
}

/** Metadata describing one destination column in the router and master section. */
export interface DestinationDescriptor {
  readonly identifier: DestinationIdentifier;
  readonly shortLabel: string;
  readonly fullName: string;
  readonly group: DestinationGroup;
  readonly defaultBeforeFader: boolean;
  readonly accentClass: string;
}

/** Snapshot stored in one of the four console memory banks (A, B, C, or D). */
export interface ConsoleSnapshot {
  readonly slot: 'A' | 'B' | 'C' | 'D';
  readonly savedAt: string;
  readonly label: string;
  readonly channels: readonly ChannelStripState[];
  readonly destinations: readonly DestinationMasterState[];
}

/** Top-level serialisable state of the standalone M460 Console and Router. */
export interface ConsoleState {
  readonly version: number;
  readonly viewMode: ConsoleViewMode;
  readonly audioRunning: boolean;
  readonly monitorLevel: number;
  readonly monitorDimmed: boolean;
  readonly talkbackLevel: number;
  readonly talkbackToFoldback: boolean;
  readonly tapBaseAddress: string;
  readonly channels: readonly ChannelStripState[];
  readonly destinations: readonly DestinationMasterState[];
  readonly snapshots: Readonly<Record<'A' | 'B' | 'C' | 'D', ConsoleSnapshot | null>>;
}

/** Live level reading for one meter (normalised linear amplitude and decibels relative to full scale). */
export interface MeterReading {
  readonly linear: number;
  readonly decibels: number;
  readonly signalPresent: boolean;
  readonly peakWarning: boolean;
}

/** Complete meter frame emitted for all eight channels and thirteen destinations. */
export interface ConsoleMeterFrame {
  readonly channelMeters: readonly MeterReading[];
  readonly destinationMeters: Readonly<Record<DestinationIdentifier, MeterReading>>;
  readonly monitorMeter: MeterReading;
}

/** Audio Tap flow summary returned by the live Tap discovery endpoint. */
export interface TapFlowSummary {
  readonly flowIdentifier: string;
  readonly label: string;
  readonly mediaType: string;
  readonly active: boolean;
}

/** Payload sent to the Audio Tap router output endpoint when mirroring a bus. */
export interface TapRouterCommand {
  readonly out: number;
  readonly inputs: readonly string[];
}
