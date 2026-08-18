type StoryProgressProps = {
  current: number;
  total: number;
  ariaLabel: string;
};

export function StoryProgress({ current, total, ariaLabel }: StoryProgressProps) {
  return (
    <div className="story-progress" aria-label={ariaLabel}>
      <span className="story-progress__count tabular-nums">
        {String(current + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
      </span>
    </div>
  );
}
