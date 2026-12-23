import { useState } from "react";
import { paginate } from "../utils/paginate";
import {
  CARD_STYLE,
  CONTENT_STYLE,
  DATE_STYLE,
  PAGER_BUTTON_STYLE,
  PAGER_STYLE,
  TITLE_STYLE,
} from "../styles/entryCardStyles";

const DATE_FORMAT = new Intl.DateTimeFormat("en-GB", {
  weekday: "long",
  day: "numeric",
  month: "long",
  hour: "2-digit",
  minute: "2-digit",
});

const EntryCard = ({ entry }) => {
  const [pageIndex, setPageIndex] = useState(0);
  const pages = paginate(entry.content);

  return (
    <article className={CARD_STYLE}>
      <time className={DATE_STYLE} dateTime={entry.createdAt}>
        {DATE_FORMAT.format(new Date(entry.createdAt))}
      </time>
      <h3 className={TITLE_STYLE} dir="auto">
        {entry.title}
      </h3>
      <p className={CONTENT_STYLE} dir="auto">
        {pages[pageIndex]}
      </p>
      {pages.length > 1 && (
        <nav className={PAGER_STYLE} aria-label={`Pages of ${entry.title}`}>
          <button
            type="button"
            className={PAGER_BUTTON_STYLE}
            disabled={pageIndex === 0}
            onClick={() => setPageIndex(pageIndex - 1)}
          >
            ← Previous
          </button>
          <span>
            Page {pageIndex + 1} of {pages.length}
          </span>
          <button
            type="button"
            className={PAGER_BUTTON_STYLE}
            disabled={pageIndex === pages.length - 1}
            onClick={() => setPageIndex(pageIndex + 1)}
          >
            Next →
          </button>
        </nav>
      )}
    </article>
  );
};

export default EntryCard;
