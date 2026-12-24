import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import Journal from "../src/components/journal";

vi.mock("../src/utils/usePinnedEntries", () => ({ usePinnedEntries: () => [] }));

const ENTRY = {
  id: 1,
  title: "Today",
  content: "Calm",
  createdAt: "2026-12-22T14:00:00Z",
};

const respondWith = (body, status = 200) =>
  Promise.resolve(new Response(JSON.stringify(body), { status }));

const fetchMock = vi.fn();

const writeEntry = () => {
  fireEvent.click(screen.getByText("✎ Write"));
  fireEvent.change(screen.getByLabelText("Title"), {
    target: { value: ENTRY.title },
  });
  fireEvent.change(screen.getByLabelText("Your thoughts"), {
    target: { value: ENTRY.content },
  });
};

describe("Journal", () => {
  beforeEach(() => {
    localStorage.clear();
    fetchMock.mockReset();
    vi.stubGlobal("fetch", fetchMock);
    window.scrollTo = vi.fn();
    HTMLDialogElement.prototype.showModal = function showModal() {
      this.open = true;
    };
  });

  afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
  });

  it("shows the published entries in their month", async () => {
    fetchMock.mockReturnValueOnce(
      respondWith({ entries: [ENTRY], nextCursor: null }),
    );

    render(<Journal />);

    expect(await screen.findByText("Today")).toBeTruthy();
    expect(screen.getByText("December 2026")).toBeTruthy();
  });

  it("publishes on the first click but not with the Enter key", async () => {
    fetchMock
      .mockReturnValueOnce(respondWith({ entries: [], nextCursor: null }))
      .mockReturnValueOnce(respondWith(ENTRY, 201));
    render(<Journal />);
    await screen.findByText("The first page is still blank.");

    writeEntry();
    const isEnterAllowed = fireEvent.keyDown(screen.getByLabelText("Title"), {
      key: "Enter",
    });
    expect(isEnterAllowed).toBe(false);
    fireEvent.click(screen.getByText("Publish"));

    expect(await screen.findByRole("heading", { name: "Today" })).toBeTruthy();
    expect(localStorage.getItem("ghosaryDraft")).toBeNull();
  });

  it("keeps the draft when publishing fails", async () => {
    fetchMock
      .mockReturnValueOnce(respondWith({ entries: [], nextCursor: null }))
      .mockReturnValueOnce(
        respondWith({ message: "Something went wrong" }, 500),
      );
    render(<Journal />);
    await screen.findByText("The first page is still blank.");

    writeEntry();
    fireEvent.click(screen.getByText("Publish"));

    expect(await screen.findByText("Something went wrong")).toBeTruthy();
    expect(localStorage.getItem("ghosaryDraft")).toContain("Calm");
  });

  it("lets the writer delete a draft", async () => {
    fetchMock.mockReturnValueOnce(
      respondWith({ entries: [], nextCursor: null }),
    );
    render(<Journal />);
    await screen.findByText("The first page is still blank.");

    writeEntry();
    fireEvent.click(screen.getByText("Delete draft"));
    fireEvent.click(screen.getByText("Delete"));

    expect(localStorage.getItem("ghosaryDraft")).toBeNull();
    expect(screen.queryByLabelText("Title")).toBeNull();
  });

  it("opens the whole entry with the read button", async () => {
    const content = "First line\n".repeat(30) + "The very end";
    fetchMock.mockReturnValueOnce(
      respondWith({ entries: [{ ...ENTRY, content }], nextCursor: null }),
    );
    render(<Journal />);

    vi.spyOn(Element.prototype, "scrollWidth", "get").mockReturnValue(632);
    vi.spyOn(Element.prototype, "getBoundingClientRect").mockReturnValue({ width: 300 });

    fireEvent.click(await screen.findByText("Read"));
    fireEvent.click(screen.getByText("Next →"));

    expect(screen.getByText("Page 2 of 2")).toBeTruthy();
    fireEvent.click(screen.getByText("Close"));
    expect(screen.queryByText("Page 2 of 2")).toBeNull();
  });
});
