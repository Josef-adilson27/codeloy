 function EmployerProfilePreview() {
  return (
    <section className="">
      <div className="container mx-auto ">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-flex items-center rounded-full border border-sky-500/30 bg-sky-500/10 px-3 py-1 text-sm mb-6">
              Пример профиля
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Что вы увидите <span className="text-sky-500">в профиле кандидата</span>
            </h2>
            <ul className="space-y-3 mb-8">
              {[
                "Ссылки на GitHub с историей коммитов и PR",
                "Список завершенных проектов с конкретным вкладом",
                "Отзывы от тимлидов и менторов",
                "Метрики активности и качества кода",
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-2 text-sm text-foreground">
                  <div className="w-5 h-5 rounded-full bg-sky-500/20 flex items-center justify-center">
                    <svg className="w-3 h-3 text-sky-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  {item}
                </li>
              ))}
            </ul>
            <button className="px-6 py-3 bg-sky-500 text-white rounded-lg font-medium hover:bg-sky-600 transition">
              Попробовать бесплатно
            </button>
          </div>

          <div className="relative">
            <div className="bg-gradient-to-r from-sky-500/20 to-sky-500/5 rounded-2xl p-6 border border-sky-500/30">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-full bg-sky-500/20 flex items-center justify-center">
                  <span className="text-sky-500 font-bold">АД</span>
                </div>
                <div>
                  <p className="text-base font-medium text-foreground">Алексей Дмитриев</p>
                  <p className="text-xs text-sky-500">Junior React Developer</p>
                </div>
              </div>
              
              <div className="flex gap-2 mb-4">
                <span className="px-2 py-1 bg-sky-500/10 text-sky-500 text-xs rounded">React</span>
                <span className="px-2 py-1 bg-sky-500/10 text-sky-500 text-xs rounded">TypeScript</span>
                <span className="px-2 py-1 bg-sky-500/10 text-sky-500 text-xs rounded">Next.js</span>
              </div>

              <div className="border-t border-sky-500/20 pt-3 mb-3">
                <p className="text-xs text-muted-foreground mb-1">Завершенные проекты: 4</p>
                <p className="text-xs text-muted-foreground mb-1">Принятых PR: 23</p>
                <p className="text-xs text-muted-foreground">Рейтинг: ★★★★☆ (4.5)</p>
              </div>

              <div className="border-t border-sky-500/20 pt-3">
                <p className="text-xs italic text-muted-foreground">
                  Алексей быстро влился в команду, пишет чистый код и всегда доводит задачи до конца
                </p>
                <p className="text-xs text-sky-500 mt-1">— Анна, Team Lead</p>
              </div>

              <button className="w-full mt-4 px-4 py-2 bg-sky-500 text-white text-sm rounded-lg hover:bg-sky-600 transition">
                Пригласить на собеседование
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}


export default EmployerProfilePreview;
