import { useState } from "react";
import { paginate } from "../lib/paginate";

const CARD_STYLE =
  "rounded-md border border-rule bg-sheet px-5 py-6 shadow-sm sm:px-9 sm:py-8";
const DATE_STYLE = "font-hand text-xl text-ribbon";
const TITLE_STYLE = "font-title mt-1 text-3xl font-semibold wrap-anywhere";
const CONTENT_STYLE = "ruled mt-4 whitespace-pre-wrap wrap-anywhere";
const PAGER_STYLE =
  "mt-4 flex items-center justify-between gap-2 text-sm text-faded";
const PAGER_BUTTON_STYLE =
  "cursor-pointer rounded px-3 py-2 hover:text-ribbon disabled:cursor-default disabled:opacity-30";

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
