import { describe, expect, it } from "vitest";
import { groupByMonth } from "../src/utils/groupByMonth";

const createEntry = (id, createdAt) => ({
  id,
  createdAt,
  title: "Title",
  content: "Content",
});

describe("groupByMonth", () => {
  it("opens a new section when the month changes", () => {
    const months = groupByMonth([
      createEntry(3, "2027-01-15T10:00:00Z"),
      createEntry(2, "2026-12-20T10:00:00Z"),
      createEntry(1, "2026-12-10T10:00:00Z"),
    ]);

    expect(months.map((month) => month.label)).toEqual([
      "January 2027",
      "December 2026",
    ]);
    expect(months[1].entries.map((entry) => entry.id)).toEqual([2, 1]);
  });
});
