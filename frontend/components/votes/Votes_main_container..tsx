// components/bounty/DeveloperBountiesMainContainer.tsx
"use client";

import { useState, useMemo } from "react";
import { FiPlus,  } from "react-icons/fi";
import { toast } from "sonner";
import { VotesFilters } from "./VotesFilters";
import { VotesCard } from "./VotesCard";
import { Bounty, MOCK_BOUNTIES } from "./mocks";
import { PrimaryButton } from "../ui/PrimaryButton";
import { useModal } from "@/contexts/ModalContext";

const CreateBountyButton = () => {
  const { openModal } = useModal();
  return (
    <>
      <PrimaryButton onClick={() => openModal("voting", {})}>
        <FiPlus className="w-4 h-4" />
        Предложить проект
      </PrimaryButton>
    </>
  );
};

// ============================================
// ОСНОВНОЙ КОМПОНЕНТ
// ============================================
export const VotingMainContainer = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTech, setSelectedTech] = useState<string | null>(null);
  const [sortBy, setSortBy] = useState("votes");
  const [bounties, setBounties] = useState<Bounty[]>(MOCK_BOUNTIES);
  const [isVoting, setIsVoting] = useState(false);

  // Фильтрация и сортировка
  const filteredBounties = useMemo(() => {
    let result = [...bounties];

    // Поиск
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      result = result.filter(
        (b) =>
          b.title.toLowerCase().includes(query) ||
          b.description.toLowerCase().includes(query) ||
          b.author.name.toLowerCase().includes(query),
      );
    }

    // Фильтр по технологиям
    if (selectedTech) {
      result = result.filter((b) =>
        b.techStack.some(
          (tech) => tech.toLowerCase() === selectedTech.toLowerCase(),
        ),
      );
    }

    // Сортировка
    switch (sortBy) {
      case "votes":
        result.sort((a, b) => b.votes - a.votes);
        break;
      case "newest":
        result.sort(
          (a, b) =>
            new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
        );
        break;
      case "oldest":
        result.sort(
          (a, b) =>
            new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime(),
        );
        break;
      case "popular":
        result.sort((a, b) => b.votersCount - a.votersCount);
        break;
      default:
        break;
    }

    return result;
  }, [bounties, searchQuery, selectedTech, sortBy]);

  // Обработчик голосования
  const handleVote = (bountyId: string) => {
    setIsVoting(true);

    setTimeout(() => {
      setBounties((prev) =>
        prev.map((b) => {
          if (b.id === bountyId) {
            const isVoted = b.isVotedByCurrentUser;
            return {
              ...b,
              votes: isVoted ? b.votes - 1 : b.votes + 1,
              isVotedByCurrentUser: !isVoted,
              votersCount: isVoted ? b.votersCount - 1 : b.votersCount + 1,
            };
          }
          return b;
        }),
      );

      const bounty = bounties.find((b) => b.id === bountyId);
      const isVoted = bounty?.isVotedByCurrentUser;
      toast.success(isVoted ? "👎 Голос отозван" : "✅ Голос добавлен!");

      setIsVoting(false);
    }, 300);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Заголовок */}
      <div className="flex flex-col gap-4 mb-8">
        {/* Заголовок */}
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
          <div className="flex-1">
            <div className="flex items-center gap-3 flex-wrap">
              <h1 className="text-2xl md:text-3xl font-bold text-white">
                🗳️ Голосование за проекты
              </h1>
              <span className="text-xs font-medium text-yellow-400 bg-yellow-500/10 px-3 py-1 rounded-full border border-yellow-500/20">
                ⚡ Активно
              </span>
            </div>

            <p className="text-gray-400 mt-2 text-sm max-w-2xl leading-relaxed">
              Голосуйте{" "}
              <span className="text-white font-semibold">
                только за те проекты
              </span>
              , в которых вы{" "}
              <span className="text-green-400 font-semibold">
                реально готовы участвовать
              </span>
              . Тимлиды видят спрос и запускают самые востребованные проекты.
            </p>

            {/* Предупреждение с иконкой "рука" */}
            <div className="mt-3 flex items-start gap-3 bg-amber-500/5 border border-amber-500/20 rounded-xl p-3.5 max-w-2xl">
              <div className="w-7 h-7 rounded-full bg-amber-500/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                <span className="text-amber-400 text-sm">🤝</span>
              </div>
              <div>
                <p className="text-amber-300/90 text-xs leading-relaxed">
                  <span className="text-amber-200 font-semibold">
                    Голос = обязательство.
                  </span>
                  <br />
                  Если тимлид создаст проект по вашей заявке или за котрых вы
                  голосавали, вы{" "}
                  <span className="text-amber-200 font-medium">
                    автоматически
                  </span>{" "}
                  попадёте в команду после создания проекта. Честность укрепляет
                  репутацию и доверие на платформе.
                </p>
              </div>
            </div>
          </div>

          {/* Статистика */}
          <div className="flex flex-wrap items-center gap-3 bg-gray-800/30 px-4 py-2.5 rounded-xl border border-gray-700/30 flex-shrink-0">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-emerald-400" />
              <span className="text-emerald-400 text-sm font-bold">12</span>
              <span className="text-gray-500 text-xs">готовы</span>
            </div>
            <div className="w-px h-5 bg-gray-700" />
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-blue-400" />
              <span className="text-blue-400 text-sm font-bold">6</span>
              <span className="text-gray-500 text-xs">заявок</span>
            </div>
            <div className="w-px h-5 bg-gray-700" />
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-yellow-400" />
              <span className="text-yellow-400 text-sm font-bold">3</span>
              <span className="text-gray-500 text-xs">в процессе</span>
            </div>
          </div>
        </div>

        {/* Кнопка создания заявки */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
          <CreateBountyButton />
          <p className="text-xs text-gray-500">
            📌 Создайте заявку, если у вас есть идея для проекта
          </p>
        </div>
      </div>

      {/* Фильтры */}
      <VotesFilters
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        selectedTech={selectedTech}
        setSelectedTech={setSelectedTech}
        sortBy={sortBy}
        setSortBy={setSortBy}
      />

      {/* Количество результатов */}
      <div className="flex items-center justify-between mb-4">
        <p className="text-sm text-gray-400">
          Найдено{" "}
          <span className="text-white font-medium">
            {filteredBounties.length}
          </span>{" "}
          заявок
        </p>
      </div>

      {/* Список заявок */}
      {filteredBounties.length === 0 ? (
        <div className="text-center py-16 text-gray-400">
          <div className="text-6xl mb-4">🔍</div>
          <p className="text-lg font-medium">Ничего не найдено</p>
          <p className="text-sm text-gray-500 mt-1">
            Попробуйте изменить параметры поиска
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredBounties.map((bounty) => (
            <VotesCard
              key={bounty.id}
              bounty={bounty}
              isVoting={isVoting}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default VotingMainContainer;
