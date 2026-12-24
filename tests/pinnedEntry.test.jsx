import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import Journal from "../src/components/journal";

const WELCOME = {
  id: 1,
  title: "Welcome",
  content: "Dear journal",
  createdAt: "2026-12-23T09:00:00Z",
};

const TEAMWORK = { ...WELCOME, id: 37, title: "Teamwork" };

describe("pinned entries", () => {
  afterEach(() => {
    cleanup();
    vi.unstubAllGlobals();
  });

  it("shows each pinned entry once, above the months", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn(() =>
        Promise.resolve(new Response(JSON.stringify({ entries: [TEAMWORK, WELCOME], nextCursor: null }))),
      ),
    );

    render(<Journal />);

    expect(await screen.findAllByRole("article", { name: "Pinned entry" })).toHaveLength(2);
    expect(screen.getAllByText("Welcome")).toHaveLength(1);
    expect(screen.getAllByText("Teamwork")).toHaveLength(1);
    expect(screen.queryByText("December 2026")).toBeNull();
  });
});
