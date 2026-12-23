import { beforeEach, describe, expect, it } from "vitest";
import { clearDraft, loadDraft, saveDraft } from "../src/utils/draftStorage";

describe("draft storage", () => {
  beforeEach(() => localStorage.clear());

  it("keeps a draft until it is deleted", () => {
    saveDraft({ title: "Today", content: "Calm" });
    expect(loadDraft()).toEqual({ title: "Today", content: "Calm" });

    clearDraft();
    expect(loadDraft()).toEqual({ title: "", content: "" });
  });

  it("ignores a damaged draft", () => {
    localStorage.setItem("anonymousDraft", "{oops");

    expect(loadDraft()).toEqual({ title: "", content: "" });
  });
});
