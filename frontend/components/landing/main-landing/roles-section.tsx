"use client";

import { FaCode, FaEye, FaUsers } from "react-icons/fa6";


const roles = [
  {
    icon: FaCode,
    title: "Разработчик",
    description:
      "Джуны и мидлы, которые хотят получить реальный командный опыт",
    benefits: [
      "Работа в команде по Gitflow",
      "Код-ревью от тимлида",
      "Реальный проект в портфолио",
      "Сертификат о прохождении",
    ],
    price: "Бесплатно",
  },
  {
    icon: FaUsers,
    title: "Тимлид",
    description: "Мидлы, которые хотят прокачать навыки управления командой",
    benefits: [
      "Опыт ведения проекта",
      "Декомпозиция задач",
      "Управление PR и ревью",
      "Обратная связь от менторов",
    ],
    price: "2000 ₽/мес",
    featured: true,
  },
  {
    icon: FaEye,
    title: "Ментор",
    description: "Сеньоры и архитекторы, которые делятся опытом",
    benefits: [
      "Наблюдение за проектами",
      "Архитектурные советы",
      "Поиск талантов в команду",
      "Статус эксперта",
    ],
    price: "Бесплатно",
  },
];

export function RolesSection() {
  return (
    <section id="roles" className="">
      <div className="container mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground">
            Для кого эта{" "}
            <span className="bg-gradient-to-r  text-blue">платформа</span>
          </h2>
          <p className="mt-4">
            Три типа участников, каждый получает свою пользу
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {roles.map((role, index) => (
            <div
              key={index}
              className="group relative bg-gradient-to-br from-sky-500/5 to-sky-500/0 border border-langing-border  rounded-xl p-6 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-sky-500/10 hover:border-sky-500/40"
            >
              {/* Эффект свечения при ховере */}

              <div className="flex items-center justify-between mb-4 relative">
                <div
                  className={`px-2 py-1 bg-sky-500/10 text-sky-500 text-xs font-medium rounded-full`}
                >
                  {role.price}
                </div>
                <div
                  className={`p-2 rounded-xl bg-icon-landing-blue border border-langing-border  group-hover:scale-110 transition-transform duration-300`}
                >
                  <role.icon className={`w-6 h-6 text-sky-500 `} />
                </div>
              </div>

              <h3
                className={`text-xl font-semibold text-landing-blue  mb-2 relative`}
              >
                {role.title}
              </h3>

              <p className="text-foreground-muted text-sm mb-4 relative">
                {role.description}
              </p>

              <ul className="space-y-2 relative">
                {role.benefits.map((benefit, i) => (
                  <li
                    key={i}
                    className="text-sm text-foreground-muted flex items-center gap-2 group-hover:text-foreground/80 transition-colors"
                  >
                    <div className={`w-1.5 h-1.5 rounded-full text-sky-500}`} />
                    {benefit}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
