"use client";

import { useState } from "react";

import Link from "next/link";
import Users from "@/components/dashboards/admin/Users";
import { FiAlertCircle, FiMessageCircle, FiTarget, FiTrendingUp } from "react-icons/fi";
import { FaAward, FaBookOpen, FaBriefcase, FaCalendar, FaChevronLeft, FaHeart, FaInfo, FaLightbulb, FaStar, FaThumbsUp, FaUsers } from "react-icons/fa6";
import { FaCheckCircle } from "react-icons/fa";

const Page = () => {
  const [activeCriteria, setActiveCriteria] = useState<string | null>(null);

  const criteriaDetails = [
    {
      id: "communication",
      label: "Коммуникабельность",
      icon: <FaUsers/>,
      color: "blue",
      description: "Оценивает навыки общения и взаимодействия в команде",
      whatToEvaluate: [
        "Как часто разработчик участвует в обсуждениях?",
        "Насколько понятно объясняет свои мысли?",
        "Как реагирует на критику?",
        "Помогает ли коллегам с трудностями?",
        "Активно ли задает вопросы по непонятным моментам?",
      ],
      ratingExamples: [
        {
          score: 1,
          text: "Редко участвует в обсуждениях, игнорирует сообщения",
        },
        {
          score: 3,
          text: "Участвует в обсуждениях, но не всегда понятно объясняет",
        },
        { score: 5, text: "Отличный коммуникатор, всегда помогает команде" },
      ],
    },
    {
      id: "technical",
      label: "Знание технологий",
      icon: <code className="w-5 h-5" />,
      color: "purple",
      description: "Оценка технических навыков и качества кода",
      whatToEvaluate: [
        "Насколько качественно написан код?",
        "Соблюдает ли лучшие практики?",
        "Как быстро находит решения технических проблем?",
        "Использует ли современные подходы?",
        "Документирует ли свой код?",
      ],
      ratingExamples: [
        { score: 1, text: "Код требует постоянной доработки, много багов" },
        { score: 3, text: "Код рабочий, но есть что улучшить" },
        { score: 5, text: "Отличный код, следует лучшим практикам" },
      ],
    },
    {
      id: "motivation",
      label: "Мотивация",
      icon: <FiTarget className="w-5 h-5" />,
      color: "orange",
      description: "Оценка вовлеченности и желания развиваться",
      whatToEvaluate: [
        "Берет ли на себя дополнительные задачи?",
        "Проявляет ли инициативу?",
        "Интересуется ли новыми технологиями?",
        "Доводит ли задачи до конца?",
        "Предлагает ли улучшения?",
      ],
      ratingExamples: [
        { score: 1, text: "Делает только минимум, без инициативы" },
        {
          score: 3,
          text: "Хорошо выполняет задачи, иногда проявляет инициативу",
        },
        { score: 5, text: "Постоянно ищет возможности для улучшения" },
      ],
    },
    {
      id: "learning",
      label: "Обучаемость",
      icon: <FaLightbulb className="w-5 h-5" />,
      color: "green",
      description: "Способность быстро осваивать новые технологии",
      whatToEvaluate: [
        "Как быстро осваивает новые инструменты?",
        "Изучает ли документацию?",
        "Применяет ли новые знания на практике?",
        "Задает ли правильные вопросы?",
        "Делится ли новыми знаниями с командой?",
      ],
      ratingExamples: [
        { score: 1, text: "Требуется много времени на освоение новых задач" },
        {
          score: 3,
          text: "Нормально учится, справляется со стандартными задачами",
        },
        { score: 5, text: "Быстро учится и сразу применяет новые знания" },
      ],
    },
    {
      id: "independence",
      label: "Самостоятельность",
      icon: <FiTrendingUp className="w-5 h-5" />,
      color: "teal",
      description: "Способность решать задачи без постоянного контроля",
      whatToEvaluate: [
        "Как часто нуждается в помощи?",
        "Пытается ли сам найти решение?",
        'Задает ли "умные" вопросы?',
        "Доводит ли задачи до конца без напоминаний?",
        "Умеет ли приоритезировать задачи?",
      ],
      ratingExamples: [
        { score: 1, text: "Нуждается в постоянном контроле и помощи" },
        {
          score: 3,
          text: "Работает самостоятельно, но иногда нуждается в проверке",
        },
        {
          score: 5,
          text: "Полностью самостоятелен, решает сложные задачи один",
        },
      ],
    },
    {
      id: "responsibility",
      label: "Ответственность",
      icon: <FaCalendar className="w-5 h-5" />,
      color: "red",
      description: "Соблюдение сроков и качество выполнения",
      whatToEvaluate: [
        "Соблюдает ли дедлайны?",
        "Какое качество выполняемых задач?",
        "Предупреждает ли о возможных задержках?",
        "Берет ли ответственность за свои ошибки?",
        "Доводит ли начатое до конца?",
      ],
      ratingExamples: [
        { score: 1, text: "Часто срывает дедлайны, плохое качество" },
        { score: 3, text: "В основном соблюдает сроки, качество приемлемое" },
        {
          score: 5,
          text: "Всегда в срок, отличное качество, можно положиться",
        },
      ],
    },
    {
      id: "teamwork",
      label: "Работа в команде",
      icon: <FaHeart className="w-5 h-5" />,
      color: "pink",
      description: "Умение работать в коллективе",
      whatToEvaluate: [
        "Как встраивается в командные процессы?",
        "Участвует ли в командных активностях?",
        "Поддерживает ли коллег?",
        "Конструктивно ли критикует?",
        "Как реагирует на обратную связь?",
      ],
      ratingExamples: [
        { score: 1, text: "Работает изолированно, не помогает команде" },
        { score: 3, text: "Хорошо работает в команде, иногда помогает" },
        { score: 5, text: "Отличный командный игрок, всегда готов помочь" },
      ],
    },
    {
      id: "problem_solving",
      label: "Решение проблем",
      icon: <FaBriefcase className="w-5 h-5" />,
      color: "indigo",
      description: "Умение находить нестандартные решения",
      whatToEvaluate: [
        "Как подходит к сложным задачам?",
        "Находит ли несколько вариантов решения?",
        "Умеет ли искать информацию?",
        "Как быстро находит решение проблемы?",
        "Привлекает ли экспертов при необходимости?",
      ],
      ratingExamples: [
        { score: 1, text: "Сдается при первых трудностях" },
        {
          score: 3,
          text: "Решает стандартные проблемы, но со сложными нужна помощь",
        },
        { score: 5, text: "Находит креативные решения даже сложных задач" },
      ],
    },
  ];

  const getColorClasses = (color: string) => {
    const colors: Record<
      string,
      { bg: string; text: string; border: string; hover: string }
    > = {
      blue: {
        bg: "bg-blue-500/10",
        text: "text-blue-400",
        border: "border-blue-500/20",
        hover: "hover:bg-blue-500/20",
      },
      purple: {
        bg: "bg-purple-500/10",
        text: "text-purple-400",
        border: "border-purple-500/20",
        hover: "hover:bg-purple-500/20",
      },
      orange: {
        bg: "bg-orange-500/10",
        text: "text-orange-400",
        border: "border-orange-500/20",
        hover: "hover:bg-orange-500/20",
      },
      green: {
        bg: "bg-green-500/10",
        text: "text-green-400",
        border: "border-green-500/20",
        hover: "hover:bg-green-500/20",
      },
      teal: {
        bg: "bg-teal-500/10",
        text: "text-teal-400",
        border: "border-teal-500/20",
        hover: "hover:bg-teal-500/20",
      },
      red: {
        bg: "bg-red-500/10",
        text: "text-red-400",
        border: "border-red-500/20",
        hover: "hover:bg-red-500/20",
      },
      pink: {
        bg: "bg-pink-500/10",
        text: "text-pink-400",
        border: "border-pink-500/20",
        hover: "hover:bg-pink-500/20",
      },
      indigo: {
        bg: "bg-indigo-500/10",
        text: "text-indigo-400",
        border: "border-indigo-500/20",
        hover: "hover:bg-indigo-500/20",
      },
    };
    return colors[color] || colors.blue;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-950 via-gray-900 to-blue-950/30 py-8">
      <div className="container mx-auto px-4 max-w-5xl">
        {/* Навигация назад */}
        <div className="mb-6">
          <Link
            href="/profile/marks"
            className="inline-flex items-center gap-2 text-gray-400 hover:text-white transition-colors"
          >
            <FaChevronLeft className="w-4 h-4" />
            Назад к оценкам
          </Link>
        </div>

        {/* Заголовок */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center p-3 bg-blue-500/10 rounded-2xl mb-4">
            <FaBookOpen className="w-8 h-8 text-blue-400" />
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-white  mb-3">
            Как оценивать разработчиков?
          </h1>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Руководство по объективной оценке участников проекта. Оценивайте
            честно и конструктивно.
          </p>
        </div>

        {/* Основные принципы */}
        <div className="bg-gradient-to-r from-blue-600/10 to-purple-600/10 rounded-2xl p-6 mb-8 border border-blue-500/20">
          <h2 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
            <FaAward className="w-5 h-5 text-yellow-400" />
            Основные принципы оценки
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="flex items-start gap-3">
              <div className="p-2 rounded-lg bg-green-500/10">
                <FaCheckCircle className="w-4 h-4 text-green-400" />
              </div>
              <div>
                <h3 className="text-white font-medium">Будьте объективны</h3>
                <p className="text-gray-400 text-sm">
                  Оценивайте работу, а не личные качества
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="p-2 rounded-lg bg-yellow-500/10">
                <FaThumbsUp className="w-4 h-4 text-yellow-400" />
              </div>
              <div>
                <h3 className="text-white font-medium">Будьте конструктивны</h3>
                <p className="text-gray-400 text-sm">
                  Указывайте на сильные стороны и зоны роста
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="p-2 rounded-lg bg-red-500/10">
                <FiMessageCircle className="w-4 h-4 text-red-400" />
              </div>
              <div>
                <h3 className="text-white font-medium">Аргументируйте</h3>
                <p className="text-gray-400 text-sm">
                  Подкрепляйте оценку конкретными примерами
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Шкала оценок */}
        <div className="bg-gray-900/50 rounded-2xl border border-gray-800 p-6 mb-8">
          <h2 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
            <FaInfo className="w-5 h-5 text-blue-400" />
            Шкала оценок
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-5 gap-3">
            {[1, 2, 3, 4, 5].map((score) => (
              <div
                key={score}
                className="text-center p-3 rounded-xl bg-gray-800/50"
              >
                <div className="flex items-center justify-center gap-1 mb-1">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <FaStar
                      key={s}
                      className={`w-4 h-4 ${s <= score ? "fill-yellow-400 text-yellow-400" : "text-gray-600"}`}
                    />
                  ))}
                </div>
                <div className="text-white font-bold text-lg">{score}</div>
                <div className="text-xs text-gray-500">
                  {score === 1 && "Ниже ожиданий"}
                  {score === 2 && "Требует улучшения"}
                  {score === 3 && "Соответствует ожиданиям"}
                  {score === 4 && "Выше ожиданий"}
                  {score === 5 && "Превосходно"}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Критерии оценки */}
        <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
          <FaStar className="w-6 h-6 text-yellow-400" />
          Критерии оценки
        </h2>

        <div className="space-y-4">
          {criteriaDetails.map((criteria) => {
            const colors = getColorClasses(criteria.color);
            const isExpanded = activeCriteria === criteria.id;

            return (
              <div
                key={criteria.id}
                className="bg-gray-900/50 rounded-2xl border border-gray-800 overflow-hidden"
              >
                <button
                  onClick={() =>
                    setActiveCriteria(isExpanded ? null : criteria.id)
                  }
                  className="w-full p-5 text-left flex items-center justify-between hover:bg-gray-800/30 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`p-2 rounded-xl ${colors.bg} ${colors.text}`}
                    >
                      {criteria.icon}
                    </div>
                    <div>
                      <h3 className="text-white font-semibold">
                        {criteria.label}
                      </h3>
                      <p className="text-gray-400 text-sm">
                        {criteria.description}
                      </p>
                    </div>
                  </div>
                  <FaChevronLeft
                    className={`w-5 h-5 text-gray-500 transition-transform ${isExpanded ? "-rotate-90" : "rotate-180"}`}
                  />
                </button>

                {isExpanded && (
                  <div className="p-5 pt-0 border-t border-gray-800/50 space-y-5">
                    {/* Что оценивать */}
                    <div>
                      <h4 className="text-sm font-medium text-gray-300 mb-3 flex items-center gap-2">
                        <FiAlertCircle className="w-4 h-4" />
                        Что оценивать:
                      </h4>
                      <ul className="space-y-2">
                        {criteria.whatToEvaluate.map((item, idx) => (
                          <li
                            key={idx}
                            className="flex items-start gap-2 text-sm text-gray-400"
                          >
                            <div className="w-1.5 h-1.5 rounded-full bg-blue-400 mt-1.5" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Примеры оценок */}
                    <div>
                      <h4 className="text-sm font-medium text-gray-300 mb-3 flex items-center gap-2">
                        <FaStar className="w-4 h-4" />
                        Примеры оценок:
                      </h4>
                      <div className="space-y-3">
                        {criteria.ratingExamples.map((example, idx) => (
                          <div
                            key={idx}
                            className="flex items-start gap-3 p-3 rounded-xl bg-gray-800/30"
                          >
                            <div className="flex items-center gap-1">
                              <FaStar className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                              <span className="text-white font-bold">
                                {example.score}
                              </span>
                            </div>
                            <span className="text-gray-400 text-sm">
                              {example.text}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Советы */}
        <div className="mt-8 p-6 bg-gradient-to-r from-emerald-600/10 to-teal-600/10 rounded-2xl border border-emerald-500/20">
          <h2 className="text-lg font-semibold text-white mb-3 flex items-center gap-2">
            <FaLightbulb className="w-5 h-5 text-yellow-400" />
            Советы по оценке
          </h2>
          <ul className="space-y-2 text-gray-300">
            <li className="flex items-start gap-2">
              <FaCheckCircle className="w-4 h-4 text-emerald-400 mt-0.5" />
              <span>
                Старайтесь вспомнить конкретные ситуации, демонстрирующие навыки
                разработчика
              </span>
            </li>
            <li className="flex items-start gap-2">
              <FaCheckCircle className="w-4 h-4 text-emerald-400 mt-0.5" />
              <span>
                Оценивайте прогресс: насколько разработчик вырос за время
                проекта
              </span>
            </li>
            <li className="flex items-start gap-2">
              <FaCheckCircle className="w-4 h-4 text-emerald-400 mt-0.5" />
              <span>Будьте честны — конструктивная критика помогает расти</span>
            </li>
            <li className="flex items-start gap-2">
              <FaCheckCircle className="w-4 h-4 text-emerald-400 mt-0.5" />
              <span>
                Не сравнивайте разработчиков между собой — оценивайте по
                критериям
              </span>
            </li>
            <li className="flex items-start gap-2">
              <FaCheckCircle className="w-4 h-4 text-emerald-400 mt-0.5" />
              <span>
                В комментариях указывайте как сильные стороны, так и зоны для
                развития
              </span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Page;
