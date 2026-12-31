/*! Copyright (c) 2016 Tony Kuzub, contributor and maintainer (i@like.audio). Licensed under the Apache License, Version 2.0 (http://www.apache.org/licenses/LICENSE-2.0). Ward-Beck Systems is a trademark (Ward-Beck.com - Ward-Beck.ca). */
/**
 * The routing of an M460 strip on its circuit board (hold its model number, in the rack of the XTM (Ward-Beck XTM
 * console)).
 *
 * Why: the user asked for the routing in circuit mode (user, 2026-12-31). The buses are the crosspoints of this router;
 * the track busses (multitrack outputs) are those of the console's mix in the Audio Tap. A strip of this rack is not a
 * channel of that mix, so its track keys patch its flow to the direct feed with the number of the strip: the flow at
 * unity gain, as the crosspoints of this router give it to their buses.
 *
 * Why a separate file: it loads only in the rack, on the first hold. The layout is shared with the M470F
 * (src/modules/routing-board.ts).
 *
 * Used by: index.ts.
 */
import { boardChanged, type Extra } from '../../src/modules/board-parts.ts';
import { routingHtml, tracksHtml, wireRouting, type KeyDrawer, type Routing, type RoutingKey, type Tracks } from '../../src/modules/routing-board.ts';
import { escapeMarkup } from '../../src/core/escape-markup.ts';
import {
  BUS_DESTINATIONS,
  SEND_DESTINATIONS,
  applyRoutingPreset,
  recallSnapshot,
  setCrosspointAssignment,
  type ConsoleStore,
} from './state.ts';
import type { ChannelStripState, DestinationDescriptor, DestinationIdentifier, DestinationMasterState, RoutingPresetName } from './types.ts';

/** What this board reads of GET /api/faders (the console's mix in the Audio Tap). Declared here: a module takes no file of another. */
interface Mix {
  readonly tracks: readonly { readonly track: number; readonly 'level_db': number; readonly on: boolean; readonly channels: readonly number[] }[];
  readonly track_feeds: readonly { readonly feed: number; readonly tracks: number[] }[];
}

/** The rectangular key of the M460: white for the buses, amber for the sends. */
const drawKey: KeyDrawer = (attributes, key) =>
  `<button type="button" class="m460-rect-key m460-rect-${key.send ? 'yellow' : 'white'}${key.lit ? ' lit' : ''}" ${attributes} aria-pressed="${key.lit}" title="${escapeMarkup(key.title)}"${key.disabled ? ' disabled' : ''}><span>${escapeMarkup(key.text)}</span></button>`;

const PRESETS: readonly [RoutingPresetName, string][] = [['broadcast', 'BROADCAST'], ['mix-minus', 'MIX-MINUS'], ['one-to-one', 'ONE:ONE'], ['all-program', 'ALL PGM'], ['clear', 'CLEAR']];

/** The flow that a strip gives to its direct feed: its picked flow while the strip is ON. */
const feedFlow = (channel: ChannelStripState): string => (channel.channelOn && channel.sourceKind === 'tap-flow' ? channel.tapFlowIdentifier : '');

/** Sends one body to the mix of the console. */
const postFaders = (tapBase: string, body: object): Promise<unknown> =>
  fetch(`${tapBase}/api/faders`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) }).catch(() => null);

/** Gives the state of the mix of the console, or null without a Tap. */
const readFaders = async (tapBase: string): Promise<Partial<Mix> | null> => {
  try { return await (await fetch(`${tapBase}/api/faders`, { cache: 'no-store' })).json() as Partial<Mix>; } catch { return null; }
};

/** The flow of each strip as it was last seen. */
const seenFlows: string[] = [];

/**
 * Keeps the direct feeds on the flows of their strips: when a strip changes its flow or its ON, and its feed is on a
 * track, the feed gets the new flow. The first call only notes what the strips have: a page that opens changes nothing.
 */
export function syncTrackFeeds(tapBase: string, channels: readonly ChannelStripState[]): void {
  channels.forEach((channel, index) => {
    const flow = feedFlow(channel), before = seenFlows[index];
    seenFlows[index] = flow;
    if (before === undefined || before === flow) return;
    void readFaders(tapBase).then((state) => {
      if (state?.track_feeds?.[index]?.tracks.length) void postFaders(tapBase, { feed: index + 1, flow });
    });
  });
}

/** Gives the keys of destinations of one group. */
function destinationKeys(channel: ChannelStripState, destinations: readonly DestinationDescriptor[], text: (descriptor: DestinationDescriptor, index: number) => string, send: boolean): RoutingKey[] {
  return destinations.map((descriptor, index) => ({ action: `point:${descriptor.identifier}`, text: text(descriptor, index), lit: !!channel.busAssignments[descriptor.identifier], title: `Crosspoint to ${descriptor.fullName}`, send }));
}

/** Says which buses have no output of the router of the Audio Tap: their crosspoints are kept, and nothing sounds. */
function silentBusNote(destinations: readonly DestinationMasterState[]): string {
  const silent = destinations.filter((bus) => bus.tapRouterOutput < 1 || bus.tapRouterOutput > 12).map((bus) => bus.shortLabel);
  return silent.length ? `NO OUTPUT, NOT HEARD: ${silent.join(', ')} (pick one on BUS & IFB MASTER)` : '';
}

/** Gives the routing of one strip as the board shows it. */
function routingOf(channel: ChannelStripState, destinations: readonly DestinationMasterState[], sourceName: string, contributionOpen: boolean, presetsOpen: boolean, online: boolean): Routing {
  const auxiliary = SEND_DESTINATIONS.filter((descriptor) => descriptor.group === 'auxiliary');
  const foldback = SEND_DESTINATIONS.filter((descriptor) => descriptor.group !== 'auxiliary');
  const program = BUS_DESTINATIONS.filter((descriptor) => descriptor.identifier === 'program');
  const subgroups = BUS_DESTINATIONS.filter((descriptor) => descriptor.identifier !== 'program');
  const presets: RoutingKey[] = presetsOpen
    ? [...PRESETS.map(([name, text]) => ({ action: `preset:${name}`, text, lit: false, title: `Routing preset ${text}: it sets the crosspoints of all eight strips` })),
      ...(['A', 'B', 'C', 'D'] as const).map((slot) => ({ action: `recall:${slot}`, text: slot, lit: false, title: `Recall snapshot ${slot} of the router` }))]
    : [{ action: 'presets', text: 'PRESETS', lit: false, title: 'The routing presets and snapshots A to D of this router' }];
  return {
    key: drawKey,
    fader: `CH ${channel.channelNumber}`,
    width: '',
    source: sourceName,
    presets,
    contribution: {
      open: contributionOpen,
      rows: [...BUS_DESTINATIONS, ...SEND_DESTINATIONS].filter((descriptor) => channel.busAssignments[descriptor.identifier]).map((descriptor) => [descriptor.fullName, 'unity (router)']),
    },
    trackPan: 'the track feed of this strip is at unity gain, without its pan',
    mainPan: 'the router of the Audio Tap sums the flow at unity gain, without a pan',
    main: destinationKeys(channel, program, () => '1 PGM', false),
    auxiliary: destinationKeys(channel, auxiliary, (_descriptor, index) => String(index + 1), true),
    other: { heading: 'FOLDBACK AND IFB (Interruptible Foldback)', keys: destinationKeys(channel, foldback, (descriptor) => descriptor.shortLabel, true) },
    group: destinationKeys(channel, subgroups, (_descriptor, index) => String(index + 1), false),
    note: online ? silentBusNote(destinations) : 'NO TAP: the crosspoints are kept, no sound is routed',
  };
}

/** Gives the track busses as the board shows them for the feed of strip `index`. */
function tracksOf(state: Partial<Mix> | null, index: number): Tracks {
  const all = state?.tracks ?? [], feeds = state?.track_feeds ?? [];
  const others = all.map((track) => [track.track, [...track.channels.map((channel) => `CH ${channel}`), ...feeds.filter((feed) => feed.feed !== index + 1 && feed.tracks.includes(track.track)).map((feed) => `M460 ${feed.feed}`)].join(', ')] as [number, string]);
  return {
    key: drawKey,
    missing: !state ? 'no Audio Tap' : all.length ? '' : 'this Audio Tap has no track busses: update it',
    assigned: feeds[index]?.tracks ?? [],
    others: new Map(others.filter(([, names]) => names)),
    outputs: all.map((track) => ({ track: track.track, level: track.level_db, on: track.on })),
  };
}

/** Gives what an M460 strip adds to its circuit board. `sourceName`: the label of its flow as the Tap lists it. */
export function routingBoardExtra(store: ConsoleStore, index: number, tapBase: string, sourceName: () => string): Extra {
  let contributionOpen = false, presetsOpen = false, state: Partial<Mix> | null = null, asked = 0, isAsking = false;
  const read = async (): Promise<void> => {
    if (isAsking) return;
    isAsking = true;
    state = await readFaders(tapBase);
    isAsking = false;
    boardChanged();
  };
  const channel = (): ChannelStripState => store.getState().channels[index]!;
  const press = (action: string): void => {
    const [kind, value] = action.split(':') as [string, string];
    if (kind === 'contribution') contributionOpen = !contributionOpen;
    else if (kind === 'presets') presetsOpen = true;
    else if (kind === 'preset') { presetsOpen = false; store.update((current) => applyRoutingPreset(current, value as RoutingPresetName)); }
    else if (kind === 'recall') { presetsOpen = false; store.update((current) => recallSnapshot(current, value as 'A' | 'B' | 'C' | 'D')); }
    else if (kind === 'point') store.update((current) => setCrosspointAssignment(current, index, value as DestinationIdentifier, !current.channels[index]!.busAssignments[value as DestinationIdentifier]));
    else if (kind === 'track') {
      const on = !state?.track_feeds?.[index]?.tracks.includes(Number(value));
      void postFaders(tapBase, { feed: index + 1, flow: feedFlow(channel()), tracks: { [value]: on } }).then(read);
    }
    boardChanged();
  };
  return {
    params: true,
    parts: () => ({ circuit: routingHtml(routingOf(channel(), store.getState().destinations, sourceName(), contributionOpen, presetsOpen, state !== null)), settings: tracksHtml(tracksOf(state, index)) }),
    wire: (root) => wireRouting(root, {
      press,
      pan: () => {},
      output: (track, change) => { void postFaders(tapBase, { track, ...change }).then(read); },
      redraw: boardChanged,
      isOn: (track) => state?.tracks?.find((candidate) => candidate.track === track)?.on ?? true,
    }),
    // twice a second while the board shows
    paint: () => { if (performance.now() - asked > 500) { asked = performance.now(); void read(); } },
  };
}
