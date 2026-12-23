import { useEffect, useRef, useState } from "react";
import { BUTTON_STYLE } from "../styles/soundButtonStyles";
import { startCalmSound } from "../utils/calmSound";

const SoundButton = () => {
  const stopRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => () => stopRef.current?.(), []);

  const toggle = () => {
    if (isPlaying) {
      stopRef.current?.();
      stopRef.current = null;
    } else {
      stopRef.current = startCalmSound();
    }

    setIsPlaying(!isPlaying);
  };

  return (
    <button type="button" className={BUTTON_STYLE} aria-pressed={isPlaying} onClick={toggle}>
      {isPlaying ? "♫ Calm sound on" : "♪ Calm sound off"}
    </button>
  );
};

export default SoundButton;
