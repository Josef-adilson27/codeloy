import {
  SkeletonBlock,
  SkeletonCircle,
  SkeletonSurface,
} from "./SkeletonBase";

export const ArticlesGridSkeleton = ({ count = 4 }: { count?: number }) => (
  <div
    aria-hidden="true"
    className="grid grid-cols-1 xl:grid-cols-2 gap-5 items-start"
  >
    {Array.from({ length: count }).map((_, idx) => (
      <SkeletonSurface key={idx} className="p-5 flex flex-col gap-4">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <SkeletonCircle className="w-9 h-9" />
            <div className="space-y-1.5">
              <SkeletonBlock className="h-3.5 w-28" />
              <SkeletonBlock className="h-3 w-44 opacity-65" />
            </div>
          </div>
        </div>

        <div className="space-y-2.5">
          <SkeletonBlock className="h-6 w-3/4 rounded-lg" />
          <SkeletonBlock className="h-3.5 w-full opacity-75" />
          <SkeletonBlock className="h-3.5 w-11/12 opacity-65" />
          <SkeletonBlock className="h-3.5 w-2/3 opacity-55" />
        </div>

        <div className="flex flex-wrap gap-2">
          <SkeletonBlock className="h-3.5 w-14 opacity-65" />
          <SkeletonBlock className="h-3.5 w-16 opacity-65" />
          <SkeletonBlock className="h-3.5 w-12 opacity-65" />
        </div>

        <div className="border-t border-white/[0.08] pt-3 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <SkeletonBlock className="h-8 w-20 rounded-lg" />
            <SkeletonBlock className="h-8 w-24 rounded-lg opacity-75" />
          </div>
          <SkeletonBlock className="h-8 w-24 rounded-lg" />
        </div>
      </SkeletonSurface>
    ))}
  </div>
);

export const ArticlesPageSkeleton = () => (
  <div
    aria-hidden="true"
    className="max-w-7xl mx-auto px-3 sm:px-4 py-6 space-y-6"
  >
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      <div className="space-y-2 flex-1">
        <div className="flex items-center gap-3">
          <SkeletonBlock className="h-8 w-44 rounded-lg" />
          <SkeletonBlock className="h-4 w-20 opacity-65" />
        </div>
        <SkeletonBlock className="h-4 w-full max-w-xl opacity-70" />
      </div>
      <SkeletonBlock className="h-10 w-40 rounded-xl shrink-0" />
    </div>

    <SkeletonSurface className="p-4 space-y-3">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3">
        <SkeletonBlock className="lg:col-span-6 h-10 rounded-xl" />
        <SkeletonBlock className="lg:col-span-3 h-10 rounded-xl" />
        <div className="lg:col-span-3 flex gap-2">
          <SkeletonBlock className="flex-1 h-10 rounded-xl" />
          <SkeletonBlock className="w-10 h-10 rounded-xl shrink-0" />
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        <SkeletonBlock className="h-8 w-28 rounded-lg" />
        <SkeletonBlock className="h-8 w-28 rounded-lg" />
      </div>
    </SkeletonSurface>

    <ArticlesGridSkeleton count={4} />
  </div>
);

export const ArticleDetailSkeleton = () => (
  <div
    aria-hidden="true"
    className="max-w-4xl mx-auto px-3 sm:px-4 py-6 space-y-6"
  >
    <SkeletonBlock className="h-8 w-36 rounded-lg" />

    <SkeletonSurface className="p-6 sm:p-8 space-y-6">
      <div className="space-y-3">
        <SkeletonBlock className="h-4 w-56 opacity-65" />
        <SkeletonBlock className="h-9 w-4/5 rounded-lg" />
        <SkeletonBlock className="h-5 w-3/4 opacity-70" />
      </div>

      <div className="flex items-center justify-between gap-3 py-3 border-y border-white/[0.08]">
        <div className="flex items-center gap-3">
          <SkeletonCircle className="w-10 h-10" />
          <div className="space-y-1.5">
            <SkeletonBlock className="h-4 w-32" />
            <SkeletonBlock className="h-3 w-24 opacity-60" />
          </div>
        </div>
        <SkeletonBlock className="h-9 w-24 rounded-xl" />
      </div>

      <div className="space-y-3">
        <SkeletonBlock className="h-4 w-full" />
        <SkeletonBlock className="h-4 w-11/12" />
        <SkeletonBlock className="h-4 w-full" />
        <SkeletonBlock className="h-32 w-full rounded-xl" />
        <SkeletonBlock className="h-4 w-5/6" />
        <SkeletonBlock className="h-4 w-4/5" />
      </div>
    </SkeletonSurface>
  </div>
);

export default ArticlesPageSkeleton;
