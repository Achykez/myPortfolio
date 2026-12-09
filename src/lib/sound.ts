// Click pops, synthesised with the Web Audio API: no audio files to ship or host.
// Browsers only allow audio after a user gesture, and every pop here is triggered by a click.
const KEY = 'sound';
let enabled = true;
let ctx: AudioContext | null = null;
const subs = new Set<() => void>();
const notify = () => subs.forEach((f) => f());

export function initSound() {
  enabled = localStorage.getItem(KEY) !== 'off';
  notify();
}
export const subscribeSound = (f: () => void) => { subs.add(f); return () => { subs.delete(f); }; };
export const getSoundEnabled = () => enabled;
export function setSoundEnabled(on: boolean) {
  enabled = on;
  if (!on) heartbeatTo(0);
  localStorage.setItem(KEY, on ? 'on' : 'off');
  notify();
}

/** A water droplet for hover: a fast rising "plip" on a pentatonic note, with a short watery echo.
 *  Fine pointers only, and only once audio is unlocked by a click. */
const NOTES = [587, 659, 784, 880, 988, 1175];
let lastBloop = 0;
let wet: GainNode | null = null;
function wetBus(c: AudioContext) {
  if (wet) return wet;
  const send = c.createGain();
  const delay = c.createDelay(0.5);
  const feedback = c.createGain();
  const tone = c.createBiquadFilter();
  delay.delayTime.value = 0.11;
  feedback.gain.value = 0.32;
  tone.type = 'lowpass';
  tone.frequency.value = 2200;
  send.connect(delay);
  delay.connect(tone);
  tone.connect(feedback);
  feedback.connect(delay);
  tone.connect(c.destination);
  wet = send;
  return send;
}
export function bloop() {
  if (!enabled || !ctx || ctx.state !== 'running') return;
  const now = performance.now();
  if (now - lastBloop < 110) return;
  lastBloop = now;
  const t = ctx.currentTime;
  const f = NOTES[Math.floor(Math.random() * NOTES.length)];
  const out = ctx.createGain();
  out.gain.setValueAtTime(0.0001, t);
  out.gain.exponentialRampToValueAtTime(0.09, t + 0.008);
  out.gain.exponentialRampToValueAtTime(0.0001, t + 0.22);
  // Two partials, each gliding up as a drop's air pocket does.
  [[f, 1], [f * 2.01, 0.28]].forEach(([freq, level]) => {
    const osc = ctx!.createOscillator();
    const g = ctx!.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq * 0.62, t);
    osc.frequency.exponentialRampToValueAtTime(freq, t + 0.045);
    g.gain.value = level;
    osc.connect(g).connect(out);
    osc.start(t);
    osc.stop(t + 0.24);
  });
  out.connect(ctx.destination);
  out.connect(wetBus(ctx));
}

export function pop(kind: 'pop' | 'up' = 'pop') {
  if (!enabled || typeof window === 'undefined') return;
  const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
  if (!AC) return;
  ctx ??= new AC();
  if (ctx.state === 'suspended') void ctx.resume();
  void loadBeat(ctx);
  const t = ctx.currentTime;
  const jitter = 1 + (Math.random() - 0.5) * 0.12;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'sine';
  const [from, to] = kind === 'pop' ? [640, 190] : [360, 780];
  osc.frequency.setValueAtTime(from * jitter, t);
  osc.frequency.exponentialRampToValueAtTime(to * jitter, t + 0.09);
  gain.gain.setValueAtTime(0.0001, t);
  gain.gain.exponentialRampToValueAtTime(0.16, t + 0.006);
  gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.13);
  osc.connect(gain).connect(ctx.destination);
  osc.start(t);
  osc.stop(t + 0.14);
}

/** Browsers start audio only after a real gesture (click, tap, key press). Call this from every such event
 *  until the context is running: touch counts on pointerup/touchend, not pointerdown, so one event is not enough. */
export function unlockAudio() {
  if (typeof window === 'undefined') return;
  const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
  if (!AC) return;
  ctx ??= new AC();
  if (ctx.state === 'suspended') void ctx.resume();
  void loadBeat(ctx);
}

/** The heartbeat under the scroll: public/sounds/heartbeat.mp3 plays from its start when scrolling begins,
 *  louder and a touch quicker the faster you scroll, and fades out when you stop.
 *  level runs 0 to 1; 0 fades it and releases the source. */
let beat: AudioBuffer | null = null;
let beatLoading = false;
let beatNode: { src: AudioBufferSourceNode; gain: GainNode } | null = null;
let releaseTimer: ReturnType<typeof setTimeout> | undefined;

async function loadBeat(c: AudioContext) {
  if (beat || beatLoading) return;
  beatLoading = true;
  try {
    const res = await fetch('/sounds/heartbeat.mp3');
    beat = await c.decodeAudioData(await res.arrayBuffer());
  } catch {
    // No file or no decoder: the page simply stays quiet while scrolling.
  }
  beatLoading = false;
}

function startBeat(c: AudioContext) {
  if (!beat) return;
  const src = c.createBufferSource();
  const gain = c.createGain();
  src.buffer = beat;
  gain.gain.value = 0;
  src.connect(gain).connect(c.destination);
  src.onended = () => { if (beatNode?.src === src) beatNode = null; };
  src.start();
  beatNode = { src, gain };
}

function stopBeat() {
  if (!beatNode) return;
  const { src } = beatNode;
  beatNode = null;
  try { src.stop(); } catch { /* already ended */ }
}

export function heartbeatTo(level: number) {
  if (!ctx) return;
  const lv = enabled ? Math.max(0, Math.min(1, level)) : 0;
  if (ctx.state !== 'running') {
    if (lv <= 0.01) stopBeat();
    return;
  }
  if (lv > 0.01 && !beatNode) startBeat(ctx);
  if (!beatNode) return;
  const t = ctx.currentTime;
  beatNode.gain.gain.setTargetAtTime(lv * 0.85, t, 0.12);
  beatNode.src.playbackRate.setTargetAtTime(0.9 + lv * 0.3, t, 0.25);
  clearTimeout(releaseTimer);
  if (lv <= 0.01) releaseTimer = setTimeout(stopBeat, 900);
}

/** A pencil writing: scratchy filtered noise in short strokes, with a lift between the two words.
 *  Timed to the hero's 2.8s write animation. Silent until audio is unlocked by a gesture. */
export function pencil() {
  if (!enabled || !ctx || ctx.state !== 'running') return;
  const c = ctx;
  const t0 = c.currentTime + 0.2; // the animation starts 0.2s in
  const len = 3.4;
  const buf = c.createBuffer(1, Math.floor(c.sampleRate * len), c.sampleRate);
  const d = buf.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  const src = c.createBufferSource();
  src.buffer = buf;
  const hp = c.createBiquadFilter();
  hp.type = 'highpass';
  hp.frequency.value = 1800;
  const bp = c.createBiquadFilter();
  bp.type = 'bandpass';
  bp.Q.value = 0.9;
  const gain = c.createGain();
  gain.gain.setValueAtTime(0, t0);
  // Strokes: short bursts, each a little different in loudness and grain, until the clip edge finishes.
  let t = 0;
  const end = 2.8;
  while (t < end) {
    const wordGap = t > 1.35 && t < 1.6;
    if (wordGap) { t = 1.62; continue; }
    const dur = 0.07 + Math.random() * 0.09;
    const peak = 0.05 + Math.random() * 0.06;
    gain.gain.setTargetAtTime(peak, t0 + t, 0.012);
    bp.frequency.setValueAtTime(2800 + Math.random() * 2200, t0 + t);
    t += dur;
    gain.gain.setTargetAtTime(0.004, t0 + t, 0.015);
    t += 0.02 + Math.random() * 0.05;
  }
  gain.gain.setTargetAtTime(0, t0 + end, 0.05);
  src.connect(hp).connect(bp).connect(gain).connect(c.destination);
  src.start(t0 - 0.2 < c.currentTime ? c.currentTime : t0 - 0.2);
  src.stop(t0 + len);
}
