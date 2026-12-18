
import { SkeletonBlock, SkeletonCircle } from "./SkeletonBase";

export const TeamsListSkeleton = ({ count = 6 }: { count?: number }) => (
  <div aria-hidden="true" className="w-full mx-auto px-3 sm:px-4 py-6 space-y-6">
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      <div className="space-y-2">
        <SkeletonBlock className="h-8 w-44" />
        <SkeletonBlock className="h-4 w-72 max-w-full opacity-70" />
      </div>
      <SkeletonBlock className="h-10 w-44 rounded-lg" />
    </div>

    <div className="flex flex-col sm:flex-row gap-3">
      <SkeletonBlock className="h-10 flex-1 rounded-xl" />
      <SkeletonBlock className="h-10 w-56 rounded-xl opacity-75" />
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
      {Array.from({ length: count }).map((_, i) => (
        <div
          key={i}
          className="rounded-2xl bg-[var(--card-primary)] border border-[var(--border-card)] p-5 flex flex-col gap-3.5"
        >
          <SkeletonBlock className="h-3.5 w-32 opacity-70" />
          <div className="space-y-1.5">
            <SkeletonBlock className="h-5 w-3/4" />
            <SkeletonBlock className="h-4 w-5/6 opacity-60" />
          </div>
          <div className="flex items-center gap-2 pt-1">
            <SkeletonCircle className="h-7 w-7" />
            <SkeletonCircle className="h-7 w-7 -ml-2" />
            <SkeletonCircle className="h-7 w-7 -ml-2" />
            <SkeletonBlock className="h-3.5 w-36 opacity-60 ml-1" />
          </div>
          <div className="mt-auto pt-3 border-t border-white/[0.08] flex items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <SkeletonCircle className="h-7 w-7" />
              <SkeletonBlock className="h-3.5 w-24" />
            </div>
            <div className="flex items-center gap-3">
              <SkeletonBlock className="h-3.5 w-8 opacity-70" />
              <SkeletonBlock className="h-3.5 w-8 opacity-70" />
            </div>
          </div>
        </div>
      ))}
    </div>
  </div>
);

export const TeamDetailSkeleton = () => (
  <div aria-hidden="true" className="w-full mx-auto px-3 sm:px-4 py-6 space-y-5">
    <div className="rounded-2xl bg-[var(--card-primary)] border border-[var(--border-card)] p-5 space-y-4">
      <div className="flex items-center justify-between gap-3">
        <SkeletonBlock className="h-9 w-28 rounded-lg" />
        <div className="flex items-center gap-2">
          <SkeletonBlock className="h-9 w-32 rounded-lg" />
          <SkeletonBlock className="h-9 w-28 rounded-lg" />
        </div>
      </div>
      <div className="space-y-2">
        <SkeletonBlock className="h-7 w-56" />
        <SkeletonBlock className="h-4 w-96 max-w-full opacity-60" />
      </div>
    </div>

    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
      <div className="lg:col-span-7 rounded-2xl bg-[var(--card-primary)] border border-[var(--border-card)] p-5 space-y-3.5">
        <SkeletonBlock className="h-5 w-40" />
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="flex items-center gap-3 py-1.5">
            <SkeletonCircle className="h-10 w-10" />
            <div className="flex-1 space-y-1.5">
              <SkeletonBlock className="h-4 w-40" />
              <SkeletonBlock className="h-3 w-28 opacity-60" />
            </div>
          </div>
        ))}
      </div>

      <div className="lg:col-span-5 rounded-2xl bg-[var(--card-primary)] border border-[var(--border-card)] p-5 space-y-3.5">
        <SkeletonBlock className="h-5 w-48" />
        <SkeletonBlock className="h-10 w-full rounded-xl" />
        <SkeletonBlock className="h-10 w-full rounded-xl opacity-80" />
        <SkeletonBlock className="h-32 w-full rounded-xl opacity-60" />
      </div>
    </div>

    <div className="rounded-2xl bg-[var(--card-primary)] border border-[var(--border-card)] p-5 space-y-4">
      <SkeletonBlock className="h-5 w-44" />
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {Array.from({ length: 3 }).map((_, i) => (
          <div key={i} className="rounded-2xl border border-white/[0.06] p-4 space-y-3">
            <SkeletonBlock className="h-3.5 w-32 opacity-70" />
            <SkeletonBlock className="h-5 w-3/4" />
            <SkeletonBlock className="h-6 w-48 opacity-60" />
          </div>
        ))}
      </div>
    </div>
  </div>
);
