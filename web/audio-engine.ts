/*! Copyright (c) 2016 Tony Kuzub, contributor and maintainer (i@like.audio). Licensed under the Apache License, Version 2.0 (http://www.apache.org/licenses/LICENSE-2.0). Ward-Beck Systems is a trademark (Ward-Beck.com - Ward-Beck.ca). */
/**
 * Real-time browser DSP (Digital Signal Processing) console engine for the standalone
 * Ward-Beck M460 Console and Crosspoint Router.
 *
 * Each channel implements:
 *   source -> input pad / gain -> phase invert -> high-pass filter -> 4-band equaliser
 *   -> channel pre-fader tap -> channel fader & channel-on gate -> stereo panner
 *   -> Program / Subgroup buses + Pre/Post Auxiliary, Foldback, and Interruptible Foldback sends.
 *
 * Interruptible foldback destinations support producer talkback injection with smooth
 * programme feed ducking, and every input and destination exposes live metering.
 */

import {
  CHANNEL_COUNT,
  DESTINATIONS,
  computeInterruptibleDuckGain,
  decibelsToLinear,
  faderPositionToDecibels,
} from './state.ts';
import type {
  ChannelSourceKind,
  ConsoleMeterFrame,
  ConsoleState,
  DestinationIdentifier,
  MeterReading,
} from './types.ts';

interface ChannelAudioNodes {
  sourceKind: ChannelSourceKind;
  sourceNode: AudioNode | null;
  oscillator: OscillatorNode | null;
  pulseOscillator: OscillatorNode | null;
  pulseDepth: GainNode | null;
  microphoneStream: MediaStream | null;
  inputGain: GainNode;
  phaseGain: GainNode;
  highPassFilter: BiquadFilterNode;
  equaliserLow: BiquadFilterNode;
  equaliserLowMid: BiquadFilterNode;
  equaliserHighMid: BiquadFilterNode;
  equaliserHigh: BiquadFilterNode;
  beforeFaderTap: GainNode;
  channelFader: GainNode;
  panner: StereoPannerNode;
  postFaderTap: GainNode;
  channelAnalyser: AnalyserNode;
  /** After the fader and PAN, onto the AFL (after-fader listen) bus. */
  channelListenSend: GainNode;
  beforeFaderListenSend: GainNode;
  beforeSends: Record<DestinationIdentifier, GainNode>;
  postSends: Record<DestinationIdentifier, GainNode>;
}

interface DestinationAudioNodes {
  sumInput: GainNode;
  duckStage: GainNode;
  talkbackInject: GainNode;
  masterGain: GainNode;
  analyser: AnalyserNode;
  afterFaderListenSend: GainNode;
  programMonitorSend: GainNode;
}

const SILENT_METER: MeterReading = {
  linear: 0,
  decibels: -96,
  signalPresent: false,
  peakWarning: false,
};

const RAMP_SECONDS = 0.025;

/** Generates a reusable two-second pink noise buffer using Paul Kellet's filter. */
function createPinkNoiseBuffer(audioContext: AudioContext): AudioBuffer {
  const sampleCount = audioContext.sampleRate * 2;
  const buffer = audioContext.createBuffer(1, sampleCount, audioContext.sampleRate);
  const samples = buffer.getChannelData(0);
  let stateZero = 0;
  let stateOne = 0;
  let stateTwo = 0;
  let stateThree = 0;
  let stateFour = 0;
  let stateFive = 0;
  let stateSix = 0;

  for (let sampleIndex = 0; sampleIndex < sampleCount; sampleIndex += 1) {
    const white = Math.random() * 2 - 1;
    stateZero = 0.99886 * stateZero + white * 0.0555179;
    stateOne = 0.99332 * stateOne + white * 0.0750759;
    stateTwo = 0.969 * stateTwo + white * 0.153852;
    stateThree = 0.8665 * stateThree + white * 0.3104856;
    stateFour = 0.55 * stateFour + white * 0.5329522;
    stateFive = -0.7616 * stateFive - white * 0.016898;
    const pink = stateZero + stateOne + stateTwo + stateThree + stateFour + stateFive + stateSix + white * 0.5362;
    stateSix = white * 0.115926;
    samples[sampleIndex] = pink * 0.055;
  }
  return buffer;
}

/** Reads an analyser node into a normalised level reading. */
function sampleAnalyser(analyser: AnalyserNode, scratchBuffer: Float32Array<ArrayBuffer>): MeterReading {
  analyser.getFloatTimeDomainData(scratchBuffer);
  let sumSquares = 0;
  let peak = 0;
  for (let sampleIndex = 0; sampleIndex < scratchBuffer.length; sampleIndex += 1) {
    const magnitude = Math.abs(scratchBuffer[sampleIndex]);
    if (magnitude > peak) peak = magnitude;
    sumSquares += magnitude * magnitude;
  }
  const rootMeanSquare = Math.sqrt(sumSquares / scratchBuffer.length);
  const combined = Math.max(rootMeanSquare * 1.414, peak * 0.65);
  const decibels = combined > 0.00003 ? 20 * Math.log10(combined) : -96;
  return {
    linear: Math.min(1, combined),
    decibels,
    signalPresent: decibels > -52,
    peakWarning: decibels > -3,
  };
}

/** Standalone Web Audio console engine implementing all eight M460 channels and thirteen destinations. */
export class M460AudioEngine {
  private audioContext: AudioContext | null = null;
  private pinkNoiseBuffer: AudioBuffer | null = null;
  private channels: ChannelAudioNodes[] = [];
  private destinations: Record<DestinationIdentifier, DestinationAudioNodes> | null = null;
  private talkbackOscillator: OscillatorNode | null = null;
  private talkbackModulator: OscillatorNode | null = null;
  private talkbackBus: GainNode | null = null;
  private monitorGain: GainNode | null = null;
  private monitorAnalyser: AnalyserNode | null = null;
  private scratchBuffer: Float32Array<ArrayBuffer> = new Float32Array(new ArrayBuffer(256 * 4));
  private running = false;

  public isRunning(): boolean {
    return this.running;
  }

  /** Starts or resumes the Web Audio console engine and applies the current console state. */
  public async start(state: ConsoleState): Promise<void> {
    if (!this.audioContext) {
      this.buildGraph();
    }
    if (this.audioContext && this.audioContext.state === 'suspended') {
      await this.audioContext.resume();
    }
    this.running = true;
    this.applyState(state);
  }

  /** Suspends audio processing cleanly without discarding the routing graph. */
  public async stop(): Promise<void> {
    this.running = false;
    if (this.audioContext && this.audioContext.state === 'running') {
      await this.audioContext.suspend();
    }
  }

  /** Releases all nodes and microphone tracks when unmounting the standalone shell. */
  public dispose(): void {
    this.running = false;
    for (const channel of this.channels) {
      this.teardownChannelSource(channel);
    }
    if (this.talkbackOscillator) {
      try {
        this.talkbackOscillator.stop();
      } catch {
        // Ignore already stopped oscillators.
      }
    }
    if (this.talkbackModulator) {
      try {
        this.talkbackModulator.stop();
      } catch {
        // Ignore already stopped oscillators.
      }
    }
    if (this.audioContext) {
      void this.audioContext.close();
      this.audioContext = null;
    }
    this.channels = [];
    this.destinations = null;
  }

  /** Applies every channel, crosspoint, bus, auxiliary, foldback, and interruptible foldback setting. */
  public applyState(state: ConsoleState): void {
    if (!this.audioContext || !this.destinations) return;
    const now = this.audioContext.currentTime;

    const anySolo = state.channels.some((channel) => channel.soloActive);
    const anyBeforeFaderListen = state.channels.some((channel) => channel.beforeFaderListen);
    const anyAfterFaderListen = state.destinations.some((destination) => destination.afterFaderListen)
      || state.channels.some((channel) => channel.afterFaderListen);

    for (let channelIndex = 0; channelIndex < state.channels.length; channelIndex += 1) {
      const channelState = state.channels[channelIndex];
      const nodes = this.channels[channelIndex];
      if (!nodes) continue;

      if (nodes.sourceKind !== channelState.sourceKind) {
        this.configureChannelSource(nodes, channelState.sourceKind);
      }

      const selectorGain =
        channelState.inputMode === 'OFF'
          ? 0
          : channelState.inputMode === 'PAD'
            ? decibelsToLinear(-20)
            : channelState.inputMode === 'MIC'
              ? decibelsToLinear(6)
              : 1;
      const preampGain = selectorGain * decibelsToLinear(channelState.gainDecibels);
      nodes.inputGain.gain.setTargetAtTime(preampGain, now, RAMP_SECONDS);

      nodes.phaseGain.gain.setTargetAtTime(channelState.phaseInverted ? -1 : 1, now, RAMP_SECONDS);

      const highPassFrequency = channelState.highPassEnabled ? Math.max(20, channelState.highPassHertz) : 10;
      nodes.highPassFilter.frequency.setTargetAtTime(highPassFrequency, now, RAMP_SECONDS);

      const equaliserActive = channelState.variant !== 'M460' && channelState.equaliser.enabled;
      nodes.equaliserLow.gain.setTargetAtTime(equaliserActive ? channelState.equaliser.lowDecibels : 0, now, RAMP_SECONDS);
      nodes.equaliserLowMid.gain.setTargetAtTime(
        equaliserActive && channelState.variant === 'M460M' ? channelState.equaliser.lowMidDecibels : 0,
        now,
        RAMP_SECONDS
      );
      nodes.equaliserHighMid.gain.setTargetAtTime(
        equaliserActive ? channelState.equaliser.highMidDecibels : 0,
        now,
        RAMP_SECONDS
      );
      nodes.equaliserHigh.gain.setTargetAtTime(equaliserActive ? channelState.equaliser.highDecibels : 0, now, RAMP_SECONDS);

      const soloAllows = !anySolo || channelState.soloActive;
      const faderLinear = channelState.channelOn && soloAllows
        ? decibelsToLinear(faderPositionToDecibels(channelState.faderLevel))
        : 0;
      nodes.channelFader.gain.setTargetAtTime(faderLinear, now, RAMP_SECONDS);

      nodes.panner.pan.setTargetAtTime(channelState.panEnabled ? channelState.panPosition : 0, now, RAMP_SECONDS);

      nodes.beforeFaderListenSend.gain.setTargetAtTime(channelState.beforeFaderListen ? 1 : 0, now, RAMP_SECONDS);
      nodes.channelListenSend.gain.setTargetAtTime(channelState.afterFaderListen ? 1 : 0, now, RAMP_SECONDS);

      for (const descriptor of DESTINATIONS) {
        const identifier = descriptor.identifier;
        const assigned = Boolean(channelState.busAssignments[identifier]);
        const sendControl = channelState.sendControls[identifier];

        if (descriptor.group === 'bus') {
          nodes.beforeSends[identifier].gain.setTargetAtTime(0, now, RAMP_SECONDS);
          nodes.postSends[identifier].gain.setTargetAtTime(assigned ? 1 : 0, now, RAMP_SECONDS);
        } else {
          const sendAmplitude = assigned ? decibelsToLinear(faderPositionToDecibels(sendControl.level)) : 0;
          const useBeforeFader = sendControl.beforeFader;
          nodes.beforeSends[identifier].gain.setTargetAtTime(
            useBeforeFader && channelState.inputMode !== 'OFF' ? sendAmplitude : 0,
            now,
            RAMP_SECONDS
          );
          nodes.postSends[identifier].gain.setTargetAtTime(useBeforeFader ? 0 : sendAmplitude, now, RAMP_SECONDS);
        }
      }
    }

    if (this.talkbackBus) {
      this.talkbackBus.gain.setTargetAtTime(state.talkbackLevel * 0.25, now, RAMP_SECONDS);
    }

    const listenOverride = anyBeforeFaderListen || anyAfterFaderListen;
    for (const master of state.destinations) {
      const destinationNodes = this.destinations[master.identifier];
      if (!destinationNodes) continue;

      const duckGain = computeInterruptibleDuckGain(master);
      destinationNodes.duckStage.gain.setTargetAtTime(duckGain, now, RAMP_SECONDS);

      const injectTalkback =
        (master.group === 'interruptible' && master.interruptActive) ||
        (master.group === 'foldback' && state.talkbackToFoldback);
      destinationNodes.talkbackInject.gain.setTargetAtTime(injectTalkback ? 1 : 0, now, RAMP_SECONDS);

      const masterLinear = master.muted ? 0 : decibelsToLinear(faderPositionToDecibels(master.level));
      destinationNodes.masterGain.gain.setTargetAtTime(masterLinear, now, RAMP_SECONDS);

      destinationNodes.afterFaderListenSend.gain.setTargetAtTime(master.afterFaderListen ? 1 : 0, now, RAMP_SECONDS);
      destinationNodes.programMonitorSend.gain.setTargetAtTime(
        master.identifier === 'program' && !listenOverride ? 1 : 0,
        now,
        RAMP_SECONDS
      );
    }

    if (this.monitorGain) {
      const dimMultiplier = state.monitorDimmed ? decibelsToLinear(-18) : 1;
      const monitorLinear = decibelsToLinear(faderPositionToDecibels(state.monitorLevel)) * dimMultiplier * 0.35;
      this.monitorGain.gain.setTargetAtTime(monitorLinear, now, RAMP_SECONDS);
    }
  }

  /** Samples live meters across all eight channels, thirteen destinations, and the control room monitor. */
  public readMeters(): ConsoleMeterFrame {
    const emptyDestinationMeters = {} as Record<DestinationIdentifier, MeterReading>;
    for (const descriptor of DESTINATIONS) {
      emptyDestinationMeters[descriptor.identifier] = SILENT_METER;
    }

    if (!this.running || !this.audioContext || !this.destinations || !this.monitorAnalyser) {
      return {
        channelMeters: Array.from({ length: CHANNEL_COUNT }, () => SILENT_METER),
        destinationMeters: emptyDestinationMeters,
        monitorMeter: SILENT_METER,
      };
    }

    const channelMeters = this.channels.map((channel) => sampleAnalyser(channel.channelAnalyser, this.scratchBuffer));
    const destinationMeters = {} as Record<DestinationIdentifier, MeterReading>;
    for (const descriptor of DESTINATIONS) {
      destinationMeters[descriptor.identifier] = sampleAnalyser(
        this.destinations[descriptor.identifier].analyser,
        this.scratchBuffer
      );
    }
    const monitorMeter = sampleAnalyser(this.monitorAnalyser, this.scratchBuffer);

    return {
      channelMeters,
      destinationMeters,
      monitorMeter,
    };
  }

  private buildGraph(): void {
    const AudioContextConstructor = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    const audioContext = new AudioContextConstructor();
    this.audioContext = audioContext;
    this.pinkNoiseBuffer = createPinkNoiseBuffer(audioContext);

    const monitorGain = audioContext.createGain();
    monitorGain.gain.value = 0.25;
    const monitorAnalyser = audioContext.createAnalyser();
    monitorAnalyser.fftSize = 256;
    monitorGain.connect(monitorAnalyser);
    monitorAnalyser.connect(audioContext.destination);
    this.monitorGain = monitorGain;
    this.monitorAnalyser = monitorAnalyser;

    const beforeFaderListenBus = audioContext.createGain();
    beforeFaderListenBus.connect(monitorGain);

    const afterFaderListenBus = audioContext.createGain();
    afterFaderListenBus.connect(monitorGain);

    // Gentle producer slate tone generator for testing interruptible foldback and foldback talkback offline.
    const talkbackOscillator = audioContext.createOscillator();
    talkbackOscillator.type = 'triangle';
    talkbackOscillator.frequency.value = 520;
    const talkbackModulator = audioContext.createOscillator();
    talkbackModulator.type = 'sine';
    talkbackModulator.frequency.value = 4.5;
    const talkbackDepth = audioContext.createGain();
    talkbackDepth.gain.value = 85;
    talkbackModulator.connect(talkbackDepth);
    talkbackDepth.connect(talkbackOscillator.frequency);
    const talkbackBus = audioContext.createGain();
    talkbackBus.gain.value = 0.2;
    talkbackOscillator.connect(talkbackBus);
    talkbackOscillator.start();
    talkbackModulator.start();
    this.talkbackOscillator = talkbackOscillator;
    this.talkbackModulator = talkbackModulator;
    this.talkbackBus = talkbackBus;

    const destinations = {} as Record<DestinationIdentifier, DestinationAudioNodes>;
    for (const descriptor of DESTINATIONS) {
      const sumInput = audioContext.createGain();
      const duckStage = audioContext.createGain();
      const talkbackInject = audioContext.createGain();
      talkbackInject.gain.value = 0;
      const masterGain = audioContext.createGain();
      const analyser = audioContext.createAnalyser();
      analyser.fftSize = 256;
      const afterFaderListenSend = audioContext.createGain();
      afterFaderListenSend.gain.value = 0;
      const programMonitorSend = audioContext.createGain();
      programMonitorSend.gain.value = descriptor.identifier === 'program' ? 1 : 0;

      sumInput.connect(duckStage);
      duckStage.connect(masterGain);
      talkbackBus.connect(talkbackInject);
      talkbackInject.connect(masterGain);
      masterGain.connect(analyser);
      masterGain.connect(afterFaderListenSend);
      afterFaderListenSend.connect(afterFaderListenBus);
      masterGain.connect(programMonitorSend);
      programMonitorSend.connect(monitorGain);

      destinations[descriptor.identifier] = {
        sumInput,
        duckStage,
        talkbackInject,
        masterGain,
        analyser,
        afterFaderListenSend,
        programMonitorSend,
      };
    }
    this.destinations = destinations;

    this.channels = [];
    for (let channelIndex = 0; channelIndex < CHANNEL_COUNT; channelIndex += 1) {
      const inputGain = audioContext.createGain();
      const phaseGain = audioContext.createGain();
      const highPassFilter = audioContext.createBiquadFilter();
      highPassFilter.type = 'highpass';
      highPassFilter.frequency.value = 80;
      highPassFilter.Q.value = 0.707;

      const equaliserLow = audioContext.createBiquadFilter();
      equaliserLow.type = 'lowshelf';
      equaliserLow.frequency.value = 100;

      const equaliserLowMid = audioContext.createBiquadFilter();
      equaliserLowMid.type = 'peaking';
      equaliserLowMid.frequency.value = 600;
      equaliserLowMid.Q.value = 1.2;

      const equaliserHighMid = audioContext.createBiquadFilter();
      equaliserHighMid.type = 'peaking';
      equaliserHighMid.frequency.value = 2800;
      equaliserHighMid.Q.value = 1.1;

      const equaliserHigh = audioContext.createBiquadFilter();
      equaliserHigh.type = 'highshelf';
      equaliserHigh.frequency.value = 9500;

      const beforeFaderTap = audioContext.createGain();
      const channelFader = audioContext.createGain();
      const panner = audioContext.createStereoPanner();
      const postFaderTap = audioContext.createGain();
      const channelAnalyser = audioContext.createAnalyser();
      channelAnalyser.fftSize = 256;
      const beforeFaderListenSend = audioContext.createGain();
      beforeFaderListenSend.gain.value = 0;
      const channelListenSend = audioContext.createGain();
      channelListenSend.gain.value = 0;

      inputGain.connect(phaseGain);
      phaseGain.connect(highPassFilter);
      highPassFilter.connect(equaliserLow);
      equaliserLow.connect(equaliserLowMid);
      equaliserLowMid.connect(equaliserHighMid);
      equaliserHighMid.connect(equaliserHigh);
      equaliserHigh.connect(beforeFaderTap);
      beforeFaderTap.connect(channelFader);
      beforeFaderTap.connect(beforeFaderListenSend);
      beforeFaderListenSend.connect(beforeFaderListenBus);
      channelFader.connect(panner);
      panner.connect(postFaderTap);
      postFaderTap.connect(channelAnalyser);
      postFaderTap.connect(channelListenSend);
      channelListenSend.connect(afterFaderListenBus);

      const beforeSends = {} as Record<DestinationIdentifier, GainNode>;
      const postSends = {} as Record<DestinationIdentifier, GainNode>;
      for (const descriptor of DESTINATIONS) {
        const beforeSend = audioContext.createGain();
        beforeSend.gain.value = 0;
        const postSend = audioContext.createGain();
        postSend.gain.value = 0;

        beforeFaderTap.connect(beforeSend);
        beforeSend.connect(destinations[descriptor.identifier].sumInput);
        postFaderTap.connect(postSend);
        postSend.connect(destinations[descriptor.identifier].sumInput);

        beforeSends[descriptor.identifier] = beforeSend;
        postSends[descriptor.identifier] = postSend;
      }

      this.channels.push({
        sourceKind: 'silent',
        sourceNode: null,
        oscillator: null,
        pulseOscillator: null,
        pulseDepth: null,
        microphoneStream: null,
        inputGain,
        phaseGain,
        highPassFilter,
        equaliserLow,
        equaliserLowMid,
        equaliserHighMid,
        equaliserHigh,
        beforeFaderTap,
        channelFader,
        panner,
        postFaderTap,
        channelAnalyser,
        beforeFaderListenSend,
        channelListenSend,
        beforeSends,
        postSends,
      });
    }
  }

  private teardownChannelSource(nodes: ChannelAudioNodes): void {
    if (nodes.sourceNode) {
      try {
        nodes.sourceNode.disconnect();
      } catch {
        // Ignore already disconnected source nodes.
      }
      nodes.sourceNode = null;
    }
    if (nodes.oscillator) {
      try {
        nodes.oscillator.stop();
      } catch {
        // Ignore already stopped oscillators.
      }
      nodes.oscillator = null;
    }
    if (nodes.pulseOscillator) {
      try {
        nodes.pulseOscillator.stop();
      } catch {
        // Ignore already stopped oscillators.
      }
      nodes.pulseOscillator = null;
    }
    if (nodes.pulseDepth) {
      try {
        nodes.pulseDepth.disconnect();
      } catch {
        // Ignore already disconnected gain nodes.
      }
      nodes.pulseDepth = null;
    }
    if (nodes.microphoneStream) {
      for (const track of nodes.microphoneStream.getTracks()) {
        track.stop();
      }
      nodes.microphoneStream = null;
    }
  }

  private configureChannelSource(nodes: ChannelAudioNodes, sourceKind: ChannelSourceKind): void {
    this.teardownChannelSource(nodes);
    nodes.sourceKind = sourceKind;
    if (!this.audioContext || sourceKind === 'silent' || sourceKind === 'tap-flow') return;

    if (sourceKind === 'tone-1000' || sourceKind === 'tone-400') {
      const oscillator = this.audioContext.createOscillator();
      const trim = this.audioContext.createGain();
      oscillator.type = 'sine';
      oscillator.frequency.value = sourceKind === 'tone-1000' ? 1000 : 400;
      trim.gain.value = 0.22;
      oscillator.connect(trim);
      trim.connect(nodes.inputGain);
      oscillator.start();
      nodes.oscillator = oscillator;
      nodes.sourceNode = trim;
      return;
    }

    if (sourceKind === 'pink-noise' && this.pinkNoiseBuffer) {
      const bufferSource = this.audioContext.createBufferSource();
      bufferSource.buffer = this.pinkNoiseBuffer;
      bufferSource.loop = true;
      bufferSource.connect(nodes.inputGain);
      bufferSource.start();
      nodes.sourceNode = bufferSource;
      return;
    }

    if (sourceKind === 'voice-pulse') {
      // Broadcast speech-band cadence pulse (260 hertz carrier modulated at 3.2 hertz) for live volume unit testing.
      const carrier = this.audioContext.createOscillator();
      carrier.type = 'sawtooth';
      carrier.frequency.value = 260;

      const formantFilter = this.audioContext.createBiquadFilter();
      formantFilter.type = 'bandpass';
      formantFilter.frequency.value = 950;
      formantFilter.Q.value = 1.4;

      const envelope = this.audioContext.createGain();
      envelope.gain.value = 0.16;

      const modulator = this.audioContext.createOscillator();
      modulator.type = 'sine';
      modulator.frequency.value = 3.2;
      const modulationDepth = this.audioContext.createGain();
      modulationDepth.gain.value = 0.14;

      modulator.connect(modulationDepth);
      modulationDepth.connect(envelope.gain);
      carrier.connect(formantFilter);
      formantFilter.connect(envelope);
      envelope.connect(nodes.inputGain);
      carrier.start();
      modulator.start();

      nodes.oscillator = carrier;
      nodes.pulseOscillator = modulator;
      nodes.pulseDepth = modulationDepth;
      nodes.sourceNode = envelope;
      return;
    }

    if (sourceKind === 'microphone' && navigator.mediaDevices?.getUserMedia) {
      void navigator.mediaDevices
        .getUserMedia({ audio: true })
        .then((stream) => {
          if (!this.audioContext || nodes.sourceKind !== 'microphone') {
            for (const track of stream.getTracks()) track.stop();
            return;
          }
          const microphoneNode = this.audioContext.createMediaStreamSource(stream);
          microphoneNode.connect(nodes.inputGain);
          nodes.microphoneStream = stream;
          nodes.sourceNode = microphoneNode;
        })
        .catch(() => {
          // Leave silent if the browser declines microphone capture.
        });
    }
  }
}
