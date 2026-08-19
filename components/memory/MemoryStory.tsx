"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { loginPhotos, memories, memoryConfig } from "@/data/memories";
import {
  interfaceCopy,
  localizeMemories,
  localizePhotos,
  type Language,
} from "@/data/localization";
import {
  memoriesForRecipient,
  type LoginResponse,
  type PersonalMessage,
  type RecipientProfile,
} from "@/data/recipients";
import { AudioControl } from "./AudioControl";
import { LoginScene } from "./LoginScene";
import { LanguageToggle } from "./LanguageToggle";
import { LogoutControl } from "./LogoutControl";
import { MemoryScene } from "./MemoryScene";
import { StoryProgress } from "./StoryProgress";

const SWIPE_THRESHOLD = 56;
const SCENE_TRANSITION_MS = 380;
const LOGIN_TRANSITION_MS = 280;

export function MemoryStory() {
  const [started, setStarted] = useState(false);
  const [language, setLanguage] = useState<Language>("en");
  const [checkingSession, setCheckingSession] = useState(true);
  const [loginVisible, setLoginVisible] = useState(false);
  const [loginLeaving, setLoginLeaving] = useState(false);
  const [recipient, setRecipient] = useState<RecipientProfile | null>(null);
  const [publicFinaleOnly, setPublicFinaleOnly] = useState(false);
  const [current, setCurrent] = useState(0);
  const [previous, setPrevious] = useState<number | null>(null);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [muted, setMuted] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [audioUnavailable, setAudioUnavailable] = useState(false);
  const [personalMessages, setPersonalMessages] = useState<PersonalMessage[]>([]);
  const audioRef = useRef<HTMLAudioElement>(null);
  const pointerStart = useRef<{ x: number; y: number } | null>(null);
  const currentRef = useRef(0);
  const guestbookSubmittedRef = useRef(false);
  const transitionTimerRef = useRef<number | null>(null);
  const loginTimerRef = useRef<number | null>(null);
  const startingRef = useRef(false);
  const activeMemories = useMemo(
    () =>
      recipient
        ? memoriesForRecipient(recipient, personalMessages, language)
        : localizeMemories(memories, language),
    [language, personalMessages, recipient],
  );
  const copy = interfaceCopy[language];
  const activeLoginPhotos = useMemo(
    () => localizePhotos(loginPhotos, language),
    [language],
  );
  const storyProgressTotal = useMemo(
    () => activeMemories.filter((memory) => memory.type !== "photo-finale").length,
    [activeMemories],
  );

  const transitionTo = useCallback((target: number, nextDirection: 1 | -1) => {
    const from = currentRef.current;
    if (target === from) return;

    if (transitionTimerRef.current) window.clearTimeout(transitionTimerRef.current);
    setPrevious(from);
    setDirection(nextDirection);
    currentRef.current = target;
    setCurrent(target);
    transitionTimerRef.current = window.setTimeout(() => {
      setPrevious(null);
      transitionTimerRef.current = null;
    }, SCENE_TRANSITION_MS);
  }, []);

  const goNext = useCallback(() => {
    const value = currentRef.current;
    if (activeMemories[value]?.type === "guestbook" && !guestbookSubmittedRef.current) return;
    if (value === activeMemories.length - 1) return;
    transitionTo(value + 1, 1);
  }, [activeMemories, transitionTo]);

  const finishGuestbook = useCallback(() => {
    guestbookSubmittedRef.current = true;
    goNext();
  }, [goNext]);

  const quitMemories = useCallback(() => {
    if (transitionTimerRef.current) {
      window.clearTimeout(transitionTimerRef.current);
      transitionTimerRef.current = null;
    }
    if (loginTimerRef.current) {
      window.clearTimeout(loginTimerRef.current);
      loginTimerRef.current = null;
    }

    audioRef.current?.pause();
    if (audioRef.current) {
      audioRef.current.currentTime = 0;
      audioRef.current.muted = false;
    }

    startingRef.current = false;
    guestbookSubmittedRef.current = false;
    currentRef.current = 0;
    pointerStart.current = null;
    setPlaying(false);
    setMuted(false);
    setRecipient(null);
    setPublicFinaleOnly(false);
    setPersonalMessages([]);
    setPrevious(null);
    setCurrent(0);
    setDirection(1);
    setLoginLeaving(false);
    setStarted(false);
    setLoginVisible(true);
    void fetch("/api/auth/logout", {
      method: "POST",
      keepalive: true,
    });
  }, []);

  const goBack = useCallback(() => {
    if (publicFinaleOnly) return;
    const value = currentRef.current;
    transitionTo(Math.max(0, value - 1), -1);
  }, [publicFinaleOnly, transitionTo]);

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  useEffect(() => {
    let cancelled = false;

    async function restoreSession() {
      try {
        const response = await fetch("/api/auth/session", { cache: "no-store" });

        if (!response.ok) {
          if (!cancelled) setLoginVisible(true);
          return;
        }

        const data = (await response.json()) as LoginResponse;
        if (cancelled) return;

        currentRef.current = 0;
        guestbookSubmittedRef.current = false;
        setRecipient(data.recipient);
        setPublicFinaleOnly(false);
        setPersonalMessages(data.messages);
        setCurrent(0);
        setDirection(1);
        setStarted(true);
        setLoginVisible(false);
      } catch {
        if (!cancelled) setLoginVisible(true);
      } finally {
        if (!cancelled) setCheckingSession(false);
      }
    }

    void restoreSession();

    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    return () => {
      if (transitionTimerRef.current) window.clearTimeout(transitionTimerRef.current);
      if (loginTimerRef.current) window.clearTimeout(loginTimerRef.current);
    };
  }, []);

  useEffect(() => {
    if (!started) return;
    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement;
      if (target.closest("input, textarea, button, [contenteditable='true']")) return;
      if (event.key === "ArrowRight") goNext();
      if (event.key === "ArrowLeft") goBack();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [goBack, goNext, started]);

  const login = async (username: string, password: string) => {
    if (startingRef.current) return false;
    startingRef.current = true;

    const audio = audioRef.current;
    let primedAudio: Promise<void> | null = null;

    if (audio) {
      audio.volume = 0;
      primedAudio = audio.play().catch(() => undefined);
    }

    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });

      if (!response.ok) {
        audio?.pause();
        if (audio) audio.currentTime = 0;
        startingRef.current = false;
        return false;
      }

      const data = (await response.json()) as LoginResponse;
      currentRef.current = 0;
      guestbookSubmittedRef.current = false;
      setRecipient(data.recipient);
      setPublicFinaleOnly(false);
      setPersonalMessages(data.messages);
      setStarted(true);
      setLoginLeaving(true);
      setDirection(1);
      setCurrent(0);
      loginTimerRef.current = window.setTimeout(() => {
        setLoginVisible(false);
        loginTimerRef.current = null;
      }, LOGIN_TRANSITION_MS);

      if (audio) {
        await primedAudio;
        audio.volume = 0.32;
        setPlaying(!audio.paused);
      }

      return true;
    } catch {
      audio?.pause();
      if (audio) audio.currentTime = 0;
      setPlaying(false);
      startingRef.current = false;
      return false;
    }
  };

  const viewFinale = () => {
    const finaleIndex = activeMemories.findIndex((memory) => memory.type === "photo-finale");
    const targetIndex = finaleIndex >= 0 ? finaleIndex : activeMemories.length - 1;
    const audio = audioRef.current;

    currentRef.current = targetIndex;
    guestbookSubmittedRef.current = false;
    setPublicFinaleOnly(true);
    setStarted(true);
    setLoginLeaving(true);
    setDirection(1);
    setCurrent(targetIndex);
    loginTimerRef.current = window.setTimeout(() => {
      setLoginVisible(false);
      loginTimerRef.current = null;
    }, LOGIN_TRANSITION_MS);

    if (audio && !audioUnavailable) {
      audio.volume = 0.32;
      void audio.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
    }
  };

  const toggleAudio = async () => {
    const audio = audioRef.current;
    if (!audio || audioUnavailable) return;
    if (muted || !playing) {
      setMuted(false);
      audio.muted = false;
      try {
        await audio.play();
        setPlaying(true);
      } catch {
        setPlaying(false);
      }
    } else {
      setMuted(true);
      audio.muted = true;
    }
  };

  const onPointerDown = (event: React.PointerEvent) => {
    const target = event.target as HTMLElement;
    if (target.closest("button, input, textarea, a")) return;
    if (event.pointerType === "mouse") {
      if (event.button !== 0) return;
      event.preventDefault();
      event.currentTarget.setPointerCapture(event.pointerId);
    }
    pointerStart.current = { x: event.clientX, y: event.clientY };
  };

  const onPointerUp = (event: React.PointerEvent) => {
    const start = pointerStart.current;
    pointerStart.current = null;
    if (!start) return;
    const deltaX = event.clientX - start.x;
    const deltaY = event.clientY - start.y;
    if (Math.abs(deltaX) < SWIPE_THRESHOLD || Math.abs(deltaX) < Math.abs(deltaY) * 1.2) return;
    if (deltaX < 0) goNext();
    if (deltaX > 0) goBack();
  };

  const onPointerCancel = () => {
    pointerStart.current = null;
  };

  const scene = activeMemories[current];
  const isFinalScene = current === activeMemories.length - 1;
  const isGuestbookScene = scene.type === "guestbook";

  return (
    <main className="memory-shell">
      <div
        className={cn("memory-canvas", started && "memory-canvas--started")}
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerCancel}
        aria-describedby={started ? "story-gesture-help" : undefined}
        data-testid="memory-story"
      >
        <audio
          ref={audioRef}
          src={memoryConfig.song}
          loop
          preload="none"
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          onError={() => setAudioUnavailable(true)}
        />

        {checkingSession ? (
          <div className="session-loading" role="status">
            <span className="session-loading__mark" aria-hidden="true">✋</span>
            <span className="font-mono">{copy.login.loading}</span>
          </div>
        ) : null}

        {started ? (
          <>
            <div className="story-scenes">
              {previous !== null && previous !== current ? (
                <MemoryScene
                  key={`outgoing-${previous}-${current}`}
                  scene={activeMemories[previous]}
                  direction={direction}
                  copy={copy}
                  language={language}
                  phase="exit"
                />
              ) : null}
              <MemoryScene
                key={`current-${scene.id}`}
                scene={scene}
                direction={direction}
                copy={copy}
                language={language}
                phase="enter"
                onGuestbookSubmitted={finishGuestbook}
              />
            </div>
            <div className={cn("story-chrome story-chrome--top", isFinalScene && "story-chrome--top-final")}>
              {!isFinalScene ? (
                <StoryProgress
                  current={current}
                  total={storyProgressTotal}
                  ariaLabel={copy.story.progressLabel(current + 1, storyProgressTotal)}
                />
              ) : null}
              <div className="story-controls">
                <LanguageToggle
                  language={language}
                  label={copy.languageLabel}
                  onChange={setLanguage}
                />
                <AudioControl
                  muted={muted}
                  playing={playing}
                  unavailable={audioUnavailable}
                  songTitle={memoryConfig.songTitle}
                  copy={copy.audio}
                  onToggle={toggleAudio}
                />
                <LogoutControl
                  label={recipient ? copy.story.logout : copy.story.backToLogin}
                  onLogout={quitMemories}
                />
              </div>
            </div>
            {!isFinalScene ? (
              <div className="story-chrome story-chrome--bottom">
                <div className="swipe-guide" aria-hidden="true">
                  <span className="swipe-guide__arrow">←</span>
                  <span className="font-note">
                    {isGuestbookScene ? copy.story.sendToFinish : copy.story.swipe}
                  </span>
                  {!isGuestbookScene ? <span className="swipe-guide__arrow">→</span> : null}
                </div>
              </div>
            ) : null}
            <p id="story-gesture-help" className="sr-only">
              {publicFinaleOnly
                ? copy.story.publicFinalHelp
                : isFinalScene
                ? copy.story.finalHelp
                : copy.story.gestureHelp}
            </p>
            <p className="sr-only" aria-live="polite">
              {isFinalScene
                ? copy.story.endingAnnouncement(scene.title)
                : copy.story.memoryAnnouncement(current + 1, scene.title)}
            </p>
          </>
        ) : null}

        {loginVisible ? (
          <LoginScene
            photos={activeLoginPhotos}
            leaving={loginLeaving}
            language={language}
            copy={copy}
            onLanguageChange={setLanguage}
            onLogin={login}
            onViewFinale={viewFinale}
          />
        ) : null}
      </div>
    </main>
  );
}
