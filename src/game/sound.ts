type SoundName = "ui" | "jump" | "failure" | "clear" | "victory";
type Waveform = OscillatorType;

type Note = {
  offset: number;
  frequency: number;
  endFrequency?: number;
  duration: number;
  waveform: Waveform;
  volume: number;
};

type Voice = {
  oscillator: OscillatorNode;
  envelope: GainNode;
};

const SOUND_PATTERNS: Record<SoundName, { notes: Note[]; priority: boolean }> = {
  ui: {
    priority: false,
    notes: [{ offset: 0, frequency: 740, duration: 0.055, waveform: "sine", volume: 0.18 }],
  },
  jump: {
    priority: false,
    notes: [{
      offset: 0,
      frequency: 390,
      endFrequency: 590,
      duration: 0.13,
      waveform: "triangle",
      volume: 0.2,
    }],
  },
  failure: {
    priority: true,
    notes: [
      { offset: 0, frequency: 280, endFrequency: 210, duration: 0.1, waveform: "triangle", volume: 0.2 },
      { offset: 0.075, frequency: 205, endFrequency: 135, duration: 0.13, waveform: "sine", volume: 0.19 },
    ],
  },
  clear: {
    priority: true,
    notes: [
      { offset: 0, frequency: 523, duration: 0.16, waveform: "triangle", volume: 0.18 },
      { offset: 0.1, frequency: 659, duration: 0.17, waveform: "triangle", volume: 0.18 },
      { offset: 0.2, frequency: 784, duration: 0.22, waveform: "sine", volume: 0.2 },
    ],
  },
  victory: {
    priority: true,
    notes: [
      { offset: 0, frequency: 523, duration: 0.18, waveform: "triangle", volume: 0.18 },
      { offset: 0.11, frequency: 659, duration: 0.18, waveform: "triangle", volume: 0.18 },
      { offset: 0.22, frequency: 784, duration: 0.2, waveform: "triangle", volume: 0.19 },
      { offset: 0.34, frequency: 1047, duration: 0.23, waveform: "sine", volume: 0.2 },
      { offset: 0.49, frequency: 1319, duration: 0.3, waveform: "sine", volume: 0.18 },
    ],
  },
};

let audioContext: AudioContext | null = null;
let masterGain: GainNode | null = null;
let hasUserGesture = false;
let muted = false;
let activeUntil = 0;
let activeVoices: Voice[] = [];
let resumePromise: Promise<void> | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === "undefined" || typeof window.AudioContext !== "function") return null;
  if (audioContext && audioContext.state !== "closed") return audioContext;

  try {
    audioContext = new window.AudioContext();
    masterGain = audioContext.createGain();
    masterGain.gain.value = muted ? 0 : 0.22;
    masterGain.connect(audioContext.destination);
    return audioContext;
  } catch {
    audioContext = null;
    masterGain = null;
    return null;
  }
}

function resumeContext(context: AudioContext): Promise<void> {
  if (context.state === "running") return Promise.resolve();
  if (!resumePromise) {
    resumePromise = context.resume()
      .catch(() => undefined)
      .finally(() => {
        resumePromise = null;
      });
  }
  return resumePromise;
}

function stopActiveVoices(now: number) {
  for (const voice of activeVoices) {
    try {
      voice.envelope.gain.cancelScheduledValues(now);
      voice.envelope.gain.setValueAtTime(voice.envelope.gain.value, now);
      voice.envelope.gain.linearRampToValueAtTime(0, now + 0.012);
      voice.oscillator.stop(now + 0.02);
    } catch {
      // A voice may already have ended between scheduling and cancellation.
    }
  }
  activeVoices = [];
  activeUntil = 0;
}

export function unlockGameAudio() {
  hasUserGesture = true;
  if (muted) return;
  const context = getAudioContext();
  if (context?.state === "suspended") void resumeContext(context);
}

export function setGameSoundMuted(nextMuted: boolean) {
  muted = nextMuted;
  if (!audioContext || !masterGain || audioContext.state === "closed") return;

  const now = audioContext.currentTime;
  if (muted) stopActiveVoices(now);
  masterGain.gain.cancelScheduledValues(now);
  masterGain.gain.setTargetAtTime(muted ? 0 : 0.22, now, 0.012);
}

function playNow(name: SoundName, context: AudioContext) {
  if (muted || !masterGain) return;
  const pattern = SOUND_PATTERNS[name];
  const now = context.currentTime;

  if (now < activeUntil) {
    if (!pattern.priority) return;
    stopActiveVoices(now);
  }

  const startAt = context.currentTime + 0.008;
  let lastNoteEndsAt = startAt;
  const voices: Voice[] = [];

  for (const note of pattern.notes) {
    const oscillator = context.createOscillator();
    const envelope = context.createGain();
    const noteStart = startAt + note.offset;
    const noteEnd = noteStart + note.duration;

    oscillator.type = note.waveform;
    oscillator.frequency.setValueAtTime(note.frequency, noteStart);
    if (note.endFrequency) {
      oscillator.frequency.linearRampToValueAtTime(note.endFrequency, noteEnd);
    }
    envelope.gain.setValueAtTime(0.0001, noteStart);
    envelope.gain.linearRampToValueAtTime(note.volume, noteStart + 0.012);
    envelope.gain.exponentialRampToValueAtTime(0.0001, noteEnd);
    oscillator.connect(envelope);
    envelope.connect(masterGain);
    oscillator.start(noteStart);
    oscillator.stop(noteEnd + 0.01);

    voices.push({ oscillator, envelope });
    lastNoteEndsAt = Math.max(lastNoteEndsAt, noteEnd + 0.01);
  }

  activeVoices = voices;
  activeUntil = lastNoteEndsAt;
}

export function playGameSound(name: SoundName) {
  if (muted || !hasUserGesture) return;
  const context = getAudioContext();
  if (!context || context.state === "closed") return;

  if (context.state !== "running") {
    void resumeContext(context).then(() => {
      if (!muted && context.state === "running") playNow(name, context);
    });
    return;
  }

  playNow(name, context);
}
