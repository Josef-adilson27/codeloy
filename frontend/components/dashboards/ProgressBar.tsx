"use client";

import { Project } from "@/api/project/types";
import React from "react";

// components/project/ProgressBar.tsx

import { useEffect, useState } from "react";


import { FiAlertCircle, FiCalendar, FiCheckCircle, FiClock, FiTarget, FiTrendingUp } from "react-icons/fi";


const PLANNED_WEEKS = 4;
const PLANNED_DAYS = PLANNED_WEEKS * 7;

function CircularProgress({
  progress,
  isCompleted,
}: {
  progress: number;
  isCompleted: boolean;
}) {
  const size = 60;
  const strokeWidth = 5;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (progress / 100) * circumference;

  return (
    <div className="relative shrink-0" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          strokeWidth={strokeWidth}
          fill="none"
          stroke="currentColor"
          className="text-gray-800"
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          strokeWidth={strokeWidth}
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          className={`transition-all duration-1000 ease-out ${
            isCompleted ? "text-emerald-400" : "text-blue-400"
          }`}
        />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <span
          className={`text-sm font-bold ${
            isCompleted ? "text-emerald-400" : "text-foreground"
          }`}
        >
          {Math.round(progress)}%
        </span>
      </div>
    </div>
  );
}

export function ProgressBar({
  progress,
  project,
}: {
  progress: number;
  project: Project;
}) {
  const [animatedProgress, setAnimatedProgress] = useState(0);

  // защита от некорректных данных сверху по дереву
  const clampedProgress = Math.min(100, Math.max(0, progress));
  const remainingTasks = Math.max(0, project.tasksTotal - project.tasksCompleted);
  const isCompleted = clampedProgress >= 100;

  const daysSinceStart = Math.max(
    0,
    Math.floor(
      (new Date().getTime() - new Date(project.createdAt).getTime()) /
        (1000 * 60 * 60 * 24),
    ),
  );

  // ожидаемый прогресс на текущий день плана — вместо плоского порога 50%
  const expectedProgress = Math.min(
    100,
    (daysSinceStart / PLANNED_DAYS) * 100,
  );
  const isBehind =
    !isCompleted &&
    project.status === "ACTIVE" &&
    clampedProgress < expectedProgress - 15; // допуск в 15%, чтобы не дёргаться от каждого дня

  const completedPercent =
    project.tasksTotal > 0
      ? Math.round((project.tasksCompleted / project.tasksTotal) * 100)
      : 0;

  // реальный темп вместо захардкоженного "+12%"
  const tasksPerDay =
    daysSinceStart > 0 ? project.tasksCompleted / daysSinceStart : project.tasksCompleted;

  useEffect(() => {
    const timer = setTimeout(() => {
      setAnimatedProgress(clampedProgress);
    }, 100);
    return () => clearTimeout(timer);
  }, [clampedProgress]);

  const getProgressColor = () => {
    if (isCompleted) return "from-emerald-500 to-green-500";
    if (clampedProgress >= 75) return "from-blue-500 to-indigo-500";
    if (clampedProgress >= 40) return "from-blue-500 to-purple-500";
    return "from-orange-500 to-red-500";
  };

  const getProgressMessage = () => {
    if (isCompleted) return "Проект успешно завершён! 🎉";
    if (isBehind) return "Отстаём от плана — стоит ускориться";
    if (clampedProgress >= 75) return "Отличный темп! Осталось совсем немного";
    if (clampedProgress >= 40) return "Хороший прогресс, продолжай в том же духе";
    return "Проект только набирает обороты";
  };

  return (
    <div className="card-primary rounded-xl overflow-hidden shadow-lg">
      {/* Заголовок с иконкой и круговым индикатором */}
      <div className="px-5 pt-4 pb-2 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div
            className={`p-1.5 rounded-lg ${
              isCompleted ? "bg-emerald-500/10" : "bg-blue-500/10"
            }`}
          >
            {isCompleted ? (
              <FiCheckCircle className="w-5 h-5 text-emerald-400" />
            ) : (
              <FiTrendingUp className="w-5 h-5 text-blue-400" />
            )}
          </div>
          <div>
            <h3 className="font-semibold text-white text-sm">
              Прогресс проекта
            </h3>
            <p className="text-xs text-foreground-muted">{project.name}</p>
          </div>
        </div>

        <CircularProgress progress={animatedProgress} isCompleted={isCompleted} />
      </div>

      {/* Прогресс-бар */}
      <div className="px-5 py-2">
        <div className="relative">
          <div className="w-full h-3 rounded-full overflow-hidden bg-gray-800">
            <div
              className={`h-full bg-gradient-to-r ${getProgressColor()} rounded-full transition-all duration-1000 ease-out relative`}
              style={{ width: `${animatedProgress}%` }}
            >
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-shimmer" />
            </div>
          </div>

          {/* Маркеры — только absolute-позиционирование, без конфликтующего flex */}
          <div className="absolute -bottom-1 left-0 right-0 h-2">
            {[25, 50, 75].map((marker) => (
              <div
                key={marker}
                className={`absolute top-0 w-0.5 h-2 rounded-full -translate-x-1/2 ${
                  clampedProgress >= marker ? "bg-blue-400" : "bg-gray-700"
                }`}
                style={{ left: `${marker}%` }}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Сообщение о прогрессе */}
      <div
        className={`mx-5 mb-3 mt-2 p-2.5 rounded-lg ${
          isCompleted
            ? "bg-emerald-500/10 border border-emerald-500/20"
            : isBehind
              ? "bg-orange-500/10 border border-orange-500/20"
              : "bg-blue-500/10 border border-blue-500/20"
        }`}
      >
        <div className="flex items-center gap-2">
          {isCompleted ? (
            <FiCheckCircle className="w-4 h-4 text-emerald-400" />
          ) : isBehind ? (
            <FiAlertCircle className="w-4 h-4 text-orange-400" />
          ) : (
            <FiTrendingUp className="w-4 h-4 text-blue-400" />
          )}
          <p
            className={`text-xs font-medium ${
              isCompleted
                ? "text-emerald-400"
                : isBehind
                  ? "text-orange-400"
                  : "text-blue-400"
            }`}
          >
            {getProgressMessage()}
          </p>
        </div>
      </div>

      {/* Статистика */}
      <div className="flex justify-around max-sm:flex-col gap-px">
        <div className="p-3 text-center">
          <div className="flex items-center justify-center gap-1 mb-1">
            <FiTarget className="w-3.5 h-3.5 text-blue-400" />
          </div>
          <p className="text-xl font-bold">{project.tasksCompleted}</p>
          <p className="text-[10px] text-foreground-muted uppercase tracking-wider">
            Выполнено задач
          </p>
        </div>

        <div className="p-3 text-center">
          <div className="flex items-center justify-center gap-1 mb-1">
            <FiClock className="w-3.5 h-3.5 text-yellow-400" />
          </div>
          <p className="text-xl font-bold">{remainingTasks}</p>
          <p className="text-[10px] text-foreground-muted uppercase tracking-wider">
            Осталось задач
          </p>
        </div>

        <div className="p-3 text-center">
          <div className="flex items-center justify-center gap-1 mb-1">
            <FiCalendar className="w-3.5 h-3.5 text-purple-400" />
          </div>
          <p className="text-xl font-bold">{daysSinceStart}</p>
          <p className="text-[10px] text-foreground-muted uppercase tracking-wider">
            Дней в работе
          </p>
        </div>

        <div className="p-3 text-center">
          <div className="flex items-center justify-center gap-1 mb-1">
            <FiCheckCircle
              className={`w-3.5 h-3.5 ${
                isCompleted ? "text-emerald-400" : "text-foreground-muted"
              }`}
            />
          </div>
          <p
            className={`text-xl font-bold ${
              isCompleted ? "text-emerald-400" : "text-foreground"
            }`}
          >
            {completedPercent}%
          </p>
          <p className="text-[10px] text-foreground-muted uppercase tracking-wider">
            Завершено
          </p>
        </div>
      </div>

      {/* Нижняя строка с датами */}
      <div className="px-5 py-3 border-t border-gray-800 flex items-center justify-between text-xs">
        <div className="flex gap-3 max-sm:flex-col text-foreground-muted">
          <div className="flex items-center gap-1">
            <FiCalendar className="w-3 h-3" />
            <span>
              Старт:{" "}
              {new Date(project.createdAt).toLocaleDateString("ru-RU", {
                day: "numeric",
                month: "short",
              })}
            </span>
          </div>

          <div className="flex items-center gap-1">
            <FiTarget className="w-3 h-3" />
            <span>Плановый срок: {PLANNED_WEEKS} недели</span>
          </div>
        </div>

        {!isCompleted && project.tasksCompleted > 0 && (
          <div className="flex items-center gap-1 text-blue-400">
            <FiTrendingUp className="w-3 h-3" />
            <span className="text-[10px]">
              ~{tasksPerDay < 1 ? tasksPerDay.toFixed(1) : Math.round(tasksPerDay)} задач/день
            </span>
          </div>
        )}
      </div>
    </div>
  );
}

export default ProgressBar;
