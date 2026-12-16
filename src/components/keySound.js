const preference = 'portfolio-key-muted';
let muted = false;
try { muted = localStorage.getItem(preference) === 'true'; } catch { /* private browsing */ }

let audio;
let sample;
let last = -Infinity;

// A short switch transient, hollow keycap resonance and lighter return tap.
function makeClick(context) {
  const rate = context.sampleRate;
  const buffer = context.createBuffer(1, Math.ceil(rate * .105), rate);
  const data = buffer.getChannelData(0);
  for (const [delay, strength, pitch] of [[0, 1, 1], [.062, .38, 1.35]]) {
    for (let i = 0; i < rate * .042; i++) {
      const t = i / rate;
      const phase = t * pitch * Math.PI * 2;
      const attack = (Math.random() * 2 - 1) * Math.exp(-520 * t);
      const body = Math.sin(phase * 485) + .48 * Math.sin(phase * 1270);
      data[Math.floor(delay * rate) + i] += strength * (.065 * attack + .052 * body * Math.exp(-140 * t));
    }
  }
  return buffer;
}

export const isMuted = () => muted;

export function keyClick(soft = false) {
  if (muted || document.hidden || !window.AudioContext) return;
  if (soft && audio?.state !== 'running') return;
  try {
    audio ??= new AudioContext();
    if (audio.state !== 'running') audio.resume().catch(() => {});
    if (audio.currentTime - last < .045) return;
    sample ??= makeClick(audio);
    const source = audio.createBufferSource();
    source.buffer = sample;
    source.playbackRate.value = .93 + Math.random() * .14;
    const level = audio.createGain();
    level.gain.value = soft ? .5 : 1;
    source.connect(level).connect(audio.destination);
    source.start();
    last = audio.currentTime;
  } catch { /* Audio can be unavailable in embedded browsers. */ }
}

export function toggleMute() {
  muted = !muted;
  try { localStorage.setItem(preference, String(muted)); } catch { /* session only */ }
  if (muted) {
    audio?.close().catch(() => {});
    audio = undefined;
    last = -Infinity;
  } else keyClick();
  return muted;
}
