const plans = [
  {
    name: "Базовый",
    price: "0 ₽",
    period: "",
    description: "Попробуйте платформу",
    features: ["Просмотр 5 профилей", "Без контактов", "Базовая аналитика"],
    isPopular: false,
    buttonText: "Начать",
  },
  {
    name: "Профессиональный",
    price: "15 000 ₽",
    period: "В месяц",
    description: "Для активного найма",
    features: [
      "Неограниченный просмотр",
      "Прямые контакты кандидатов",
      "Расширенная аналитика",
      "Приоритетная поддержка",
    ],
    isPopular: true,
    buttonText: "Выбрать тариф",
  },
  {
    name: "Корпоративный",
    price: "Индивидуально",
    period: "",
    description: "Для крупных компаний",
    features: ["API доступ", "Выделенный менеджер", "Кастомные метрики"],
    isPopular: false,
    buttonText: "Связаться с нами",
  },
];

function EmployersPricing() {
  // Общие стили для карточек
  const cardStyles =
    "flex flex-col bg-gradient-to-br from-sky-500/5 to-sky-500/0 border border-sky-500/20 rounded-xl p-6 relative text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-sky-500/10 hover:border-sky-500/40";

  // Общие стили для кнопок
  const buttonStyles =
    "w-full px-4 py-2.5 rounded-lg text-sm font-medium transition-all duration-300 bg-gradient-to-r from-sky-600 to-sky-500 text-white hover:from-sky-500 hover:to-sky-400 active:scale-95";

  return (
    <section id="pricing" className="py-20">
      <div className="container mx-auto ">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground">
            Простые{" "}
            <span className="bg-gradient-to-r from-sky-500 to-sky-400 bg-clip-text text-transparent">
              тарифы
            </span>{" "}
            для бизнеса
          </h2>
          <p className="mt-4 text-muted-foreground">
            Выберите план, который подходит вашей компании
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`${cardStyles} ${
                plan.isPopular ? "border-sky-500/40 shadow-lg shadow-sky-500/10 relative" : ""
              }`}
            >
              {plan.isPopular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-gradient-to-r from-sky-600 to-sky-500 text-white text-xs rounded-full whitespace-nowrap font-medium">
                  Популярный
                </div>
              )}
              
              <div className="flex-1">
                <h3 className="text-xl font-semibold text-foreground mb-2">
                  {plan.name}
                </h3>
                
                <div className={`text-3xl font-bold text-foreground ${
                  plan.price === "Индивидуально" ? "text-2xl" : ""
                } ${plan.period ? "mb-1" : "mt-7 mb-4"}`}>
                  {plan.price}
                </div>
                
                {plan.period && (
                  <p className="text-sm text-muted-foreground mb-6">
                    {plan.period}
                  </p>
                )}
                
                {!plan.period && plan.price !== "Индивидуально" && <div className="h-6" />}
                
                <p className="text-sm text-muted-foreground mb-6">
                  {plan.description}
                </p>
                
                <ul className="space-y-2.5 mb-8">
                  {plan.features.map((feature, i) => (
                    <li
                      key={i}
                      className="text-sm text-foreground flex items-center justify-center gap-2"
                    >
                      <div className="w-1.5 h-1.5 rounded-full bg-sky-500 flex-shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
              
              <button className={buttonStyles}>
                {plan.buttonText}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default EmployersPricing;
