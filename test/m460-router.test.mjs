/*! Copyright (c) 2016 Tony Kuzub, contributor and maintainer (i@like.audio). Licensed under the Apache License, Version 2.0 (http://www.apache.org/licenses/LICENSE-2.0). Ward-Beck Systems is a trademark (Ward-Beck.com - Ward-Beck.ca). */
/**
 * Automated unit test suite for the standalone Ward-Beck M460 Console and Crosspoint Router.
 * Uses Node.js built-in test runner and imports the TypeScript modules directly through Node 24
 * type stripping so tests run cleanly without extra packages.
 */

import assert from 'node:assert/strict';
import test from 'node:test';
import {
  CHANNEL_COUNT,
  ConsoleStore,
  DESTINATIONS,
  applyRoutingPreset,
  buildTapRouterCommands,
  computeInterruptibleDuckGain,
  countActiveCrosspoints,
  createInitialState,
  decibelsToLinear,
  faderPositionToDecibels,
  recallSnapshot,
  saveSnapshot,
  setCrosspointAssignment,
  updateChannelSend,
  updateChannelStrip,
  updateDestinationMaster,
} from '../web/state.ts';
import { applyStripKnobAdjustment } from '../web/m460-strip.ts';

test('initial state creates eight channels with M460 variants and thirteen destinations', () => {
  const state = createInitialState();
  assert.equal(state.channels.length, CHANNEL_COUNT);
  assert.equal(state.destinations.length, 13);
  assert.equal(DESTINATIONS.length, 13);

  const variants = new Set(state.channels.map((channel) => channel.variant));
  assert.ok(variants.has('M460'));
  assert.ok(variants.has('M460A'));
  assert.ok(variants.has('M460M'));

  const groups = new Set(state.destinations.map((destination) => destination.group));
  assert.deepEqual(groups, new Set(['bus', 'auxiliary', 'foldback', 'interruptible']));
});

test('crosspoint toggles synchronise bus assignments and send controls bidirectionally', () => {
  const initial = createInitialState();
  const routed = setCrosspointAssignment(initial, 1, 'auxiliary-3', true);
  assert.equal(routed.channels[1].busAssignments['auxiliary-3'], true);
  assert.equal(routed.channels[1].sendControls['auxiliary-3'].assigned, true);

  const cleared = setCrosspointAssignment(routed, 1, 'auxiliary-3', false);
  assert.equal(cleared.channels[1].busAssignments['auxiliary-3'], false);
  assert.equal(cleared.channels[1].sendControls['auxiliary-3'].assigned, false);

  const levelUpdated = updateChannelSend(cleared, 1, 'foldback-2', {
    assigned: true,
    level: 0.5,
    beforeFader: false,
  });
  assert.equal(levelUpdated.channels[1].busAssignments['foldback-2'], true);
  assert.equal(levelUpdated.channels[1].sendControls['foldback-2'].level, 0.5);
  assert.equal(levelUpdated.channels[1].sendControls['foldback-2'].beforeFader, false);
});

test('routing presets configure mix-minus, one-to-one, all-program, and clear cleanly', () => {
  const initial = createInitialState();

  const cleared = applyRoutingPreset(initial, 'clear');
  assert.equal(countActiveCrosspoints(cleared), 0);

  const allProgram = applyRoutingPreset(cleared, 'all-program');
  assert.equal(countActiveCrosspoints(allProgram), CHANNEL_COUNT);
  for (const channel of allProgram.channels) {
    assert.equal(channel.busAssignments.program, true);
  }

  const mixMinus = applyRoutingPreset(cleared, 'mix-minus');
  // Remote 1 (channel index 4) must be excluded from interruptible foldback 1; Remote 2 (channel index 5) from interruptible foldback 2.
  assert.equal(mixMinus.channels[4].busAssignments['interruptible-1'], false);
  assert.equal(mixMinus.channels[0].busAssignments['interruptible-1'], true);
  assert.equal(mixMinus.channels[5].busAssignments['interruptible-2'], false);
  assert.equal(mixMinus.channels[0].busAssignments['interruptible-2'], true);
});

test('interruptible foldback ducking computes exact dim attenuation when interrupt is engaged', () => {
  const initial = createInitialState();
  const quiet = updateDestinationMaster(initial, 'interruptible-1', (master) => ({
    ...master,
    interruptActive: false,
    interruptDimDecibels: -18,
  }));
  const idleMaster = quiet.destinations.find((item) => item.identifier === 'interruptible-1');
  assert.ok(idleMaster);
  assert.equal(computeInterruptibleDuckGain(idleMaster), 1);

  const talking = updateDestinationMaster(quiet, 'interruptible-1', (master) => ({
    ...master,
    interruptActive: true,
    interruptDimDecibels: -18,
  }));
  const activeMaster = talking.destinations.find((item) => item.identifier === 'interruptible-1');
  assert.ok(activeMaster);
  assert.ok(Math.abs(computeInterruptibleDuckGain(activeMaster) - decibelsToLinear(-18)) < 1e-6);

  const cut = updateDestinationMaster(talking, 'interruptible-1', (master) => ({
    ...master,
    interruptDimDecibels: -96,
  }));
  const cutMaster = cut.destinations.find((item) => item.identifier === 'interruptible-1');
  assert.ok(cutMaster);
  assert.equal(computeInterruptibleDuckGain(cutMaster), 0);
});

test('a listen key makes no undo step', () => {
  const store = new ConsoleStore(createInitialState());
  // As the held keys send it (web/index.ts listenKeyAt): on at the press, off at the release, without an undo step.
  for (const on of [true, false]) {
    store.update((state) => updateChannelStrip(state, 2, (channel) => ({ ...channel, beforeFaderListen: on })), false);
    assert.equal(store.getState().channels[2].beforeFaderListen, on);
  }
  store.update((state) => updateDestinationMaster(state, DESTINATIONS[0].identifier, (master) => ({ ...master, afterFaderListen: true })), false);
  assert.equal(store.canUndo(), false);
  assert.equal(store.undo(), false);
});

test('snapshots and undo restore prior routing and channel strip states', () => {
  const store = new ConsoleStore(createInitialState());
  store.update((state) => saveSnapshot(state, 'A', 'SHOW OPEN'), false);
  const originalCrosspoints = countActiveCrosspoints(store.getState());

  store.update((state) => applyRoutingPreset(state, 'clear'));
  assert.equal(countActiveCrosspoints(store.getState()), 0);
  assert.equal(store.canUndo(), true);

  assert.equal(store.undo(), true);
  assert.equal(countActiveCrosspoints(store.getState()), originalCrosspoints);

  store.update((state) => applyRoutingPreset(state, 'clear'));
  store.update((state) => recallSnapshot(state, 'A'));
  assert.equal(countActiveCrosspoints(store.getState()), originalCrosspoints);
});

test('fader law maps unity at 0.75 and full scale at 1.0 (+10 decibels)', () => {
  assert.equal(faderPositionToDecibels(0), -96);
  assert.ok(Math.abs(faderPositionToDecibels(0.75)) < 1e-6);
  assert.ok(Math.abs(faderPositionToDecibels(1) - 10) < 1e-6);
});

test('strip knob helper adjusts gain, high-pass filter, equaliser, and send levels safely', () => {
  const state = createInitialState();
  const baseChannel = state.channels[0];

  const boosted = applyStripKnobAdjustment(baseChannel, 'gain', 0.2, false);
  assert.equal(boosted.gainDecibels, 10);

  const resetGain = applyStripKnobAdjustment(boosted, 'gain', 0, true);
  assert.equal(resetGain.gainDecibels, 0);

  const filtered = applyStripKnobAdjustment(baseChannel, 'hpf', 0.5, false);
  assert.ok(filtered.highPassHertz >= 40 && filtered.highPassHertz <= 250);

  const equalised = applyStripKnobAdjustment(baseChannel, 'eq-low', 0.25, false);
  assert.equal(equalised.equaliser.lowDecibels, 6);

  const sent = applyStripKnobAdjustment(baseChannel, 'send-level', 0.1, false, 'auxiliary-4');
  assert.equal(sent.busAssignments['auxiliary-4'], true);
  // auxiliary 4 starts before the fader, so its knob is left of OFF: turned right it gives less, left more
  assert.ok(sent.sendControls['auxiliary-4'].level < 0.75);
  const raised = applyStripKnobAdjustment(baseChannel, 'send-level', -0.1, false, 'auxiliary-4');
  assert.ok(raised.sendControls['auxiliary-4'].level > 0.75);
  const flipped = applyStripKnobAdjustment(raised, 'send-level', 0, true, 'auxiliary-4');
  assert.equal(flipped.sendControls['auxiliary-4'].beforeFader, false);
  assert.equal(flipped.sendControls['auxiliary-4'].level, raised.sendControls['auxiliary-4'].level);
});

test('Audio Tap router payload mirrors live channels into mapped router outputs', () => {
  let state = applyRoutingPreset(createInitialState(), 'clear');
  state = updateChannelStrip(state, 0, (channel) => ({
    ...channel,
    channelOn: true,
    inputMode: 'MIC',
    tapFlowIdentifier: 'wbs-flow-host-1',
  }));
  state = setCrosspointAssignment(state, 0, 'program', true);
  state = setCrosspointAssignment(state, 0, 'interruptible-1', true);

  const commands = buildTapRouterCommands(state);
  const programCommand = commands.find((command) => command.out === 1);
  assert.ok(programCommand);
  assert.deepEqual(programCommand.inputs, ['wbs-flow-host-1']);

  const interruptibleCommand = commands.find((command) => command.out === 12);
  assert.ok(interruptibleCommand);
  assert.deepEqual(interruptibleCommand.inputs, ['wbs-flow-host-1']);
});

test('the routes go to the Tap from the start, again after a refusal, and all again when the Tap comes back', async () => {
  const kept = new Map(), sent = [], timers = [];
  let tapRuns = true, refuse = 3;
  globalThis.localStorage = { getItem: (key) => kept.get(key) ?? null, setItem: (key, value) => kept.set(key, value) };
  globalThis.window = Object.assign(new EventTarget(), { setInterval: (call) => timers.push(call), clearInterval: () => {} });
  globalThis.fetch = async (address, options) => {
    if (!tapRuns) throw new Error('no Tap');
    if (options?.method !== 'POST') return { ok: true, json: async () => ({ flows: [] }) };
    const command = JSON.parse(options.body), ok = command.out !== refuse;
    sent.push(command.out);
    return { ok };
  };
  const settle = () => new Promise((wake) => setTimeout(wake, 20));
  const probe = async () => { sent.length = 0; timers.forEach((call) => call()); await settle(); return [...sent]; };
  const { startRackRouting } = await import('../web/rack-routing.ts');
  const { STORAGE_KEY } = await import('../web/state.ts');

  const routing = startRackRouting('http://tap');
  assert.equal(startRackRouting('http://tap'), routing, 'one routing for the page');
  await settle();
  assert.deepEqual(sent, [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], 'all outputs, and no bucket is open');
  assert.deepEqual(await probe(), [3], 'only the refused route again');
  refuse = 0;
  assert.deepEqual(await probe(), [3]);
  assert.deepEqual(await probe(), [], 'nothing changed: nothing sent');
  tapRuns = false;
  await probe();
  tapRuns = true;
  assert.equal((await probe()).length, 12, 'the Tap came back: all routes');

  // another window connects a flow to output 1
  const other = JSON.parse(kept.get(STORAGE_KEY));
  other.channels[0].tapFlowIdentifier = 'flow-of-the-other-window';
  other.channels[0].channelOn = true;
  other.channels[0].inputMode = 'MIC';
  other.channels[0].busAssignments[other.destinations[0].identifier] = true;
  kept.set(STORAGE_KEY, JSON.stringify(other));
  sent.length = 0;
  window.dispatchEvent(Object.assign(new Event('storage'), { key: STORAGE_KEY, newValue: 'changed' }));
  await settle();
  assert.ok(sent.includes(1), 'the change of the other window is this routing too');
});
