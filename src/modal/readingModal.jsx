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
  SHEET_STYLE,
  TITLE_STYLE,
  TOP_BAR_STYLE,
} from "../styles/readingModalStyles";
import { formatDate } from "../utils/formatDate";
import { PAGE_GAP, usePageLayout } from "../utils/usePageLayout";

const ReadingModal = ({ entry, onClose }) => {
  const dialogRef = useRef(null);
  const [pageIndex, setPageIndex] = useState(0);
  const { bodyRef, sheetRef, textRef, pageCount, step } = usePageLayout(entry.content);
  const page = Math.min(pageIndex, pageCount - 1);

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
        <div ref={bodyRef} className={BODY_STYLE}>
          <div ref={sheetRef} className={SHEET_STYLE}>
            <p
              ref={textRef}
              className={CONTENT_STYLE}
              style={{ columnGap: PAGE_GAP, transform: `translateX(${page * step}px)` }}
              dir="auto"
            >
              {entry.content}
            </p>
          </div>
        </div>
        {pageCount > 1 && (
          <nav className={PAGER_STYLE} aria-label="Pages">
            <button
              type="button"
              className={PAGER_BUTTON_STYLE}
              disabled={page === 0}
              onClick={() => setPageIndex(page - 1)}
            >
              ← Previous
            </button>
            <span>
              Page {page + 1} of {pageCount}
            </span>
            <button
              type="button"
              className={PAGER_BUTTON_STYLE}
              disabled={page === pageCount - 1}
              onClick={() => setPageIndex(page + 1)}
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
