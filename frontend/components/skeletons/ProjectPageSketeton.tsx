import {
  SkeletonBlock,
  SkeletonCircle,
  SkeletonSurface,
  SkeletonText,
} from "./SkeletonBase";

const ProjectPageSketeton = () => {
  return (
    <div aria-hidden="true" className="w-full flex flex-col gap-6 p-6">
      {/* 1. Заголовок и статус */}
      <div className="flex items-center gap-3">
        <SkeletonBlock className="h-10 w-32" radius="lg" />
        <SkeletonBlock className="h-6 w-16" radius="full" />
      </div>

      {/* 2. Верхняя сетка метрик */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[0, 1, 2, 3].map((i) => (
          <SkeletonSurface key={i} className="p-5 space-y-3">
            <div className="flex items-center gap-2">
              <SkeletonBlock className="h-4 w-4" radius="sm" />
              <SkeletonBlock tone="muted" className="h-3 w-24" />
            </div>
            <SkeletonBlock className="h-7 w-24" radius="md" />
            <SkeletonBlock tone="subtle" className="h-1 w-full" radius="full" />
          </SkeletonSurface>
        ))}
      </div>

      {/* 3. Теги */}
      <div className="flex gap-2">
        {[0, 1].map((i) => (
          <SkeletonSurface
            key={i}
            variant="nested"
            className="h-8 w-16 px-2.5 flex items-center justify-center gap-1.5"
          >
            <SkeletonCircle className="h-3 w-3" />
            <SkeletonBlock className="h-3 w-8" />
          </SkeletonSurface>
        ))}
      </div>

      {/* 4. Блок "О проекте" */}
      <SkeletonSurface className="p-8 space-y-4">
        <SkeletonBlock className="h-5 w-28" radius="md" />
        <SkeletonText
          lines={5}
          lastLineWidth="w-4/5"
          lineClassName="h-3"
          gapClassName="space-y-3 pt-2"
        />
        <SkeletonBlock tone="subtle" className="h-4 w-28 mt-2" />
      </SkeletonSurface>

      {/* 5. Команда проекта */}
      <div className="space-y-4">
        <SkeletonBlock className="h-6 w-48" radius="md" />
        <SkeletonBlock tone="subtle" className="h-4 w-32" />

        <div className="flex gap-6 overflow-hidden pt-4">
          {Array.from({ length: 8 }).map((_, i) => (
            <div
              key={i}
              className="flex flex-col items-center gap-2 min-w-[90px]"
            >
              <SkeletonCircle className="h-20 w-20" />
              <SkeletonBlock className="h-3 w-16" />
              <div className="flex items-center gap-1">
                <SkeletonCircle className="h-3 w-3" />
                <SkeletonBlock className="h-3 w-6" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProjectPageSketeton;