"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import type { MemoryScene as MemorySceneData } from "@/data/memories";
import type { InterfaceCopy, Language } from "@/data/localization";
import { FloatingSticker } from "./FloatingSticker";
import { GuestbookPanel } from "./GuestbookPanel";
import { PhotoFinale } from "./PhotoFinale";
import { RichText } from "./RichText";

type MemorySceneProps = {
  scene: MemorySceneData;
  direction: 1 | -1;
  copy: InterfaceCopy;
  language: Language;
  phase?: "enter" | "exit";
  onGuestbookSubmitted?: () => void;
};

export function MemoryScene({
  scene,
  direction,
  copy,
  language,
  phase = "enter",
  onGuestbookSubmitted,
}: MemorySceneProps) {
  const isGuestbook = scene.type === "guestbook";
  const isPhotoFinale = scene.type === "photo-finale";
  const isTextScene = !isGuestbook && !isPhotoFinale;
  const copyRef = useRef<HTMLDivElement>(null);
  const [showScrollHint, setShowScrollHint] = useState(false);

  const updateScrollHint = useCallback(() => {
    const element = copyRef.current;
    if (!element || !isTextScene) {
      setShowScrollHint(false);
      return;
    }

    const hasMoreContent = element.scrollHeight - element.clientHeight > 6;
    const isNearEnd = element.scrollTop + element.clientHeight >= element.scrollHeight - 12;
    setShowScrollHint(hasMoreContent && !isNearEnd);
  }, [isTextScene]);

  useEffect(() => {
    const element = copyRef.current;
    if (!element) return;

    const frame = window.requestAnimationFrame(updateScrollHint);
    const observer = new ResizeObserver(updateScrollHint);
    observer.observe(element);

    return () => {
      window.cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, [scene.id, updateScrollHint]);

  return (
    <article
      className={cn(
        "memory-scene",
        `memory-scene--${scene.palette}`,
        `scene-${phase}`,
        `scene-${phase}--${direction > 0 ? "forward" : "back"}`,
        isGuestbook && "memory-scene--guestbook",
        !isGuestbook && !isPhotoFinale && "memory-scene--text",
      )}
      aria-hidden={phase === "exit"}
    >
      <div className="scene-paper-texture" aria-hidden="true" />
      <div
        ref={copyRef}
        onScroll={updateScrollHint}
        className={cn(
          "scene-copy",
          isGuestbook && "scene-copy--guestbook",
          isPhotoFinale && "scene-copy--photo-finale",
          !isGuestbook && !isPhotoFinale && "scene-copy--text-only",
        )}
      >
        {!isPhotoFinale ? (
          <div className="scene-copy__meta">
            <span>{scene.kicker}</span>
            <span className="font-mono tabular-nums">{scene.date}</span>
          </div>
        ) : null}
        <h2 className="text-balance">{scene.title}</h2>
        {isGuestbook ? (
          <GuestbookPanel
            scene={scene}
            copy={copy.guestbook}
            language={language}
            onSubmitted={onGuestbookSubmitted}
          />
        ) : isPhotoFinale ? (
          <PhotoFinale scene={scene} copy={copy.finale} />
        ) : (
          <div className="scene-copy__body">
            {scene.content.map((paragraph, index) => (
              <p
                className={cn(
                  "scene-copy__paragraph text-pretty",
                  index === 0 && "scene-copy__paragraph--lead",
                )}
                key={`${scene.id}-paragraph-${index}`}
              >
                <RichText>{paragraph}</RichText>
              </p>
            ))}
          </div>
        )}
      </div>
      {showScrollHint ? (
        <span className="scene-scroll-hint font-note" data-testid="scene-scroll-hint" aria-hidden="true">
          {copy.story.scrollHint}
        </span>
      ) : null}
      {!isPhotoFinale ? (
        <FloatingSticker tone={scene.palette === "sky" ? "blue" : "pink"}>{scene.doodle}</FloatingSticker>
      ) : null}
      {!isPhotoFinale ? (
        <span className="scene-scribble font-note" aria-hidden="true">{copy.story.scribble}</span>
      ) : null}
    </article>
  );
}
