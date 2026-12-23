import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import Journal from "../src/components/journal";

const WELCOME = {
  id: 1,
  title: "Welcome",
  content: "Dear journal",
  createdAt: "2026-12-23T09:00:00Z",
};

describe("pinned entry", () => {
  afterEach(() => {
    cleanup();
    vi.unstubAllGlobals();
  });

  it("shows the first entry once, above the months", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn(() =>
        Promise.resolve(new Response(JSON.stringify({ entries: [WELCOME], nextCursor: null }))),
      ),
    );

    render(<Journal />);

    expect(await screen.findByRole("article", { name: "Pinned entry" })).toBeTruthy();
    expect(screen.getAllByText("Welcome")).toHaveLength(1);
    expect(screen.queryByText("December 2026")).toBeNull();
  });
});
