import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import Journal from "../src/components/journal";

const WELCOME = {
  id: 1,
  title: "Welcome",
  content: "Dear journal",
  createdAt: "2026-12-23T09:00:00Z",
};

const STORY = {
  id: 37,
  title: "It Works",
  content: "We wanted to make something small.",
  createdAt: "2026-12-24T05:20:00Z",
};

describe("pinned entries", () => {
  afterEach(() => {
    cleanup();
    vi.unstubAllGlobals();
  });

  it("shows both welcome entries once, in order, above the months", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn(() =>
        Promise.resolve(new Response(JSON.stringify({ entries: [STORY, WELCOME], nextCursor: null }))),
      ),
    );

    render(<Journal />);

    const cards = await screen.findAllByRole("article", { name: "Pinned entry" });

    expect(cards.map((card) => card.querySelector("h2").textContent)).toEqual([
      "Welcome",
      "It Works",
    ]);
    expect(screen.getAllByText("It Works")).toHaveLength(1);
    expect(screen.queryByText("December 2026")).toBeNull();
  });
});
