// components/bounty/BountyCard.tsx
"use client";

import { useState } from "react";
import {
  FiUsers,
  FiClock,
  FiTrendingUp,
  FiHeart,
  FiUserPlus,
} from "react-icons/fi";
import { Bounty, BountyStatus } from "./mocks";
import ForCertainRole from "../common/ForCertainRole";
import { getProjectStatusColor } from "@/helpers/helpers";

export const VotesCard = ({
  bounty,
  isVoting,
}: {
  bounty: Bounty;
  isVoting: boolean;
}) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [showAllParticipants, setShowAllParticipants] = useState(false);

  const takeProjectByTeamlead = (userId: string) => {};

  const developerVote = (userId: string) => {};

  const getTimeAgo = (date: string) => {
    const diff = Date.now() - new Date(date).getTime();
    const hours = Math.floor(diff / (1000 * 60 * 60));
    if (hours < 1) return "только что";
    if (hours < 24) return `${hours} ч. назад`;
    const days = Math.floor(hours / 24);
    if (days < 7) return `${days} д. назад`;
    return new Date(date).toLocaleDateString("ru-RU");
  };

  const getStatusLabel = (status: BountyStatus) => {
    if (status === "OPEN") return "Открыта";
    if (status === "PICKED") return "Выбрана";
    return "Закрыта";
  };

  // Отображаем максимум 5 участников, остальные — с +N
  const displayParticipants = bounty.participants || [];
  const visibleParticipants = showAllParticipants
    ? displayParticipants
    : displayParticipants.slice(0, 5);
  const hiddenCount = displayParticipants.length - 5;

  return (
    <div className="bg-gray-800/30 border border-gray-700/30 rounded-xl p-5 hover:border-gray-600/50 transition-all hover:-translate-y-0.5 hover:shadow-xl hover:shadow-black/10">
      <div className="flex flex-col md:flex-row md:items-start gap-4">
        {/* Левая часть: аватар и информация */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-3">
              <img
                src={bounty.author.avatar}
                alt={bounty.author.name}
                className="w-10 h-10 rounded-full object-cover border-2 border-gray-600"
              />
              <div>
                <div className="flex items-center flex-wrap gap-2">
                  <h3 className="text-white font-semibold text-lg">
                    {bounty.title}
                  </h3>
                  <span
                    className={`text-[10px] px-2 py-0.5 rounded-full border ${getProjectStatusColor(bounty.status)}`}
                  >
                    {getStatusLabel(bounty.status)}
                  </span>
                </div>
                <div className="flex items-center gap-3 mt-0.5 text-xs text-gray-500">
                  <span className="flex items-center gap-1">
                    <FiUsers className="w-3.5 h-3.5" />
                    {bounty.author.name}
                  </span>
                  <span className="flex items-center gap-1">
                    <FiClock className="w-3.5 h-3.5" />
                    {getTimeAgo(bounty.createdAt)}
                  </span>
                  <span className="flex items-center gap-1">
                    <FiTrendingUp className="w-3.5 h-3.5" />
                    {bounty.votes} голосов
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Технологии */}
          <div className="flex flex-wrap gap-1.5 mt-3">
            {bounty.techStack.map((tech) => (
              <span
                key={tech}
                className="px-2.5 py-0.5 bg-blue-500/10 border border-blue-500/20 rounded-md text-xs text-blue-300"
              >
                {tech}
              </span>
            ))}
          </div>

          {/* Описание (сворачиваемое) */}
          <div className="mt-3">
            <p
              className={`text-gray-400 text-sm leading-relaxed ${
                isExpanded ? "" : "line-clamp-2"
              }`}
            >
              {bounty.description}
            </p>
            <button
              onClick={() => setIsExpanded(!isExpanded)}
              className="text-xs text-blue-400 hover:text-blue-300 transition mt-1"
            >
              {isExpanded ? "Скрыть" : "Читать далее"}
            </button>
          </div>

          {/* 👇 УЧАСТНИКИ — кружочками */}
          {displayParticipants.length > 0 && (
            <div className="mt-4 pt-3 border-t border-gray-700/30">
              <div className="flex items-center gap-2">
                <span className="text-xs text-gray-500 flex items-center gap-1">
                  <FiUserPlus className="w-3.5 h-3.5" />
                  {displayParticipants.length} участников готовы
                </span>
              </div>

              <div className="flex items-center gap-1.5 mt-2 flex-wrap">
                {visibleParticipants.map((participant) => (
                  <div
                    key={participant.id}
                    className="relative group"
                    title={`${participant.name} (${participant.role.toLowerCase()})`}
                  >
                    <img
                      src={participant.avatar}
                      alt={participant.name}
                      className="w-8 h-8 rounded-full object-cover border-2 border-gray-700 hover:border-blue-500 transition"
                    />
                    {/* Тултип при наведении */}
                    <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition bg-gray-900 text-white text-[10px] px-2 py-0.5 rounded whitespace-nowrap pointer-events-none">
                      {participant.name}
                    </div>
                  </div>
                ))}

                {hiddenCount > 0 && !showAllParticipants && (
                  <button
                    onClick={() => setShowAllParticipants(true)}
                    className="w-8 h-8 rounded-full bg-gray-700/50 border border-gray-600 flex items-center justify-center text-xs text-gray-400 hover:bg-gray-700 hover:text-white transition"
                  >
                    +{hiddenCount}
                  </button>
                )}

                {showAllParticipants && hiddenCount > 0 && (
                  <button
                    onClick={() => setShowAllParticipants(false)}
                    className="text-xs text-gray-500 hover:text-gray-300 transition ml-1"
                  >
                    Скрыть
                  </button>
                )}
              </div>

              {/* Индикатор, что участники готовы */}
              <div className="flex items-center gap-1.5 mt-2">
                <span className="text-[10px] text-emerald-400/70 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  готовы участвовать
                </span>
              </div>
            </div>
          )}
        </div>

        {/* Правая часть: кнопки */}
        <div className="flex flex-row md:flex-col gap-2 flex-shrink-0">
          <ForCertainRole role="TEAMLEAD">
            <button
              onClick={() => takeProjectByTeamlead(bounty.id)}
              disabled={isVoting}
              className={`
              px-4 py-2 rounded-lg text-sm font-medium transition
              flex items-center justify-center gap-1.5 min-w-[120px]
        bg-gray-700/30 text-gray-300 border border-gray-700 hover:bg-gray-700/50
              disabled:opacity-50 disabled:cursor-not-allowed
            `}
            >
              Принять проект
            </button>
          </ForCertainRole>

          <ForCertainRole role="DEVELOPER">
            <button
              onClick={() => developerVote(bounty.id)}
              disabled={isVoting}
              className={`
              px-4 py-2 rounded-lg text-sm font-medium transition
              flex items-center justify-center gap-1.5 min-w-[120px]
              ${
                bounty.isVotedByCurrentUser
                  ? "bg-red-500/20 text-red-400 border border-red-500/30 hover:bg-red-500/30"
                  : "bg-gray-700/30 text-gray-300 border border-gray-700 hover:bg-gray-700/50"
              }
              disabled:opacity-50 disabled:cursor-not-allowed
            `}
            >
              <FiHeart
                className={`w-4 h-4 ${
                  bounty.isVotedByCurrentUser ? "fill-red-400" : ""
                }`}
              />
              {bounty.isVotedByCurrentUser ? "Отозвать" : "Голосовать"}
            </button>
          </ForCertainRole>

          {/* Индикатор количества участников в виде значка */}
          {displayParticipants.length > 0 && (
            <div className="flex items-center justify-center gap-1 text-xs text-gray-500 md:hidden">
              <FiUsers className="w-3.5 h-3.5" />
              {displayParticipants.length}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
