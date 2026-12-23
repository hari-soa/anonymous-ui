import { useState } from "react";
import {
  ASIDE_STYLE,
  HIDDEN_PANEL_STYLE,
  LIST_STYLE,
  PANEL_STYLE,
  TITLE_STYLE,
  TOGGLE_STYLE,
  WORD_STYLE,
} from "../styles/whyGhosaryStyles";

const REASONS = [
  ["Ghost", "because nobody knows who wrote. No name, no face."],
  ["Ghost", "because when we try to say what we feel, we often go unseen."],
  ["Ghost", "because some thoughts stay buried while everyone walks past."],
  ["Diary", "because it is a journal, intimate yet open to all."],
  ["Ghost", "because a ghost never interrupts. Here, nobody replies."],
  ["Diary", "because today fades, and a page remembers."],
];

const WhyGhosary = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <aside className={ASIDE_STYLE}>
      <button
        type="button"
        className={TOGGLE_STYLE}
        aria-expanded={isOpen}
        onClick={() => setIsOpen(!isOpen)}
      >
        Why Ghosary?
      </button>
      <div className={isOpen ? PANEL_STYLE : `${PANEL_STYLE} ${HIDDEN_PANEL_STYLE}`}>
        <h2 className={TITLE_STYLE}>Why Ghosary?</h2>
        <ul className={LIST_STYLE}>
          {REASONS.map(([word, reason]) => (
            <li key={reason}>
              <span className={WORD_STYLE}>{word}</span>, {reason}
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
};

export default WhyGhosary;
