import React from "react";

const UsersRatingPageGrid = () => {
  return (
    <div className="w-full h-full p-6 animate-pulse">
      {/* Заголовок (Найдено пользователей) */}
      <div className="flex items-center gap-2 mb-6">
        <div className="h-6 w-56 rounded-md bg-neutral-800" />
      </div>

      {/* Сетка карточек (2 колонки) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {[...Array(4)].map((_, i) => (
          <div
            key={i}
            className="w-full bg-neutral-900 border border-neutral-800 rounded-xl p-4 flex items-center justify-between gap-4"
          >
            {/* Левая часть: Аватар + Имя + Статистика */}
            <div className="flex items-center gap-4 min-w-0">
              {/* Аватар */}
              <div className="h-14 w-14 rounded-full bg-neutral-800 shrink-0" />

              <div className="flex flex-col gap-2.5 min-w-0">
                {/* Имя и Бейдж (Тимлид) */}
                <div className="flex items-center gap-2">
                  <div className="h-4 w-28 rounded-md bg-neutral-800" />{" "}
                  {/* Имя */}
                  <div className="h-5 w-16 rounded-full bg-neutral-800/50 border border-neutral-700 flex items-center justify-center gap-1 px-2">
                    <div className="h-3 w-3 rounded-full bg-neutral-700" />{" "}
                    {/* Иконка Тимлида */}
                    <div className="h-2 w-8 rounded bg-neutral-700" />{" "}
                    {/* Текст Тимлид */}
                  </div>
                </div>

                {/* Статистика (Звезда + Проекты) */}
                <div className="flex items-center gap-4">
                  {/* Звезда и 0 проектов */}
                  <div className="flex items-center gap-1.5">
                    <div className="h-3.5 w-3.5 rounded-sm bg-neutral-800" />{" "}
                    {/* Звезда */}
                    <div className="h-3 w-16 rounded bg-neutral-800 opacity-70" />
                  </div>
                  {/* Иконка людей и 0 проектов */}
                  <div className="flex items-center gap-1.5">
                    <div className="h-3.5 w-3.5 rounded-full bg-neutral-800" />{" "}
                    {/* Иконка людей */}
                    <div className="h-3 w-8 rounded bg-neutral-800 opacity-70" />
                  </div>
                </div>
              </div>
            </div>

            {/* Правая часть: Кнопка со стрелкой */}
            <div className="h-8 w-8 rounded-lg bg-neutral-800 shrink-0" />
          </div>
        ))}
      </div>
    </div>
  );
};

export default UsersRatingPageGrid;
