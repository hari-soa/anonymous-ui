import { useEffect, useRef, useState } from "react";
import {
  BODY_STYLE,
  CLOSE_STYLE,
  CONTAINER_STYLE,
  CONTENT_STYLE,
  DATE_STYLE,
  DIALOG_STYLE,
  PAGER_BUTTON_STYLE,
  PAGER_STYLE,
  TITLE_STYLE,
  TOP_BAR_STYLE,
} from "../styles/readingModalStyles";
import { formatDate } from "../utils/formatDate";
import { paginate } from "../utils/paginate";

const ReadingModal = ({ entry, onClose }) => {
  const dialogRef = useRef(null);
  const [pageIndex, setPageIndex] = useState(0);
  const pages = paginate(entry.content);

  useEffect(() => {
    dialogRef.current?.showModal();
  }, []);

  return (
    <dialog
      ref={dialogRef}
      className={DIALOG_STYLE}
      onClose={onClose}
      aria-label={entry.title}
    >
      <div className={CONTAINER_STYLE}>
        <div className={TOP_BAR_STYLE}>
          <time className={DATE_STYLE} dateTime={entry.createdAt}>
            {formatDate(entry.createdAt)}
          </time>
          <button type="button" className={CLOSE_STYLE} onClick={onClose}>
            Close
          </button>
        </div>
        <h2 className={TITLE_STYLE} dir="auto">
          {entry.title}
        </h2>
        <div className={BODY_STYLE}>
          <p className={CONTENT_STYLE} dir="auto">
            {pages[pageIndex]}
          </p>
        </div>
        {pages.length > 1 && (
          <nav className={PAGER_STYLE} aria-label="Pages">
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
      </div>
    </dialog>
  );
};

export default ReadingModal;
