import { useEffect, useRef, useState } from "react";
import { clearDraft, loadDraft, saveDraft } from "../utils/draftStorage";
import { publishEntry } from "../utils/entriesApi";
import { TITLE_MAX_LENGTH } from "../utils/entry";
import {
  ACTIONS_STYLE,
  CONTENT_STYLE,
  DELETE_STYLE,
  DIALOG_STYLE,
  ERROR_STYLE,
  FORM_STYLE,
  LINK_STYLE,
  PRIMARY_STYLE,
  QUESTION_STYLE,
  TITLE_STYLE,
  TOP_BAR_STYLE,
} from "../styles/writingModalStyles";

const WritingModal = ({ onClose, onPublished }) => {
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
          <p role="alert" className={ERROR_STYLE}>
            {errorMessage}
          </p>
        )}
        <div className={ACTIONS_STYLE}>
          {confirmation === null && (
            <>
              {hasText && (
                <button
                  type="button"
                  className={DELETE_STYLE}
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

export default WritingModal;
