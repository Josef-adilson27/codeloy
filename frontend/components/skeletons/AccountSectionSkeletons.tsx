import { SkeletonBlock } from "./SkeletonBase";

export const AccountExperienceSkeleton = ({ count = 2 }: { count?: number }) => (
  <div aria-hidden="true" className="space-y-3">
    {Array.from({ length: count }).map((_, i) => (
      <div
        key={i}
        className="rounded-xl border border-white/[0.07] bg-white/[0.02] p-4 space-y-3"
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-start gap-3">
            <SkeletonBlock className="h-10 w-10 rounded-lg shrink-0" />
            <div className="space-y-2">
              <SkeletonBlock className="h-4 w-44" />
              <SkeletonBlock className="h-3.5 w-32 opacity-70" />
              <SkeletonBlock className="h-3 w-28 opacity-55" />
            </div>
          </div>
          <div className="flex gap-1.5">
            <SkeletonBlock className="h-8 w-8 rounded-lg" />
            <SkeletonBlock className="h-8 w-8 rounded-lg" />
          </div>
        </div>
        <SkeletonBlock className="h-3.5 w-full opacity-65" />
        <div className="flex gap-1.5">
          <SkeletonBlock className="h-5 w-16" />
          <SkeletonBlock className="h-5 w-14" />
        </div>
      </div>
    ))}
  </div>
);

export const AccountProjectsSkeleton = ({ count = 3 }: { count?: number }) => (
  <div aria-hidden="true" className="space-y-2.5">
    {Array.from({ length: count }).map((_, i) => (
      <div
        key={i}
        className="flex items-start justify-between gap-3 rounded-xl border border-white/[0.07] bg-white/[0.02] p-3.5"
      >
        <div className="flex-1 min-w-0 space-y-2">
          <SkeletonBlock className="h-4 w-44" />
          <SkeletonBlock className="h-3.5 w-5/6 opacity-70" />
          <div className="flex gap-3 pt-0.5">
            <SkeletonBlock className="h-3 w-12 opacity-60" />
            <SkeletonBlock className="h-3 w-14 opacity-60" />
          </div>
        </div>
        <div className="flex gap-1 shrink-0">
          <SkeletonBlock className="h-8 w-8 rounded-lg" />
          <SkeletonBlock className="h-8 w-8 rounded-lg" />
        </div>
      </div>
    ))}
  </div>
);

export const AccountVideosSkeleton = ({ count = 3 }: { count?: number }) => (
  <div
    aria-hidden="true"
    className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
  >
    {Array.from({ length: count }).map((_, i) => (
      <div
        key={i}
        className="rounded-xl border border-white/[0.07] bg-white/[0.02] overflow-hidden"
      >
        <SkeletonBlock className="aspect-video w-full rounded-none" />
        <div className="p-3.5 space-y-2">
          <SkeletonBlock className="h-4 w-4/5" />
          <div className="flex items-center justify-between pt-1">
            <SkeletonBlock className="h-3 w-20 opacity-65" />
            <SkeletonBlock className="h-3 w-16 opacity-60" />
          </div>
        </div>
      </div>
    ))}
  </div>
);

export const AccountPhotosSkeleton = ({ count = 4 }: { count?: number }) => (
  <div
    aria-hidden="true"
    className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3"
  >
    {Array.from({ length: count }).map((_, i) => (
      <SkeletonBlock key={i} className="aspect-square rounded-lg" />
    ))}
  </div>
);
