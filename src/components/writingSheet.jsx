import { useEffect, useRef, useState } from "react";
import { clearDraft, loadDraft, saveDraft } from "../lib/draftStorage";
import { publishEntry } from "../lib/entriesApi";
import { TITLE_MAX_LENGTH } from "../lib/entry";

const DIALOG_STYLE =
  "m-auto h-dvh max-h-none w-full max-w-none bg-sheet text-ink backdrop:bg-ink/50 sm:h-[85dvh] sm:max-w-2xl sm:rounded-lg sm:shadow-2xl";
const FORM_STYLE = "flex h-full flex-col gap-3 p-5 sm:p-8";
const TOP_BAR_STYLE = "flex items-center justify-between text-sm text-faded";
const TITLE_STYLE =
  "font-title w-full border-b border-rule bg-transparent pb-2 text-3xl font-semibold outline-none placeholder:text-faded/60 focus:border-ribbon";
const CONTENT_STYLE =
  "ruled min-h-0 w-full flex-1 resize-none bg-transparent outline-none placeholder:italic placeholder:text-faded/60";
const ACTIONS_STYLE = "flex flex-wrap items-center justify-end gap-3";
const LINK_STYLE = "cursor-pointer rounded px-2 py-2 hover:text-ribbon";
const PRIMARY_STYLE =
  "cursor-pointer rounded-full bg-ribbon px-6 py-2.5 text-sheet hover:brightness-110 disabled:cursor-default disabled:opacity-40";
const QUESTION_STYLE = "mr-auto text-sm";

const WritingSheet = ({ onClose, onPublished }) => {
  const dialogRef = useRef(null);
  const [draft, setDraft] = useState(loadDraft);
  const [confirmation, setConfirmation] = useState(null);
  const [isPublishing, setIsPublishing] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const isReady = draft.title.trim() !== "" && draft.content.trim() !== "";
  const hasText = draft.title !== "" || draft.content !== "";

  useEffect(() => {
    dialogRef.current?.showModal();
  }, []);

  const updateDraft = (changes) => {
    const nextDraft = { ...draft, ...changes };

    setDraft(nextDraft);
    saveDraft(nextDraft);
    setConfirmation(null);
  };

  const askToPublish = (event) => {
    event.preventDefault();

    if (isReady) setConfirmation("publish");
  };

  const publish = async () => {
    setIsPublishing(true);
    setErrorMessage("");

    try {
      const entry = await publishEntry(draft);

      clearDraft();
      onPublished(entry);
    } catch (error) {
      setErrorMessage(
        error instanceof Error ? error.message : "Publishing failed",
      );
      setConfirmation(null);
      setIsPublishing(false);
    }
  };

  const discard = () => {
    clearDraft();
    onClose();
  };

  return (
    <dialog
      ref={dialogRef}
      className={DIALOG_STYLE}
      onCancel={(event) => isPublishing && event.preventDefault()}
      onClose={onClose}
      aria-label="New entry"
    >
      <form className={FORM_STYLE} onSubmit={askToPublish}>
        <div className={TOP_BAR_STYLE}>
          <span>Your draft is kept on this device</span>
          <button
            type="button"
            className={LINK_STYLE}
            disabled={isPublishing}
            onClick={onClose}
          >
            Close
          </button>
        </div>
        <input
          className={TITLE_STYLE}
          aria-label="Title"
          placeholder="Title"
          dir="auto"
          maxLength={TITLE_MAX_LENGTH}
          readOnly={isPublishing}
          value={draft.title}
          onChange={(event) => updateDraft({ title: event.target.value })}
        />
        <textarea
          className={CONTENT_STYLE}
          aria-label="Your thoughts"
          placeholder="Dear journal…"
          dir="auto"
          readOnly={isPublishing}
          value={draft.content}
          onChange={(event) => updateDraft({ content: event.target.value })}
        />
        {errorMessage && (
          <p role="alert" className="text-sm text-ribbon">
            {errorMessage}
          </p>
        )}
        <div className={ACTIONS_STYLE}>
          {confirmation === null && (
            <>
              {hasText && (
                <button
                  type="button"
                  className={`${LINK_STYLE} mr-auto`}
                  onClick={() => setConfirmation("discard")}
                >
                  Delete draft
                </button>
              )}
              <button
                type="submit"
                className={PRIMARY_STYLE}
                disabled={!isReady}
              >
                Publish
              </button>
            </>
          )}
          {confirmation === "publish" && (
            <>
              <p className={QUESTION_STYLE}>
                Everyone will be able to read this. It can never be edited or
                deleted.
              </p>
              <button
                type="button"
                className={LINK_STYLE}
                disabled={isPublishing}
                onClick={() => setConfirmation(null)}
              >
                Keep writing
              </button>
              <button
                type="button"
                className={PRIMARY_STYLE}
                disabled={isPublishing}
                onClick={publish}
              >
                {isPublishing ? "Publishing…" : "Publish forever"}
              </button>
            </>
          )}
          {confirmation === "discard" && (
            <>
              <p className={QUESTION_STYLE}>Delete this draft?</p>
              <button
                type="button"
                className={LINK_STYLE}
                onClick={() => setConfirmation(null)}
              >
                Keep it
              </button>
              <button type="button" className={PRIMARY_STYLE} onClick={discard}>
                Delete
              </button>
            </>
          )}
        </div>
      </form>
    </dialog>
  );
};

export default WritingSheet;
