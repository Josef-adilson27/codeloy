import {
  SkeletonBlock,
  SkeletonCircle,
  SkeletonSurface,
} from "./SkeletonBase";

const VotesPagesSkeleton = () => {
  return (
    <div
      aria-hidden="true"
      className="max-w-7xl mx-auto px-4 py-8 flex flex-col gap-6"
    >
      {/* Header + Stats strip */}
      <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
        <div className="flex-1 space-y-3">
          <div className="flex items-center gap-3 flex-wrap">
            <SkeletonBlock className="h-8 w-64 rounded-lg" />
            <SkeletonBlock className="h-5 w-20 opacity-65" />
          </div>
          <div className="space-y-2 max-w-2xl">
            <SkeletonBlock className="h-4 w-full opacity-75" />
            <SkeletonBlock className="h-4 w-3/4 opacity-65" />
          </div>
        </div>

        <SkeletonSurface className="px-4 py-3 flex items-center gap-4 rounded-xl shrink-0">
          {[0, 1, 2].map((i) => (
            <div key={i} className="flex items-center gap-2">
              <SkeletonBlock className="h-4 w-6" />
              <SkeletonBlock className="h-3 w-12 opacity-65" />
            </div>
          ))}
        </SkeletonSurface>
      </div>

      {/* CTA row */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
        <SkeletonBlock className="h-10 w-48 rounded-xl" />
        <SkeletonBlock className="h-3.5 w-56 opacity-55" />
      </div>

      {/* Filters panel */}
      <SkeletonSurface className="p-4 space-y-3">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3">
          <SkeletonBlock className="lg:col-span-5 h-10 rounded-xl" />
          <SkeletonBlock className="lg:col-span-3 h-10 rounded-xl" />
          <SkeletonBlock className="lg:col-span-4 h-10 rounded-xl" />
        </div>
        <div className="flex flex-wrap gap-2">
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <SkeletonBlock key={i} className="h-7 w-16 rounded-md" />
          ))}
        </div>
      </SkeletonSurface>

      {/* Vote cards */}
      <div className="space-y-4">
        {[0, 1, 2].map((cardIdx) => (
          <SkeletonSurface key={cardIdx} className="p-5 sm:p-6 space-y-5">
            <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
              <div className="flex items-start gap-4 flex-1 min-w-0">
                <SkeletonCircle className="h-12 w-12" />
                <div className="space-y-2.5 flex-1 min-w-0">
                  <div className="flex items-center gap-2.5 flex-wrap">
                    <SkeletonBlock className="h-5 w-52 max-w-full" />
                    <SkeletonBlock className="h-4 w-16 opacity-65" />
                  </div>
                  <div className="flex flex-wrap gap-3">
                    <SkeletonBlock className="h-3.5 w-24 opacity-65" />
                    <SkeletonBlock className="h-3.5 w-20 opacity-65" />
                    <SkeletonBlock className="h-3.5 w-16 opacity-65" />
                  </div>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {[0, 1, 2, 3].map((t) => (
                      <SkeletonBlock key={t} className="h-6 w-16 rounded-md" />
                    ))}
                  </div>
                </div>
              </div>

              <SkeletonBlock className="h-10 w-32 rounded-xl shrink-0" />
            </div>

            <div className="space-y-2">
              <SkeletonBlock className="h-3.5 w-full opacity-75" />
              <SkeletonBlock className="h-3.5 w-5/6 opacity-65" />
            </div>

            <div className="border-t border-white/[0.06] pt-4 flex items-center justify-between gap-4 flex-wrap">
              <div className="flex items-center -space-x-1.5">
                {[0, 1, 2, 3, 4].map((a) => (
                  <SkeletonCircle
                    key={a}
                    className="h-8 w-8 ring-2 ring-[var(--card-primary)]"
                  />
                ))}
              </div>
              <SkeletonBlock className="h-3.5 w-32 opacity-60" />
            </div>
          </SkeletonSurface>
        ))}
      </div>
    </div>
  );
};

export default VotesPagesSkeleton;
