import Image from "next/image";
import { cn } from "@/lib/utils";
import type { Photo } from "@/data/memories";
import type { CSSProperties } from "react";

type PhotoCardProps = {
  photo: Photo;
  className?: string;
  variant?: "polaroid" | "bare";
  motion?: number;
};

type MotionStyle = CSSProperties & {
  "--float-duration"?: string;
  "--float-delay"?: string;
};

export function PhotoCard({
  photo,
  className,
  variant = "polaroid",
  motion = 0,
}: PhotoCardProps) {
  const duration = 5.2 + (motion % 5) * 0.72;
  const style: MotionStyle = {
    "--float-duration": `${duration}s`,
    "--float-delay": `${-motion * 0.47}s`,
  };

  return (
    <figure
      className={cn("memory-photo", variant === "bare" && "memory-photo--bare", className)}
      style={style}
    >
      <div className="memory-photo__image">
        <Image
          src={photo.src}
          alt={photo.alt}
          fill
          sizes="(max-width: 480px) 78vw, 360px"
          className="object-cover outline -outline-offset-1 outline-black/10"
        />
      </div>
      {photo.caption && variant !== "bare" ? (
        <figcaption className="font-note text-pretty">{photo.caption}</figcaption>
      ) : null}
    </figure>
  );
}
