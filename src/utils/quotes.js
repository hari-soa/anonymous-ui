const QUOTES = [
  "Even ghosts need somewhere to put their feelings.",
  "Write it down. The walls can only keep so many secrets.",
  "Boo is a small word. What you carry may need a longer one.",
  "Nobody sees the ghost, yet the ghost has so much to say.",
  "Some days are heavy. Paper never complains about the weight.",
  "A ghost once tried to keep it all inside. It went straight through.",
  "Float in and sit down. There is ink for everyone.",
  "The quietest pages often speak the longest.",
  "Leaves let go every autumn, and the tree is still there.",
  "Had a strange day? Relax, you are talking to a ghost.",
  "Somewhere, a stranger is reading this and feeling less alone.",
  "Tonight the moon is proofreading. It forgives every mistake.",
];

export const getQuote = (monthKey) => {
  const [year, month] = monthKey.split("-").map(Number);

  return QUOTES[(year * 12 + month) % QUOTES.length];
};
