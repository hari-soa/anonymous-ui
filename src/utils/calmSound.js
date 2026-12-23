const CHORDS = [
  [261.63, 329.63, 392],
  [220, 261.63, 329.63],
  [174.61, 220, 261.63],
  [196, 246.94, 293.66],
];
const MELODY = [
  [659.25, 783.99, 1046.5, 783.99],
  [880, 659.25, 523.25, 659.25],
  [698.46, 880, 1046.5, 880],
  [783.99, 587.33, 493.88, 587.33],
];
const BACKGROUND = [
  [130.81, 196],
  [110, 164.81],
  [87.31, 130.81],
  [98, 146.83],
];
const BAR_SECONDS = 6;
const BEAT_SECONDS = BAR_SECONDS / 4;

const playTone = (context, output, { frequency, start, attack, length, level }) => {
  const oscillator = context.createOscillator();
  const volume = context.createGain();

  oscillator.frequency.value = frequency;
  volume.gain.setValueAtTime(0, start);
  volume.gain.linearRampToValueAtTime(level, start + attack);
  volume.gain.exponentialRampToValueAtTime(0.0001, start + length);
  oscillator.connect(volume).connect(output);
  oscillator.start(start);
  oscillator.stop(start + length);
};

const playBackground = (context, output, frequencies, start) => {
  const filter = context.createBiquadFilter();
  const volume = context.createGain();
  const end = start + BAR_SECONDS + 1.5;

  filter.type = "lowpass";
  filter.frequency.value = 600;
  volume.gain.setValueAtTime(0, start);
  volume.gain.linearRampToValueAtTime(0.035, start + 1.5);
  volume.gain.setValueAtTime(0.035, start + BAR_SECONDS);
  volume.gain.linearRampToValueAtTime(0, end);
  filter.connect(volume).connect(output);

  frequencies.forEach((frequency) =>
    [-4, 4].forEach((detune) => {
      const oscillator = context.createOscillator();

      oscillator.type = "triangle";
      oscillator.frequency.value = frequency;
      oscillator.detune.value = detune;
      oscillator.connect(filter);
      oscillator.start(start);
      oscillator.stop(end);
    }),
  );
};

export const createOutput = (context) => {
  const output = context.createGain();
  const delay = context.createDelay();
  const echo = context.createGain();

  delay.delayTime.value = 0.45;
  echo.gain.value = 0.3;
  output.connect(context.destination);
  output.connect(delay).connect(echo).connect(delay);
  echo.connect(context.destination);

  return output;
};

export const playBar = (context, output, bar, start) => {
  const index = bar % CHORDS.length;

  playBackground(context, output, BACKGROUND[index], start);
  CHORDS[index].forEach((frequency) =>
    playTone(context, output, {
      frequency,
      start,
      attack: 2,
      length: BAR_SECONDS + 1,
      level: 0.035,
    }),
  );
  MELODY[index].forEach((frequency, beat) =>
    playTone(context, output, {
      frequency,
      start: start + beat * BEAT_SECONDS,
      attack: 0.02,
      length: 2.5,
      level: 0.06,
    }),
  );
};

export const startCalmSound = () => {
  if (!window.AudioContext) return null;

  const context = new AudioContext();
  const output = createOutput(context);
  let bar = 0;
  let nextStart = 0;

  const schedule = () => {
    if (context.state !== "running" || context.currentTime < nextStart - 1) return;

    const start = Math.max(nextStart, context.currentTime + 0.1);

    playBar(context, output, bar, start);
    bar += 1;
    nextStart = start + BAR_SECONDS;
  };

  const timer = setInterval(schedule, 250);

  return {
    isRunning: () => context.state === "running",
    resume: () => context.resume().then(schedule),
    stop: () => {
      clearInterval(timer);
      context.close();
    },
  };
};
