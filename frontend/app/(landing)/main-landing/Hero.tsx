"use client";

import { useState } from "react";
import Link from "next/link";
import { FiArrowRight, FiCheckCircle, FiGitPullRequest, FiUsers } from "react-icons/fi";

type RoleTabKey = "developer" | "teamlead" | "mentor";

const workspacePreview: Record<
  RoleTabKey,
  {
    label: string;
    projectTitle: string;
    stack: string;
    summary: string;
    items: { title: string; meta: string; status: string }[];
  }
> = {
  developer: {
    label: "Разработчик",
    projectTitle: "FinTrack API & Dashboard",
    stack: "TypeScript · Next.js · NestJS",
    summary: "Задачи из бэклога, ветки по Gitflow и ревью кода перед мержем.",
    items: [
      {
        title: "Реализовать фильтрацию транзакций",
        meta: "feat/transactions-filter · 2 ревью",
        status: "В ревью",
      },
      {
        title: "Подключить SSE уведомления в шапке",
        meta: "feat/sse-alerts · Срок: Пт",
        status: "В работе",
      },
      {
        title: "Написать unit-тесты для модуля бюджета",
        meta: "test/budget-spec · +180 строк",
        status: "Готово",
      },
    ],
  },
  teamlead: {
    label: "Тимлид",
    projectTitle: "Управление командой и спринтом",
    stack: "5 участников · Frontend · Backend · QA",
    summary: "Распределение ролей, приём заявок и контроль качества пул-реквестов.",
    items: [
      {
        title: "Новая заявка на позицию Backend (Middle)",
        meta: "Node.js · PostgreSQL · Prisma",
        status: "На рассмотрении",
      },
      {
        title: "Проверка PR #42: авторизация и токены",
        meta: "2 комментария по архитектуре",
        status: "Требует ревью",
      },
      {
        title: "Прогресс текущего релиза: 14 из 18 задач",
        meta: "Оценка команды выставлена",
        status: "Активен",
      },
    ],
  },
  mentor: {
    label: "Ментор",
    projectTitle: "Архитектурное сопровождение",
    stack: "3 проекта под наблюдением",
    summary: "Советы по структуре модулей, код-стайлу и поиск сильных специалистов.",
    items: [
      {
        title: "Рекомендация по схеме БД и индексам",
        meta: "Проект: CloudNotes · Backend",
        status: "Опубликовано",
      },
      {
        title: "Оценка качества PR и работы в команде",
        meta: "Рейтинг разработчиков обновлён",
        status: "Завершено",
      },
      {
        title: "Приглашение участника на собеседование",
        meta: "Личный чат с кандидатом открыт",
        status: "Открыт",
      },
    ],
  },
};

export function Hero() {
  const [activeTab, setActiveTab] = useState<RoleTabKey>("developer");
  const current = workspacePreview[activeTab];

  return (
    <section id="hero"  className="relative pt-12 pb-16 sm:pt-16 sm:pb-20 lg:pt-20 lg:pb-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Column: Core Proposition */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm font-medium text-sky-400 mb-5">
              <span>Командная разработка</span>
              <span aria-hidden="true" className="text-slate-600">·</span>
              <span>Gitflow и код-ревью</span>
              <span aria-hidden="true" className="text-slate-600">·</span>
              <span>Портфолио и рейтинг</span>
            </div>

            <h1 className="text-[clamp(2.25rem,4vw,3.65rem)] font-bold tracking-tight text-white leading-[1.1] [text-wrap:balance]">
              Реальный опыт разработки в{" "}
              <span className="text-sky-400">IT-команде</span> до первого оффера
            </h1>

            <p className="mt-5 text-base sm:text-lg text-slate-300 leading-relaxed max-w-xl">
              Тимлиды создают учебные проекты и управляют задачами, разработчики
              пишут код по настоящему процессу и получают ревью, а менторы
              направляют архитектуру.
            </p>

            {/* Primary CTA Row */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href="/register"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-sky-500 hover:bg-sky-400 text-slate-950 font-semibold text-sm sm:text-base rounded-lg transition-colors duration-150 shadow-sm shadow-sky-500/20 whitespace-nowrap shrink-0"
              >
                <span>Начать бесплатно</span>
                <FiArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="#how-it-works"
                className="inline-flex items-center justify-center px-5 py-3 text-sm sm:text-base font-medium text-slate-200 hover:text-white border border-white/[0.12] hover:border-white/[0.25] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0"
              >
                Как устроена работа
              </Link>
            </div>

            {/* Quiet Proof Strip */}
            <div className="mt-10 pt-6 border-t border-white/[0.08] grid grid-cols-3 gap-4 max-w-lg">
              <div>
                <div className="text-sm font-semibold text-white">Учебные проекты</div>
                <p className="text-xs text-slate-400 mt-0.5">Без NDA и тайн</p>
              </div>
              <div>
                <div className="text-sm font-semibold text-white">Живое ревью</div>
                <p className="text-xs text-slate-400 mt-0.5">Задачи и PR</p>
              </div>
              <div>
                <div className="text-sm font-semibold text-white">Видно HR</div>
                <p className="text-xs text-slate-400 mt-0.5">Рейтинг и кейсы</p>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Role Workspace Preview */}
          <div className="lg:col-span-6 flex">
            <div className="w-full rounded-xl bg-[#101521] border border-white/[0.09] p-5 sm:p-6 flex flex-col justify-between gap-5">
              {/* Role Perspective Switcher */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-white/[0.08]">
                <span className="text-xs font-medium text-slate-400">
                  Рабочее пространство роли
                </span>
                <div
                  role="tablist"
                  aria-label="Выбор роли"
                  className="inline-flex items-center p-1 rounded-lg bg-[#090B10] border border-white/[0.07]"
                >
                  {(Object.keys(workspacePreview) as RoleTabKey[]).map((key) => (
                    <button
                      key={key}
                      type="button"
                      role="tab"
                      aria-selected={activeTab === key}
                      onClick={() => setActiveTab(key)}
                      className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        activeTab === key
                          ? "bg-sky-500 text-slate-950 font-semibold"
                          : "text-slate-400 hover:text-white"
                      }`}
                    >
                      {workspacePreview[key].label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Workspace Header */}
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="text-base sm:text-lg font-semibold text-white">
                    {current.projectTitle}
                  </h2>
                  <span
                    className="text-xs text-sky-400"
                    style={{ fontFamily: "var(--font-landing-mono), monospace" }}
                  >
                    {current.stack}
                  </span>
                </div>
                <p className="text-sm text-slate-400 leading-relaxed">
                  {current.summary}
                </p>
              </div>

              {/* Workflow Items */}
              <div className="divide-y divide-white/[0.07] border border-white/[0.07] rounded-lg bg-[#0B0F18]">
                {current.items.map((item, idx) => (
                  <div
                    key={idx}
                    className="p-3.5 sm:p-4 flex items-start justify-between gap-4"
                  >
                    <div className="min-w-0 space-y-1">
                      <div className="flex items-center gap-2 text-sm font-medium text-slate-100">
                        {activeTab === "developer" ? (
                          <FiGitPullRequest className="w-4 h-4 text-sky-400 shrink-0" />
                        ) : activeTab === "teamlead" ? (
                          <FiUsers className="w-4 h-4 text-sky-400 shrink-0" />
                        ) : (
                          <FiCheckCircle className="w-4 h-4 text-sky-400 shrink-0" />
                        )}
                        <span className="truncate">{item.title}</span>
                      </div>
                      <p
                        className="text-xs text-slate-400 pl-6 truncate"
                        style={{ fontFamily: "var(--font-landing-mono), monospace" }}
                      >
                        {item.meta}
                      </p>
                    </div>
                    <span className="text-xs font-medium text-sky-300 whitespace-nowrap shrink-0 pt-0.5">
                      {item.status}
                    </span>
                  </div>
                ))}
              </div>

              {/* Workspace Action Footer */}
              <div className="flex items-center justify-between gap-4 pt-1 text-xs text-slate-400">
                <span>Выберите свою роль при регистрации</span>
                <Link
                  href="/register"
                  className="inline-flex items-center gap-1.5 font-medium text-sky-400 hover:text-sky-300 transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Создать аккаунт</span>
                  <FiArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}