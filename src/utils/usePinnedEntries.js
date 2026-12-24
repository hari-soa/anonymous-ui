import { useEffect, useState } from "react";
import { fetchEntries } from "./entriesApi";

export const PINNED_IDS = [1, 37];

const fetchEntry = async (id) => {
  try {
    const { entries } = await fetchEntries(id + 1);

    return entries.find((entry) => entry.id === id);
  } catch {
    return undefined;
  }
};

export const usePinnedEntries = () => {
  const [pinned, setPinned] = useState([]);

  useEffect(() => {
    Promise.all(PINNED_IDS.map(fetchEntry)).then((found) => setPinned(found.filter(Boolean)));
  }, []);

  return pinned;
};
