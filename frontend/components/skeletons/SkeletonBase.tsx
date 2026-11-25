import React from "react";

interface SkeletonProps {
  className?: string;
}

export const SkeletonBlock = ({ className = "" }: SkeletonProps) => (
  <div
    aria-hidden="true"
    className={`skeleton-shimmer rounded-md ${className}`}
  />
);

export const SkeletonCircle = ({ className = "" }: SkeletonProps) => (
  <div
    aria-hidden="true"
    className={`skeleton-shimmer rounded-full shrink-0 ${className}`}
  />
);

interface SkeletonSurfaceProps {
  children: React.ReactNode;
  className?: string;
}

export const SkeletonSurface = ({
  children,
  className = "",
}: SkeletonSurfaceProps) => (
  <div
    aria-hidden="true"
    className={`rounded-2xl bg-[var(--card-primary)] border border-[var(--border-card)] ${className}`}
  >
    {children}
  </div>
);
