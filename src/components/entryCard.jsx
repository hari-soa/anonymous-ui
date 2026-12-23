import { useState } from "react";
import ReadingModal from "../modal/readingModal";
import {
  CARD_STYLE,
  DATE_STYLE,
  EXCERPT_STYLE,
  READ_STYLE,
  TITLE_STYLE,
} from "../styles/entryCardStyles";
import { formatDate } from "../utils/formatDate";

const EntryCard = ({ entry }) => {
  const [isReading, setIsReading] = useState(false);

  return (
    <article className={CARD_STYLE}>
      <time className={DATE_STYLE} dateTime={entry.createdAt}>
        {formatDate(entry.createdAt)}
      </time>
      <h3 className={TITLE_STYLE} dir="auto" title={entry.title}>
        {entry.title}
      </h3>
      <p className={EXCERPT_STYLE} dir="auto">
        {entry.content}
      </p>
      <button type="button" className={READ_STYLE} onClick={() => setIsReading(true)}>
        Read
      </button>
      {isReading && <ReadingModal entry={entry} onClose={() => setIsReading(false)} />}
    </article>
  );
};

export default EntryCard;
