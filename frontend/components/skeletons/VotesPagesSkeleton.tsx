import React from "react";

const VotesPagesSkeleton = () => {
  return (
    <div className="w-full h-full flex flex-col gap-6 p-6 animate-pulse">
      {/* 1. Заголовок и статистика */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          {/* Иконка кубика */}
          <div className="h-10 w-10 rounded-xl bg-neutral-800" />
          <div className="h-8 w-56 rounded-md bg-neutral-800" />{" "}
          {/* Голосование за проекты */}
          <div className="h-6 w-20 rounded-full bg-neutral-800" />{" "}
          {/* Бейдж Активно */}
        </div>

        {/* Статистика справа */}
        <div className="flex gap-2">
          {["готовы", "заявок", "в процессе"].map((_, i) => (
            <div
              key={i}
              className="h-8 w-24 rounded-lg bg-neutral-900 border border-neutral-800 flex items-center gap-2 px-3"
            >
              <div className="h-2 w-2 rounded-full bg-neutral-700" />
              <div className="h-3 w-12 rounded bg-neutral-800" />
            </div>
          ))}
        </div>
      </div>

      {/* 2. Описание */}
      <div className="space-y-3 max-w-4xl">
        <div className="h-4 w-11/12 rounded bg-neutral-800 opacity-70" />
        <div className="h-4 w-3/5 rounded bg-neutral-800 opacity-70" />
      </div>

      {/* 3. Желтое информационное окно */}
      <div className="max-w-4xl w-full bg-neutral-900/50 border border-neutral-800 rounded-xl p-5 space-y-3">
        <div className="flex items-center gap-2">
          <div className="h-5 w-5 rounded-full bg-neutral-800" />{" "}
          {/* Иконка лампочки */}
          <div className="h-4 w-32 rounded bg-neutral-800" />{" "}
          {/* Голос = обязательства */}
        </div>
        <div className="space-y-2">
          <div className="h-3 w-full rounded bg-neutral-800 opacity-60" />
          <div className="h-3 w-full rounded bg-neutral-800 opacity-60" />
          <div className="h-3 w-2/3 rounded bg-neutral-800 opacity-60" />
        </div>
      </div>

      {/* 4. Кнопка и текст */}
      <div className="flex items-center gap-4">
        <div className="h-11 w-52 rounded-lg bg-neutral-800" />{" "}
        {/* Предложить проект */}
        <div className="h-3 w-48 rounded bg-neutral-800 opacity-50" />{" "}
        {/* создайте заявку... */}
      </div>

      {/* 5. Поиск и фильтры */}
      <div className="flex flex-col lg:flex-row gap-4">
        <div className="flex-1 h-12 rounded-xl bg-neutral-900 border border-neutral-800 flex items-center gap-3 px-4">
          <div className="h-4 w-4 rounded-full bg-neutral-700" />{" "}
          {/* Иконка лупы */}
          <div className="h-4 w-64 rounded bg-neutral-800" />
        </div>
        <div className="flex gap-3">
          <div className="h-12 w-40 rounded-xl bg-neutral-900 border border-neutral-800" />
          <div className="h-12 w-40 rounded-xl bg-neutral-900 border border-neutral-800" />
        </div>
      </div>

      {/* 6. Заголовок списка */}
      <div className="flex items-center gap-2 mt-2">
        <div className="h-5 w-24 rounded bg-neutral-800" /> {/* Найдено */}
        <div className="h-5 w-12 rounded bg-neutral-800 opacity-50" /> {/* 3 */}
        <div className="h-5 w-16 rounded bg-neutral-800" /> {/* заявок */}
      </div>

      {/* 7. Карточка заявки (Имитируем одну, можно несколько) */}
      <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-6 space-y-5">
        {/* Верхняя часть: Аватар, Инфо, Кнопка */}
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
          <div className="flex items-start gap-4">
            {/* Аватар */}
            <div className="h-14 w-14 rounded-full bg-neutral-800 shrink-0" />

            <div className="space-y-2">
              {/* Название и бейдж */}
              <div className="flex items-center gap-2">
                <div className="h-5 w-56 rounded bg-neutral-800" />{" "}
                {/* Telegram Бот... */}
                <div className="h-5 w-14 rounded-full bg-neutral-800 opacity-50" />{" "}
                {/* Открытая */}
              </div>

              {/* Метаданные (Автор, дата, голоса) */}
              <div className="flex flex-wrap items-center gap-4">
                <div className="flex items-center gap-1.5">
                  <div className="h-3 w-3 rounded-full bg-neutral-800" />
                  <div className="h-3 w-20 rounded bg-neutral-800" />
                </div>
                <div className="flex items-center gap-1.5">
                  <div className="h-3 w-3 rounded-full bg-neutral-800" />
                  <div className="h-3 w-16 rounded bg-neutral-800" />
                </div>
                <div className="flex items-center gap-1.5">
                  <div className="h-3 w-3 rounded-full bg-neutral-800" />
                  <div className="h-3 w-8 rounded bg-neutral-800" />
                </div>
              </div>

              {/* Теги */}
              <div className="flex gap-2 pt-2">
                {[...Array(4)].map((_, i) => (
                  <div key={i} className="h-6 w-14 rounded-md bg-neutral-800" />
                ))}
              </div>
            </div>
          </div>

          {/* Кнопка принять проект */}
          <div className="h-10 w-32 rounded-lg bg-neutral-800 self-start" />
        </div>

        {/* Описание (Текст) */}
        <div className="space-y-2">
          <div className="h-3.5 w-full rounded bg-neutral-800 opacity-70" />
          <div className="h-3.5 w-full rounded bg-neutral-800 opacity-70" />
          <div className="h-3.5 w-4/5 rounded bg-neutral-800 opacity-70" />
        </div>

        {/* Ссылка Читать далее */}
        <div className="h-4 w-24 rounded bg-neutral-800 opacity-50" />

        {/* Разделитель и участники */}
        <div className="border-t border-neutral-800 pt-4 space-y-3">
          {/* Заголовок участников */}
          <div className="flex items-center gap-2">
            <div className="h-4 w-4 rounded-full bg-neutral-800" />{" "}
            {/* Иконка людей */}
            <div className="h-3 w-24 rounded bg-neutral-800" />
          </div>

          {/* Аватарки участников */}
          <div className="flex gap-2">
            {[...Array(6)].map((_, i) => (
              <div
                key={i}
                className="h-9 w-9 rounded-full bg-neutral-800 border-2 border-neutral-900"
              />
            ))}
            <div className="h-9 w-9 rounded-full bg-neutral-800 border-2 border-neutral-900 flex items-center justify-center">
              <div className="h-3 w-3 rounded bg-neutral-700" /> {/* +1 */}
            </div>
          </div>

          {/* Текст готовы участвовать */}
          <div className="h-3 w-24 rounded bg-neutral-800 opacity-50" />
        </div>
      </div>
    </div>
  );
};

export default VotesPagesSkeleton;
