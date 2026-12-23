import { useEffect, useState } from "react";
import { fetchEntries } from "./entriesApi";

export const PINNED_ID = 1;

export const usePinnedEntry = () => {
  const [pinned, setPinned] = useState(null);

  useEffect(() => {
    fetchEntries(PINNED_ID + 1)
      .then(({ entries }) => setPinned(entries.find(({ id }) => id === PINNED_ID) ?? null))
      .catch(() => setPinned(null));
  }, []);

  return pinned;
};
