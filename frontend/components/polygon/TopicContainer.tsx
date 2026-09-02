import React from "react";
import { Course, TopicType } from "./utils";
import TopicCard from "./TopicCard";
import { FiClock, FiCode, FiFileText, FiPlay } from "react-icons/fi";
import { BackButton } from "../ui/BackButton";
import Image from "next/image";
import { PrimaryButton } from "../ui/PrimaryButton";

const TopicContainer = ({ course }: { course: Course }) => {
  const typeConfig: Record<TopicType, { icon: typeof FiPlay; label: string }> =
    {
      video: { icon: FiPlay, label: "видео" },
      reading: { icon: FiFileText, label: "чтение" },
      exercise: { icon: FiCode, label: "практика" },
    };

  const colorText: Record<string, string> = {
    emerald: "text-emerald-400",
    cyan: "text-cyan-400",
    rose: "text-rose-400",
    blue: "text-blue-400",
    lime: "text-lime-400",
    sky: "text-sky-400",
  };

  const colorBg: Record<string, string> = {
    emerald: "bg-emerald-500/10",
    cyan: "bg-cyan-500/10",
    rose: "bg-rose-500/10",
    blue: "bg-blue-500/10",
    lime: "bg-lime-500/10",
    sky: "bg-sky-500/10",
  };

  const Icon = course.icon;
  const accent = colorText[course.type];
  const accentBg = colorBg[course.type];

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 py-8 sm:py-16">
      {/* Навигация */}
      <BackButton fallbackUrl="/profile/polygon" label="Все курсы" />

      {/* ============================================
          ШАПКА КУРСА
          ============================================ */}
      <div className="mt-6 mb-8">
        <div className="flex items-start gap-5">
          <div className={`shrink-0 p-4 rounded-2xl ${accentBg}`}>
            <Icon className={`w-9 h-9 ${accent}`} />
          </div>
          <div className="space-y-1.5">
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-white">
              {course.title}
            </h1>
            <p className="text-gray-400 text-base sm:text-lg">
              {course.tagline}
            </p>
          </div>
        </div>

        <p className="text-gray-400 max-w-3xl mt-4 text-sm sm:text-base leading-relaxed">
          {course.description}
        </p>
      </div>

      {/* ============================================
          БЛОК О КУРСЕ
          ============================================ */}
      <div className="bg-gray-800/30 border border-gray-700/30 rounded-2xl p-5 sm:p-7 space-y-3">
        <p className="text-gray-300 text-sm sm:text-base leading-relaxed">
          Данный теоретический курс предлагает вам пройти базу по указанной теме
          и подготовиться по основным темам. Перед тестом изучите указанные ниже
          темы подробно. Имейте четкое базовое представление о{" "}
          <span className="text-blue-400 font-medium">HTTP flow</span>.
        </p>

        {/* Мини-метрики */}
        <div className="flex flex-wrap items-center gap-4 pt-3 border-t border-gray-700/30 text-sm text-gray-500">
          <span className="flex items-center gap-1.5">
            <FiClock className="w-4 h-4" />
            {course.topics?.length || 0} тем
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
            {course.topics?.filter((t) => t.type === "video").length || 0} видео
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-sky-400" />
            {course.topics?.filter((t) => t.type === "reading").length ||
              0}{" "}
            материалов
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-lime-400" />
            {course.topics?.filter((t) => t.type === "exercise").length ||
              0}{" "}
            практик
          </span>
        </div>
      </div>

      {/* ============================================
          ИНТЕРВЬЮЕР
          ============================================ */}
      <div className="flex items-center gap-4 mt-8 p-4 sm:p-5 bg-gray-800/20 border border-gray-700/30 rounded-2xl">
        <div className="relative shrink-0">
          <Image
            width={56}
            height={56}
            unoptimized
            src={course.interviewer.avatar}
            alt={course.interviewer.name}
            className="w-12 h-12 sm:w-14 sm:h-14 rounded-full object-cover border-2 border-gray-600"
          />
          <span className="absolute bottom-0.5 right-0.5 w-3 h-3 rounded-full bg-emerald-500 border-2 border-gray-950" />
        </div>
        <div>
          <p className="text-sm text-gray-400">Интервьюер</p>
          <p className="text-white font-medium text-base">
            {course.interviewer.name}
          </p>
          <p className="text-gray-500 text-sm">{course.interviewer.role}</p>
        </div>
      </div>

      {/* ============================================
          ЗАЯВКА
          ============================================ */}
      <div className="mt-8 space-y-3">
        <PrimaryButton className="w-full sm:w-auto px-8 py-3 text-base">
          Оставить заявку на участие
        </PrimaryButton>
        <p className="text-gray-500 text-sm">
          Интервьюер свяжется с вами после вашей заявки
        </p>
      </div>

      {/* ============================================
          ТЕМЫ
          ============================================ */}
      <div className="mt-12">
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-xl font-semibold text-white">Темы курса</h2>
          <span className="text-sm text-gray-500">
            {course.topics.length} разделов
          </span>
        </div>

        <div className="space-y-3">
          {course.topics.map((topic, idx) => {
            const TypeIcon = typeConfig[topic.type]?.icon || FiFileText;
            return <TopicCard key={idx} topic={topic} icon={TypeIcon} />;
          })}
        </div>
      </div>
    </div>
  );
};

export default TopicContainer;
