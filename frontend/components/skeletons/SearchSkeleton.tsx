import { SkeletonBlock, SkeletonCircle, SkeletonSurface } from "./SkeletonBase";


export default function SearchSkeleton() {
  return (
    <div aria-hidden="true" className="w-full mx-auto flex flex-col gap-6 p-2 sm:p-4">
      {/* Header */}
      <div className="space-y-2.5">
        <SkeletonBlock className="h-9 w-48 rounded-lg" />
        <SkeletonBlock className="h-4 w-96 max-w-full opacity-70" />
      </div>

      {/* Top Tabs + Filters */}
      <div className="w-full space-y-4">
        <div className="grid grid-cols-2 sm:flex gap-2.5 w-full sm:w-80">
          <SkeletonBlock className="h-10 sm:w-40 rounded-xl" />
          <SkeletonBlock className="h-10 sm:w-36 rounded-xl opacity-55" />
        </div>

        <SkeletonSurface className="p-4 sm:p-6 space-y-5 rounded-2xl">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <SkeletonBlock className="h-10 w-10 rounded-xl" />
              <div className="space-y-1.5">
                <SkeletonBlock className="h-5 w-24" />
                <SkeletonBlock className="h-3.5 w-56 opacity-65" />
              </div>
            </div>
            <SkeletonBlock className="h-9 w-32 rounded-xl opacity-70" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[minmax(0,1.65fr)_minmax(0,1fr)_minmax(0,1fr)] gap-4 items-end">
            <SkeletonBlock className="h-[42px] w-full rounded-xl md:col-span-2 lg:col-span-1" />
            <SkeletonBlock className="h-[42px] w-full rounded-xl" />
            <SkeletonBlock className="h-[42px] w-full rounded-xl" />
          </div>

          <div className="hidden md:grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-end">
            <SkeletonBlock className="h-[42px] w-full rounded-xl" />
            <SkeletonBlock className="h-[42px] w-full rounded-xl" />
            <SkeletonBlock className="h-[42px] w-full rounded-xl" />
            <SkeletonBlock className="h-[42px] w-full rounded-xl" />
          </div>

          <div className="hidden md:block pt-3 border-t border-white/[0.06]">
            <SkeletonBlock className="h-11 w-full rounded-xl" />
          </div>
        </SkeletonSurface>
      </div>

      {/* Results */}
      <div className="w-full space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <SkeletonBlock className="h-6 w-52" />
          <SkeletonBlock className="h-9 w-64 rounded-xl opacity-70" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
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

              <SkeletonBlock className="h-8 w-8 rounded-lg shrink-0" />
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
  );
}