"use client";

import { useEffect, useState } from "react";
import { fetchEntries } from "../lib/entriesApi";
import { groupByMonth } from "../lib/groupByMonth";
import MonthSection from "./monthSection";
import WritingSheet from "./writingSheet";
import {
  JOURNAL_ERROR_STYLE,
  JOURNAL_NOTICE_STYLE,
  JOURNAL_SECONDARY_STYLE,
  JOURNAL_WRITE_STYLE,
} from "../styles/styles";

const Journal = () => {
  const [entries, setEntries] = useState([]);
  const [nextCursor, setNextCursor] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [hasFailed, setHasFailed] = useState(false);
  const [isWriting, setIsWriting] = useState(false);

  const loadEntries = async (before) => {
    setIsLoading(true);
    setHasFailed(false);

    try {
      const list = await fetchEntries(before);

      setEntries((current) => {
        const knownIds = new Set(current.map((entry) => entry.id));
        const added = list.entries.filter((entry) => !knownIds.has(entry.id));

        return [...current, ...added].sort(
          (first, second) => second.id - first.id,
        );
      });
      setNextCursor(list.nextCursor);
    } catch {
      setHasFailed(true);
    }

    setIsLoading(false);
  };

  useEffect(() => {
    loadEntries(null);
  }, []);

  const addPublishedEntry = (entry) => {
    setEntries((current) => [
      entry,
      ...current.filter(({ id }) => id !== entry.id),
    ]);
    setIsWriting(false);
    window.scrollTo({ top: 0 });
  };

  const isEmpty = !isLoading && !hasFailed && entries.length === 0;

  return (
    <>
      {groupByMonth(entries).map((month) => (
        <MonthSection key={month.key} month={month} />
      ))}
      {isEmpty && (
        <p className={JOURNAL_NOTICE_STYLE}>The first page is still blank.</p>
      )}
      {isLoading && (
        <p className={JOURNAL_NOTICE_STYLE} role="status">
          Opening the journal… this can take a minute after a quiet moment.
        </p>
      )}
      {hasFailed && (
        <div className={JOURNAL_NOTICE_STYLE}>
          <p role="alert" className={JOURNAL_ERROR_STYLE}>
            The journal cannot be reached right now.
          </p>
          <button
            type="button"
            className={JOURNAL_SECONDARY_STYLE}
            onClick={() => loadEntries(nextCursor)}
          >
            Try again
          </button>
        </div>
      )}
      {!isLoading && !hasFailed && nextCursor !== null && (
        <button
          type="button"
          className={JOURNAL_SECONDARY_STYLE}
          onClick={() => loadEntries(nextCursor)}
        >
          Turn to older pages
        </button>
      )}
      <button
        type="button"
        className={JOURNAL_WRITE_STYLE}
        onClick={() => setIsWriting(true)}
      >
        ✎ Write
      </button>
      {isWriting && (
        <WritingSheet
          onClose={() => setIsWriting(false)}
          onPublished={addPublishedEntry}
        />
      )}
    </>
  );
};

export default Journal;
