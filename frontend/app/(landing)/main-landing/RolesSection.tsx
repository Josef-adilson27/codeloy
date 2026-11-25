"use client";

import Link from "next/link";
import { FaCode, FaEye, FaUsers } from "react-icons/fa6";
import { FiArrowRight, FiCheck } from "react-icons/fi";

const roles = [
  {
    icon: FaCode,
    title: "Разработчик",
    description:
      "Джуны и мидлы, которым важна практика в живой команде и сильное портфолио.",
    benefits: [
      "Работа в команде по Gitflow",
      "Код-ревью от тимлида",
      "Реальный проект в портфолио",
      "Подтверждённый опыт в профиле",
    ],
    access: "Бесплатно",
    ctaLabel: "Присоединиться к проекту",
    href: "/register",
    featured: false,
  },
  {
    icon: FaUsers,
    title: "Тимлид",
    description:
      "Специалисты, которые хотят прокачать управление проектом и командой.",
    benefits: [
      "Запуск и ведение своих проектов",
      "Доска задач и распределение ролей",
      "Управление PR и ревью команды",
      "Обратная связь от менторов",
    ],
    access: "2 000 ₽/мес",
    ctaLabel: "Создать команду",
    href: "/register",
    featured: true,
  },
  {
    icon: FaEye,
    title: "Ментор",
    description:
      "Сеньоры и архитекторы, которые делятся экспертизой и присматривают таланты.",
    benefits: [
      "Наблюдение за ходом проектов",
      "Советы по архитектуре и коду",
      "Прямой контакт с разработчиками",
      "Статус эксперта на платформе",
    ],
    access: "Бесплатно",
    ctaLabel: "Стать ментором",
    href: "/register",
    featured: false,
  },
];

export function RolesSection() {
  return (
    <section id="roles" className="py-16 ">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10 lg:mb-12">
          <p className="text-xs font-semibold text-sky-400 tracking-wide mb-2">
            02. Участники
          </p>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-white [text-wrap:balance]">
            Для кого создана платформа
          </h2>
          <p className="mt-3 text-base text-slate-400 leading-relaxed">
            У каждой роли свои инструменты: от доски задач и ревью до оценки
            команды и рейтинга.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {roles.map((role, index) => {
            const Icon = role.icon;
            return (
              <div
                key={index}
                className={`flex flex-col justify-between rounded-xl p-6 transition-colors duration-200 ${
                  role.featured
                    ? "bg-[#12192A] border border-sky-500/45"
                    : "bg-[#0D111A] border border-white/[0.08] hover:border-white/[0.18]"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-5">
                    <div className="w-11 h-11 rounded-lg bg-sky-500/10 border border-sky-500/25 flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5 text-sky-400" />
                    </div>
                    <span className="text-sm font-semibold text-sky-300 tabular-nums">
                      {role.access}
                    </span>
                  </div>

                  <h3 className="text-xl font-semibold text-white mb-2">
                    {role.title}
                  </h3>
                  <p className="text-sm text-slate-400 leading-relaxed mb-6">
                    {role.description}
                  </p>

                  <ul className="space-y-2.5 mb-7">
                    {role.benefits.map((benefit, i) => (
                      <li
                        key={i}
                        className="text-sm text-slate-300 flex items-start gap-2.5"
                      >
                        <FiCheck className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  href={role.href}
                  className={`inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold transition-colors whitespace-nowrap ${
                    role.featured
                      ? "bg-sky-500 hover:bg-sky-400 text-slate-950"
                      : "bg-white/[0.05] hover:bg-white/[0.1] text-white border border-white/[0.08]"
                  }`}
                >
                  <span>{role.ctaLabel}</span>
                  <FiArrowRight className="w-4 h-4" />
                </Link>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}