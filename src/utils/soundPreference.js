const SOUND_KEY = "ghosarySound";

export const isSoundWanted = () => {
  try {
    return localStorage.getItem(SOUND_KEY) !== "off";
  } catch {
    return true;
  }
};

export const saveSoundWanted = (isWanted) => {
  try {
    localStorage.setItem(SOUND_KEY, isWanted ? "on" : "off");
  } catch {
    return;
  }
};
