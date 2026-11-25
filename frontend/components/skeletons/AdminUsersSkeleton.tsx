import {
  SkeletonBlock,
  SkeletonCircle,
  SkeletonSurface,
} from "./SkeletonBase";

export const AdminUsersSkeleton = ({ rows = 6 }: { rows?: number }) => (
  <div aria-hidden="true" className="space-y-4">
    {/* Header */}
    <div className="flex items-center justify-between flex-wrap gap-2">
      <div className="space-y-1.5">
        <SkeletonBlock className="h-6 w-40" />
        <SkeletonBlock className="h-4 w-48 opacity-65" />
      </div>
      <SkeletonBlock className="h-8 w-24 rounded-lg" />
    </div>

    {/* Search + Filter button */}
    <div className="flex flex-col md:flex-row gap-3">
      <SkeletonBlock className="flex-1 h-11 rounded-xl" />
      <SkeletonBlock className="h-11 w-32 rounded-xl" />
    </div>

    {/* Table */}
    <SkeletonSurface className="overflow-hidden">
      <div className="px-4 py-3 border-b border-white/[0.06] flex items-center justify-between gap-4">
        <SkeletonBlock className="h-3.5 w-28 opacity-65" />
        <SkeletonBlock className="h-3.5 w-16 hidden md:block opacity-65" />
        <SkeletonBlock className="h-3.5 w-16 hidden lg:block opacity-65" />
        <SkeletonBlock className="h-3.5 w-16 hidden sm:block opacity-65" />
        <SkeletonBlock className="h-3.5 w-16 opacity-65" />
      </div>

      <div className="divide-y divide-white/[0.06]">
        {Array.from({ length: rows }).map((_, i) => (
          <div
            key={i}
            className="px-4 py-3.5 flex items-center justify-between gap-4"
          >
            <div className="flex items-center gap-3 min-w-0">
              <SkeletonCircle className="w-8 h-8" />
              <div className="space-y-1.5 min-w-0">
                <SkeletonBlock className="h-4 w-28" />
                <SkeletonBlock className="h-3 w-36 opacity-60" />
              </div>
            </div>

            <SkeletonBlock className="h-5 w-24 hidden md:block" />
            <SkeletonBlock className="h-5 w-20 hidden lg:block" />
            <SkeletonBlock className="h-4 w-8 hidden sm:block" />
            <SkeletonBlock className="h-4 w-12" />
            <SkeletonBlock className="h-7 w-7 rounded-lg" />
          </div>
        ))}
      </div>
    </SkeletonSurface>
  </div>
);
