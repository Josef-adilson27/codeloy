
type PropsType = {
    icon:React.ElementType ,
    title: string,
    description:string,
    step: string,
  }

  function HowItWorks({steps}:{steps:PropsType[]}) {
  return (
    <section
      id="how-it-works"
      className="relative overflow-hidden py-20"
    >
      {/* Фоновый градиент */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-sky-500/5 to-transparent" />

      <div className="container mx-auto px-4 relative">



        <div className="relative">
          {/* Горизонтальная линия-связь (десктоп) */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-sky-500/10 via-sky-500/30 to-sky-500/10 -translate-y-1/2 rounded-full" />

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((step, index) => (
              <div key={index} className="relative">
                {/* Карточка шага */}
                <div className="group relative bg-gradient-to-br from-sky-500/5 to-sky-500/0 border border-langing-border rounded-xl p-6 text-center backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-sky-500/10 hover:border-sky-500/40">
                  {/* Эффект свечения при ховере */}
                  <div className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-gradient-to-r from-sky-500/5 via-transparent to-sky-500/5" />

                  {/* Номер шага (фоновый) */}
                  <div className="absolute top-2 right-3 text-4xl font-bold text-landing-blue group-hover:text-sky-500/10 transition">
                    {step.step}
                  </div>

                  {/* Иконка */}
                  <div className="flex justify-center mb-4 relative">
                    <div className="relative">
                      {/* Пульсирующий круг (активный эффект) */}
                      <div className="absolute inset-0 rounded-full bg-sky-500/20 animate-ping group-hover:animate-none" />
                      <div className="relative w-16 h-16 bg-gradient-to-br from-sky-500/20 to-sky-500/5 rounded-full flex items-center justify-center border border-langing-border group-hover:scale-110 transition-transform duration-300 group-hover:border-sky-500/60">
                        <step.icon className="w-8 h-8 text-landing-blue" />
                      </div>
                    </div>
                  </div>

                  {/* Номер шага (видимый) */}
                  <div className="text-sm font-mono text-landing-blue mb-2 tracking-wider">
                    STEP {step.step}
                  </div>

                  {/* Заголовок */}
                  <h3 className="text-lg font-semibold text-landing-blue mb-2 group-hover:text-sky-400 transition-colors">
                    {step.title}
                  </h3>

                  {/* Описание */}
                  <p className="text-sm text-foreground-muted leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Альтернативная мобильная навигация (точки между карточками на мобилках) */}
        <div className="flex justify-center gap-2 mt-8 lg:hidden">
          {steps.map((_, index) => (
            <div key={index} className="w-2 h-2 rounded-full bg-sky-500/30" />
          ))}
        </div>
      </div>
    </section>
  );
}



export default HowItWorks;
