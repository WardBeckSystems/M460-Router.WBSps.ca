/*! Copyright (c) 2016 Tony Kuzub, contributor and maintainer (i@like.audio). Licensed under the Apache License, Version 2.0 (http://www.apache.org/licenses/LICENSE-2.0). Ward-Beck Systems is a trademark (Ward-Beck.com - Ward-Beck.ca). */
/**
 * The routing of the M460 rack in the XTM (Ward-Beck XTM console): its state and its link to the Audio Tap, without its faces.
 *
 * Why (user, 2026-12-31: "M460 should always be writing" its routes): the routes go to the Tap from the start of the
 * console, also when nobody opens the M460 bucket. The rack uses the same state and the same link when it opens.
 *
 * Why a separate file: the console loads this at its start, and the faces with their CSS (Cascading Style Sheets) only when the bucket opens.
 */
import { ConsoleStore, STORAGE_KEY, loadPersistedState } from './state.ts';
import { TapRouterBridge } from './tap-bridge.ts';
import type { ConsoleState } from './types.ts';

export interface RackRouting { readonly store: ConsoleStore; readonly tapBridge: TapRouterBridge }

/** In the rack every channel takes a flow of the Tap: the browser makes no sound of its own there. */
const withTapFlows = (state: ConsoleState): ConsoleState => ({ ...state, channels: state.channels.map((channel) => ({ ...channel, sourceKind: 'tap-flow' as const })) });

let running: RackRouting | null = null;

/** Starts to write the routes to the Tap at `tapBase`, one time for the page. Each later call gives the same routing. */
export function startRackRouting(tapBase: string): RackRouting {
  if (running) return running;
  const store = new ConsoleStore(), tapBridge = new TapRouterBridge();
  store.update(withTapFlows, false);
  const write = (): void => { void tapBridge.syncRouting(store.getState()); };
  store.subscribe(write);
  tapBridge.subscribe(write);
  // a change in another window of the console (a bucket in its own window): this window must not send older routes later
  window.addEventListener('storage', (storageEvent) => {
    if (storageEvent.key === STORAGE_KEY && storageEvent.newValue) store.update(() => withTapFlows(loadPersistedState()), false);
  });
  tapBridge.configure(tapBase);
  running = { store, tapBridge };
  return running;
}
