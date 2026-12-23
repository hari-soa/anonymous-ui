import { describe, expect, it } from "vitest";
import {
  CHARACTERS_PER_LINE,
  LINES_PER_PAGE,
  paginate,
} from "../src/utils/paginate";

describe("paginate", () => {
  it("keeps a short text on one page", () => {
    expect(paginate("Hello\nworld")).toEqual(["Hello\nworld"]);
  });

  it("starts a new page when the lines are full", () => {
    const lines = Array.from(
      { length: LINES_PER_PAGE + 1 },
      (_, index) => `${index}`,
    );

    const pages = paginate(lines.join("\n"));

    expect(pages).toHaveLength(2);
    expect(pages[1]).toBe(`${LINES_PER_PAGE}`);
  });

  it("splits a very long paragraph without losing text", () => {
    const content = "word ".repeat(LINES_PER_PAGE * CHARACTERS_PER_LINE);

    const pages = paginate(content);

    expect(pages.length).toBeGreaterThan(1);
    expect(pages.join("")).toBe(content);
  });

  it("splits a text without spaces", () => {
    const content = "日".repeat(LINES_PER_PAGE * CHARACTERS_PER_LINE + 1);

    expect(paginate(content).join("")).toBe(content);
  });
});
