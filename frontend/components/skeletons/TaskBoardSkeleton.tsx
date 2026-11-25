import { SkeletonBlock, SkeletonCircle } from "./SkeletonBase";

export const TaskBoardSkeleton = ({ count = 6 }: { count?: number }) => (
  <div
    aria-hidden="true"
    className="grid grid-cols-[1fr_1fr_1fr] max-[1440px]:grid-cols-[1fr_1fr] max-[1024px]:grid-cols-[1fr] gap-4 p-5 max-sm:p-2 max-sm:gap-2 w-full"
  >
    {Array.from({ length: count }).map((_, i) => (
      <div
        key={i}
        className="rounded-xl border border-white/[0.08] bg-white/[0.02] p-4 space-y-3"
      >
        <div className="flex items-center justify-between gap-2">
          <SkeletonBlock className="h-4 w-16 opacity-65" />
          <SkeletonBlock className="h-5 w-20 rounded-md" />
        </div>

        <SkeletonBlock className="h-5 w-4/5" />
        <div className="space-y-1.5">
          <SkeletonBlock className="h-3.5 w-full opacity-70" />
          <SkeletonBlock className="h-3.5 w-3/4 opacity-55" />
        </div>

        <div className="flex items-center justify-between gap-2 pt-2 border-t border-white/[0.06]">
          <div className="flex items-center gap-2">
            <SkeletonCircle className="h-6 w-6" />
            <SkeletonBlock className="h-3.5 w-20 opacity-75" />
          </div>
          <SkeletonBlock className="h-7 w-20 rounded-lg" />
        </div>
      </div>
    ))}
  </div>
);

export const TaskHistorySkeleton = ({ count = 5 }: { count?: number }) => (
  <div aria-hidden="true" className="flex flex-col gap-2 py-2">
    {Array.from({ length: count }).map((_, i) => (
      <div
        key={i}
        className="flex items-start justify-between gap-3 px-3 py-2.5 rounded-lg"
      >
        <div className="flex items-start gap-3 flex-1 min-w-0">
          <SkeletonCircle className="h-7 w-7" />
          <div className="flex-1 space-y-2">
            <div className="flex items-center gap-2 flex-wrap">
              <SkeletonBlock className="h-3.5 w-24" />
              <SkeletonBlock className="h-4 w-16 opacity-70" />
              <SkeletonBlock className="h-3.5 w-20 opacity-60" />
            </div>
            <SkeletonBlock className="h-3 w-44 opacity-65" />
          </div>
        </div>
        <SkeletonBlock className="h-3 w-14 opacity-50 shrink-0" />
      </div>
    ))}
  </div>
);

export const EditTaskModalSkeleton = ({
  onClose,
}: {
  onClose?: () => void;
}) => (
  <div
    aria-hidden="true"
    className="fixed inset-0 z-50 flex items-center justify-center p-4"
  >
    <div
      className="absolute inset-0 bg-black/60 backdrop-blur-sm"
      onClick={onClose}
    />
    <div className="relative w-full max-w-3xl rounded-2xl bg-[var(--card-modal)] border border-white/10 shadow-2xl overflow-hidden">
      <div className="flex items-center justify-between px-6 py-4 border-b border-white/[0.08]">
        <SkeletonBlock className="h-5 w-48" />
        <SkeletonBlock className="h-8 w-8 rounded-lg" />
      </div>
      <div className="p-6 grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div className="space-y-2">
            <SkeletonBlock className="h-3.5 w-28 opacity-65" />
            <SkeletonBlock className="h-10 w-full rounded-xl" />
          </div>
          <div className="space-y-2">
            <SkeletonBlock className="h-3.5 w-24 opacity-65" />
            <SkeletonBlock className="h-40 w-full rounded-xl" />
          </div>
        </div>
        <div className="space-y-4">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="space-y-2">
              <SkeletonBlock className="h-3.5 w-24 opacity-65" />
              <SkeletonBlock className="h-10 w-full rounded-xl" />
            </div>
          ))}
        </div>
      </div>
      <div className="flex justify-end gap-3 px-6 py-4 border-t border-white/[0.08]">
        <SkeletonBlock className="h-10 w-24 rounded-xl" />
        <SkeletonBlock className="h-10 w-36 rounded-xl" />
      </div>
    </div>
  </div>
);