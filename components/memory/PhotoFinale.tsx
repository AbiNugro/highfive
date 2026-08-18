import type { MemoryScene } from "@/data/memories";
import type { InterfaceCopy } from "@/data/localization";
import { PhotoCard } from "./PhotoCard";
import { RichText } from "./RichText";

type PhotoFinaleProps = {
  scene: MemoryScene;
  copy: InterfaceCopy["finale"];
  onQuit?: () => void;
};

export function PhotoFinale({ scene, copy, onQuit }: PhotoFinaleProps) {
  const rows = [0, 2, 4, 1].map((offset) => [
    ...scene.photos.slice(offset),
    ...scene.photos.slice(0, offset),
  ]);

  return (
    <div className="photo-finale" data-testid="photo-finale">
      {scene.content.map((paragraph) => (
        <p className="photo-finale__intro text-pretty" key={paragraph}>
          <RichText>{paragraph}</RichText>
        </p>
      ))}

      <div className="photo-finale__marquee" aria-label={copy.galleryLabel}>
        {rows.map((photos, rowIndex) => (
          <div className="photo-finale__row" key={`finale-row-${rowIndex}`}>
            <div
              className={`photo-finale__track photo-finale__track--${rowIndex % 2 === 0 ? "forward" : "reverse"}`}
            >
              {[0, 1].map((copyIndex) => (
                <div
                  className="photo-finale__group"
                  aria-hidden={copyIndex === 1 ? "true" : undefined}
                  key={`finale-row-${rowIndex}-copy-${copyIndex}`}
                >
                  {photos.map((photo, photoIndex) => (
                    <PhotoCard
                      className="photo-finale__tile"
                      key={`${photo.src}-${copyIndex}-${photoIndex}`}
                      photo={photo}
                      variant="bare"
                      motion={photoIndex + rowIndex + scene.id}
                    />
                  ))}
                </div>
              ))}
            </div>
          </div>
        ))}

        <div className="photo-finale__ending">
          {scene.finaleText ? (
            <p className="photo-finale__goodbye font-note text-pretty">
              {scene.finaleText.map((line) => (
                <span key={line}>{line}</span>
              ))}
            </p>
          ) : null}
          {onQuit ? (
            <button type="button" onClick={onQuit}>{copy.quit}</button>
          ) : null}
        </div>
      </div>
    </div>
  );
}
