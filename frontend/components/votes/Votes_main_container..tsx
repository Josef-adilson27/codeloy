// components/bounty/DeveloperBountiesMainContainer.tsx
"use client";
import {
  FiArrowDown,
  FiArrowUp,
  FiChevronDown,
  FiChevronUp,
  FiLoader,
  FiPlus,
  FiSearch,
  FiX,
} from "react-icons/fi";
import { VotesCard } from "./votesCard/VotesCard";
import { PrimaryButton } from "../ui/PrimaryButton";
import { useModal } from "@/contexts/ModalContext";
import { useGetAllVotingProjects } from "@/api/project_votes_api/project_votes.hooks";
import ForCertainRole from "../common/ForCertainRole";
import { useEffect, useState } from "react";
import { VotingProjectStatus } from "@/api/project_votes_api/types/types";
import { Pagination } from "../filter_searching/Pagination";
import { usePagination } from "../filter_searching/usePagination";
import { useDebounce } from "@/hooks/data/useDebounce";
import { VotingFilters } from "./VotesFilters";
import { useAppUserData } from "@/contexts/AppUserDataContext";

const CreateVoteButton = () => {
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

const VotingMainContainer = () => {
  // Локальный ввод поиска — обновляется мгновенно, но в запрос уходит с debounce
  const [searchInput, setSearchInput] = useState("");
  const { user } = useAppUserData();
  const [onlyMine, setOnlyMine] = useState(false);
  const debouncedSearch = useDebounce(searchInput, 700);

  const [status, setStatus] = useState<VotingProjectStatus | undefined>(
    undefined,
  );

  const [techStack, setTechStack] = useState<string[]>([]);
  const [sortBy, setSortBy] = useState<
    "votes" | "createdAt" | "updatedAt" | "name"
  >("votes");

  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("desc");

  const {
    page,
    limit,
    totalPages,
    setTotalItems,
    goToPage,
    nextPage,
    prevPage,
    resetPage,
  } = usePagination({ initialPage: 1, initialLimit: 5 });

  const { data, isLoading, isFetching } = useGetAllVotingProjects({
    page,
    limit,
    techStack: techStack.length > 0 ? techStack.join(", ") : undefined,
    search: debouncedSearch || undefined,
    status: status || undefined,
    initiatorId: onlyMine ? user.id : undefined,
    sortBy,
    sortOrder,
  });

  const projects = data?.projects ?? [];
  const totalItems = data?.total ?? 0;

  useEffect(() => {
    if (data?.total !== undefined) {
      setTotalItems(data.total);
    }
  }, [data?.total, setTotalItems]);

  // Сбрасываем страницу на 1 при смене любого фильтра —
  // debouncedSearch, а не searchInput, чтобы не сбрасывать страницу
  // на каждый символ ввода, а только когда запрос реально изменится
  useEffect(() => {
    resetPage();
  }, [debouncedSearch, status, techStack, sortBy, sortOrder, resetPage]);

  const hasActiveFilters = debouncedSearch || status || techStack.length > 0;

  useEffect(() => {
    resetPage();
  }, [
    debouncedSearch,
    status,
    techStack,
    sortBy,
    sortOrder,
    onlyMine,
    resetPage,
  ]);

  const clearFilters = () => {
    setSearchInput("");
    setStatus(undefined);
    setTechStack([]);
  };

  const addCustomTech = (tech: string) => {
    setTechStack((prev) => (prev.includes(tech) ? prev : [...prev, tech]));
  };

  const toggleOnlyMine = () => setOnlyMine((prev) => !prev);

  const availableTechStack = [
    "React",
    "NodeJs",
    "NestJS",
    "TypeScript",
    "PostgreSQL",
    "Vue",
    "Python",
  ];

  const toggleTechStack = (tech: string) => {
    setTechStack((prev) =>
      prev.includes(tech) ? prev.filter((t) => t !== tech) : [...prev, tech],
    );
  };

  if (isLoading && !data) {
    return <p>Загрузка...</p>;
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="flex flex-col gap-4 mb-8">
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

            <InfoBlock />
          </div>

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

        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
          <CreateVoteButton />
          <p className="text-xs text-gray-500">
            📌 Создайте заявку, если у вас есть идея для проекта
          </p>
        </div>
      
        {/* === Блок фильтрации === */}
        <VotingFilters
          searchInput={searchInput}
          debouncedSearch={debouncedSearch}
          onSearchChange={setSearchInput}
          status={status}
          onStatusChange={setStatus}
          sortBy={sortBy}
          onSortByChange={setSortBy}
          sortOrder={sortOrder}
          onSortOrderToggle={() =>
            setSortOrder((prev) => (prev === "asc" ? "desc" : "asc"))
          }
          techStack={techStack}
          availableTechStack={availableTechStack}
          onToggleTechStack={toggleTechStack}
          onAddCustomTech={addCustomTech}
          onlyMine={onlyMine}
          onToggleOnlyMine={toggleOnlyMine}
          hasActiveFilters={hasActiveFilters}
          totalItems={totalItems}
          onClearFilters={clearFilters}
        />
      </div>

      {projects.length === 0 ? (
        <div className="text-center text-gray-500 py-12">
          {hasActiveFilters
            ? "Ничего не найдено по заданным фильтрам"
            : "Проектов пока нет. Создайте первую заявку!"}
        </div>
      ) : (
        <div className="space-y-4">
          {projects.map((v) => (
            <VotesCard votingProject={v} key={v.id} />
          ))}
        </div>
      )}

      {totalPages > 1 && (
        <Pagination
          page={page}
          totalPages={totalPages}
          onPageChange={goToPage}
          disabled={isFetching}
        />
      )}
    </div>
  );
};

export default VotingMainContainer;

const InfoBlock = () => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <>
      {/* === Блок для ТИМЛИДА === */}
      <ForCertainRole role="TEAMLEAD">
        <div className="mt-3 bg-amber-500/5 border border-amber-500/20 rounded-xl p-4 max-w-2xl">
          <button
            onClick={() => setIsOpen((v) => !v)}
            className="flex items-center justify-between w-full group"
          >
            <span className="flex items-center gap-2">
              <span className="w-7 h-7 rounded-full bg-amber-500/10 flex items-center justify-center flex-shrink-0">
                <span className="text-amber-400 text-sm">🤝</span>
              </span>
              <span className="text-amber-200 font-semibold text-xs">
                Как работает голосование
              </span>
            </span>
            {isOpen ? (
              <FiChevronUp className="w-4 h-4 text-amber-400/70 group-hover:text-amber-300 transition" />
            ) : (
              <FiChevronDown className="w-4 h-4 text-amber-400/70 group-hover:text-amber-300 transition" />
            )}
          </button>

          {isOpen && (
            <div className="mt-3 pl-9 space-y-3 text-xs text-amber-300/90 leading-relaxed">
              <p>
                <span className="text-amber-200 font-semibold">
                  Голос — это обязательство участвовать.
                </span>{" "}
                Если тимлид создаст реальный проект на основе вашей заявки или
                заявки, за которую вы голосовали, вы попадёте в команду.
              </p>

              <p>
                Тимлид может кого-то исключить на этапе формирования команды,
                если ваш уровень, навыки или специализация не соответствуют
                проекту. Отнеситесь к этому спокойно и с пониманием. Начните с
                простых проектов — так вы поднимете рейтинг, репутацию и навыки.
              </p>

              <div>
                <p className="text-amber-200 font-semibold mb-1">
                  Если вы создаёте голосуемый проект:
                </p>
                <ul className="list-disc list-inside space-y-1.5 marker:text-amber-400/50">
                  <li>
                    Любой может предложить проект. Но если вы — разработчик, вам
                    нужно дождаться, пока его примет тимлид.
                  </li>
                  <li>
                    При создании проекта вы автоматически голосуете за него.
                  </li>
                  <li>
                    Вы можете снять свой голос, если передумали участвовать, но
                    всё равно останетесь инициатором проекта.
                  </li>
                  <li>
                    Инициированные вами проекты всегда видны в вашем профиле —
                    участвуете вы в них или нет. Это помогает другим участникам
                    лучше вас узнать.
                  </li>
                  <li>
                    Одновременно можно вести не более трёх активных проектов.
                    Дождитесь, пока тимлид закроет один из них, создав реальный
                    проект, либо пока проект не уйдёт в архив.
                  </li>
                  <li>
                    Проект архивируется через 14 дней без тимлида или без
                    достаточного количества участников. Из архива его можно
                    вернуть и снова открыть голосование.
                  </li>
                </ul>
              </div>
            </div>
          )}
        </div>
      </ForCertainRole>

      {/* === Блок для РАЗРАБОТЧИКА === */}
      <ForCertainRole role="TEAMLEAD">
        <div className="mt-3 bg-amber-500/5 border border-amber-500/20 rounded-xl p-4 max-w-2xl">
          <button
            onClick={() => setIsOpen((v) => !v)}
            className="flex items-center justify-between w-full group"
          >
            <span className="flex items-center gap-2">
              <span className="w-7 h-7 rounded-full bg-amber-500/10 flex items-center justify-center flex-shrink-0">
                <span className="text-amber-400 text-sm">🤝</span>
              </span>
              <span className="text-amber-200 font-semibold text-xs">
                Как работает голосование
              </span>
            </span>
            {isOpen ? (
              <FiChevronUp className="w-4 h-4 text-amber-400/70 group-hover:text-amber-300 transition" />
            ) : (
              <FiChevronDown className="w-4 h-4 text-amber-400/70 group-hover:text-amber-300 transition" />
            )}
          </button>

          {isOpen && (
            <div className="mt-3 pl-9 space-y-3 text-xs text-amber-300/90 leading-relaxed">
              <p>
                Любой может предложить проект. Если за проект проголосовало
                много разработчиков — это не значит, что тимлид возьмёт всех. Он
                выберет только тех, кто соответствует ожиданиям команды.
              </p>

              <p>
                При создании или принятии проекта вы автоматически голосуете за
                него. Вы можете снять свой голос, если передумали участвовать, —
                но останетесь инициатором проекта.
              </p>

              <p className="text-amber-200/80">
                ⚠️ Если вы покидаете проект, в котором уже собралось достаточно
                участников, без веской причины — это может снизить ваш рейтинг.
                Будьте верны участникам.
              </p>

              <div>
                <ul className="list-disc list-inside space-y-1.5 marker:text-amber-400/50">
                  <li>
                    Инициированные вами проекты всегда видны в вашем профиле —
                    участвуете вы в них или нет. Это помогает другим лучше вас
                    узнать.
                  </li>
                  <li>
                    Одновременно можно вести не более трёх активных проектов.
                    Дождитесь, пока тимлид закроет один из них, создав реальный
                    проект, либо пока проект не уйдёт в архив.
                  </li>
                  <li>
                    Проект архивируется через 14 дней без тимлида или без
                    достаточного количества участников. Из архива его можно
                    вернуть и снова открыть голосование.
                  </li>

                  <li>
                    <span className="text-emerald-700 font-bold text-[14px]">
                      Чтобы начать реальный проект
                    </span>
                    , создайте на главной странице его на основе текущего голосования
                    <span className="text-emerald-600">
                      {" "}
                      и обязятельно добавьте все необходимые позиции для
                      выбранных разработчиков проекта.{" "}
                    </span>{" "}
                    Выбранным разработчикам отправится приглашение со ссылкой.
                    Они выберут свои позиции и отправять вам запрос на
                    присоединение. Следите за запросами в уведомлениях. Если
                    нужно оставьте открытыми побольше позиций чем выбранное
                    колличество участников. Так к вашему могут присоединится и
                    другие разработчики на плафторме.{" "} Вы может в любой момент корректировать проект. 
                  </li>
                </ul>
              </div>
            </div>
          )}
        </div>
      </ForCertainRole>
    </>
  );
};