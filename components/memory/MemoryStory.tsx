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
  type RecipientProfile,
} from "@/data/recipients";
import { AudioControl } from "./AudioControl";
import { LoginScene } from "./LoginScene";
import { LanguageToggle } from "./LanguageToggle";
import { MemoryScene } from "./MemoryScene";
import { StoryProgress } from "./StoryProgress";

const SWIPE_THRESHOLD = 56;
const SCENE_TRANSITION_MS = 380;
const LOGIN_TRANSITION_MS = 280;

export function MemoryStory() {
  const [started, setStarted] = useState(false);
  const [language, setLanguage] = useState<Language>("en");
  const [loginVisible, setLoginVisible] = useState(true);
  const [loginLeaving, setLoginLeaving] = useState(false);
  const [recipient, setRecipient] = useState<RecipientProfile | null>(null);
  const [current, setCurrent] = useState(0);
  const [previous, setPrevious] = useState<number | null>(null);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [muted, setMuted] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [audioUnavailable, setAudioUnavailable] = useState(false);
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
        ? memoriesForRecipient(recipient, language)
        : localizeMemories(memories, language),
    [language, recipient],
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
    setPrevious(null);
    setCurrent(0);
    setDirection(1);
    setLoginLeaving(false);
    setStarted(false);
    setLoginVisible(true);
  }, []);

  const goBack = useCallback(() => {
    const value = currentRef.current;
    transitionTo(Math.max(0, value - 1), -1);
  }, [transitionTo]);

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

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

  const login = async (matchedRecipient: RecipientProfile) => {
    if (startingRef.current) return;
    startingRef.current = true;
    currentRef.current = 0;
    guestbookSubmittedRef.current = false;
    setRecipient(matchedRecipient);
    setStarted(true);
    setLoginLeaving(true);
    setDirection(1);
    setCurrent(0);
    loginTimerRef.current = window.setTimeout(() => {
      setLoginVisible(false);
      loginTimerRef.current = null;
    }, LOGIN_TRANSITION_MS);
    try {
      if (audioRef.current) audioRef.current.volume = 0.32;
      await audioRef.current?.play();
      setPlaying(true);
    } catch {
      setPlaying(false);
    }
  };

  const toggleAudio = async () => {
    const audio = audioRef.current;
    if (!audio || audioUnavailable) return;
    if (muted) {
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

        {started ? (
          <>
            <div className="story-scenes">
              {previous !== null && previous !== current ? (
                <MemoryScene
                  key={`outgoing-${previous}-${current}`}
                  scene={activeMemories[previous]}
                  direction={direction}
                  copy={copy}
                  phase="exit"
                />
              ) : null}
              <MemoryScene
                key={`current-${scene.id}`}
                scene={scene}
                direction={direction}
                copy={copy}
                phase="enter"
                onGuestbookSubmitted={finishGuestbook}
                onQuit={quitMemories}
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
              {isFinalScene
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
          />
        ) : null}
      </div>
    </main>
  );
}
