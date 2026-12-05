import {
  SKELETON_CONFIG,
  SkeletonBlock,
  SkeletonCircle,
  SkeletonSurface,
} from "./SkeletonBase";

export const RatingsFiltersSkeleton = () => (
  <SkeletonSurface className="p-4 sm:p-5 space-y-4">
    <div className="flex flex-col sm:flex-row gap-3">
      <SkeletonBlock className="h-10 flex-1" radius="xl" />
      <SkeletonBlock className="h-10 w-full sm:w-48 shrink-0" radius="xl" />
    </div>

    <div
      className={`flex flex-wrap items-center gap-2 pt-3 border-t ${SKELETON_CONFIG.divider}`}
    >
      <SkeletonBlock tone="muted" className="h-3.5 w-14 mr-1" />
      {[0, 1, 2, 3, 4].map((pill) => (
        <SkeletonBlock
          key={pill}
          tone="muted"
          className="h-7 w-20"
          radius="lg"
        />
      ))}
    </div>
  </SkeletonSurface>
);

interface UsersRatingPageGridProps {
  count?: number;
  showFilters?: boolean;
}

const UsersRatingPageSkeleton = ({
  count = 6,
  showFilters = false,
}: UsersRatingPageGridProps) => {
  return (
    <div aria-hidden="true" className="w-full space-y-5">
      {showFilters && <RatingsFiltersSkeleton />}

      {showFilters && (
        <div className="flex items-center justify-between gap-3 px-1">
          <SkeletonBlock className="h-4 w-28 opacity-70" />
        </div>
      )}

      {/* Grid карточек пользователей */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {Array.from({ length: count }).map((_, i) => (
          <SkeletonSurface
            key={i}
            className="w-full p-4 flex items-center gap-3.5 sm:gap-4"
          >
            <SkeletonBlock className="w-8 sm:w-9 h-5 rounded shrink-0 opacity-75" />

            <SkeletonCircle className="w-12 h-12 sm:w-14 sm:h-14" />

            <div className="flex-1 min-w-0 space-y-2">
              <div className="flex items-center gap-2">
                <SkeletonBlock className="h-4 w-32" />
                <SkeletonBlock className="h-4 w-20 rounded-md opacity-70" />
                <SkeletonBlock className="h-3.5 w-14 opacity-60" />
              </div>

              <SkeletonBlock className="h-3 w-40 opacity-65" />

              <div className="flex items-center gap-3">
                <SkeletonBlock className="h-3.5 w-12 opacity-75" />
                <SkeletonBlock className="h-3.5 w-20 opacity-65" />
                <SkeletonBlock className="h-3.5 w-16 opacity-60" />
              </div>

              <SkeletonBlock className="h-3 w-48 opacity-50" />
            </div>

            <SkeletonBlock className="h-6 w-6 rounded-lg shrink-0 opacity-60" />
          </SkeletonSurface>
        ))}
      </div>

      {/* Pagination & summary */}
      <div className="flex flex-col items-center gap-2.5 pt-2">
        <div className="flex items-center gap-3">
          <SkeletonBlock className="h-8 w-8 rounded-lg" />
          <SkeletonBlock className="h-4 w-14 opacity-65" />
          <SkeletonBlock className="h-8 w-8 rounded-lg" />
        </div>
        <SkeletonBlock className="h-3.5 w-32 opacity-50" />
      </div>
    </div>
  );
};

export const RatingsPageSkeleton = () => (
  <div
    aria-hidden="true"
    className="w-full mx-auto px-3 sm:px-6 py-6 space-y-6"
  >
    {/* Заголовок и табы ролей */}
    <SkeletonSurface className="p-5 sm:p-6 space-y-5">
      <div className="space-y-2">
        <div className="flex items-center gap-2.5">
          <SkeletonBlock className="h-5 w-5 rounded shrink-0" />
          <SkeletonBlock className="h-7 w-64 rounded-lg" />
        </div>
        <SkeletonBlock className="h-4 w-full max-w-xl opacity-65" />
      </div>

      <div className="flex items-center gap-2 overflow-hidden pb-0.5">
        <SkeletonBlock className="h-10 flex-1 rounded-xl" />
        <SkeletonBlock className="h-10 flex-1 rounded-xl opacity-75" />
        <SkeletonBlock className="h-10 flex-1 rounded-xl opacity-75" />
      </div>
    </SkeletonSurface>

    <UsersRatingPageSkeleton count={6} showFilters />
  </div>
);

export default UsersRatingPageSkeleton;

