
import React from "react";

export type SkeletonAnimation = "shimmer" | "pulse" | "none";
export type SkeletonTone = "default" | "muted" | "subtle" | "bright";
export type SkeletonRadius = "none" | "sm" | "md" | "lg" | "xl" | "2xl" | "full";
export type SkeletonSurfaceVariant = "default" | "nested" | "subtle" | "transparent";

/**
 * Единый центр управления стилями и анимацией всех скелетонов приложения.
 * Меняя значения здесь, можно централизованно настроить вид, скругления,
 * фоны карточек и тип анимации на всех страницах сразу.
 */
export const SKELETON_CONFIG = {
  defaultAnimation: "shimmer" as SkeletonAnimation,
  defaultRadius: "md" as SkeletonRadius,
  animations: {
    shimmer: "skeleton-shimmer",
    pulse: "animate-pulse bg-white/[0.08]",
    none: "bg-white/[0.06]",
  } satisfies Record<SkeletonAnimation, string>,
  tones: {
    default: "",
    muted: "opacity-70",
    subtle: "opacity-50",
    bright: "brightness-110",
  } satisfies Record<SkeletonTone, string>,
  radii: {
    none: "rounded-none",
    sm: "rounded",
    md: "rounded-md",
    lg: "rounded-lg",
    xl: "rounded-xl",
    "2xl": "rounded-2xl",
    full: "rounded-full",
  } satisfies Record<SkeletonRadius, string>,
  surfaces: {
    default:
      "rounded-2xl bg-[var(--card-primary)] border border-[var(--border-card)]",
    nested: "rounded-xl bg-gray-900/50 border border-white/[0.08]",
    subtle: "rounded-xl bg-white/[0.02] border border-white/[0.06]",
    transparent: "rounded-2xl border border-white/[0.06]",
  } satisfies Record<SkeletonSurfaceVariant, string>,
  divider: "border-white/[0.06]",
} as const;

const cx = (...parts: Array<string | false | null | undefined>) =>
  parts.filter(Boolean).join(" ");

const hasRadiusUtility = (className: string) =>
  /(^|\s)rounded(-|$)/.test(className);

export interface SkeletonElementProps
  extends React.HTMLAttributes<HTMLDivElement> {
  animation?: SkeletonAnimation;
  tone?: SkeletonTone;
  radius?: SkeletonRadius;
  className?: string;
}

export const getSkeletonBlockClass = ({
  animation = SKELETON_CONFIG.defaultAnimation,
  tone = "default",
  radius,
  className = "",
}: Pick<
  SkeletonElementProps,
  "animation" | "tone" | "radius" | "className"
> = {}) => {
  const resolvedRadius =
    radius !== undefined
      ? SKELETON_CONFIG.radii[radius]
      : hasRadiusUtility(className)
        ? ""
        : SKELETON_CONFIG.radii[SKELETON_CONFIG.defaultRadius];

  return cx(
    SKELETON_CONFIG.animations[animation],
    SKELETON_CONFIG.tones[tone],
    resolvedRadius,
    className,
  );
};

export const SkeletonBlock = ({
  animation = SKELETON_CONFIG.defaultAnimation,
  tone = "default",
  radius,
  className = "",
  ...rest
}: SkeletonElementProps) => (
  <div
    aria-hidden="true"
    className={getSkeletonBlockClass({ animation, tone, radius, className })}
    {...rest}
  />
);

export const SkeletonCircle = ({
  animation = SKELETON_CONFIG.defaultAnimation,
  tone = "default",
  className = "",
  ...rest
}: Omit<SkeletonElementProps, "radius">) => (
  <div
    aria-hidden="true"
    className={cx(
      SKELETON_CONFIG.animations[animation],
      SKELETON_CONFIG.tones[tone],
      "rounded-full shrink-0",
      className,
    )}
    {...rest}
  />
);

interface SkeletonTextProps {
  lines?: number;
  lastLineWidth?: string;
  lineClassName?: string;
  gapClassName?: string;
  animation?: SkeletonAnimation;
  tone?: SkeletonTone;
  className?: string;
}

export const SkeletonText = ({
  lines = 3,
  lastLineWidth = "w-3/4",
  lineClassName = "h-3.5",
  gapClassName = "space-y-2",
  animation = SKELETON_CONFIG.defaultAnimation,
  tone = "muted",
  className = "",
}: SkeletonTextProps) => (
  <div aria-hidden="true" className={cx(gapClassName, className)}>
    {Array.from({ length: Math.max(1, lines) }).map((_, index) => {
      const isLast = lines > 1 && index === lines - 1;
      return (
        <SkeletonBlock
          key={index}
          animation={animation}
          tone={isLast ? "subtle" : tone}
          className={cx(lineClassName, isLast ? lastLineWidth : "w-full")}
        />
      );
    })}
  </div>
);

interface SkeletonSurfaceProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  variant?: SkeletonSurfaceVariant;
  className?: string;
}

export const SkeletonSurface = ({
  children,
  variant = "default",
  className = "",
  ...rest
}: SkeletonSurfaceProps) => (
  <div
    aria-hidden="true"
    className={cx(SKELETON_CONFIG.surfaces[variant], className)}
    {...rest}
  >
    {children}
  </div>
);

interface SkeletonSectionProps {
  titleWidth?: string;
  asideWidth?: string;
  hasIcon?: boolean;
  variant?: SkeletonSurfaceVariant;
  className?: string;
  children: React.ReactNode;
}

export const SkeletonSection = ({
  titleWidth = "w-40",
  asideWidth,
  hasIcon = true,
  variant = "default",
  className = "p-5 sm:p-6 space-y-4",
  children,
}: SkeletonSectionProps) => (
  <SkeletonSurface variant={variant} className={className}>
    <div
      className={cx(
        "flex items-center justify-between gap-2 pb-3 border-b",
        SKELETON_CONFIG.divider,
      )}
    >
      <div className="flex items-center gap-2">
        {hasIcon && <SkeletonBlock className="h-4 w-4" radius="sm" />}
        <SkeletonBlock className={cx("h-5", titleWidth)} />
      </div>
      {asideWidth && (
        <SkeletonBlock tone="muted" className={cx("h-4", asideWidth)} />
      )}
    </div>
    {children}
  </SkeletonSurface>
);