import {
  SkeletonBlock,
  SkeletonCircle,
  SkeletonSurface,
} from "./SkeletonBase";

export const JoinRequestsSkeleton = ({ count = 4 }: { count?: number }) => (
  <div aria-hidden="true" className="space-y-4">
    <SkeletonBlock className="h-6 w-52" />

    <div className="space-y-3">
      {Array.from({ length: count }).map((_, i) => (
        <SkeletonSurface
          key={i}
          className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
        >
          <div className="flex items-start gap-3 flex-1 min-w-0">
            <SkeletonCircle className="w-10 h-10" />
            <div className="flex-1 min-w-0 space-y-2">
              <div className="flex items-center gap-2.5 flex-wrap">
                <SkeletonBlock className="h-4 w-32" />
                <SkeletonBlock className="h-3.5 w-16 opacity-65" />
              </div>
              <SkeletonBlock className="h-3.5 w-48 max-w-full opacity-70" />
              <SkeletonBlock className="h-3 w-40 opacity-55" />
            </div>
          </div>

          <div className="flex sm:flex-col gap-2 shrink-0">
            <SkeletonBlock className="h-9 w-28 rounded-lg" />
            <SkeletonBlock className="h-9 w-28 rounded-lg opacity-70" />
          </div>
        </SkeletonSurface>
      ))}
    </div>
  </div>
);

export default JoinRequestsSkeleton;