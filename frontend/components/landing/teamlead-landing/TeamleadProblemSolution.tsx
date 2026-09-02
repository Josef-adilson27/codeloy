


function TeamleadProblemSolution() {
  return (
    <section className="relative overflow-hidden py-20">
      {/* Фоновый градиент */}
      <div className="absolute inset-0 bg-gradient-to-b" />

      <div className="container mx-auto px-4 relative">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Левая колонка - Проблема */}
          <div className="group">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-gradient-to-r from-rose-500/20 to-rose-500/5 rounded-full text-sm text-rose-400 backdrop-blur-sm border border-rose-500/20 mb-6">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-rose-500" />
              </span>
              Проблема
            </div>
            
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Боишься первого опыта{" "}
              <span className="bg-gradient-to-r from-rose-500 to-rose-400 bg-clip-text text-transparent">
                управления?
              </span>
            </h2>
            
            <p className="text-muted-foreground mb-6 leading-relaxed">
              Первый раз стать тимлидом в реальном проекте — это страшно.
              Ошибки стоят денег, времени команды и нервов.
            </p>
            
            <ul className="space-y-3 mb-8">
              {[
                "Нет места для тренировок",
                "Некому дать обратную связь",
                "Нечего показать на собеседовании",
              ].map((text, i) => (
                <li key={i} className="flex items-center gap-3 text-sm text-foreground">
                  <div className="w-5 h-5 rounded-full bg-rose-500/20 flex items-center justify-center flex-shrink-0">
                    <svg className="w-3 h-3 text-rose-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </div>
                  {text}
                </li>
              ))}
            </ul>
            
            <button className="group/btn px-6 py-3 bg-gradient-to-r from-sky-600 to-sky-500 rounded-lg text-white font-medium hover:from-sky-500 hover:to-sky-400 transition-all duration-300 hover:scale-105">
              Попробовать бесплатно
              <span className="inline-block ml-2 group-hover/btn:translate-x-1 transition-transform">→</span>
            </button>
          </div>

          {/* Правая колонка - Решение */}
          <div className="relative group">
            {/* Фоновое свечение */}
            <div className="absolute -inset-1 bg-gradient-to-r from-sky-500/20 to-sky-500/5 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            
            <div className="relative bg-gradient-to-br from-sky-500/10 via-accent/5 to-sky-500/5 border border-sky-500/20 rounded-2xl p-6 backdrop-blur-sm transition-all duration-300 hover:border-sky-500/40 hover:shadow-xl hover:shadow-sky-500/5">
              {/* Заголовок решения */}
              <div className="flex items-center gap-3 mb-4">
                <div className="relative">
                  <div className="absolute inset-0 rounded-full bg-sky-500/20 animate-ping" />
                  <div className="relative w-12 h-12 bg-gradient-to-br from-sky-500/20 to-sky-500/5 rounded-full flex items-center justify-center border border-sky-500/30">
                    <svg className="w-6 h-6 text-sky-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                </div>
                <div>
                  <h3 className="font-semibold text-foreground text-lg">А вот решение</h3>
                  <p className="text-sm text-muted-foreground">Платформа TeamUp Dev</p>
                </div>
              </div>

              {/* Теги */}
              <div className="flex flex-wrap gap-2 mb-4">
                {["Без риска", "Без денег", "Без увольнений"].map((tag, i) => (
                  <span key={i} className="px-2 py-1 bg-sky-500/10 text-sky-400 text-xs rounded-full border border-sky-500/20">
                    {tag}
                  </span>
                ))}
              </div>

              {/* Основной текст */}
              <div className="border-t border-sky-500/20 pt-4 mb-4">
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Твоя песочница для управления командой. Без риска, без денег, без увольнений.
                </p>
              </div>

              {/* Список преимуществ */}
              <div className="border-t border-sky-500/20 pt-4">
                <div className="space-y-2">
                  {[
                    "Обратная связь от сеньоров",
                    "Реальный кейс в портфолио",
                    "Сертификат о прохождении",
                  ].map((text, i) => (
                    <div key={i} className="flex items-center gap-2">
                      <div className="w-4 h-4 rounded-full bg-sky-500/20 flex items-center justify-center flex-shrink-0">
                        <svg className="w-2.5 h-2.5 text-sky-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                      <span className="text-sm text-foreground">{text}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Кнопка */}
              <button className="group/btn w-full mt-4 px-4 py-2.5 bg-gradient-to-r from-sky-600 to-sky-500 text-white text-sm rounded-lg font-medium hover:from-sky-500 hover:to-sky-400 transition-all duration-300">
                Начать обучение
                <span className="inline-block ml-2 group-hover/btn:translate-x-1 transition-transform">→</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default TeamleadProblemSolution;