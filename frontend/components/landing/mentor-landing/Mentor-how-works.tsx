import React from "react";
const steps = [
  {
    step: "01",
    title: "Выбери проект",
    desc: "Найди проект по интересующему стеку и уровню сложности",
    icon: "🔍",
  },
  {
    step: "02",
    title: "Наблюдай",
    desc: "Смотри за процессом: код, PR, обсуждения в команде",
    icon: "👁️",
  },
  {
    step: "03",
    title: "Делись советом",
    desc: "Оставь комментарий в чате или напиши архитектурный совет",
    icon: "💡",
  },
  {
    step: "04",
    title: "Находи таланты",
    desc: "Пригласи лучших разработчиков к себе в команду",
    icon: "🤝",
  },
];

const MentorHowWorks = () => {
  return (
    <section className="py-20">
      <div className="text-center max-w-2xl mx-auto mb-12">
        <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground">
          Как ты{" "}
          <span className="bg-gradient-to-r from-sky-500 to-sky-400 bg-clip-text text-transparent">
            помогаешь
          </span>
        </h2>
        <p className="mt-4 text-muted-foreground">
          Минимум усилий — максимум пользы
        </p>
      </div>

      <div className="grid md:grid-cols-4 gap-6">
        {steps.map((item) => (
          <div
            key={item.step}
            className="group bg-gradient-to-br from-sky-500/5 to-sky-500/0 border border-sky-500/20 rounded-xl p-6 text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-sky-500/10 hover:border-sky-500/40"
          >
            <div className="text-3xl mb-3">{item.icon}</div>
            <div className="text-sm text-sky-500 mb-2 font-mono">
              {item.step}
            </div>
            <h3 className="font-semibold text-foreground mb-2 group-hover:text-sky-400 transition-colors">
              {item.title}
            </h3>
            <p className="text-sm text-muted-foreground">{item.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default MentorHowWorks;
