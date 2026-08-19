import { useState, type FormEvent } from "react";
import type { Photo } from "@/data/memories";
import type { InterfaceCopy, Language } from "@/data/localization";
import { PhotoCard } from "./PhotoCard";
import { LanguageToggle } from "./LanguageToggle";

type LoginSceneProps = {
  photos: Photo[];
  leaving?: boolean;
  language: Language;
  copy: InterfaceCopy;
  onLanguageChange: (language: Language) => void;
  onLogin: (username: string, password: string) => Promise<boolean>;
  onViewFinale: () => void;
};

export function LoginScene({
  photos,
  leaving = false,
  language,
  copy,
  onLanguageChange,
  onLogin,
  onViewFinale,
}: LoginSceneProps) {
  const [username, setUsername] = useState("");
  const [code, setCode] = useState("");
  const [hasError, setHasError] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const attemptLogin = async () => {
    if (!username.trim() || !code.trim()) {
      setHasError(true);
      return;
    }

    setHasError(false);
    setSubmitting(true);
    const success = await onLogin(username, code);

    if (!success) {
      setHasError(true);
      setSubmitting(false);
    }
  };

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    void attemptLogin();
  };

  return (
    <section
      className={`login-scene ${leaving ? "login-scene--leaving" : ""}`}
      data-testid="login-scene"
    >
      <div className="scene-paper-texture" aria-hidden="true" />
      <div className="login-topline" aria-hidden="true">
        <span>✦</span>
        <span className="font-mono">{copy.login.archive}</span>
      </div>
      <LanguageToggle
        className="login-language-toggle"
        language={language}
        label={copy.languageLabel}
        onChange={onLanguageChange}
      />
      <div className="login-photos" aria-hidden="true">
        {photos.map((photo, index) => (
          <PhotoCard key={photo.src} photo={{ ...photo, alt: "" }} motion={index + 2} />
        ))}
      </div>
      <div className="login-high-five-sticker" aria-hidden="true">
        <span>✋</span>
        <small className="font-mono">HIGH FIVE</small>
      </div>

      <form className="login-card" onSubmit={submit} noValidate>
        <span className="login-card__eyebrow font-mono">{copy.login.eyebrow}</span>
        <h1 className="text-balance">
          {copy.login.titleBefore}{" "}
          <span className="login-card__team-name">{copy.login.teamName}</span>
          {copy.login.titleAfter}
        </h1>
        <p className="login-card__intro text-pretty">
          {copy.login.intro}
        </p>

        <div className="login-field">
          <label htmlFor="memory-name">{copy.login.nameLabel}</label>
          <input
            id="memory-name"
            name="username"
            type="text"
            autoComplete="username"
            autoCapitalize="none"
            spellCheck={false}
            value={username}
            onChange={(event) => {
              setUsername(event.target.value);
              if (hasError) setHasError(false);
            }}
            placeholder={copy.login.namePlaceholder}
            disabled={leaving || submitting}
            required
          />
        </div>

        <div className="login-field">
          <label htmlFor="memory-code">{copy.login.passwordLabel}</label>
          <input
            id="memory-code"
            name="password"
            type="password"
            autoComplete="current-password"
            value={code}
            onChange={(event) => {
              setCode(event.target.value);
              if (hasError) setHasError(false);
            }}
            placeholder={copy.login.passwordPlaceholder}
            aria-describedby={hasError ? "login-error" : undefined}
            disabled={leaving || submitting}
            required
          />
        </div>

        <p id="login-error" className="login-error text-pretty" aria-live="polite">
          {hasError ? copy.login.error : ""}
        </p>

        <div className="login-actions">
          <button type="submit" className="login-button" disabled={leaving || submitting}>
            <span>{copy.login.button}</span>
            <span aria-hidden="true">→</span>
          </button>
          <button
            type="button"
            className="login-finale-button"
            disabled={leaving || submitting}
            onClick={onViewFinale}
          >
            <span>{copy.login.finaleButton}</span>
            <span aria-hidden="true">→</span>
          </button>
        </div>
      </form>
    </section>
  );
}
