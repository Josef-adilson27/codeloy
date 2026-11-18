import type { CSSProperties } from "react";

export interface PulseRingLoaderProps {
  /** Accessible label announced to screen readers */
  label?: string;
  /** Diameter of the ring in Tailwind units (h-8 w-8 = 2rem) */
  size?: 4 | 6 | 8 | 12;
  /** Extra classes for the outer container */
  className?: string;
  /** Hide the visible text, keep it for screen readers only */
  labelHidden?: boolean;
}

const SIZE_CLASSES: Record<number, string> = {
  4: "h-4 w-4 border-2",
  6: "h-6 w-6 border-2",
  8: "h-8 w-8 border-4",
  12: "h-12 w-12 border-4",
};

const reducedMotion: CSSProperties = {
  // Graceful fallback for browsers without @media (prefers-reduced-motion) support
  animationDuration: "3s",
};

export const Loader: React.FC<PulseRingLoaderProps> = ({
  label = "Загрузка...",
  size = 8,
  className = "",
  labelHidden = false,
}) => {
  return (
    <div
      role="status"
      aria-live="polite"
      aria-label={label}
      className={`w-full flex flex-col items-center justify-center gap-2 py-16 px-4 ${className}`}
    >
      <span
        aria-hidden="true"
        style={reducedMotion}
        className={[
          "inline-block animate-spin rounded-full",
          "border-blue-500 border-t-transparent",
          SIZE_CLASSES[size],
          // Respect the user's motion preference
          "motion-safe:animate-spin motion-reduce:animate-none",
          "motion-reduce:border-blue-300 motion-reduce:animate-pulse",
        ].join(" ")}
      />
      <p className={labelHidden ? "sr-only" : "text-gray-400"}>{label}</p>
    </div>
  );
};