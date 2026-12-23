const NOTES = [261.63, 293.66, 329.63, 392, 440, 523.25];

const createWind = (context) => {
  const buffer = context.createBuffer(1, context.sampleRate * 4, context.sampleRate);
  const data = buffer.getChannelData(0);
  let last = 0;

  for (let index = 0; index < data.length; index += 1) {
    last = (last + 0.02 * (Math.random() * 2 - 1)) / 1.02;
    data[index] = last * 3;
  }

  const source = context.createBufferSource();
  const filter = context.createBiquadFilter();
  const volume = context.createGain();

  source.buffer = buffer;
  source.loop = true;
  filter.type = "lowpass";
  filter.frequency.value = 500;
  volume.gain.value = 0.08;
  source.connect(filter).connect(volume).connect(context.destination);
  source.start();
};

const playNote = (context) => {
  const oscillator = context.createOscillator();
  const volume = context.createGain();
  const now = context.currentTime;

  oscillator.frequency.value = NOTES[Math.floor(Math.random() * NOTES.length)];
  volume.gain.setValueAtTime(0, now);
  volume.gain.linearRampToValueAtTime(0.05, now + 0.3);
  volume.gain.exponentialRampToValueAtTime(0.001, now + 4);
  oscillator.connect(volume).connect(context.destination);
  oscillator.start(now);
  oscillator.stop(now + 4);
};

export const startCalmSound = () => {
  const context = new AudioContext();

  createWind(context);
  playNote(context);

  const timer = setInterval(() => playNote(context), 3500);

  return () => {
    clearInterval(timer);
    context.close();
  };
};
