import React from "react";

const ProjectPageSketeton = () => {
  return (
    <div>
      <div className="w-full flex flex-col gap-6 p-6 animate-pulse">
        {/* 1. Заголовок и статус */}
        <div className="flex items-center gap-3">
          <div className="h-10 w-32 rounded-lg bg-neutral-800" />{" "}
          {/* Название fghgh */}
          <div className="h-6 w-16 rounded-full bg-neutral-800" />{" "}
          {/* Бейдж Active */}
        </div>

        {/* 2. Верхняя сетка метрик */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[...Array(4)].map((_, i) => (
            <div
              key={i}
              className="bg-neutral-900 border border-neutral-800 rounded-xl p-5 space-y-3"
            >
              {/* Иконка + Заголовок метрики */}
              <div className="flex items-center gap-2">
                <div className="h-4 w-4 rounded bg-neutral-700" />
                <div className="h-3 w-24 rounded bg-neutral-800" />
              </div>
              {/* Значение метрики */}
              <div className="h-7 w-24 rounded-md bg-neutral-800" />
              {/* Тонкая полоска-подчеркивание внизу */}
              <div className="h-1 w-full rounded-full bg-neutral-800/50 mt-2" />
            </div>
          ))}
        </div>

        {/* 3. Теги (Аааа, Fgh) */}
        <div className="flex gap-2">
          <div className="h-8 w-16 rounded-lg border border-neutral-800 bg-neutral-900 flex items-center justify-center gap-1">
            <div className="h-3 w-3 rounded-full bg-neutral-700" />
            <div className="h-3 w-8 rounded bg-neutral-800" />
          </div>
          <div className="h-8 w-16 rounded-lg border border-neutral-800 bg-neutral-900 flex items-center justify-center gap-1">
            <div className="h-3 w-3 rounded-full bg-neutral-700" />
            <div className="h-3 w-8 rounded bg-neutral-800" />
          </div>
        </div>

        {/* 4. Блок "О проекте" */}
        <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-8 space-y-4">
          <div className="h-5 w-28 rounded-md bg-neutral-800" />{" "}
          {/* Заголовок "О проекте" */}
          {/* Строки текста с разной шириной */}
          <div className="space-y-3 pt-2">
            <div className="h-3 w-full rounded bg-neutral-800 opacity-70" />
            <div className="h-3 w-full rounded bg-neutral-800 opacity-70" />
            <div className="h-3 w-11/12 rounded bg-neutral-800 opacity-70" />
            <div className="h-3 w-full rounded bg-neutral-800 opacity-70" />
            <div className="h-3 w-4/5 rounded bg-neutral-800 opacity-70" />
          </div>
          {/* Ссылка "Читать полностью" */}
          <div className="h-4 w-28 rounded bg-neutral-800 opacity-50 mt-2" />
        </div>

        {/* 5. Команда проекта */}
        <div className="space-y-4">
          {/* Заголовок "Команда проекта" */}
          <div className="h-6 w-48 rounded-md bg-neutral-800" />
          {/* Подзаголовок "Разработчики (8)" */}
          <div className="h-4 w-32 rounded bg-neutral-800 opacity-50" />

          {/* Горизонтальный список аватарок */}
          <div className="flex gap-6 overflow-hidden pt-4">
            {[...Array(8)].map((_, i) => (
              <div
                key={i}
                className="flex flex-col items-center gap-2 min-w-[90px]"
              >
                {/* Аватар */}
                <div className="h-20 w-20 rounded-full bg-neutral-800" />
                {/* Имя */}
                <div className="h-3 w-16 rounded bg-neutral-800" />
                {/* Рейтинг */}
                <div className="flex items-center gap-1">
                  <div className="h-3 w-3 rounded-full bg-neutral-700" />{" "}
                  {/* Звезда */}
                  <div className="h-3 w-6 rounded bg-neutral-800" />{" "}
                  {/* Число */}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectPageSketeton;
