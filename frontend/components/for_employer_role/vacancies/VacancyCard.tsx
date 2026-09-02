// components/vacancy/VacancyCard.tsx
"use client";

import { useState } from "react";


import { Vacancy } from "@/types/vacancy";
import { formatDate, getLevelColor } from "@/helpers/helpers";
import { FaBuilding } from "react-icons/fa6";
import { FiAlertCircle, FiAward, FiBookmark, FiBriefcase, FiCalendar, FiCheckCircle, FiChevronRight, FiClock, FiEye, FiMapPin, FiMessageCircle, FiSend, FiShare, FiUsers } from "react-icons/fi";

// ============================================
// МОКОВЫЕ ДАННЫЕ
// ============================================

export const MOCK_VACANCY: Vacancy = {
  id: "vac_001",
  title: "Senior Fullstack Developer",
  company: "TechInnovation Inc.",
  companyLogo: "https://api.dicebear.com/7.x/identicon/svg?seed=techinnovation",
  description:
    "Мы ищем Senior Fullstack Developer для разработки высоконагруженной платформы для управления проектами в сфере EdTech. Вы будете ключевым членом команды, отвечающим за архитектуру и реализацию как бэкенд, так и фронтенд частей приложения.",
  requirements: [
    "Опыт разработки на React + TypeScript от 5 лет",
    "Опыт работы с Node.js / Python на бэкенде",
    "Знание PostgreSQL и опыт оптимизации запросов",
    "Опыт работы с Docker и CI/CD",
    "Понимание принципов микросервисной архитектуры",
    "Опыт работы в команде из 5+ человек",
  ],
  responsibilities: [
    "Проектирование архитектуры новых фич",
    "Разработка REST и GraphQL API",
    "Создание и поддержка React-компонентов",
    "Проведение код-ревью и менторство джунов",
    "Оптимизация производительности приложения",
    "Участие в Agile-процессах (спринты, дейлики)",
  ],
  techStack: [
    "React",
    "TypeScript",
    "Node.js",
    "Python",
    "PostgreSQL",
    "Docker",
    "Redis",
    "GraphQL",
  ],
  level: "Senior",
  salary: {
    from: 350000,
    to: 450000,
    currency: "₽",
    period: "month",
  },
  location: "Москва",
  locationType: "hybrid",
  experience: 5,
  employmentType: "full",
  applicantsCount: 24,
  viewsCount: 342,
  isActive: true,
  isFeatured: true,
  createdAt: "2026-01-15T10:00:00Z",
  deadline: "2026-02-28T23:59:59Z",
  skills: ["TypeScript", "React", "Node.js", "PostgreSQL", "Docker", "AWS"],
  benefits: [
    "Полный соцпакет и ДМС",
    "Гибкий график работы",
    "Ежегодное обучение за счет компании (до 300 000 ₽)",
    "Релокационный пакет",
    "Современный офис в центре Москвы",
    "Опционы на акции компании",
  ],
  companyDescription:
    "TechInnovation Inc. — международная компания, специализирующаяся на разработке IT-решений для образования. Мы работаем с ведущими вузами и онлайн-платформами по всему миру. Наша команда — это 80+ профессионалов из 12 стран.",
  contactPerson: {
    name: "Анна Соколова",
    position: "HR Director",
    email: "anna.s@techinnovation.io",
    phone: "+7 (495) 123-45-67",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=anna",
  },
};

// ============================================
// КОМПОНЕНТ КАРТОЧКИ
// ============================================

export const VacancyCard = ({
  vacancy = MOCK_VACANCY,
  onApply,
  onSave,
  onShare,
}: {
  vacancy?: Vacancy;
  onApply?: (id: string) => void;
  onSave?: (id: string) => void;
  onShare?: (id: string) => void;
}) => {
  const [isSaved, setIsSaved] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);

  const formatSalary = (
    from: number,
    to: number,
    currency: string,
    period: string,
  ) => {
    const periodMap = {
      month: "в месяц",
      hour: "в час",
      year: "в год",
    };
    return `${from.toLocaleString()} - ${to.toLocaleString()} ${currency} ${periodMap[period as keyof typeof periodMap] || ""}`;
  };




  const getLocationTypeLabel = (type: string) => {
    const labels = {
      remote: "🟢 Удаленно",
      office: "🏢 Офис",
      hybrid: "🏢 Гибрид",
    };
    return labels[type as keyof typeof labels] || type;
  };

  const getEmploymentTypeLabel = (type: string) => {
    const labels = {
      full: "Полная занятость",
      part: "Частичная занятость",
      project: "Проектная работа",
      internship: "Стажировка",
    };
    return labels[type as keyof typeof labels] || type;
  };

  const handleSave = () => {
    setIsSaved(!isSaved);
    onSave?.(vacancy.id);
  };

  return (
    <div className=" mx-auto bg-gray-900/90 border border-gray-700/50 rounded-2xl overflow-hidden shadow-2xl shadow-black/20">
      {/* ============================================
      ХЕДЕР КАРТОЧКИ
      ============================================ */}
      <div className="p-6 border-b border-gray-700/50">
        <div className="flex items-start justify-between gap-4">
          {/* Логотип и название */}
          <div className="flex items-start gap-4">
            <div className="w-14 h-14 rounded-xl bg-gray-800/50 border border-gray-700 flex items-center justify-center flex-shrink-0 overflow-hidden">
              {vacancy.companyLogo ? (
                <img
                  src={vacancy.companyLogo}
                  alt={vacancy.company}
                  className="w-full h-full object-cover"
                />
              ) : (
                <FaBuilding className="w-7 h-7 text-gray-500" />
              )}
            </div>
            <div>
              <div className="flex items-center flex-wrap gap-2">
                <h2 className="text-xl md:text-2xl font-bold text-white">
                  {vacancy.title}
                </h2>
                {vacancy.isFeatured && (
                  <span className="px-2 py-0.5 bg-gradient-to-r from-amber-500/20 to-amber-500/10 border border-amber-500/30 text-amber-400 text-xs rounded-full flex items-center gap-1">
                    <FiAward className="w-3 h-3" />
                    Рекомендуем
                  </span>
                )}
                {vacancy.isActive ? (
                  <span className="px-2 py-0.5 bg-green-500/20 border border-green-500/30 text-green-400 text-xs rounded-full flex items-center gap-1">
                    <FiCheckCircle className="w-3 h-3" />
                    Активна
                  </span>
                ) : (
                  <span className="px-2 py-0.5 bg-red-500/20 border border-red-500/30 text-red-400 text-xs rounded-full flex items-center gap-1">
                    <FiAlertCircle className="w-3 h-3" />
                    Закрыта
                  </span>
                )}
              </div>
              <p className="text-gray-400 text-sm mt-0.5">{vacancy.company}</p>
              <div className="flex flex-wrap items-center gap-3 mt-2 text-sm text-gray-500">
                <span className="flex items-center gap-1">
                  <FiMapPin className="w-3.5 h-3.5" />
                  {vacancy.location}
                </span>
                <span className="flex items-center gap-1">
                  <FiBriefcase className="w-3.5 h-3.5" />
                  {getEmploymentTypeLabel(vacancy.employmentType)}
                </span>
                <span className="flex items-center gap-1">
                  <FiClock className="w-3.5 h-3.5" />
                  {getLocationTypeLabel(vacancy.locationType)}
                </span>
                <span
                  className={`px-2 py-0.5 rounded-full text-xs border ${getLevelColor(vacancy.level)}`}
                >
                  {vacancy.level}
                </span>
              </div>
            </div>
          </div>

          {/* Действия */}
          <div className="flex flex-col sm:flex-row gap-2 flex-shrink-0">
            <button
              onClick={() => onApply?.(vacancy.id)}
              className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition text-sm font-medium flex items-center gap-2"
            >
              <FiSend className="w-4 h-4" />
              Откликнуться
            </button>
            <div className="flex gap-1.5">
              <button
                onClick={handleSave}
                className="p-2 bg-gray-800/50 hover:bg-gray-700/50 rounded-lg transition text-gray-400 hover:text-white"
                title={isSaved ? "Убрать из избранного" : "В избранное"}
              >
                <FiBookmark
                  className={`w-4 h-4 ${isSaved ? "fill-yellow-400 text-yellow-400" : ""}`}
                />
              </button>
              <button
                onClick={() => onShare?.(vacancy.id)}
                className="p-2 bg-gray-800/50 hover:bg-gray-700/50 rounded-lg transition text-gray-400 hover:text-white"
                title="Поделиться"
              >
                <FiShare className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Зарплата и метрики */}
        <div className="flex flex-wrap items-center justify-between mt-4 pt-4 border-t border-gray-700/30">
          <div className="flex items-center gap-6">
            <div>
              <p className="text-xl font-bold text-green-400">
                {formatSalary(
                  vacancy.salary.from,
                  vacancy.salary.to,
                  vacancy.salary.currency,
                  vacancy.salary.period,
                )}
              </p>
              <p className="text-xs text-gray-500">до вычета налогов</p>
            </div>
            <div className="flex gap-4 text-sm text-gray-500">
              <span className="flex items-center gap-1">
                <FiUsers className="w-4 h-4" />
                {vacancy.applicantsCount} откликов
              </span>
              <span className="flex items-center gap-1">
                <FiEye className="w-4 h-4" />
                {vacancy.viewsCount} просмотров
              </span>
            </div>
          </div>
          <div className="text-sm text-gray-500 flex items-center gap-1">
            <FiCalendar className="w-3.5 h-3.5" />
            Опубликовано: {formatDate(vacancy.createdAt)}
          </div>
        </div>
      </div>

      {/* ============================================
      ОСНОВНОЕ СОДЕРЖАНИЕ
      ============================================ */}

      <div className="p-6 space-y-6">
        {/* Описание */}
        <div>
          <h3 className="text-sm font-medium text-gray-400 uppercase tracking-wider mb-2">
            О вакансии
          </h3>
          <p className="text-gray-300 leading-relaxed">{vacancy.description}</p>
        </div>

        {/* Стек технологий */}
        <div>
          <h3 className="text-sm font-medium text-gray-400 uppercase tracking-wider mb-2">
            Стек технологий
          </h3>
          <div className="flex flex-wrap gap-2">
            {vacancy.techStack.map((tech) => (
              <span
                key={tech}
                className="px-3 py-1 bg-gray-800/50 border border-gray-700/30 rounded-lg text-sm text-gray-300"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Ключевые навыки */}

        <div>
          <h3 className="text-sm font-medium text-gray-400 uppercase tracking-wider mb-2">
            Ключевые навыки
          </h3>
          <div className="flex flex-wrap gap-2">
            {vacancy.skills.map((skill) => (
              <span
                key={skill}
                className="px-3 py-1 bg-blue-500/10 border border-blue-500/20 rounded-lg text-sm text-blue-300"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>

        {/* Требования и обязанности (аккордеон) */}
        <div>
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="flex items-center gap-2 text-sm font-medium text-gray-400 hover:text-white transition"
          >
            {isExpanded
              ? "Скрыть детали"
              : "Показать полные требования и обязанности"}
            <FiChevronRight
              className={`w-4 h-4 transition ${isExpanded ? "rotate-90" : ""}`}
            />
          </button>

          <div
            className={`overflow-hidden transition-all duration-300 ${isExpanded ? "max-h-[800px] opacity-100" : "max-h-0 opacity-0"}`}
          >
            <div className="grid md:grid-cols-2 gap-6 mt-4 pt-4 border-t border-gray-700/30">
              <div>
                <h4 className="text-sm font-medium text-gray-400 mb-2">
                  Требования
                </h4>
                <ul className="space-y-1.5">
                  {vacancy.requirements.map((req, i) => (
                    <li
                      key={i}
                      className="text-sm text-gray-300 flex items-start gap-2"
                    >
                      <span className="text-blue-400 mt-0.5">•</span>
                      {req}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="text-sm font-medium text-gray-400 mb-2">
                  Обязанности
                </h4>
                <ul className="space-y-1.5">
                  {vacancy.responsibilities.map((resp, i) => (
                    <li
                      key={i}
                      className="text-sm text-gray-300 flex items-start gap-2"
                    >
                      <span className="text-blue-400 mt-0.5">•</span>
                      {resp}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Бенефиты */}
        <div>
          <h3 className="text-sm font-medium text-gray-400 uppercase tracking-wider mb-2">
            Мы предлагаем
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
            {vacancy.benefits.map((benefit, i) => (
              <div
                key={i}
                className="flex items-center gap-2 text-sm text-gray-300"
              >
                <FiCheckCircle className="w-4 h-4 text-green-400" />
                {benefit}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ============================================
      ФУТЕР (Контактное лицо)
      ============================================ */}
      <div className="p-6 border-t border-gray-700/50 bg-gray-800/20">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <img
              src={
                vacancy.contactPerson.avatar ||
                "https://api.dicebear.com/7.x/avataaars/svg?seed=default"
              }
              alt={vacancy.contactPerson.name}
              className="w-10 h-10 rounded-full object-cover border border-gray-600"
            />
            <div>
              <p className="text-white font-medium text-sm">
                {vacancy.contactPerson.name}
              </p>
              <p className="text-gray-400 text-xs">
                {vacancy.contactPerson.position}
              </p>
              <p className="text-gray-500 text-xs">
                {vacancy.contactPerson.email}
              </p>
            </div>
          </div>
          <div className="flex gap-2">
            <button className="px-4 py-1.5 bg-gray-700/50 hover:bg-gray-700 text-gray-300 rounded-lg transition text-sm flex items-center gap-1.5">
              <FiMessageCircle className="w-3.5 h-3.5" />
              Написать
            </button>
            {vacancy.contactPerson.phone && (
              <button className="px-4 py-1.5 bg-gray-700/50 hover:bg-gray-700 text-gray-300 rounded-lg transition text-sm flex items-center gap-1.5">
                📞
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

// ============================================
// КОМПОНЕНТ ДЛЯ СПИСКА ВАКАНСИЙ
// ============================================
export const VacancyCardList = ({
  vacancies = [MOCK_VACANCY, MOCK_VACANCY],
}: {
  vacancies?: Vacancy[];
}) => {
  return (
    <div className="space-y-4">
      {vacancies.map((vacancy, index) => (
        <VacancyCard key={vacancy.id || index} vacancy={vacancy} />
      ))}
    </div>
  );
};
