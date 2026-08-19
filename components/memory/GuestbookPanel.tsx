import { useEffect, useRef, useState, type FormEvent } from "react";
import type { MemoryScene } from "@/data/memories";
import type { InterfaceCopy, Language } from "@/data/localization";
import { GUESTBOOK_MESSAGE_LIMIT } from "@/lib/guestbook/constants";
import { RichText } from "./RichText";

type GuestbookPanelProps = {
  scene: MemoryScene;
  copy: InterfaceCopy["guestbook"];
  language: Language;
  onSubmitted?: () => void;
};

export function GuestbookPanel({
  scene,
  copy: interfaceCopy,
  language,
  onSubmitted,
}: GuestbookPanelProps) {
  const [message, setMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [sending, setSending] = useState(false);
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

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!message.trim()) {
      setErrorMessage(interfaceCopy.emptyError);
      return;
    }

    setErrorMessage("");
    setSending(true);

    try {
      const response = await fetch("/api/guestbook", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message, language }),
      });

      if (!response.ok) {
        setErrorMessage(interfaceCopy.sendError);
        setSending(false);
        return;
      }
    } catch {
      setErrorMessage(interfaceCopy.sendError);
      setSending(false);
      return;
    }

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
              {message.length}/{GUESTBOOK_MESSAGE_LIMIT}
            </span>
          </div>
          <textarea
            id="guestbook-message"
            name="message"
            value={message}
            maxLength={GUESTBOOK_MESSAGE_LIMIT}
            rows={4}
            placeholder={copy.placeholder}
            aria-describedby="guestbook-error"
            onChange={(event) => {
              setMessage(event.target.value);
              if (errorMessage) setErrorMessage("");
            }}
          />
          <div className="guestbook-form__footer">
            <div>
              <p id="guestbook-error" className="guestbook-form__error" aria-live="polite">
                {errorMessage}
              </p>
            </div>
            <button type="submit" disabled={sending}>{copy.buttonLabel}</button>
          </div>
        </form>
      )}
    </div>
  );
}
