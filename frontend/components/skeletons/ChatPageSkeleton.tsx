export default function ChatPageSkeleton() {
  return (
    <div className="flex min-h-[calc(100vh-100px)]  w-full rounded-2xl bg-neutral-950 text-neutral-400 animate-pulse">
      
      {/* ЛЕВАЯ КОЛОНКА (Список чатов) */}
      <div className="w-1/3 min-w-[280px] border-r border-neutral-800 bg-neutral-900/50 flex flex-col">
        
        {/* Верхние табы (Чаты / Уведомления) */}
        <div className="flex gap-4 border-b border-neutral-800 p-4">
          <div className="h-6 w-16 rounded-md bg-neutral-800" /> {/* Чаты */}
          <div className="h-6 w-24 rounded-md bg-neutral-800 opacity-50" /> {/* Уведомления */}
        </div>

        {/* Список чатов */}
        <div className="flex-1 overflow-hidden p-2 space-y-2">
          {/* Генерируем 3 скелетона чатов */}
          {[...Array(3)].map((_, i) => (
            <div key={i} className="flex items-center gap-3 rounded-lg p-3 border border-neutral-800">
              
              {/* Аватар */}
              <div className="relative">
                <div className="h-10 w-10 rounded-full bg-neutral-800" />
                {/* Зеленая точка "Активен" */}
                <div className="absolute bottom-0 right-0 h-3 w-3 rounded-full bg-neutral-800 border-2 border-neutral-900" />
              </div>

              {/* Имя и сообщение */}
              <div className="flex-1 space-y-2">
                <div className="flex justify-between items-center">
                  <div className="h-4 w-20 rounded bg-neutral-800" /> {/* Имя */}
                  <div className="h-3 w-8 rounded bg-neutral-800 opacity-50" /> {/* Время (1/10) */}
                </div>
                <div className="h-3 w-32 rounded bg-neutral-800 opacity-70" /> {/* Сообщение */}
              </div>

            </div>
          ))}
        </div>
      </div>

      {/* ПРАВАЯ КОЛОНКА (Окно чата) */}
      <div className="flex-1 flex flex-col bg-neutral-950">
        
        {/* Хедер чата */}
        <div className="flex items-center justify-between p-4 border-b border-neutral-800">
          <div className="flex items-center gap-2">
            <div className="h-6 w-32 rounded-md bg-neutral-800" /> {/* Название проекта */}
            <div className="h-5 w-16 rounded-full bg-neutral-800 opacity-50" /> {/* Бейдж Active */}
          </div>
        </div>

        {/* Область сообщений (пустая) */}
        <div className="flex-1 flex items-center justify-center">
          {/* Центрированный текст "Сообщений пока нет" */}
          <div className="h-4 w-32 rounded bg-neutral-800 opacity-50" />
        </div>

        {/* Поле ввода сообщения (Фиксированное внизу) */}
        <div className="p-4 border-t border-neutral-800">
          <div className="flex gap-3">
            <div className="flex-1 h-12 rounded-xl bg-neutral-800/80 border border-neutral-700" /> {/* Инпут */}
            <div className="h-12 w-12 rounded-xl bg-neutral-800 border border-neutral-700" /> {/* Кнопка отправки */}
          </div>
        </div>

      </div>
    </div>
  );
}