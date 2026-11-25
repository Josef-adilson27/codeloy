import {
  SkeletonBlock,
  SkeletonCircle,
  SkeletonSurface,
} from "./SkeletonBase";

export default function DashboardSkeleton() {
  return (
    <div aria-hidden="true" className="w-full space-y-5 p-3 sm:p-5">
      {/* Project switcher + actions */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-1.5 w-full sm:w-64">
          <SkeletonBlock className="h-3.5 w-20 opacity-60" />
          <SkeletonBlock className="h-10 w-full rounded-xl" />
        </div>
        <div className="flex items-center gap-2.5">
          <SkeletonBlock className="h-10 w-36 rounded-xl hidden sm:block" />
          <SkeletonBlock className="h-10 w-28 rounded-xl" />
          <SkeletonBlock className="h-10 w-24 rounded-xl" />
        </div>
      </div>

      {/* Project header card */}
      <SkeletonSurface className="p-5 sm:p-6">
        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
          <div className="space-y-3 flex-1 min-w-0">
            <div className="flex items-center gap-3">
              <SkeletonBlock className="h-7 w-52 rounded-lg" />
              <SkeletonBlock className="h-4 w-20 opacity-60" />
            </div>
            <SkeletonBlock className="h-4 w-full max-w-xl opacity-80" />
            <SkeletonBlock className="h-4 w-3/4 max-w-lg opacity-65" />
            <div className="flex flex-wrap gap-2 pt-1">
              {[0, 1, 2, 3].map((i) => (
                <SkeletonBlock key={i} className="h-6 w-16 rounded-md" />
              ))}
            </div>
          </div>

          <div className="flex gap-2 shrink-0">
            <SkeletonBlock className="h-9 w-24 rounded-lg" />
            <SkeletonBlock className="h-9 w-24 rounded-lg" />
          </div>
        </div>
      </SkeletonSurface>

      {/* 4 Metric cards */}
      <div className="grid grid-cols-4 max-lg:grid-cols-2 max-[400px]:grid-cols-1 gap-4 max-sm:gap-2.5">
        {[0, 1, 2, 3].map((i) => (
          <SkeletonSurface key={i} className="p-4 sm:p-5 space-y-3">
            <div className="flex items-center justify-between">
              <SkeletonBlock className="h-8 w-8 rounded-lg" />
              <SkeletonBlock className="h-3.5 w-20 opacity-60" />
            </div>
            <SkeletonBlock className="h-7 w-28 rounded-md" />
            <SkeletonBlock className="h-3 w-24 opacity-60" />
          </SkeletonSurface>
        ))}
      </div>

      {/* Progress bar card */}
      <SkeletonSurface className="p-5 sm:p-6 space-y-4">
        <div className="flex items-center justify-between">
          <SkeletonBlock className="h-5 w-44" />
          <SkeletonBlock className="h-5 w-12" />
        </div>
        <SkeletonBlock className="h-3 w-full rounded-full" />
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-3 border-t border-white/[0.06]">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="space-y-1.5">
              <SkeletonBlock className="h-5 w-12" />
              <SkeletonBlock className="h-3 w-20 opacity-60" />
            </div>
          ))}
        </div>
      </SkeletonSurface>

      {/* TaskBoard preview */}
      <SkeletonSurface className="overflow-hidden">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-5 py-4 border-b border-white/[0.06]">
          <SkeletonBlock className="h-9 w-44 rounded-xl" />
          <SkeletonBlock className="h-9 w-36 rounded-xl" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 p-4 sm:p-5">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="rounded-xl border border-white/[0.07] bg-white/[0.02] p-4 space-y-3"
            >
              <div className="flex items-center justify-between">
                <SkeletonBlock className="h-3.5 w-16 opacity-60" />
                <SkeletonBlock className="h-4 w-20" />
              </div>
              <SkeletonBlock className="h-5 w-4/5" />
              <SkeletonBlock className="h-3.5 w-full opacity-70" />
              <div className="flex items-center justify-between pt-2 border-t border-white/[0.05]">
                <div className="flex items-center gap-2">
                  <SkeletonCircle className="h-6 w-6" />
                  <SkeletonBlock className="h-3 w-20" />
                </div>
                <SkeletonBlock className="h-6 w-16 rounded-md" />
              </div>
            </div>
          ))}
        </div>
      </SkeletonSurface>
    </div>
  );
}
