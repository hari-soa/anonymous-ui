const ENTRIES_URL = "/api/entries";

const readResponse = async (response) => {
  if (response.ok) return response.json();

  const body = await response.json().catch(() => null);

  throw new Error(body?.message ?? "The journal cannot be reached");
};

export const fetchEntries = async (before) => {
  const url = before === null ? ENTRIES_URL : `${ENTRIES_URL}?before=${before}`;

  return readResponse(await fetch(url, { cache: "no-store" }));
};

export const publishEntry = async (entry) =>
  readResponse(
    await fetch(ENTRIES_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(entry),
    }),
  );
