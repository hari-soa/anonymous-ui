import { useState } from "react";
import ReadingModal from "../modal/readingModal";
import {
  CARD_STYLE,
  EXCERPT_STYLE,
  READ_STYLE,
  TEXT_STYLE,
  TITLE_STYLE,
} from "../styles/pinnedCardStyles";

const PinnedCard = ({ entry }) => {
  const [isReading, setIsReading] = useState(false);

  return (
    <article className={CARD_STYLE} aria-label="Pinned entry">
      <span aria-hidden="true">📌</span>
      <div className={TEXT_STYLE}>
        <h2 className={TITLE_STYLE} dir="auto">
          {entry.title}
        </h2>
        <p className={EXCERPT_STYLE} dir="auto">
          {entry.content}
        </p>
      </div>
      <button type="button" className={READ_STYLE} onClick={() => setIsReading(true)}>
        Read
      </button>
      {isReading && <ReadingModal entry={entry} onClose={() => setIsReading(false)} />}
    </article>
  );
};

export default PinnedCard;
