import { SkeletonBlock, SkeletonSurface } from "./SkeletonBase";

export const ProjectFormSkeleton = () => (
  <div
    aria-hidden="true"
    className="min-h-[calc(100vh-100px)] p-10 max-lg:p-5 max-md:p-2 w-full"
  >
    <div className="max-w-5xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <div className="space-y-2">
          <SkeletonBlock className="h-4 w-28 opacity-65" />
          <SkeletonBlock className="h-8 w-64 rounded-lg" />
        </div>
        <SkeletonBlock className="h-10 w-44 rounded-xl" />
      </div>

      {/* Form card */}
      <SkeletonSurface className="p-6 sm:p-8 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="space-y-2">
            <SkeletonBlock className="h-3.5 w-32 opacity-65" />
            <SkeletonBlock className="h-11 w-full rounded-xl" />
          </div>
          <div className="space-y-2">
            <SkeletonBlock className="h-3.5 w-28 opacity-65" />
            <SkeletonBlock className="h-11 w-full rounded-xl" />
          </div>
        </div>

        <div className="space-y-2">
          <SkeletonBlock className="h-3.5 w-36 opacity-65" />
          <SkeletonBlock className="h-32 w-full rounded-xl" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="space-y-2">
            <SkeletonBlock className="h-3.5 w-24 opacity-65" />
            <SkeletonBlock className="h-11 w-full rounded-xl" />
          </div>
          <div className="space-y-2">
            <SkeletonBlock className="h-3.5 w-24 opacity-65" />
            <SkeletonBlock className="h-11 w-full rounded-xl" />
          </div>
        </div>

        <div className="space-y-3 pt-2 border-t border-white/[0.06]">
          <SkeletonBlock className="h-5 w-48" />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <SkeletonBlock className="h-24 rounded-xl" />
            <SkeletonBlock className="h-24 rounded-xl" />
          </div>
        </div>

        <div className="flex justify-end gap-3 pt-2">
          <SkeletonBlock className="h-10 w-28 rounded-xl" />
          <SkeletonBlock className="h-10 w-44 rounded-xl" />
        </div>
      </SkeletonSurface>
    </div>
  </div>
);

export default ProjectFormSkeleton;
