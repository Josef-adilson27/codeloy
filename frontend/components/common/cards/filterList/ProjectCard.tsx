"use client";

import {
  SkeletonBlock,
  SkeletonCircle,
  SkeletonSurface,
} from "@/components/skeletons";

const UsersRatingPageGrid = ({ count = 6 }: { count?: number }) => {
  return (
    <div aria-hidden="true" className="w-full space-y-5">
      {/* Filter Toolbar Skeleton */}
      <SkeletonSurface className="p-4 space-y-3">
        <div className="flex flex-col sm:flex-row gap-3">
          <SkeletonBlock className="h-10 flex-1 rounded-xl" />
          <SkeletonBlock className="h-10 w-full sm:w-44 rounded-xl" />
        </div>
        <div className="flex flex-wrap gap-2">
          {Array.from({ length: 6 }).map((_, idx) => (
            <SkeletonBlock
              key={idx}
              className="h-8 w-24 rounded-lg opacity-70"
            />
          ))}
        </div>
      </SkeletonSurface>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {Array.from({ length: count }).map((_, i) => (
          <SkeletonSurface
            key={i}
            className="w-full p-4 flex items-center justify-between gap-4"
          >
            <div className="flex items-center gap-3.5 min-w-0 flex-1">
              <SkeletonBlock className="h-5 w-7 opacity-60 shrink-0" />
              <SkeletonCircle className="h-12 w-12 sm:h-14 sm:w-14" />

              <div className="flex flex-col gap-2 min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <SkeletonBlock className="h-4 w-32" />
                  <SkeletonBlock className="h-3.5 w-20 opacity-65" />
                </div>

                <SkeletonBlock className="h-3.5 w-44 opacity-70" />
                <SkeletonBlock className="h-3 w-36 opacity-55" />
              </div>
            </div>

            <SkeletonBlock className="h-7 w-7 rounded-lg shrink-0" />
          </SkeletonSurface>
        ))}
      </div>

      {/* Pagination & summary */}
      <div className="flex flex-col items-center gap-2 pt-2">
        <div className="flex items-center gap-2">
          <SkeletonBlock className="h-8 w-8 rounded-lg" />
          <SkeletonBlock className="h-8 w-8 rounded-lg" />
          <SkeletonBlock className="h-8 w-8 rounded-lg" />
          <SkeletonBlock className="h-8 w-8 rounded-lg" />
        </div>
        <SkeletonBlock className="h-3.5 w-40 opacity-50" />
      </div>
    </div>
  );
};

export default UsersRatingPageGrid;
