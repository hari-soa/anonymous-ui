const DRAFT_KEY = "anonymousDraft";
const EMPTY_DRAFT = { title: "", content: "" };

export const loadDraft = () => {
  try {
    const draft = JSON.parse(localStorage.getItem(DRAFT_KEY) ?? "null");

    return typeof draft?.title === "string" &&
      typeof draft?.content === "string"
      ? draft
      : EMPTY_DRAFT;
  } catch {
    return EMPTY_DRAFT;
  }
};

export const clearDraft = () => {
  try {
    localStorage.removeItem(DRAFT_KEY);
  } catch {
    return;
  }
};

export const saveDraft = (draft) => {
  if (!draft.title && !draft.content) {
    clearDraft();
    return;
  }

  try {
    localStorage.setItem(DRAFT_KEY, JSON.stringify(draft));
  } catch {
    return;
  }
};
