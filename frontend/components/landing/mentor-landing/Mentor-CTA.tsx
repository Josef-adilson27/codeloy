

 function MentorCTA() {
  return (
    <section className="py-20 md:py-32 ">
        <div className="text-center">
          <p className="mb-6">Присоединяйтесь</p>

          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4">
            Готов{" "}
            <span className="bg-gradient-to-r from-sky-500 to-sky-400 bg-clip-text text-transparent">
              делиться опытом?
            </span>
          </h2>

          <p className="text-muted-foreground max-w-2xl mx-auto mb-8 text-lg">
            Стань ментором уже сегодня. Находи таланты, получай статус и помогай
            расти новому поколению разработчиков.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button  className="px-8 py-3">
              Стать ментором
            </button>
            <button  className="px-8 py-3">
              Посмотреть проекты
            </button>
          </div>
        </div>
    </section>
  );
}

export default MentorCTA;