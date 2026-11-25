import { SkeletonBlock, SkeletonCircle, SkeletonSurface } from "./SkeletonBase";


export default function SearchSkeleton() {
  return (
    <div aria-hidden="true" className="w-full mx-auto flex flex-col gap-6 p-2 sm:p-4">
      {/* Header */}
      <div className="space-y-2.5">
        <SkeletonBlock className="h-9 w-36 rounded-lg" />
        <SkeletonBlock className="h-4 w-80 max-w-full opacity-70" />
      </div>

      {/* Responsive Layout: Sidebar Filters + Results */}
      <div className="flex flex-col xl:flex-row gap-6">
        {/* Left Sidebar */}
        <div className="xl:w-[380px] shrink-0 space-y-4">
          {/* Tabs */}
          <SkeletonSurface className="p-1.5 grid grid-cols-2 gap-1.5 rounded-xl">
            <SkeletonBlock className="h-10 rounded-lg" />
            <SkeletonBlock className="h-10 rounded-lg opacity-55" />
          </SkeletonSurface>

          {/* Filters Panel */}
          <SkeletonSurface className="p-5 space-y-5">
            <SkeletonBlock className="h-5 w-28" />
            <SkeletonBlock className="h-10 w-full rounded-xl" />

            {/* Tech chips */}
            <div className="flex flex-wrap gap-1.5">
              {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
                <SkeletonBlock key={i} className="h-7 w-16 rounded-lg" />
              ))}
            </div>

            {/* Rating slider */}
            <div className="space-y-2.5">
              <div className="flex justify-between">
                <SkeletonBlock className="h-3.5 w-24 opacity-70" />
                <SkeletonBlock className="h-3.5 w-8" />
              </div>
              <SkeletonBlock className="h-2 w-full rounded-full" />
            </div>

            {/* Role buttons */}
            <div className="flex flex-wrap gap-2">
              {[0, 1, 2].map((i) => (
                <SkeletonBlock key={i} className="h-7 w-24 rounded-lg" />
              ))}
            </div>

            {/* Actions */}
            <div className="flex gap-2.5 pt-2">
              <SkeletonBlock className="h-10 flex-1 rounded-xl" />
              <SkeletonBlock className="h-10 flex-1 rounded-xl opacity-55" />
            </div>
          </SkeletonSurface>
        </div>

        {/* Right Results Column */}
        <div className="flex-1 min-w-0 space-y-4">
          <div className="flex items-center justify-between">
            <SkeletonBlock className="h-5 w-44" />
            <SkeletonBlock className="h-4 w-24 opacity-60" />
          </div>

          <div className="space-y-3">
            {[0, 1, 2, 3].map((i) => (
              <SkeletonSurface
                key={i}
                className="p-4 flex items-center justify-between gap-4"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <SkeletonCircle className="h-12 w-12" />
                  <div className="space-y-2 min-w-0">
                    <SkeletonBlock className="h-4 w-36 max-w-full" />
                    <SkeletonBlock className="h-3.5 w-28 opacity-65" />
                  </div>
                </div>

                <div className="hidden sm:flex items-center gap-5 shrink-0">
                  <SkeletonBlock className="h-4 w-14" />
                  <SkeletonBlock className="h-4 w-16" />
                </div>

                <SkeletonBlock className="h-9 w-9 rounded-lg shrink-0" />
              </SkeletonSurface>
            ))}
          </div>

          {/* Pagination */}
          <div className="flex justify-center items-center gap-2 pt-3">
            {[0, 1, 2, 3, 4].map((i) => (
              <SkeletonBlock
                key={i}
                className={`h-8 w-8 rounded-lg ${i === 1 ? "" : "opacity-65"}`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}