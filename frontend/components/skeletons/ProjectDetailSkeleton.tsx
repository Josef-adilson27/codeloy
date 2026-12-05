import { SKELETON_CONFIG, SkeletonBlock, SkeletonCircle, SkeletonSection, SkeletonSurface, SkeletonText } from "./SkeletonBase";

export const ProjectDetailSkeleton  = () => (
  <div
    aria-hidden="true"
    className="w-full mx-auto px-3 sm:px-4 py-6 space-y-5"
  >
    {/* Кнопка перехода на страницу проекта */}
    <div className="flex items-center justify-between gap-3">
      <SkeletonBlock className="h-9 w-40" radius="lg" />
    </div>

    {/* Hero-блок проекта */}
    <SkeletonSurface className="p-5 sm:p-6 space-y-4">
      <div className="flex flex-wrap items-center gap-2">
        <SkeletonBlock className="h-6 w-24" radius="md" />
        <SkeletonBlock tone="muted" className="h-6 w-28" radius="md" />
      </div>

      <div className="space-y-2.5">
        <div className="flex flex-wrap items-center gap-2">
          <SkeletonBlock tone="muted" className="h-3.5 w-24" />
          <SkeletonBlock tone="subtle" className="h-3.5 w-28" />
          <SkeletonBlock tone="subtle" className="h-3.5 w-32" />
        </div>

        <SkeletonBlock className="h-8 w-2/3 max-w-md" radius="lg" />

        <SkeletonText
          lines={3}
          lastLineWidth="w-3/4"
          lineClassName="h-4"
          className="pt-1 max-w-3xl"
        />
      </div>

      {/* Стек технологий */}
      <div className="flex flex-wrap items-center gap-1.5 pt-1">
        <SkeletonBlock className="h-7 w-16" radius="md" />
        <SkeletonBlock className="h-7 w-20" radius="md" />
        <SkeletonBlock className="h-7 w-14" radius="md" />
        <SkeletonBlock tone="muted" className="h-7 w-24" radius="md" />
        <SkeletonBlock tone="muted" className="h-7 w-16" radius="md" />
      </div>

      {/* Внешние ссылки */}
      <div
        className={`flex flex-wrap items-center gap-2.5 pt-3 border-t ${SKELETON_CONFIG.divider}`}
      >
        <SkeletonBlock className="h-9 w-44" radius="lg" />
        <SkeletonBlock tone="muted" className="h-9 w-36" radius="lg" />
      </div>
    </SkeletonSurface>

    {/* Метрики участия / управления */}
    <SkeletonSection titleWidth="w-44">
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
        {[0, 1, 2, 3, 4, 5].map((item) => (
          <SkeletonSurface
            key={item}
            variant="nested"
            className="px-3.5 py-3 space-y-2"
          >
            <div className="flex items-center justify-between gap-2">
              <SkeletonBlock tone="muted" className="h-3.5 w-20" />
              <SkeletonBlock tone="subtle" className="h-4 w-4" radius="sm" />
            </div>
            <SkeletonBlock className="h-6 w-16" />
          </SkeletonSurface>
        ))}
      </div>
    </SkeletonSection>

    {/* Оценки / хронология */}
    <SkeletonSection titleWidth="w-40" asideWidth="w-28">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4">
        {[0, 1, 2, 3, 4, 5].map((bar) => (
          <div key={bar} className="space-y-2">
            <div className="flex items-center justify-between gap-2">
              <SkeletonBlock tone="muted" className="h-3.5 w-32" />
              <SkeletonBlock tone="muted" className="h-3.5 w-12" />
            </div>
            <SkeletonBlock tone="muted" className="h-1.5 w-full" radius="full" />
          </div>
        ))}
      </div>
    </SkeletonSection>

    {/* Отзывы */}
    <SkeletonSection titleWidth="w-36" asideWidth="w-16">
      <div className="space-y-3">
        {[0, 1].map((review) => (
          <SkeletonSurface
            key={review}
            variant="nested"
            className="p-3.5 flex items-start gap-3"
          >
            <SkeletonCircle className="w-9 h-9" />
            <div className="flex-1 min-w-0 space-y-2">
              <div className="flex items-center justify-between gap-2">
                <div className="space-y-1.5">
                  <SkeletonBlock className="h-4 w-32" />
                  <SkeletonBlock tone="subtle" className="h-3 w-20" />
                </div>
                <SkeletonBlock tone="muted" className="h-4 w-24" />
              </div>
              <SkeletonText lines={2} lastLineWidth="w-4/5" />
            </div>
          </SkeletonSurface>
        ))}
      </div>
    </SkeletonSection>
  </div>
);