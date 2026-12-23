import { describe, expect, it } from "vitest";
import { countPages, PAGE_GAP } from "../src/utils/usePageLayout";

describe("countPages", () => {
  it("counts one page for every column of text", () => {
    expect(countPages(300, 300)).toBe(1);
    expect(countPages(900 + 2 * PAGE_GAP, 300)).toBe(3);
  });

  it("keeps one page before the text is measured", () => {
    expect(countPages(0, 0)).toBe(1);
  });
});
