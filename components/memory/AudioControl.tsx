import { cn } from "@/lib/utils";
import type { InterfaceCopy } from "@/data/localization";

type AudioControlProps = {
  muted: boolean;
  playing: boolean;
  unavailable: boolean;
  songTitle: string;
  copy: InterfaceCopy["audio"];
  onToggle: () => void;
};

export function AudioControl({ muted, playing, unavailable, songTitle, copy, onToggle }: AudioControlProps) {
  const audible = playing && !muted && !unavailable;
  const controlLabel = unavailable
    ? copy.unavailable(songTitle)
    : audible
      ? copy.mute(songTitle)
      : copy.play(songTitle);

  return (
    <button
      type="button"
      className={cn("audio-control", audible && "audio-control--playing")}
      onClick={onToggle}
      aria-label={controlLabel}
      aria-pressed={audible}
      disabled={unavailable}
      title={controlLabel}
    >
      <span className="audio-control__icons" aria-hidden="true">
        <svg className={cn("audio-icon", !muted && "audio-icon--visible")} viewBox="0 0 24 24" fill="none">
          <path d="M5 10v4h3l4 3V7L8 10H5Z" fill="currentColor" />
          <path d="M15 9.5c.8.7 1.2 1.5 1.2 2.5S15.8 13.8 15 14.5M17.4 7.4A6.1 6.1 0 0 1 19.5 12a6.1 6.1 0 0 1-2.1 4.6" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
        </svg>
        <svg className={cn("audio-icon", muted && "audio-icon--visible")} viewBox="0 0 24 24" fill="none">
          <path d="M5 10v4h3l4 3V7L8 10H5Z" fill="currentColor" />
          <path d="m15.5 10 4 4m0-4-4 4" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
        </svg>
      </span>
    </button>
  );
}
