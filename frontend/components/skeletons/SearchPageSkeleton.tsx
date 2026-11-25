import {
  SkeletonBlock,
  SkeletonCircle,
  SkeletonSurface,
} from "./SkeletonBase";

const ProjectPageSketeton = () => {
  return (
    <div
      aria-hidden="true"
      className="w-full max-w-7xl mx-auto flex flex-col gap-6 p-4 sm:p-6"
    >
      {/* Back button */}
      <SkeletonBlock className="h-8 w-28 rounded-lg" />

      {/* Title and status */}
      <div className="flex flex-wrap items-center gap-3">
        <SkeletonBlock className="h-9 w-64 rounded-lg" />
        <SkeletonBlock className="h-5 w-20 opacity-70" />
      </div>

      {/* Metrics grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[0, 1, 2, 3].map((i) => (
          <SkeletonSurface key={i} className="p-5 space-y-3">
            <div className="flex items-center gap-2">
              <SkeletonBlock className="h-4 w-4" />
              <SkeletonBlock className="h-3.5 w-24 opacity-70" />
            </div>
            <SkeletonBlock className="h-7 w-24 rounded-md" />
            <SkeletonBlock className="h-1.5 w-full rounded-full opacity-50" />
          </SkeletonSurface>
        ))}
      </div>

      {/* Tech stack */}
      <div className="flex flex-wrap gap-2">
        {[0, 1, 2, 3].map((i) => (
          <SkeletonBlock key={i} className="h-7 w-20 rounded-md" />
        ))}
      </div>

      {/* About project */}
      <SkeletonSurface className="p-6 sm:p-8 space-y-4">
        <SkeletonBlock className="h-5 w-32 rounded-md" />
        <div className="space-y-2.5 pt-1">
          <SkeletonBlock className="h-3.5 w-full opacity-75" />
          <SkeletonBlock className="h-3.5 w-full opacity-75" />
          <SkeletonBlock className="h-3.5 w-11/12 opacity-70" />
          <SkeletonBlock className="h-3.5 w-4/5 opacity-60" />
        </div>
        <SkeletonBlock className="h-4 w-28 opacity-55" />
      </SkeletonSurface>

      {/* Open roles */}
      <div className="space-y-3">
        <SkeletonBlock className="h-5 w-48" />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {[0, 1, 2].map((i) => (
            <SkeletonSurface key={i} className="p-4 space-y-3">
              <SkeletonBlock className="h-5 w-36" />
              <SkeletonBlock className="h-3.5 w-full opacity-70" />
              <div className="flex gap-1.5">
                <SkeletonBlock className="h-5 w-14" />
                <SkeletonBlock className="h-5 w-16" />
              </div>
              <SkeletonBlock className="h-8 w-full rounded-lg" />
            </SkeletonSurface>
          ))}
        </div>
      </div>

      {/* Team avatars */}
      <div className="space-y-4 pt-2">
        <SkeletonBlock className="h-6 w-44 rounded-md" />
        <div className="flex gap-5 overflow-hidden pt-1">
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <div
              key={i}
              className="flex flex-col items-center gap-2 min-w-[84px]"
            >
              <SkeletonCircle className="h-16 w-16" />
              <SkeletonBlock className="h-3 w-16" />
              <SkeletonBlock className="h-3 w-10 opacity-65" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProjectPageSketeton;
