"use client"
import { useState } from "react";

const faqs = [
  {
    q: "Сколько времени нужно тратить?",
    a: "Столько, сколько хотите. Можно заходить раз в неделю на 15 минут и давать один совет. Нет минимальной нормы.",
  },
  {
    q: "Это оплачивается?",
    a: "Сейчас участие бесплатное. Вы получаете статус, признание и доступ к талантам. В будущем планируем платные консультации.",
  },
  {
    q: "Какой нужен уровень?",
    a: "Senior+ или архитектор. 5+ лет коммерческого опыта в своей сфере.",
  },
  {
    q: "Нужно ли проверять код?",
    a: "Нет, это задача тимлида. Вы даете архитектурные советы и делитесь опытом.",
  },
  {
    q: "Как я найду таланты?",
    a: "Вы видите активность разработчиков: кто делает задачи, как пишет код, как реагирует на замечания.",
  },
];

const ChevronDown = ({ className }: { className?: string }) => (
  <svg
    className={className}
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M19 9l-7 7-7-7"
    />
  </svg>
);

 function MentorFAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="py-20">
      <div className="max-w-3xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground">
            Часто задаваемые{" "}
            <span className="bg-gradient-to-r from-sky-500 to-sky-400 bg-clip-text text-transparent">
              вопросы
            </span>
          </h2>
        </div>

        <div className="space-y-4">
          {faqs.map((item, i) => (
            <div
              key={i}
              className="border border-sky-500/20 rounded-lg transition-all duration-300 hover:border-sky-500/40 hover:shadow-lg hover:shadow-sky-500/10"
            >
              <button
                className="w-full p-4 flex justify-between items-center text-left"
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
              >
                <h3 className="font-semibold text-foreground group-hover:text-sky-400 transition-colors">
                  {item.q}
                </h3>
                <ChevronDown
                  className={`w-5 h-5 text-muted-foreground transition-transform duration-300 flex-shrink-0 ml-4 ${
                    openIndex === i ? "rotate-180 text-sky-500" : ""
                  }`}
                />
              </button>
              {openIndex === i && (
                <div className="pb-4 px-4 text-muted-foreground text-sm">
                  {item.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default MentorFAQ;