import {
  SkeletonBlock,
  SkeletonCircle,
  SkeletonSurface,
} from "./SkeletonBase";

export const IdeasGridSkeleton = ({ count = 4 }: { count?: number }) => (
  <div
    aria-hidden="true"
    className="grid grid-cols-1 xl:grid-cols-2 gap-5 items-stretch"
  >
    {Array.from({ length: count }).map((_, idx) => (
      <SkeletonSurface key={idx} className="overflow-hidden flex flex-col">
        {/* 16:9 Cover skeleton */}
        <SkeletonBlock className="w-full aspect-[16/9] rounded-none opacity-60" />

        <div className="p-5 flex flex-col gap-3.5">
          {/* Author row */}
          <div className="flex items-center justify-between gap-3 h-10">
            <div className="flex items-center gap-3 min-w-0">
              <SkeletonCircle className="w-9 h-9" />
              <div className="space-y-1.5">
                <SkeletonBlock className="h-3.5 w-28" />
                <SkeletonBlock className="h-3 w-36 opacity-65" />
              </div>
            </div>
          </div>

          {/* 2-line Title & 3-line Description */}
          <div className="space-y-2">
            <SkeletonBlock className="h-12 w-3/4 rounded-lg" />
            <div className="space-y-1.5 h-[4.125rem]">
              <SkeletonBlock className="h-3.5 w-full opacity-75" />
              <SkeletonBlock className="h-3.5 w-11/12 opacity-65" />
              <SkeletonBlock className="h-3.5 w-3/5 opacity-55" />
            </div>
          </div>

          {/* Tech stack single row */}
          <div className="flex items-center gap-1.5 h-7">
            {[0, 1, 2].map((t) => (
              <SkeletonBlock key={t} className="h-6 w-16 rounded-md" />
            ))}
          </div>

          {/* External links + details row */}
          <div className="flex items-center justify-between gap-2 h-8">
            <div className="flex items-center gap-2">
              <SkeletonBlock className="h-8 w-20 rounded-lg" />
              <SkeletonBlock className="h-8 w-20 rounded-lg opacity-75" />
            </div>
            <SkeletonBlock className="h-6 w-20 rounded-lg opacity-55" />
          </div>

          {/* Star rating row */}
          <div className="border-t border-white/[0.08] pt-3 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <SkeletonBlock className="h-4 w-28" />
              <SkeletonBlock className="h-3.5 w-20 opacity-65" />
            </div>
            <SkeletonBlock className="h-3.5 w-16 opacity-50" />
          </div>

          {/* Comments footer bar */}
          <div className="border-t border-white/[0.08] pt-3 flex items-center justify-between h-9">
            <SkeletonBlock className="h-4 w-32 opacity-75" />
            <SkeletonBlock className="h-4 w-16 opacity-50" />
          </div>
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

export const IdeaDetailSkeleton = () => (
  <div
    aria-hidden="true"
    className="w-full mx-auto px-3 sm:px-4 py-6 space-y-6"
  >
    <div className="flex items-center justify-between gap-3">
      <SkeletonBlock className="h-8 w-28 rounded-lg" />
      <div className="flex items-center gap-2">
        <SkeletonBlock className="h-8 w-28 rounded-xl" />
        <SkeletonBlock className="h-8 w-24 rounded-xl" />
      </div>
    </div>

    <SkeletonSurface className="p-5 sm:p-8 space-y-6">
      <div className="space-y-3">
        <SkeletonBlock className="h-4 w-48 opacity-65" />
        <SkeletonBlock className="h-9 w-3/4 rounded-lg" />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 py-3 border-y border-white/[0.08]">
        <div className="flex items-center gap-3">
          <SkeletonCircle className="w-10 h-10" />
          <div className="space-y-1.5">
            <SkeletonBlock className="h-4 w-32" />
            <SkeletonBlock className="h-3 w-24 opacity-60" />
          </div>
        </div>
        <div className="flex items-center gap-2">
          <SkeletonBlock className="h-9 w-24 rounded-xl" />
          <SkeletonBlock className="h-9 w-28 rounded-xl" />
        </div>
      </div>

      <div className="space-y-2.5">
        <SkeletonBlock className="h-4 w-full" />
        <SkeletonBlock className="h-4 w-11/12" />
        <SkeletonBlock className="h-4 w-4/5" />
      </div>

      <div className="flex flex-wrap gap-2">
        <SkeletonBlock className="h-7 w-20 rounded-md" />
        <SkeletonBlock className="h-7 w-24 rounded-md opacity-75" />
        <SkeletonBlock className="h-7 w-16 rounded-md opacity-60" />
      </div>

      <div className="pt-4 border-t border-white/[0.08] flex items-center justify-between">
        <SkeletonBlock className="h-6 w-48" />
        <SkeletonBlock className="h-5 w-20 opacity-60" />
      </div>

      <div className="pt-4 border-t border-white/[0.08] space-y-3">
        <SkeletonBlock className="h-5 w-32" />
        <SkeletonBlock className="h-24 w-full rounded-xl opacity-65" />
      </div>
    </SkeletonSurface>
  </div>
);

export const IdeaEditorSkeleton = () => (
  <div
    aria-hidden="true"
    className="w-full mx-auto px-3 sm:px-4 py-6 space-y-6"
  >
    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
      <div className="space-y-2">
        <SkeletonBlock className="h-4 w-28 opacity-65" />
        <SkeletonBlock className="h-9 w-64 rounded-lg" />
      </div>
      <div className="flex items-center gap-3">
        <SkeletonBlock className="h-10 w-24 rounded-xl" />
        <SkeletonBlock className="h-10 w-44 rounded-xl" />
      </div>
    </div>

    <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
      <div className="xl:col-span-8 space-y-5">
        <SkeletonSurface className="p-5 sm:p-6 space-y-5">
          <div className="space-y-2">
            <SkeletonBlock className="h-3.5 w-32 opacity-70" />
            <SkeletonBlock className="h-12 w-full rounded-xl" />
          </div>
          <div className="space-y-2">
            <SkeletonBlock className="h-3.5 w-40 opacity-70" />
            <SkeletonBlock className="h-[220px] w-full rounded-xl" />
          </div>
        </SkeletonSurface>

        <SkeletonSurface className="p-5 sm:p-6 space-y-4">
          <SkeletonBlock className="h-4 w-48" />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <SkeletonBlock className="h-11 w-full rounded-xl" />
            <SkeletonBlock className="h-11 w-full rounded-xl" />
          </div>
        </SkeletonSurface>
      </div>

      <div className="xl:col-span-4">
        <SkeletonSurface className="p-5 space-y-5">
          <SkeletonBlock className="h-10 w-full rounded-xl" />
          <div className="flex flex-wrap gap-1.5">
            <SkeletonBlock className="h-8 w-20 rounded-lg" />
            <SkeletonBlock className="h-8 w-16 rounded-lg" />
            <SkeletonBlock className="h-8 w-24 rounded-lg" />
            <SkeletonBlock className="h-8 w-20 rounded-lg" />
          </div>
          <SkeletonBlock className="h-9 w-full rounded-lg" />
        </SkeletonSurface>
      </div>
    </div>
  </div>
);

export default IdeasPageSkeleton;