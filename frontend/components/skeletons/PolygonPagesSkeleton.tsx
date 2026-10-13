import React from "react";

const PolygonPagesSkeleton = () => {
  return (
    <div className="w-full h-full flex flex-col gap-12 p-6 md:p-10 animate-pulse">
      {/* 1. Шапка (Тренировки) */}
      <div className="space-y-3">
        <div className="h-10 w-48 rounded-lg bg-neutral-800" />{" "}
        {/* Тренировки */}
        <div className="h-4 w-96 max-w-full rounded-md bg-neutral-800 opacity-70" />{" "}
        {/* Подзаголовок */}
      </div>

      {/* 2. Первый большой блок (Экзамены) */}
      <div className="space-y-6 mt-4">
        {/* Заголовок */}
        <div className="h-16 w-full md:w-3/4 rounded-xl bg-neutral-800" />{" "}
        {/* Экзамены, а не плейлисты */}
        {/* Описание */}
        <div className="space-y-2">
          <div className="h-4 w-full rounded bg-neutral-800 opacity-70" />
          <div className="h-4 w-11/12 rounded bg-neutral-800 opacity-70" />
        </div>
        {/* Метка (Обязательное / Теория) */}
        <div className="flex items-center gap-2 pt-4">
          <div className="h-5 w-5 rounded-full bg-neutral-800" />{" "}
          {/* Иконка медали */}
          <div className="h-4 w-40 rounded bg-neutral-800" /> {/* Текст */}
          <div className="h-4 w-24 rounded bg-neutral-800 opacity-50" />{" "}
          {/* Рейтинг */}
        </div>
        {/* Второй заголовок (Золотой стандарт) */}
        <div className="space-y-3 pt-6">
          <div className="h-12 w-72 rounded-lg bg-neutral-800" />{" "}
          {/* Золотой стандарт */}
          <div className="h-4 w-56 rounded bg-neutral-800 opacity-70" />
        </div>
      </div>

      {/* 3. Сетка карточек (Grid) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
        {/* 3 Одинаковые карточки */}
        {[...Array(3)].map((_, i) => (
          <div
            key={i}
            className="bg-neutral-900 border border-neutral-800 rounded-xl p-6 flex flex-col h-full space-y-4"
          >
            {/* Заголовок курса */}
            <div className="h-7 w-3/4 rounded-lg bg-neutral-800" />

            {/* Подзаголовок */}
            <div className="space-y-2">
              <div className="h-3.5 w-full rounded bg-neutral-800 opacity-70" />
              <div className="h-3.5 w-5/6 rounded bg-neutral-800 opacity-70" />
            </div>

            {/* Основной текст */}
            <div className="space-y-2 pt-2 flex-1">
              <div className="h-3 w-full rounded bg-neutral-800 opacity-50" />
              <div className="h-3 w-full rounded bg-neutral-800 opacity-50" />
              <div className="h-3 w-4/5 rounded bg-neutral-800 opacity-50" />
            </div>

            {/* Метаданные (Темы, Слушатели) */}
            <div className="flex items-center gap-6 pt-2">
              <div className="flex items-center gap-1.5">
                <div className="h-3 w-3 rounded-full bg-neutral-800" />{" "}
                {/* Иконка */}
                <div className="h-3 w-8 rounded bg-neutral-800" /> {/* 4 тем */}
              </div>
              <div className="flex items-center gap-1.5">
                <div className="h-3 w-3 rounded-full bg-neutral-800" />{" "}
                {/* Иконка */}
                <div className="h-3 w-10 rounded bg-neutral-800" />{" "}
                {/* 1 280 */}
              </div>
            </div>

            {/* Ссылка Открыть курс */}
            <div className="h-4 w-24 rounded bg-neutral-800 mt-auto" />
          </div>
        ))}
      </div>
    </div>
  );
};

export default PolygonPagesSkeleton;
