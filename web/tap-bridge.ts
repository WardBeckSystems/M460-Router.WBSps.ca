/*! Copyright (c) 2016 Tony Kuzub, contributor and maintainer (i@like.audio). Licensed under the Apache License, Version 2.0 (http://www.apache.org/licenses/LICENSE-2.0). Ward-Beck Systems is a trademark (Ward-Beck.com - Ward-Beck.ca). */
/**
 * Optional live bridge between the standalone Ward-Beck M460 Router and the Audio Tap server.
 *
 * When Audio Tap answers at the configured base address, this bridge discovers live MXL
 * (Media eXchange Layer) audio flows through the Tap API (Application Programming Interface)
 * and mirrors mapped bus, auxiliary, foldback, and interruptible foldback outputs via
 * POST /api/router. When no Tap is reachable, the console remains cleanly in standalone mode.
 */

import { buildTapRouterCommands } from './state.ts';
import type { ConsoleState, TapFlowSummary } from './types.ts';

interface RawTapFlow {
  readonly flow_id?: string;
  readonly id?: string;
  readonly label?: string;
  readonly media_type?: string;
  readonly active?: boolean;
}

export interface TapConnectionSnapshot {
  readonly online: boolean;
  readonly baseAddress: string;
  readonly flows: readonly TapFlowSummary[];
  readonly lastSyncText: string;
}

/** Manages discovery polling and debounced crosspoint writes to an optional Audio Tap daemon. */
export class TapRouterBridge {
  private online = false;
  private baseAddress = '';
  private flows: TapFlowSummary[] = [];
  private lastSyncText = 'STANDALONE';
  private lastSentPayloads: Map<number, string> = new Map();
  private listeners: Set<(snapshot: TapConnectionSnapshot) => void> = new Set();
  private pollTimer: number | null = null;

  public getSnapshot(): TapConnectionSnapshot {
    return {
      online: this.online,
      baseAddress: this.baseAddress,
      flows: this.flows,
      lastSyncText: this.lastSyncText,
    };
  }

  public subscribe(listener: (snapshot: TapConnectionSnapshot) => void): () => void {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  }

  /** Starts background polling against the configured Tap base address (empty disables polling). */
  public configure(baseAddress: string): void {
    const trimmed = baseAddress.trim().replace(/\/+$/, '');
    this.baseAddress = trimmed;
    this.lastSentPayloads.clear();
    if (this.pollTimer !== null) {
      window.clearInterval(this.pollTimer);
      this.pollTimer = null;
    }
    if (!trimmed) {
      this.online = false;
      this.flows = [];
      this.lastSyncText = 'STANDALONE';
      this.emit();
      return;
    }
    void this.probeOnce();
    this.pollTimer = window.setInterval(() => {
      void this.probeOnce();
    }, 5000);
  }

  public dispose(): void {
    if (this.pollTimer !== null) {
      window.clearInterval(this.pollTimer);
      this.pollTimer = null;
    }
  }

  /** Probes /api/mxl to list active audio flows without throwing errors when offline. */
  public async probeOnce(): Promise<void> {
    if (!this.baseAddress) return;
    try {
      const response = await fetch(
        `${this.baseAddress}/api/mxl?fields=flow_id,id,label,format,media_type,active`,
        { cache: 'no-store' }
      );
      if (!response.ok) {
        this.markOffline(`HTTP ${response.status}`);
        return;
      }
      const payload = (await response.json()) as { flows?: RawTapFlow[] } | RawTapFlow[];
      const rawList = Array.isArray(payload) ? payload : Array.isArray(payload.flows) ? payload.flows : [];
      this.flows = rawList
        .map((entry) => {
          const flowIdentifier = String(entry.flow_id ?? entry.id ?? '').trim();
          const label = String(entry.label ?? flowIdentifier).trim();
          return {
            flowIdentifier,
            label,
            mediaType: String(entry.media_type ?? 'audio'),
            active: Boolean(entry.active ?? true),
          };
        })
        .filter((entry) => entry.flowIdentifier.length > 0);
      this.online = true;
      this.lastSyncText = `TAP ONLINE (${this.flows.length} FLOWS)`;
      this.emit();
    } catch {
      this.markOffline('STANDALONE (NO TAP)');
    }
  }

  /** Mirrors every changed destination mapping to POST /api/router when Audio Tap is online. */
  public async syncRouting(state: ConsoleState): Promise<void> {
    if (!this.online || !this.baseAddress) return;
    const commands = buildTapRouterCommands(state);
    for (const command of commands) {
      const serialised = JSON.stringify(command);
      if (this.lastSentPayloads.get(command.out) === serialised) continue;
      this.lastSentPayloads.set(command.out, serialised);
      try {
        const response = await fetch(`${this.baseAddress}/api/router`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: serialised,
        });
        // a refused route is not sent: the next probe, 5 seconds later, sends it again
        if (!response.ok && this.lastSentPayloads.get(command.out) === serialised) this.lastSentPayloads.delete(command.out);
      } catch {
        this.markOffline('TAP LINK LOST');
        return;
      }
    }
  }

  private markOffline(reason: string): void {
    const changed = this.online || this.lastSyncText !== reason;
    this.online = false;
    this.lastSentPayloads.clear(); // a Tap that comes back can have lost its routes: all are sent again
    this.lastSyncText = reason;
    if (changed) this.emit();
  }

  private emit(): void {
    const snapshot = this.getSnapshot();
    for (const listener of this.listeners) {
      listener(snapshot);
    }
  }
}
