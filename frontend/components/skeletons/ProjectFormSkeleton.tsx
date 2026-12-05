import {
  SKELETON_CONFIG,
  SkeletonBlock,
  SkeletonSection,
  SkeletonSurface,
} from "./SkeletonBase";

interface ProjectFormSkeletonProps {
  mode?: "create" | "edit";
  withContainerPadding?: boolean;
}

export const ProjectFormSkeleton = ({
  mode = "create",
  withContainerPadding = true,
}: ProjectFormSkeletonProps) => {
  const isCreateMode = mode === "create";

  return (
    <div
      aria-hidden="true"
      className={
        withContainerPadding
          ? "min-h-[calc(100vh-100px)] p-10 max-lg:p-5 max-md:p-2 w-full"
          : "w-full"
      }
    >
      <div className="w-full mx-auto space-y-6">
        {/* Навигация и заголовок */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-3">
            <SkeletonBlock tone="muted" className="h-4 w-32" />

            <div className="flex items-center gap-3">
              <SkeletonBlock className="w-10 h-10 shrink-0" radius="xl" />
              <div className="space-y-2">
                <SkeletonBlock className="h-7 sm:h-8 w-64 sm:w-72" radius="lg" />
                <SkeletonBlock tone="muted" className="h-4 w-72 sm:w-96" />
              </div>
            </div>
          </div>

          {isCreateMode && (
            <SkeletonSurface className="px-4 py-3 flex items-center gap-3 self-start sm:self-auto">
              <SkeletonBlock tone="muted" className="h-3.5 w-32" />
              <div className="flex gap-1">
                <SkeletonBlock className="w-5 h-1.5" radius="sm" />
                <SkeletonBlock tone="subtle" className="w-5 h-1.5" radius="sm" />
                <SkeletonBlock tone="subtle" className="w-5 h-1.5" radius="sm" />
              </div>
            </SkeletonSurface>
          )}
        </div>

        {/* Основная 12-колоночная сетка */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Левая колонка формы */}
          <div className="lg:col-span-8 space-y-6">
            {/* Секция: Основная информация */}
            <SkeletonSection titleWidth="w-44" asideWidth="w-28">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[0, 1, 2, 3].map((field) => (
                  <div key={field} className="space-y-2">
                    <SkeletonBlock tone="muted" className="h-3.5 w-36" />
                    <SkeletonBlock className="h-11 w-full" radius="lg" />
                  </div>
                ))}
              </div>

              {/* Стек технологий */}
              <div className="space-y-2.5">
                <SkeletonBlock tone="muted" className="h-3.5 w-52" />
                <SkeletonBlock className="h-11 w-full" radius="lg" />
                <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
                  <SkeletonBlock tone="subtle" className="h-4 w-24 mr-1" />
                  {[0, 1, 2, 3, 4, 5].map((chip) => (
                    <SkeletonBlock
                      key={chip}
                      tone="muted"
                      className="h-6 w-16"
                      radius="md"
                    />
                  ))}
                </div>
              </div>

              {/* Markdown-редактор */}
              <div className="space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <SkeletonBlock tone="muted" className="h-4 w-36" />
                  <div className="flex items-center gap-2">
                    <SkeletonBlock tone="muted" className="h-7 w-20" radius="lg" />
                    <SkeletonBlock tone="muted" className="h-7 w-44" radius="lg" />
                    <SkeletonBlock tone="muted" className="h-7 w-7" radius="lg" />
                  </div>
                </div>
                <SkeletonBlock className="h-[320px] w-full" radius="xl" />
                <div className="flex items-center justify-between gap-2">
                  <SkeletonBlock tone="subtle" className="h-3 w-64" />
                  <SkeletonBlock tone="subtle" className="h-3 w-14" />
                </div>
              </div>
            </SkeletonSection>

            {/* Секция: Требуемые разработчики */}
            <SkeletonSection titleWidth="w-48" asideWidth="w-16">
              <SkeletonSurface variant="nested" className="p-4 sm:p-5 space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <SkeletonBlock tone="muted" className="h-3.5 w-24" />
                    <SkeletonBlock className="h-10 w-full" radius="lg" />
                  </div>
                  <div className="space-y-2">
                    <SkeletonBlock tone="muted" className="h-3.5 w-36" />
                    <SkeletonBlock className="h-10 w-full" radius="lg" />
                  </div>
                </div>
                <SkeletonBlock className="h-10 w-52" radius="lg" />
              </SkeletonSurface>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {[0, 1].map((role) => (
                  <SkeletonSurface
                    key={role}
                    variant="subtle"
                    className="p-4 space-y-3"
                  >
                    <div className="flex items-center justify-between">
                      <SkeletonBlock className="h-4 w-36" />
                      <SkeletonBlock tone="muted" className="h-4 w-16" />
                    </div>
                    <div className="flex gap-1.5">
                      <SkeletonBlock tone="muted" className="h-5 w-14" />
                      <SkeletonBlock tone="muted" className="h-5 w-16" />
                      <SkeletonBlock tone="subtle" className="h-5 w-12" />
                    </div>
                  </SkeletonSurface>
                ))}
              </div>
            </SkeletonSection>
          </div>

          {/* Правая боковая панель готовности */}
          <aside className="lg:col-span-4 lg:sticky lg:top-6 space-y-4">
            <SkeletonSurface className="p-5 space-y-5">
              <div className="flex items-center justify-between">
                <SkeletonBlock className="h-4 w-36" />
                <SkeletonBlock tone="muted" className="h-4 w-10" />
              </div>

              <SkeletonBlock tone="muted" className="h-1.5 w-full" radius="sm" />

              <div className="space-y-2.5">
                {[0, 1, 2, 3, 4, 5].map((item) => (
                  <div key={item} className="flex items-center gap-2">
                    <SkeletonBlock
                      tone="muted"
                      className="h-4 w-4 shrink-0"
                      radius="full"
                    />
                    <SkeletonBlock tone="muted" className="h-3.5 w-44" />
                  </div>
                ))}
              </div>

              <div
                className={`pt-3 border-t ${SKELETON_CONFIG.divider} grid grid-cols-3 gap-2`}
              >
                {[0, 1, 2].map((stat) => (
                  <SkeletonSurface
                    key={stat}
                    variant="subtle"
                    className="p-2 flex flex-col items-center gap-1.5"
                  >
                    <SkeletonBlock className="h-5 w-8" />
                    <SkeletonBlock tone="subtle" className="h-3 w-14" />
                  </SkeletonSurface>
                ))}
              </div>

              <div className="flex flex-col gap-2.5 pt-1">
                <SkeletonBlock className="h-10 w-full" radius="xl" />
                <SkeletonBlock tone="muted" className="h-10 w-full" radius="xl" />
              </div>
            </SkeletonSurface>
          </aside>
        </div>
      </div>
    </div>
  );
};

export default ProjectFormSkeleton;
