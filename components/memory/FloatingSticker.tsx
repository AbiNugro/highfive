type FloatingStickerProps = {
  children: string;
  tone: "pink" | "blue";
};

export function FloatingSticker({ children, tone }: FloatingStickerProps) {
  return (
    <span className={`floating-sticker floating-sticker--${tone}`} aria-hidden="true">
      {children}
    </span>
  );
}
