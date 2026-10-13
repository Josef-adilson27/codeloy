function DashboardSkeleton() {
  return (
    <div className="w-full gap-5  p-6  space-y-10 animate-pulse">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4 max-md:hidden">
          <div className="h-13 w-13 rounded-md bg-neutral-800" /> {/* Иконка */}
          <div className="h-8 w-32 rounded-md bg-neutral-800" />{" "}
          {/* Название */}
        </div>
        <div className="max-md:w-full  h-10 w-40 rounded-md bg-neutral-800" />{" "}
        {/* Кнопка Новый проект */}
      </div>

      <div className="flex  gap-5 ">
        <div className=" max-md:hidden px-3 py-3  flex flex-col justify-between  rounded-xl bg-neutral-900 border border-neutral-800 ">
          <div className="h-13 w-13 rounded-md bg-neutral-800"></div>
          <div className="h-13 w-13 rounded-md bg-neutral-800"></div>
          <div className="h-13 w-13 rounded-md bg-neutral-800"></div>
          <div className="h-13 w-13 rounded-md bg-neutral-800"></div>
          <div className="h-13 w-13 rounded-md bg-neutral-800"></div>
          <div className="h-13 w-13 rounded-md bg-neutral-800"></div>
        </div>
        <div className="w-full space-y-6  ">
          {/* 1. Хедер (ТопБар) */}

          {/* 2. Карточка с названием проекта */}
          <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-6 space-y-4">
            <div className="flex justify-between items-start">
              <div className="space-y-3">
                {/* Название  */}
                <div className="h-10 w-40 rounded-lg bg-neutral-800" />
                {/* Описание */}
                <div className="h-4  rounded-md bg-neutral-800" />
                {/* Теги */}
                <div className="flex gap-2 ">
                  <div className="h-6 w-16 rounded-full bg-neutral-800" />
                  <div className="h-6 w-16 rounded-full bg-neutral-800" />
                </div>
              </div>
              {/* Кнопки справа */}
              <div className="flex gap-2 max-md:hidden">
                <div className="h-10 w-24 rounded-lg bg-neutral-800" />
                <div className="h-10 w-24 rounded-lg bg-neutral-800" />
                <div className="h-10 w-24 rounded-lg bg-neutral-800" />
              </div>
            </div>
          </div>

          {/* 3. 4 Карточки статистики (Grid) */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 max-lg:hidden">
            {[...Array(4)].map((_, i) => (
              <div
                key={i}
                className="bg-neutral-900 border border-neutral-800 rounded-xl p-5 space-y-3"
              >
                <div className="h-8 w-8 rounded-md bg-neutral-800" />{" "}
                {/* Иконка */}
                <div className="h-8 w-16 rounded-md bg-neutral-800" />{" "}
                {/* Цифра */}
                <div className="h-4 w-24 rounded-md bg-neutral-800" />{" "}
                {/* Текст */}
                <div className="h-3 w-20 rounded-md bg-neutral-800/50" />{" "}
                {/* Мелкий текст */}
              </div>
            ))}
          </div>

          {/* 4. Нижняя панель с прогрессом */}
          <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-6 space-y-6">
            <div className="flex items-center justify-between">
              <div className="h-6 w-40 rounded-md bg-neutral-800" />{" "}
              {/* Заголовок прогресса */}
            </div>

            {/* Полоса прогресса */}
            <div className="w-full h-4 rounded-full bg-neutral-800 overflow-hidden">
              <div className="h-full w-1/3 bg-neutral-700 rounded-full" />{" "}
              {/* Внутренняя полоса */}
            </div>

            {/* Нижняя статистика (Выполнено, Осталось и т.д.) */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-4 border-t border-neutral-800">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="flex flex-col items-center gap-2">
                  <div className="h-4 w-4 rounded-full bg-neutral-800" />
                  <div className="h-6 w-12 rounded-md bg-neutral-800" />
                  <div className="h-3 w-20 rounded-md bg-neutral-800" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default DashboardSkeleton;
