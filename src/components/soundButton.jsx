import { useEffect, useRef, useState } from "react";
import { BUTTON_STYLE } from "../styles/soundButtonStyles";
import { startCalmSound } from "../utils/calmSound";
import { isSoundWanted, saveSoundWanted } from "../utils/soundPreference";

const FIRST_GESTURES = ["click", "keydown", "touchend"];

const SoundButton = () => {
  const soundRef = useRef(null);
  const buttonRef = useRef(null);
  const [isOn, setIsOn] = useState(true);

  useEffect(() => setIsOn(isSoundWanted()), []);

  useEffect(() => {
    if (!isOn || !isSoundWanted()) return;

    const sound = startCalmSound();

    if (!sound) return;

    const wake = (event) => {
      if (!buttonRef.current?.contains(event.target)) sound.resume();
    };

    soundRef.current = sound;
    sound.resume();
    FIRST_GESTURES.forEach((name) => window.addEventListener(name, wake, { once: true }));

    return () => {
      FIRST_GESTURES.forEach((name) => window.removeEventListener(name, wake));
      sound.stop();
      soundRef.current = null;
    };
  }, [isOn]);

  const toggle = () => {
    if (isOn && soundRef.current && !soundRef.current.isRunning()) {
      soundRef.current.resume();
      return;
    }

    saveSoundWanted(!isOn);
    setIsOn(!isOn);
  };

  return (
    <button
      ref={buttonRef}
      type="button"
      className={BUTTON_STYLE}
      aria-pressed={isOn}
      onClick={toggle}
    >
      {isOn ? "♫ Calm sound on" : "♪ Calm sound off"}
    </button>
  );
};

export default SoundButton;
