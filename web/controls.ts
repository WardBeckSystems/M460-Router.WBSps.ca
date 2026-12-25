/*! Copyright (c) 2016 Tony Kuzub, contributor and maintainer (i@like.audio). Licensed under the Apache License, Version 2.0 (http://www.apache.org/licenses/LICENSE-2.0). Ward-Beck Systems is a trademark (Ward-Beck.com - Ward-Beck.ca). */
/**
 * Authentic Ward-Beck M460 hardware control markup helpers rendered in SVG (Scalable Vector Graphics)
 * and HTML (HyperText Markup Language): fluted Elma rotary knobs with red, white, and grey caps,
 * rectangular backlit bus-assign switches, small round latching buttons, Penny & Giles linear faders,
 * and cream-faced square analog volume unit meters.
 */

import type { MeterReading } from './types.ts';

/** Escapes untrusted text before placing it inside markup attributes or text nodes. */
export function escapeText(rawText: string): string {
  return rawText
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

/** Converts a normalised value (0..1) into a knob pointer angle between -135 and +135 degrees. */
export function normalisedToAngle(normalised: number): number {
  const clamped = Math.min(1, Math.max(0, normalised));
  return -135 + clamped * 270;
}

/** Maps a live meter reading in decibels onto a volume unit meter needle angle (-44 to +44 degrees). */
export function decibelsToNeedleAngle(decibels: number): number {
  if (decibels <= -54) return -44;
  const clamped = Math.min(3, Math.max(-42, decibels));
  const fraction = (clamped + 42) / 45;
  return -44 + fraction * 88;
}

/** Renders a fluted Ward-Beck Elma rotary knob with a coloured cap and pointer line. */
export function renderElmaKnob(options: {
  readonly label: string;
  readonly valueText: string;
  readonly normalised: number;
  readonly capTone: 'red' | 'white' | 'grey' | 'amber' | 'blue';
  readonly dataAttributes: string;
  readonly small?: boolean;
  /** The pointer's angle in degrees, where it is not the 0 … 1 sweep (the bipolar send knob). */
  readonly angle?: number;
}): string {
  const angle = (options.angle ?? normalisedToAngle(options.normalised)).toFixed(1);
  const sizeClass = options.small ? 'm460-knob m460-knob-small' : 'm460-knob';
  return `
    <div class="${sizeClass}" ${options.dataAttributes} role="slider" tabindex="0"
      aria-label="${escapeText(options.label)}" aria-valuetext="${escapeText(options.valueText)}"
      title="${escapeText(options.label)}: ${escapeText(options.valueText)} (drag up/down or scroll)">
      <div class="m460-knob-dial">
        <svg viewBox="-24 -24 48 48" class="m460-knob-svg" aria-hidden="true">
          <circle cx="0" cy="0" r="20" class="m460-knob-skirt" />
          <g class="m460-knob-rotor" style="transform: rotate(${angle}deg)">
            <circle cx="0" cy="0" r="15" class="m460-knob-body" />
            <circle cx="0" cy="0" r="9.5" class="m460-knob-cap m460-cap-${options.capTone}" />
            <line x1="0" y1="-4" x2="0" y2="-16.5" class="m460-knob-pointer" />
          </g>
        </svg>
      </div>
      <div class="m460-knob-label">${escapeText(options.label)}</div>
      <div class="m460-knob-readout">${escapeText(options.valueText)}</div>
    </div>`;
}

/** Renders a cream-faced square Ward-Beck analog volume unit meter with animated needle. */
export function renderAnalogMeter(meterIdentifier: string, caption: string, compact = false): string {
  const compactClass = compact ? ' m460-vu-compact' : '';
  return `
    <div class="m460-vu${compactClass}" data-meter-id="${escapeText(meterIdentifier)}">
      <svg viewBox="0 0 110 64" class="m460-vu-svg" aria-label="${escapeText(caption)}">
        <rect x="1.5" y="1.5" width="107" height="61" rx="3" class="m460-vu-bezel" />
        <rect x="5" y="5" width="100" height="54" rx="2" class="m460-vu-face" />
        <path d="M 16 44 A 46 46 0 0 1 73 18" class="m460-vu-scale" fill="none" />
        <path d="M 73 18 A 46 46 0 0 1 94 44" class="m460-vu-scale-red" fill="none" />
        <text x="16" y="34" class="m460-vu-tick">-20</text>
        <text x="34" y="23" class="m460-vu-tick">-10</text>
        <text x="53" y="18" class="m460-vu-tick">-3</text>
        <text x="72" y="18" class="m460-vu-tick-red">0</text>
        <text x="87" y="29" class="m460-vu-tick-red">+3</text>
        <text x="55" y="42" text-anchor="middle" class="m460-vu-caption">${escapeText(caption)}</text>
        <g class="m460-vu-needle-group" style="transform: rotate(-44deg)">
          <line x1="55" y1="58" x2="55" y2="12" class="m460-vu-needle" />
        </g>
        <circle cx="55" cy="58" r="5" class="m460-vu-pivot" />
      </svg>
      <span class="m460-vu-peak-lamp" aria-hidden="true"></span>
    </div>`;
}

/** Updates an already-mounted analog meter element with a new live level reading. */
export function updateAnalogMeterElement(element: Element | null, reading: MeterReading): void {
  if (!element) return;
  const needle = element.querySelector<SVGGElement>('.m460-vu-needle-group');
  if (needle) {
    const angle = decibelsToNeedleAngle(reading.decibels);
    needle.style.transform = `rotate(${angle.toFixed(1)}deg)`;
  }
  const peakLamp = element.querySelector<HTMLElement>('.m460-vu-peak-lamp');
  if (peakLamp) {
    peakLamp.classList.toggle('lit', reading.peakWarning);
  }
}

/** Binds vertical pointer drag and mouse wheel interaction to every Elma knob inside a container. */
export function bindRotaryKnobs(
  container: HTMLElement,
  onAdjust: (knobElement: HTMLElement, deltaNormalised: number, resetToDefault: boolean) => void
): void {
  let activeKnob: HTMLElement | null = null;
  let lastClientVertical = 0;
  let lastClientHorizontal = 0;

  container.addEventListener('pointerdown', (event) => {
    const target = (event.target as HTMLElement | null)?.closest<HTMLElement>('.m460-knob');
    if (!target) return;
    if (event.detail === 2) {
      onAdjust(target, 0, true);
      return;
    }
    activeKnob = target;
    lastClientVertical = event.clientY;
    lastClientHorizontal = event.clientX;
    target.setPointerCapture(event.pointerId);
    event.preventDefault();
  });

  container.addEventListener('pointermove', (event) => {
    if (!activeKnob) return;
    // Up and right turn up, the law of every knob (src/modules/knob-drag.ts).
    const deltaPixels = lastClientVertical - event.clientY + (event.clientX - lastClientHorizontal);
    lastClientVertical = event.clientY;
    lastClientHorizontal = event.clientX;
    if (deltaPixels === 0) return;
    const sensitivity = event.shiftKey ? 0.002 : 0.0065;
    onAdjust(activeKnob, deltaPixels * sensitivity, false);
  });

  const endDrag = (): void => {
    activeKnob = null;
  };
  container.addEventListener('pointerup', endDrag);
  container.addEventListener('pointercancel', endDrag);

  container.addEventListener(
    'wheel',
    (event) => {
      const target = (event.target as HTMLElement | null)?.closest<HTMLElement>('.m460-knob');
      if (!target) return;
      event.preventDefault();
      const step = event.shiftKey ? 0.015 : 0.04;
      const direction = event.deltaY < 0 ? 1 : -1;
      onAdjust(target, direction * step, false);
    },
    { passive: false }
  );

  container.addEventListener('keydown', (event) => {
    const target = (event.target as HTMLElement | null)?.closest<HTMLElement>('.m460-knob');
    if (!target) return;
    if (event.key === 'ArrowUp' || event.key === 'ArrowRight') {
      event.preventDefault();
      onAdjust(target, 0.04, false);
    } else if (event.key === 'ArrowDown' || event.key === 'ArrowLeft') {
      event.preventDefault();
      onAdjust(target, -0.04, false);
    } else if (event.key === 'Home' || event.key === '0') {
      event.preventDefault();
      onAdjust(target, 0, true);
    }
  });
}
