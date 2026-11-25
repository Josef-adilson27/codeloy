import {
  SkeletonBlock,
  SkeletonCircle,
  SkeletonSurface,
} from "./SkeletonBase";

export const IdeasGridSkeleton = ({ count = 4 }: { count?: number }) => (
  <div
    aria-hidden="true"
    className="grid grid-cols-1 xl:grid-cols-2 gap-5 items-start"
  >
    {Array.from({ length: count }).map((_, idx) => (
      <SkeletonSurface key={idx} className="p-5 flex flex-col gap-4">
        {/* Author row */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <SkeletonCircle className="w-9 h-9" />
            <div className="space-y-1.5">
              <SkeletonBlock className="h-3.5 w-28" />
              <SkeletonBlock className="h-3 w-36 opacity-65" />
            </div>
          </div>
        </div>

        {/* Title & Description */}
        <div className="space-y-2.5">
          <SkeletonBlock className="h-6 w-2/3 rounded-lg" />
          <SkeletonBlock className="h-3.5 w-full opacity-75" />
          <SkeletonBlock className="h-3.5 w-11/12 opacity-65" />
          <SkeletonBlock className="h-3.5 w-3/5 opacity-55" />
        </div>

        {/* Tech stack */}
        <div className="flex flex-wrap gap-1.5">
          {[0, 1, 2].map((t) => (
            <SkeletonBlock key={t} className="h-6 w-16 rounded-md" />
          ))}
        </div>

        {/* External links */}
        <div className="flex items-center gap-2.5">
          <SkeletonBlock className="h-7 w-20 rounded-lg" />
          <SkeletonBlock className="h-7 w-24 rounded-lg opacity-75" />
        </div>

        {/* Star rating row */}
        <div className="border-t border-white/[0.08] pt-3 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <SkeletonBlock className="h-4 w-28" />
            <SkeletonBlock className="h-3.5 w-20 opacity-65" />
          </div>
          <SkeletonBlock className="h-3.5 w-24 opacity-50" />
        </div>

        {/* Comments accordion bar */}
        <div className="border-t border-white/[0.08] pt-3 flex items-center justify-between">
          <SkeletonBlock className="h-4 w-28 opacity-75" />
          <SkeletonBlock className="h-4 w-4 opacity-50" />
        </div>
      </SkeletonSurface>
    ))}
  </div>
);

export const IdeasPageSkeleton = () => (
  <div
    aria-hidden="true"
    className="w-full mx-auto px-3 sm:px-4 py-6 space-y-6"
  >
    {/* Header row */}
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      <div className="space-y-2 flex-1">
        <div className="flex items-center gap-3">
          <SkeletonBlock className="h-8 w-52 rounded-lg" />
          <SkeletonBlock className="h-4 w-20 opacity-65" />
        </div>
        <SkeletonBlock className="h-4 w-full max-w-xl opacity-70" />
      </div>
      <SkeletonBlock className="h-10 w-40 rounded-xl shrink-0" />
    </div>

    {/* Filters box */}
    <SkeletonSurface className="p-4 space-y-3">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3">
        <SkeletonBlock className="lg:col-span-5 h-10 rounded-xl" />
        <SkeletonBlock className="lg:col-span-2 h-10 rounded-xl" />
        <SkeletonBlock className="lg:col-span-2 h-10 rounded-xl" />
        <div className="lg:col-span-3 flex gap-2">
          <SkeletonBlock className="flex-1 h-10 rounded-xl" />
          <SkeletonBlock className="w-10 h-10 rounded-xl shrink-0" />
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        <SkeletonBlock className="h-7 w-28 rounded-lg" />
        <SkeletonBlock className="h-7 w-28 rounded-lg" />
        <SkeletonBlock className="h-7 w-32 rounded-lg" />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
        <div className="flex flex-wrap gap-1.5">
          {[0, 1, 2, 3, 4, 5, 6].map((i) => (
            <SkeletonBlock key={i} className="h-6 w-16 rounded-md" />
          ))}
        </div>
        <SkeletonBlock className="h-8 w-full sm:w-56 rounded-lg" />
      </div>
    </SkeletonSurface>

    {/* Cards grid */}
    <IdeasGridSkeleton count={4} />
  </div>
);

export default IdeasPageSkeleton;