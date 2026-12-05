import {
  SkeletonBlock,
  SkeletonCircle,
  SkeletonSurface,
  SkeletonText,
} from "./SkeletonBase";

const PolygonPagesSkeleton = () => {
  return (
    <div
      aria-hidden="true"
      className="w-full h-full flex flex-col gap-12 p-6 md:p-10"
    >
      {/* 1. Шапка (Тренировки) */}
      <div className="space-y-3">
        <SkeletonBlock className="h-10 w-48" radius="lg" />
        <SkeletonBlock
          tone="muted"
          className="h-4 w-96 max-w-full"
          radius="md"
        />
      </div>

      {/* 2. Первый большой блок (Экзамены) */}
      <div className="space-y-6 mt-4">
        <SkeletonBlock className="h-16 w-full md:w-3/4" radius="xl" />

        <SkeletonText lines={2} lastLineWidth="w-11/12" lineClassName="h-4" />

        <div className="flex items-center gap-2 pt-4">
          <SkeletonCircle className="h-5 w-5" />
          <SkeletonBlock className="h-4 w-40" />
          <SkeletonBlock tone="subtle" className="h-4 w-24" />
        </div>

        <div className="space-y-3 pt-6">
          <SkeletonBlock className="h-12 w-72" radius="lg" />
          <SkeletonBlock tone="muted" className="h-4 w-56" />
        </div>
      </div>

      {/* 3. Сетка карточек */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
        {[0, 1, 2].map((i) => (
          <SkeletonSurface
            key={i}
            className="p-6 flex flex-col h-full space-y-4"
          >
            <SkeletonBlock className="h-7 w-3/4" radius="lg" />

            <SkeletonText
              lines={2}
              lastLineWidth="w-5/6"
              lineClassName="h-3.5"
            />

            <SkeletonText
              lines={3}
              lastLineWidth="w-4/5"
              lineClassName="h-3"
              tone="subtle"
              className="pt-2 flex-1"
            />

            <div className="flex items-center gap-6 pt-2">
              <div className="flex items-center gap-1.5">
                <SkeletonCircle className="h-3 w-3" />
                <SkeletonBlock className="h-3 w-8" />
              </div>
              <div className="flex items-center gap-1.5">
                <SkeletonCircle className="h-3 w-3" />
                <SkeletonBlock className="h-3 w-10" />
              </div>
            </div>

            <SkeletonBlock className="h-4 w-24 mt-auto" />
          </SkeletonSurface>
        ))}
      </div>
    </div>
  );
};

export default PolygonPagesSkeleton;