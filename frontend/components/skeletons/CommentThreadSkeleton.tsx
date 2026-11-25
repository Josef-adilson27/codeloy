import { SkeletonBlock, SkeletonCircle } from "./SkeletonBase";

export const CommentThreadSkeleton = ({ count = 3 }: { count?: number }) => (
  <div aria-hidden="true" className="space-y-4 py-1">
    {Array.from({ length: count }).map((_, i) => (
      <div key={i} className="flex gap-2.5">
        <SkeletonCircle className="h-8 w-8" />
        <div className="flex-1 space-y-2">
          <div className="flex items-center gap-2">
            <SkeletonBlock className="h-3 w-24" />
            <SkeletonBlock className="h-2.5 w-14 opacity-55" />
          </div>
          <SkeletonBlock
            className={`h-9 rounded-2xl ${i === 1 ? "w-3/5" : "w-4/5"}`}
          />
        </div>
      </div>
    ))}
  </div>
);

export default CommentThreadSkeleton;
