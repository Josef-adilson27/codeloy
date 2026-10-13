export default function UserAccountPageSkeleton() {
   return (
    <div className="w-full h-full flex flex-col gap-6 p-6 animate-pulse">
      
      {/* Основная сетка */}
      <div className="flex flex-col lg:flex-row gap-6">
        
        {/* ЛЕВАЯ КОЛОНКА (Профиль) */}
        <div className="w-full lg:w-1/3 xl:w-1/4 shrink-0">
          <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-6 flex flex-col items-center gap-4">
            
            {/* Рейтинг */}
            <div className="h-6 w-24 rounded-full bg-neutral-800 border border-neutral-700 flex items-center justify-center gap-1">
               <div className="h-3 w-3 rounded-full bg-neutral-700" />
               <div className="h-3 w-4 bg-neutral-700 rounded-sm" />
            </div>

            {/* Аватар */}
            <div className="h-32 w-32 rounded-full bg-neutral-800 mt-2" />

            {/* Имя */}
            <div className="h-5 w-32 rounded-md bg-neutral-800" />

            {/* Кнопка Пригласить */}
            <div className="w-full h-10 rounded-lg bg-neutral-800 mt-2" />
          </div>
        </div>

        {/* ПРАВАЯ КОЛОНКА (Данные) */}
        <div className="flex-1">
          <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-8 space-y-6">
            
            {/* Сетка данных 2x3 */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-6">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="space-y-2 border-b border-neutral-800 pb-4">
                  {/* Заголовок (Роль, Локация...) */}
                  <div className="h-3 w-24 rounded bg-neutral-800 opacity-60" />
                  {/* Значение (Разработчик, Не указан...) */}
                  <div className="h-4 w-32 rounded bg-neutral-800" />
                </div>
              ))}
            </div>

          </div>
        </div>
      </div>

      {/* БЛОК "О СЕБЕ" */}
      <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-8 space-y-4">
        
        {/* Заголовок */}
        <div className="h-6 w-24 rounded-md bg-neutral-800" />

        {/* Абзацы текста */}
        <div className="space-y-3">
          <div className="h-3 w-full rounded bg-neutral-800 opacity-70" />
          <div className="h-3 w-full rounded bg-neutral-800 opacity-70" />
          <div className="h-3 w-11/12 rounded bg-neutral-800 opacity-70" />
          <div className="h-3 w-4/5 rounded bg-neutral-800 opacity-70" />
        </div>

        {/* Ссылка "Читать полностью" */}
        <div className="h-4 w-28 rounded bg-neutral-800 opacity-50 mt-2" />
      </div>

    </div>
  );
}