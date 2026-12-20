let ctx = null;
let master = null;
let windNodes = null;

function getContext() {
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) return null;
  if (!ctx) {
    try {
      ctx = new AudioCtx();
      master = ctx.createGain();
      master.gain.value = 0.18;
      master.connect(ctx.destination);
    } catch (_) {
      ctx = null;
      master = null;
    }
  }
  return ctx;
}

export async function unlockAudio() {
  const audio = getContext();
  if (!audio) return null;
  if (audio.state === "suspended") {
    try {
      await audio.resume();
    } catch (_) {
      return null;
    }
  }
  return audio.state === "running" ? audio : null;
}

function tone(audio, freq, start, duration, type = "sine", gainValue = 0.22) {
  const osc = audio.createOscillator();
  const gain = audio.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, start);
  gain.gain.setValueAtTime(0.0001, start);
  gain.gain.exponentialRampToValueAtTime(gainValue, start + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
  osc.connect(gain);
  gain.connect(master);
  osc.start(start);
  osc.stop(start + duration + 0.02);
}

export async function playChime() {
  const audio = await unlockAudio();
  if (!audio || !master) return;
  const t = audio.currentTime;
  tone(audio, 784, t, 0.18, "sine", 0.2);
  tone(audio, 1175, t + 0.09, 0.28, "triangle", 0.16);
}

export async function playUnlockChord() {
  const audio = await unlockAudio();
  if (!audio || !master) return;
  const t = audio.currentTime;
  [392, 494, 587, 784].forEach((freq, i) => {
    tone(audio, freq, t + i * 0.07, 0.7, "triangle", 0.14);
  });
}

export async function playBonus() {
  const audio = await unlockAudio();
  if (!audio || !master) return;
  const t = audio.currentTime;
  tone(audio, 988, t, 0.12, "sine", 0.14);
  tone(audio, 1319, t + 0.06, 0.16, "sine", 0.1);
}

export async function playHint() {
  const audio = await unlockAudio();
  if (!audio || !master) return;
  const t = audio.currentTime;
  tone(audio, 659, t, 0.11, "triangle", 0.12);
  tone(audio, 880, t + 0.07, 0.16, "sine", 0.1);
  tone(audio, 1175, t + 0.14, 0.2, "sine", 0.08);
}

export async function startWind() {
  const audio = await unlockAudio();
  if (!audio || !master || windNodes) return;
  const bufferSize = 2 * audio.sampleRate;
  const buffer = audio.createBuffer(1, bufferSize, audio.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < bufferSize; i += 1) data[i] = Math.random() * 2 - 1;
  const noise = audio.createBufferSource();
  noise.buffer = buffer;
  noise.loop = true;
  const filter = audio.createBiquadFilter();
  filter.type = "bandpass";
  filter.frequency.value = 680;
  filter.Q.value = 0.7;
  const gain = audio.createGain();
  gain.gain.value = 0.0001;
  noise.connect(filter);
  filter.connect(gain);
  gain.connect(master);
  noise.start();
  gain.gain.exponentialRampToValueAtTime(0.09, audio.currentTime + 0.6);
  windNodes = { noise, gain };
}

export function stopWind() {
  if (!windNodes || !ctx) return;
  const { noise, gain } = windNodes;
  try {
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.4);
    noise.stop(ctx.currentTime + 0.45);
  } catch (_) {
    /* already stopped */
  }
  windNodes = null;
}

export async function playError() {
  const audio = await unlockAudio();
  if (!audio || !master) return;
  const t = audio.currentTime;
  tone(audio, 392, t, 0.16, "sine", 0.12);
  tone(audio, 330, t + 0.12, 0.22, "triangle", 0.1);
}

export async function playSparkle() {
  const audio = await unlockAudio();
  if (!audio || !master) return;
  const t = audio.currentTime;
  tone(audio, 988, t, 0.1, "sine", 0.12);
  tone(audio, 1319, t + 0.07, 0.12, "triangle", 0.1);
  tone(audio, 1760, t + 0.14, 0.18, "sine", 0.08);
}
