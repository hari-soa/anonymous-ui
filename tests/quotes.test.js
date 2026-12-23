import { describe, expect, it } from "vitest";
import { getQuote } from "../src/utils/quotes";

describe("getQuote", () => {
  it("keeps one quote per month and changes it the next month", () => {
    expect(getQuote("2026-12")).toBe(getQuote("2026-12"));
    expect(getQuote("2026-12")).not.toBe(getQuote("2027-1"));
  });
});
