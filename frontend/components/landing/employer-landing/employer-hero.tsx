 function EmployerHero() {
  return (
    <section className="relative overflow-hidden pt-16 sm:pt-20 md:pt-[30px] pb-8 sm:pb-12 md:pb-0">
 
      <div className="container mx-auto   text-center">
        <div className="inline-flex items-center rounded-full border border-sky-500/30 bg-sky-500/10 px-3 sm:px-4 py-1 text-xs sm:text-sm mb-4 sm:mb-6">
          <span className="relative flex h-2 w-2 mr-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-sky-500 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-sky-500"></span>
          </span>
          HR-платформа нового поколения
        </div>

        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold tracking-tight max-w-4xl mx-auto px-2">
          Найдите сотрудников,{" "}
          <span className="bg-gradient-to-r from-sky-500 to-sky-400 bg-clip-text text-transparent whitespace-normal">
            которые уже доказали
          </span>{" "}
          свои навыки
        </h1>

        <p className="mt-4 sm:mt-6 text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto px-2">
          Забудьте про бесконечные собеседования и тестовые задания. 
          На LadderDev вы видите реальный код кандидата, его командную работу и отзывы.
        </p>

        <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center px-4 sm:px-0">
          <button className="px-4 sm:px-6 py-2.5 sm:py-3 bg-sky-500 text-white rounded-lg font-medium hover:bg-sky-600 transition active:scale-95 md:active:scale-100 text-sm sm:text-base">
            Начать поиск кандидатов
          </button>
          <button className="px-4 sm:px-6 py-2.5 sm:py-3 border border-border rounded-lg font-medium text-foreground hover:bg-sky-500/10 transition active:scale-95 md:active:scale-100 text-sm sm:text-base">
            Смотреть видео-тур
          </button>
        </div>

        <div className="mt-10 sm:mt-12 flex flex-col sm:flex-row justify-center gap-4 sm:gap-6 md:gap-8 text-xs sm:text-sm text-muted-foreground px-4">
          <div className="flex items-center justify-center gap-2">
            <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-sky-500" />
            <span>500+ активных кандидатов</span>
          </div>
          <div className="flex items-center justify-center gap-2">
            <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-sky-500" />
            <span>50+ завершенных проектов</span>
          </div>
          <div className="flex items-center justify-center gap-2">
            <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-sky-500" />
            <span>92% наймов без техсобеседования</span>
          </div>
        </div>
      </div>
    </section>
  );
}


export default EmployerHero;
