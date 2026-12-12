"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import {
  FiCheckSquare,
  FiChevronDown,
  FiChevronUp,
  FiInfo,
  FiPlus,
} from "react-icons/fi";
import { useGetAllVotingProjects } from "@/api/project-votes_api/project_votes.hooks";
import type { VotingProjectStatus } from "@/api/project-votes_api/types";
import ForCertainRole from "@/components/common/ForCertainRole";
import { VotesGridSkeleton } from "@/components/skeletons/VotesPagesSkeleton";
import { Pagination } from "@/components/ui/Pagination";
import { PrimaryButton } from "@/components/ui/PrimaryButton";
import { useAppUserData } from "@/contexts/AppUserDataContext";
import { useDebounce } from "@/hooks/data/useDebounce";
import { usePagination } from "@/hooks/usePagination";
import { VOTE_TECH_PRESETS, pluralizeRu } from "./constants";
import {
  VotingFilters,
  type VoteSortField,
  type VoteSortOrder,
} from "./VotesFilters";
import { VotesCard } from "./votesCard/VotesCard";

export const VotesMainContainer = () => {
  const router = useRouter();
  const { user } = useAppUserData();

  const [searchInput, setSearchInput] = useState("");
  const debouncedSearch = useDebounce(searchInput, 450);

  const [status, setStatus] = useState<VotingProjectStatus | undefined>(
    undefined,
  );
  const [techStack, setTechStack] = useState<string[]>([]);
  const [sortBy, setSortBy] = useState<VoteSortField>("votes");
  const [sortOrder, setSortOrder] = useState<VoteSortOrder>("desc");
  const [onlyMine, setOnlyMine] = useState(false);

  const { page, limit, totalPages, setTotalItems, goToPage, resetPage } =
    usePagination({ initialPage: 1, initialLimit: 8 });

  const { data, isLoading, isFetching, isError, refetch } =
    useGetAllVotingProjects({
      page,
      limit,
      techStack: techStack.length > 0 ? techStack.join(", ") : undefined,
      search: debouncedSearch || undefined,
      status: status || undefined,
      initiatorId: onlyMine && user?.id ? user.id : undefined,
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

  const hasActiveFilters = Boolean(
    debouncedSearch || status || techStack.length > 0 || onlyMine,
  );

  const clearFilters = () => {
    setSearchInput("");
    setStatus(undefined);
    setTechStack([]);
    setOnlyMine(false);
  };

  const toggleTechStack = (tech: string) => {
    setTechStack((prev) =>
      prev.includes(tech) ? prev.filter((t) => t !== tech) : [...prev, tech],
    );
  };

  const addCustomTech = (tech: string) => {
    setTechStack((prev) => (prev.includes(tech) ? prev : [...prev, tech]));
  };

  const goToCreateVote = () => {
    router.push("/profile/votes/create");
  };

  return (
    <div className="w-full mx-auto px-3 sm:px-4 py-6 space-y-6">
      {/* Header Row */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-3 flex-wrap">
            <h1 className="text-2xl sm:text-3xl font-bold text-white [text-wrap:balance]">
              Голосование за проекты
            </h1>
            {!isLoading && (
              <span className="text-xs text-gray-400 tabular-nums">
                · {totalItems}{" "}
                {pluralizeRu(totalItems, ["заявка", "заявки", "заявок"])}
              </span>
            )}
          </div>
          <p className="text-sm text-gray-400 max-w-2xl">
            Голосуйте за проекты, в которых вы действительно готовы участвовать.
            Тимлиды видят спрос сообщества и запускают востребованные команды.
          </p>
        </div>

        <PrimaryButton
          onClick={goToCreateVote}
          className="whitespace-nowrap shrink-0 self-start sm:self-auto"
        >
          <FiPlus className="w-4 h-4" />
          <span>Предложить проект</span>
        </PrimaryButton>
      </div>

      {/* Role-aware Rules Collapsible */}
      <VotingRulesCollapsible />

      {/* Filters */}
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
        availableTechStack={VOTE_TECH_PRESETS}
        onToggleTechStack={toggleTechStack}
        onAddCustomTech={addCustomTech}
        onlyMine={onlyMine}
        onToggleOnlyMine={() => setOnlyMine((prev) => !prev)}
        hasActiveFilters={hasActiveFilters}
        totalItems={totalItems}
        onClearFilters={clearFilters}
      />

      {/* Content */}
      {isLoading && !data ? (
        <VotesGridSkeleton />
      ) : isError ? (
        <div className="rounded-2xl bg-[var(--card-primary)] border border-[var(--border-card)] p-10 text-center space-y-3">
          <p className="text-sm text-gray-300">
            Не удалось загрузить заявки на голосование.
          </p>
          <button
            type="button"
            onClick={() => refetch()}
            className="px-4 py-2 rounded-xl bg-white/[0.06] hover:bg-white/[0.1] text-sm text-white transition cursor-pointer"
          >
            Повторить
          </button>
        </div>
      ) : projects.length === 0 ? (
        <div className="rounded-2xl bg-[var(--card-primary)] border border-[var(--border-card)] p-12 text-center space-y-4">
          <div className="w-12 h-12 rounded-2xl bg-white/[0.04] border border-white/[0.08] flex items-center justify-center mx-auto">
            <FiCheckSquare className="w-5 h-5 text-gray-400" />
          </div>
          <div className="space-y-1 max-w-md mx-auto">
            <h2 className="text-base font-semibold text-white">
              {hasActiveFilters
                ? "По выбранным фильтрам ничего не найдено"
                : "Заявок пока нет"}
            </h2>
            <p className="text-sm text-gray-400">
              {hasActiveFilters
                ? "Попробуйте ослабить фильтры или сбросить поиск."
                : "Станьте первым, кто предложит идею командного проекта."}
            </p>
          </div>
          {hasActiveFilters ? (
            <button
              type="button"
              onClick={clearFilters}
              className="px-4 py-2 rounded-xl bg-white/[0.06] hover:bg-white/[0.1] text-sm text-white transition cursor-pointer"
            >
              Сбросить фильтры
            </button>
          ) : (
            <PrimaryButton onClick={goToCreateVote} className="mx-auto">
              <FiPlus className="w-4 h-4" />
              <span>Предложить первый проект</span>
            </PrimaryButton>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-5 items-stretch">
          {projects.map((project) => (
            <VotesCard
              key={project.id}
              votingProject={project}
              selectedTechStack={techStack}
              onTechClick={toggleTechStack}
            />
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

export default VotesMainContainer;

const VotingRulesCollapsible = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <ForCertainRole role="DEVELOPER">
        <div className="bg-[var(--card-primary)] border border-[var(--border-card)] rounded-2xl px-4 py-3">
          <button
            type="button"
            onClick={() => setIsOpen((v) => !v)}
            aria-expanded={isOpen}
            className="flex items-center justify-between w-full group cursor-pointer"
          >
            <span className="flex items-center gap-2 text-xs font-medium text-gray-300 group-hover:text-white transition-colors">
              <FiInfo className="w-4 h-4 text-blue-400 shrink-0" />
              <span>Как работает голосование для разработчиков</span>
            </span>
            {isOpen ? (
              <FiChevronUp className="w-4 h-4 text-gray-500 group-hover:text-gray-300 transition" />
            ) : (
              <FiChevronDown className="w-4 h-4 text-gray-500 group-hover:text-gray-300 transition" />
            )}
          </button>

          {isOpen && (
            <div className="mt-3 pt-3 border-t border-white/[0.06] space-y-2.5 text-xs text-gray-400 leading-relaxed">
              <p>
                <span className="text-gray-200 font-medium">
                  Голос — это готовность участвовать.
                </span>{" "}
                Если тимлид запустит реальный проект по заявке, за которую вы
                голосовали, вы получите приглашение в команду.
              </p>
              <ul className="list-disc list-inside space-y-1 marker:text-gray-600">
                <li>
                  Предложить проект может любой разработчик — затем он ожидает
                  тимлида.
                </li>
                <li>
                  При создании заявки голос засчитывается автоматически; его
                  можно снять позже.
                </li>
                <li>
                  Одновременно можно вести до трёх активных заявок. Заявки без
                  тимлида автоматически переходят в архив через 14 дней, откуда
                  их можно вернуть.
                </li>
              </ul>
            </div>
          )}
        </div>
      </ForCertainRole>

      <ForCertainRole role="TEAMLEAD">
        <div className="bg-[var(--card-primary)] border border-[var(--border-card)] rounded-2xl px-4 py-3">
          <button
            type="button"
            onClick={() => setIsOpen((v) => !v)}
            aria-expanded={isOpen}
            className="flex items-center justify-between w-full group cursor-pointer"
          >
            <span className="flex items-center gap-2 text-xs font-medium text-gray-300 group-hover:text-white transition-colors">
              <FiInfo className="w-4 h-4 text-blue-400 shrink-0" />
              <span>Как работает голосование для тимлидов</span>
            </span>
            {isOpen ? (
              <FiChevronUp className="w-4 h-4 text-gray-500 group-hover:text-gray-300 transition" />
            ) : (
              <FiChevronDown className="w-4 h-4 text-gray-500 group-hover:text-gray-300 transition" />
            )}
          </button>

          {isOpen && (
            <div className="mt-3 pt-3 border-t border-white/[0.06] space-y-2.5 text-xs text-gray-400 leading-relaxed">
              <p>
                Выберите заявку сообщества или предложите собственную — при
                принятии вы закрепляетесь тимлидом и можете сформировать состав
                из проголосовавших разработчиков.
              </p>
              <ul className="list-disc list-inside space-y-1 marker:text-gray-600">
                <li>
                  На этапе запуска можно выбрать подходящих участников и указать
                  ссылку на созданный проект с нужными позициями.
                </li>
                <li>
                  Выбранным разработчикам сразу отправляется приглашение с
                  ссылкой на отклик.
                </li>
                <li>
                  Если покидаете заявку, её можно передать другому участнику или
                  вернуть статус поиска тимлида.
                </li>
              </ul>
            </div>
          )}
        </div>
      </ForCertainRole>
    </>
  );
};
