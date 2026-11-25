import { SkeletonBlock, SkeletonCircle } from "./SkeletonBase";

export const ChatSidebarSkeleton = ({ count = 5 }: { count?: number }) => (
  <div aria-hidden="true" className="p-2 space-y-1.5">
    {Array.from({ length: count }).map((_, i) => (
      <div
        key={i}
        className="flex items-center gap-3 rounded-xl p-2.5 border border-white/[0.05] bg-white/[0.02]"
      >
        <SkeletonCircle className="h-10 w-10" />
        <div className="flex-1 min-w-0 space-y-2">
          <div className="flex items-center justify-between gap-2">
            <SkeletonBlock className="h-3.5 w-28" />
            <SkeletonBlock className="h-2.5 w-9 opacity-60" />
          </div>
          <SkeletonBlock className="h-3 w-4/5 opacity-70" />
        </div>
      </div>
    ))}
  </div>
);

export const ChatMessagesSkeleton = () => (
  <div aria-hidden="true" className="flex-1 flex flex-col min-h-0">
    {/* Header */}
    <div className="flex items-center justify-between px-4 py-3 border-b border-[var(--border-card)]">
      <div className="flex items-center gap-3">
        <SkeletonCircle className="h-9 w-9" />
        <div className="space-y-1.5">
          <SkeletonBlock className="h-4 w-36" />
          <SkeletonBlock className="h-3 w-20 opacity-60" />
        </div>
      </div>
      <SkeletonBlock className="h-8 w-20 rounded-lg" />
    </div>

    {/* Messages stream */}
    <div className="flex-1 overflow-hidden px-4 py-5 space-y-5">
      <div className="flex justify-center">
        <SkeletonBlock className="h-4 w-24 opacity-60" />
      </div>

      {/* Incoming */}
      <div className="flex items-end gap-2.5 max-w-[78%]">
        <SkeletonCircle className="h-8 w-8" />
        <div className="space-y-1.5 flex-1">
          <SkeletonBlock className="h-3 w-20 opacity-60" />
          <SkeletonBlock className="h-12 w-64 max-w-full rounded-2xl rounded-bl-sm" />
        </div>
      </div>

      {/* Outgoing */}
      <div className="flex justify-end">
        <SkeletonBlock className="h-10 w-56 max-w-[75%] rounded-2xl rounded-br-sm" />
      </div>

      {/* Incoming 2 */}
      <div className="flex items-end gap-2.5 max-w-[80%]">
        <SkeletonCircle className="h-8 w-8" />
        <div className="space-y-1.5 flex-1">
          <SkeletonBlock className="h-3 w-24 opacity-60" />
          <SkeletonBlock className="h-16 w-72 max-w-full rounded-2xl rounded-bl-sm" />
        </div>
      </div>

      {/* Outgoing 2 */}
      <div className="flex justify-end">
        <SkeletonBlock className="h-11 w-44 max-w-[70%] rounded-2xl rounded-br-sm" />
      </div>
    </div>

    {/* Composer */}
    <div className="p-3.5 border-t border-[var(--border-card)]">
      <div className="flex items-center gap-2.5">
        <SkeletonBlock className="flex-1 h-11 rounded-xl" />
        <SkeletonBlock className="h-11 w-11 rounded-xl shrink-0" />
      </div>
    </div>
  </div>
);

export default function ChatPageSkeleton() {
  return (
    <div
      aria-hidden="true"
      className="flex h-full min-h-[calc(100vh-100px)] w-full rounded-2xl bg-[var(--card-primary)] border border-[var(--border-card)] overflow-hidden"
    >
      {/* Left sidebar */}
      <div className="hidden md:flex w-80 shrink-0 border-r border-[var(--border-card)] flex-col">
        <div className="grid grid-cols-2 gap-1.5 p-2 border-b border-[var(--border-card)]">
          <SkeletonBlock className="h-9 rounded-lg" />
          <SkeletonBlock className="h-9 rounded-lg opacity-60" />
        </div>
        <div className="flex-1 overflow-hidden">
          <ChatSidebarSkeleton count={6} />
        </div>
      </div>

      {/* Right chat panel */}
      <ChatMessagesSkeleton />
    </div>
  );
}