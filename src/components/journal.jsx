import { useEffect, useState } from "react";
import { fetchEntries } from "../utils/entriesApi";
import { groupByMonth } from "../utils/groupByMonth";
import { usePinnedEntries } from "../utils/usePinnedEntries";
import LoadingCards from "./loadingCards";
import MonthSection from "./monthSection";
import PinnedCard from "./pinnedCard";
import Spinner from "./spinner";
import WritingModal from "../modal/writingModal";
import { LIST_STYLE } from "../styles/pinnedCardStyles";
import {
  ERROR_STYLE,
  NOTICE_STYLE,
  SECONDARY_STYLE,
  WRITE_STYLE,
} from "../styles/journalStyles";

const SLOW_CONNECTION_DELAY = 4000;

const Journal = () => {
  const [entries, setEntries] = useState([]);
  const [nextCursor, setNextCursor] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [hasFailed, setHasFailed] = useState(false);
  const [isWriting, setIsWriting] = useState(false);
  const [isSlow, setIsSlow] = useState(false);
  const pinned = usePinnedEntries();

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

  useEffect(() => {
    if (!isLoading) return setIsSlow(false);

    const timer = setTimeout(() => setIsSlow(true), SLOW_CONNECTION_DELAY);

    return () => clearTimeout(timer);
  }, [isLoading]);

  const addPublishedEntry = (entry) => {
    setEntries((current) => [
      entry,
      ...current.filter(({ id }) => id !== entry.id),
    ]);
    setIsWriting(false);
    window.scrollTo({ top: 0 });
  };

  const isEmpty = !isLoading && !hasFailed && entries.length === 0;

  const pinnedIds = new Set(pinned.map(({ id }) => id));
  const monthEntries = entries.filter(({ id }) => !pinnedIds.has(id));

  return (
    <>
      {pinned.length > 0 && (
        <div className={LIST_STYLE}>
          {pinned.map((entry) => (
            <PinnedCard key={entry.id} entry={entry} />
          ))}
        </div>
      )}
      {groupByMonth(monthEntries).map((month) => (
        <MonthSection key={month.key} month={month} />
      ))}
      {isEmpty && (
        <p className={NOTICE_STYLE}>The first page is still blank.</p>
      )}
      {isLoading && entries.length === 0 && <LoadingCards />}
      {isLoading && (
        <p className={NOTICE_STYLE} role="status">
          <Spinner />
          {isSlow
            ? "Waking up the ghost… this can take a minute."
            : "Turning the pages…"}
        </p>
      )}
      {hasFailed && (
        <div className={NOTICE_STYLE}>
          <p role="alert" className={ERROR_STYLE}>
            The journal cannot be reached right now.
          </p>
          <button
            type="button"
            className={SECONDARY_STYLE}
            onClick={() => loadEntries(nextCursor)}
          >
            Try again
          </button>
        </div>
      )}
      {!isLoading && !hasFailed && nextCursor !== null && (
        <button
          type="button"
          className={SECONDARY_STYLE}
          onClick={() => loadEntries(nextCursor)}
        >
          Turn to older pages
        </button>
      )}
      <button
        type="button"
        className={WRITE_STYLE}
        onClick={() => setIsWriting(true)}
      >
        ✎ Write
      </button>
      {isWriting && (
        <WritingModal
          onClose={() => setIsWriting(false)}
          onPublished={addPublishedEntry}
        />
      )}
    </>
  );
};

export default Journal;
