function TeamleadHero() {
  return (
    <section className="relative overflow-hidden pt-[40px]">
      <div className="flex justify-center">
        <div className="max-w-3xl">
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-center">
            Стань <span className="text-sky-500">тимлидом</span>,{" "}
            <span className="bg-gradient-to-r from-sky-500 to-sky-400 bg-clip-text ">
              не рискуя реальным проектом
            </span>
          </h1>

          <p className="mt-6 text-lg text-muted-foreground text-center">
            Тренируй навыки управления командой в безопасной среде. Веди учебный
            проект, получай обратную связь от сеньоров и добавь реальный кейс в
            резюме.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
            <button>Создать первый проект</button>
            <button>Посмотреть пример</button>
          </div>

          <div className="mt-8 flex justify-center items-center gap-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-1">
              <svg
                className="w-4 h-4 text-sky-500"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M5 13l4 4L19 7"
                />
              </svg>
              <span>Без риска для карьеры</span>
            </div>
            <div className="flex items-center gap-1">
              <svg
                className="w-4 h-4 text-sky-500"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
              <span>2-4 часа в неделю</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
export default TeamleadHero;
