import { cn } from "@/lib/utils";
import type { Language } from "@/data/localization";

type LanguageToggleProps = {
  language: Language;
  label: string;
  onChange: (language: Language) => void;
  className?: string;
};

export function LanguageToggle({
  language,
  label,
  onChange,
  className,
}: LanguageToggleProps) {
  return (
    <div className={cn("language-toggle", className)} role="group" aria-label={label}>
      <button
        type="button"
        className={cn(language === "en" && "language-toggle__option--active")}
        aria-pressed={language === "en"}
        onClick={() => onChange("en")}
      >
        EN
      </button>
      <button
        type="button"
        className={cn(language === "ko" && "language-toggle__option--active")}
        aria-pressed={language === "ko"}
        onClick={() => onChange("ko")}
      >
        한국어
      </button>
    </div>
  );
}
