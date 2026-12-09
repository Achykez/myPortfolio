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
