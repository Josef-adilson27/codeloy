export default function SearchSkeleton() {
  return (
    <div className="w-full h-full flex flex-col gap-6 p-6 animate-pulse">
      
      {/* 1. Заголовок страницы (Поиск) */}
      <div className="space-y-3">
        <div className="h-8 w-40 rounded-lg bg-neutral-800" />
        <div className="h-4 w-72 rounded-md bg-neutral-800" />
      </div>

      {/* 2. Основная сетка: Сайдбар + Контент */}
      <div className="flex gap-6">
        
        {/* ЛЕВАЯ КОЛОНКА (Сайдбар с фильтрами) */}
        <div className="w-72 shrink-0 hidden lg:flex flex-col gap-6">
          {/* Табы (Пользователи/Проекты) */}
          <div className="flex gap-4 border-b border-neutral-800 pb-2">
            <div className="h-8 w-32 rounded-lg bg-neutral-800" />
            <div className="h-8 w-32 rounded-lg bg-neutral-800 opacity-50" />
          </div>

          {/* Панель Фильтры */}
          <div className="space-y-5 border border-neutral-800 bg-neutral-900/50 rounded-xl p-5">
             {/* Заголовок фильтра */}
            <div className="h-6 w-32 rounded-md bg-neutral-800" />
            
            {/* Поле поиска */}
            <div className="h-10 w-full rounded-lg bg-neutral-800" />

            {/* Стек технологий (Чипы) */}
            <div className="flex flex-wrap gap-2">
              {[...Array(10)].map((_, i) => (
                <div key={i} className="h-6 w-16 rounded-md bg-neutral-800" />
              ))}
            </div>

            {/* Слайдер (Мин. рейтинг) */}
            <div className="space-y-3">
              <div className="flex justify-between">
                 <div className="h-4 w-20 bg-neutral-800 rounded" />
                 <div className="h-4 w-4 bg-neutral-800 rounded" />
              </div>
              <div className="h-1.5 w-full bg-neutral-800 rounded-full" />
              <div className="flex justify-between">
                 {[...Array(6)].map((_, i) => (
                   <div key={i} className="h-2 w-2 rounded-full bg-neutral-800" />
                 ))}
              </div>
            </div>

            {/* Роли */}
            <div className="flex flex-wrap gap-2">
              {[...Array(3)].map((_, i) => (
                <div key={i} className="h-6 w-20 rounded-md bg-neutral-800" />
              ))}
            </div>

            {/* Кнопки Найти/Сбросить */}
            <div className="flex gap-2 pt-2">
              <div className="h-10 w-1/2 rounded-lg bg-neutral-800" />
              <div className="h-10 w-1/2 rounded-lg bg-neutral-800 opacity-50" />
            </div>
          </div>
        </div>

        {/* ПРАВАЯ КОЛОНКА (Результаты) */}
        <div className="flex-1 space-y-6">
          
          {/* Заголовок результатов */}
          <div className="flex items-center gap-3">
            <div className="h-6 w-48 rounded-md bg-neutral-800" />
          </div>

          {/* Список карточек (например, 3 штуки) */}
          <div className="space-y-4">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="w-full border border-neutral-800 bg-neutral-900/50 rounded-xl p-4 flex items-center justify-between">
                
                {/* Левая часть карточки (Аватар, Имя, Роль) */}
                <div className="flex items-center gap-4">
                  {/* Аватар */}
                  <div className="h-12 w-12 rounded-full bg-neutral-800" />
                  <div className="space-y-2">
                    {/* Имя */}
                    <div className="h-4 w-32 rounded bg-neutral-800" />
                    {/* Роль (Тимлид/Разработчик) */}
                    <div className="h-4 w-20 rounded bg-neutral-800 opacity-50" />
                  </div>
                </div>

                {/* Центральная часть (Звезда, Проекты) */}
                <div className="hidden sm:flex items-center gap-6">
                  <div className="flex items-center gap-2">
                    <div className="h-4 w-4 rounded-full bg-neutral-800" /> {/* Звезда */}
                    <div className="h-3 w-10 bg-neutral-800 rounded" />
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="h-4 w-4 rounded-full bg-neutral-800" /> {/* Иконка проекта */}
                    <div className="h-3 w-10 bg-neutral-800 rounded" />
                  </div>
                  <div className="h-3 w-6 bg-neutral-800 rounded" /> {/* Число */}
                </div>

                {/* Правая часть (Стрелка) */}
                <div className="h-8 w-8 rounded-lg bg-neutral-800" />
              </div>
            ))}
          </div>

          {/* Пагинация */}
          <div className="flex justify-center items-center gap-2 pt-4">
            <div className="h-8 w-8 rounded-md bg-neutral-800" /> {/* Стрелка назад */}
            <div className="h-8 w-8 rounded-md bg-neutral-500" />  {/* Активная страница 1 */}
            <div className="h-8 w-8 rounded-md bg-neutral-800" /> {/* Страница 2 */}
            <div className="h-8 w-8 rounded-md bg-neutral-800" /> {/* Многоточие */}
            <div className="h-8 w-8 rounded-md bg-neutral-800" /> {/* Стрелка вперед */}
          </div>

        </div>
      </div>
    </div>
  );
}