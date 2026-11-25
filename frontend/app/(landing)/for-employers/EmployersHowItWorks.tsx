const steps = [
  { number: "1", title: "Создайте аккаунт компании", description: "Зарегистрируйтесь как работодатель и расскажите о вашей компании" },
  { number: "2", title: "Ищите кандидатов", description: "Фильтруйте по стеку, роли, опыту и просматривайте профили с историей проектов" },
  { number: "3", title: "Приглашайте на собеседование", description: "Нажмите одну кнопку — и свяжитесь с лучшими кандидатами напрямую" },
];

function EmployersHowItWorks() {
  return (
    <section className="py-20 relative overflow-hidden">
      {/* Фоновый градиент */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-sky-500/5 to-transparent" />

      <div className="container mx-auto relative">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground">
            Как найти{" "}
            <span className="bg-gradient-to-r from-sky-500 to-sky-400 bg-clip-text text-transparent">
              идеального кандидата
            </span>{" "}
            за 3 шага
          </h2>
          <p className="mt-4 text-muted-foreground">
            Простой и понятный процесс для работодателей
          </p>
        </div>

        <div className="relative">
          {/* Горизонтальная линия-связь (десктоп) */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-sky-500/10 via-sky-500/30 to-sky-500/10 -translate-y-1/2 rounded-full" />

          <div className="grid md:grid-cols-3 gap-6">
            {steps.map((step, index) => (
              <div key={index} className="relative">
                {/* Карточка шага — фиксированная высота */}
                <div className="group relative h-[280px] bg-gradient-to-br from-sky-500/5 to-sky-500/0 border border-sky-500/20 rounded-xl p-6 text-center backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-sky-500/10 hover:border-sky-500/40">
                  
                  {/* Эффект свечения при ховере */}
                  <div className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-gradient-to-r from-sky-500/5 via-transparent to-sky-500/5" />

                  {/* Номер шага (фоновый) */}
                  <div className="absolute top-2 right-3 text-4xl font-bold text-sky-500/50 group-hover:text-sky-500/10 transition">
                    {step.number}
                  </div>

                  {/* Круг с номером */}
                  <div className="flex justify-center mb-4 relative">
                    <div className="relative">
                      {/* Пульсирующий круг (активный эффект) */}
                      <div className="absolute inset-0 rounded-full bg-sky-500/20 animate-ping group-hover:animate-none" />
                      <div className="relative w-16 h-16 bg-gradient-to-br from-sky-500/20 to-sky-500/5 rounded-full flex items-center justify-center border border-sky-500/30 group-hover:scale-110 transition-transform duration-300 group-hover:border-sky-500/60">
                        <span className="text-2xl font-bold text-sky-500">
                          {step.number}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Номер шага (видимый текстовый) */}
                  <div className="text-sm font-mono text-sky-500/60 mb-2 tracking-wider">
                    STEP {step.number}
                  </div>

                  {/* Заголовок */}
                  <h3 className="text-lg font-semibold text-foreground mb-3 group-hover:text-sky-400 transition-colors">
                    {step.title}
                  </h3>

                  {/* Описание */}
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
export default EmployersHowItWorks;
