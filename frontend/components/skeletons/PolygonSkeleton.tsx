import { SkeletonBlock, SkeletonSurface } from "./SkeletonBase";

const PolygonPagesSkeleton = () => {
  return (
    <div
      aria-hidden="true"
      className="w-full max-w-7xl mx-auto flex flex-col gap-10 p-6"
    >
      {/* Header */}
      <div className="space-y-2.5">
        <SkeletonBlock className="h-9 w-48 rounded-lg" />
        <SkeletonBlock className="h-4 w-96 max-w-full opacity-70" />
      </div>

      {/* Intro highlight */}
      <div className="space-y-5">
        <SkeletonBlock className="h-12 w-full md:w-2/3 rounded-xl" />
        <div className="space-y-2 max-w-3xl">
          <SkeletonBlock className="h-4 w-full opacity-75" />
          <SkeletonBlock className="h-4 w-10/12 opacity-60" />
        </div>
        <div className="flex items-center gap-3 pt-2">
          <SkeletonBlock className="h-4 w-36" />
          <SkeletonBlock className="h-4 w-24 opacity-60" />
        </div>
      </div>

      {/* Section title */}
      <div className="space-y-2">
        <SkeletonBlock className="h-8 w-64 rounded-lg" />
        <SkeletonBlock className="h-4 w-52 opacity-65" />
      </div>

      {/* Course cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[0, 1, 2].map((i) => (
          <SkeletonSurface key={i} className="p-6 flex flex-col gap-4 h-full">
            <SkeletonBlock className="h-6 w-3/4 rounded-lg" />
            <div className="space-y-2">
              <SkeletonBlock className="h-3.5 w-full opacity-75" />
              <SkeletonBlock className="h-3.5 w-5/6 opacity-65" />
            </div>
            <div className="space-y-2 pt-2 flex-1">
              <SkeletonBlock className="h-3 w-full opacity-55" />
              <SkeletonBlock className="h-3 w-full opacity-55" />
              <SkeletonBlock className="h-3 w-4/5 opacity-55" />
            </div>
            <div className="flex items-center gap-5 pt-2 border-t border-white/[0.06]">
              <SkeletonBlock className="h-3.5 w-16" />
              <SkeletonBlock className="h-3.5 w-16" />
            </div>
            <SkeletonBlock className="h-4 w-28" />
          </SkeletonSurface>
        ))}
      </div>
    </div>
  );
};

export default PolygonPagesSkeleton;