import { SkeletonBlock, SkeletonSurface } from "./SkeletonBase";

export const ProjectRequirementsSkeleton = () => (
  <div aria-hidden="true" className="space-y-4">
    <div className="flex items-center justify-between gap-3 flex-wrap">
      <div className="space-y-1.5">
        <SkeletonBlock className="h-5 w-52" />
        <SkeletonBlock className="h-3.5 w-36 opacity-60" />
      </div>
      <SkeletonBlock className="h-8 w-44 rounded-lg" />
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
      {[0, 1, 2].map((i) => (
        <SkeletonSurface key={i} className="p-4 space-y-3 rounded-xl">
          <div className="flex items-center justify-between">
            <SkeletonBlock className="h-5 w-32" />
            <SkeletonBlock className="h-4 w-16 opacity-65" />
          </div>
          <SkeletonBlock className="h-3.5 w-full opacity-70" />
          <div className="flex gap-1.5">
            <SkeletonBlock className="h-5 w-14" />
            <SkeletonBlock className="h-5 w-16" />
          </div>
        </SkeletonSurface>
      ))}
    </div>
  </div>
);

export default ProjectRequirementsSkeleton;
