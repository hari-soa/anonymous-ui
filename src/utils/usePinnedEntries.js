import { useEffect, useState } from "react";
import { fetchEntries } from "./entriesApi";

const PINNED_IDS = [1, 37];

const findEntry = async (wantedId) => {
  try {
    const { entries } = await fetchEntries(wantedId + 1);

    return entries.find(({ id }) => id === wantedId);
  } catch {
    return undefined;
  }
};

export const usePinnedEntries = () => {
  const [pinned, setPinned] = useState([]);

  useEffect(() => {
    Promise.all(PINNED_IDS.map(findEntry)).then((found) => setPinned(found.filter(Boolean)));
  }, []);

  return pinned;
};
