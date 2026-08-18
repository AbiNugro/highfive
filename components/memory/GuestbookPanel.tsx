import { useEffect, useRef, useState, type FormEvent } from "react";
import type { MemoryScene } from "@/data/memories";
import type { InterfaceCopy } from "@/data/localization";
import { RichText } from "./RichText";

const MESSAGE_LIMIT = 280;

type GuestbookPanelProps = {
  scene: MemoryScene;
  copy: InterfaceCopy["guestbook"];
  onSubmitted?: () => void;
};

export function GuestbookPanel({ scene, copy: interfaceCopy, onSubmitted }: GuestbookPanelProps) {
  const [message, setMessage] = useState("");
  const [hasError, setHasError] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const transitionTimerRef = useRef<number | null>(null);
  const copy = scene.guestbook;

  useEffect(() => {
    return () => {
      if (transitionTimerRef.current) {
        window.clearTimeout(transitionTimerRef.current);
      }
    };
  }, []);

  if (!copy) return null;

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!message.trim()) {
      setHasError(true);
      return;
    }

    setHasError(false);
    setSubmitted(true);
    if (onSubmitted) {
      transitionTimerRef.current = window.setTimeout(() => {
        transitionTimerRef.current = null;
        onSubmitted();
      }, 1800);
    }
  };

  return (
    <div className="guestbook" data-testid="guestbook-scene">
      <div className="guestbook-copy">
        {scene.content.map((paragraph, index) => (
          <p
            className={index === 0 ? "guestbook-copy__lead text-pretty" : "guestbook-copy__story text-pretty"}
            key={`${scene.id}-guestbook-paragraph-${index}`}
          >
            <RichText>{paragraph}</RichText>
          </p>
        ))}
      </div>

      {submitted ? (
        <div className="guestbook-thanks" role="status">
          <span className="font-note">{copy.successTitle}</span>
          {copy.successContent.map((paragraph) => (
            <p className="text-pretty" key={paragraph}>{paragraph}</p>
          ))}
        </div>
      ) : (
        <form className="guestbook-form" onSubmit={submit} noValidate>
          <div className="guestbook-form__label-row">
            <label className="sr-only" htmlFor="guestbook-message">{interfaceCopy.messageLabel}</label>
            <span className="font-mono tabular-nums" aria-live="polite">
              {message.length}/{MESSAGE_LIMIT}
            </span>
          </div>
          <textarea
            id="guestbook-message"
            name="message"
            value={message}
            maxLength={MESSAGE_LIMIT}
            rows={4}
            placeholder={copy.placeholder}
            aria-describedby="guestbook-error"
            onChange={(event) => {
              setMessage(event.target.value);
              if (hasError) setHasError(false);
            }}
          />
          <div className="guestbook-form__footer">
            <div>
              <p id="guestbook-error" className="guestbook-form__error" aria-live="polite">
                {hasError ? interfaceCopy.emptyError : ""}
              </p>
            </div>
            <button type="submit">{copy.buttonLabel}</button>
          </div>
        </form>
      )}
    </div>
  );
}
