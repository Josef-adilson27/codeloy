import {
  SkeletonBlock,
  SkeletonCircle,
  SkeletonSurface,
} from "./SkeletonBase";

const UsersRatingPageGrid = ({ count = 6 }: { count?: number }) => {
  return (
    <div aria-hidden="true" className="w-full space-y-5 p-2 sm:p-4">
      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {Array.from({ length: count }).map((_, i) => (
          <SkeletonSurface
            key={i}
            className="w-full p-4 flex items-center justify-between gap-4"
          >
            <div className="flex items-center gap-4 min-w-0 flex-1">
              <SkeletonCircle className="h-14 w-14" />

              <div className="flex flex-col gap-2.5 min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <SkeletonBlock className="h-4 w-32" />
                  <SkeletonBlock className="h-3.5 w-20 opacity-65" />
                </div>

                <div className="flex items-center gap-4">
                  <SkeletonBlock className="h-3.5 w-14 opacity-70" />
                  <SkeletonBlock className="h-3.5 w-20 opacity-70" />
                </div>
              </div>
            </div>

            <SkeletonBlock className="h-9 w-9 rounded-lg shrink-0" />
          </SkeletonSurface>
        ))}
      </div>

      {/* Pagination & summary */}
      <div className="flex flex-col items-center gap-2 pt-2">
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

export default UsersRatingPageGrid;
