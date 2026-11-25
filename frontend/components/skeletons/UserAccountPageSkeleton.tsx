
import {
  SkeletonBlock,
  SkeletonCircle,
  SkeletonSurface,
} from "./SkeletonBase";

export default function UserAccountPageSkeleton() {
  return (
    <div
      aria-hidden="true"
      className="w-full max-w-7xl mx-auto flex flex-col gap-6 px-3 sm:px-6 lg:px-8 pb-8"
    >
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="space-y-2">
          <SkeletonBlock className="h-7 w-48 rounded-lg" />
          <SkeletonBlock className="h-3.5 w-72 max-w-full opacity-65" />
        </div>
        <SkeletonBlock className="h-9 w-36 rounded-lg" />
      </div>

      {/* Main 12-col layout matching Account & Public Profile */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Left Profile Column */}
        <div className="lg:col-span-4 xl:col-span-3 space-y-4">
          <SkeletonSurface className="p-6 flex flex-col items-center gap-4">
            <SkeletonBlock className="h-4 w-24 opacity-70" />
            <SkeletonCircle className="h-28 w-28" />
            <div className="space-y-2 w-full flex flex-col items-center">
              <SkeletonBlock className="h-5 w-36" />
              <SkeletonBlock className="h-3.5 w-24 opacity-60" />
            </div>
            <SkeletonBlock className="w-full h-10 rounded-xl mt-1" />
          </SkeletonSurface>

          <SkeletonSurface className="p-5 space-y-3">
            <SkeletonBlock className="h-4 w-28" />
            <div className="flex flex-wrap gap-1.5">
              {[0, 1, 2, 3, 4].map((i) => (
                <SkeletonBlock key={i} className="h-6 w-16 rounded-md" />
              ))}
            </div>
          </SkeletonSurface>
        </div>

        {/* Right Content Column */}
        <div className="lg:col-span-8 xl:col-span-9 min-w-0 space-y-5">
          {/* Tabs bar */}
          <SkeletonSurface className="p-2 flex flex-wrap gap-2 rounded-xl">
            {[0, 1, 2, 3, 4].map((i) => (
              <SkeletonBlock
                key={i}
                className={`h-9 w-24 rounded-lg ${i === 0 ? "" : "opacity-60"}`}
              />
            ))}
          </SkeletonSurface>

          {/* Info Grid */}
          <SkeletonSurface className="p-6 sm:p-8 space-y-6">
            <div className="flex items-center justify-between">
              <SkeletonBlock className="h-5 w-40" />
              <SkeletonBlock className="h-9 w-28 rounded-lg" />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-5">
              {[0, 1, 2, 3, 4, 5].map((i) => (
                <div
                  key={i}
                  className="space-y-2 border-b border-white/[0.06] pb-3.5"
                >
                  <SkeletonBlock className="h-3 w-24 opacity-60" />
                  <SkeletonBlock className="h-4 w-36" />
                </div>
              ))}
            </div>
          </SkeletonSurface>

          {/* About block */}
          <SkeletonSurface className="p-6 sm:p-8 space-y-3.5">
            <SkeletonBlock className="h-5 w-28" />
            <div className="space-y-2.5">
              <SkeletonBlock className="h-3.5 w-full opacity-75" />
              <SkeletonBlock className="h-3.5 w-full opacity-75" />
              <SkeletonBlock className="h-3.5 w-11/12 opacity-70" />
              <SkeletonBlock className="h-3.5 w-3/4 opacity-60" />
            </div>
          </SkeletonSurface>
        </div>
      </div>
    </div>
  );
}