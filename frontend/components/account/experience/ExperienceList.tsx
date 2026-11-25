// components/profile/experience/ExperienceList.tsx
"use client";
import { Pagination } from "@/components/ui/Pagination";
import { ExperienceCard } from "./ExperienceCard";
import { UserExperienceType } from "./types";

import { useEffect, useMemo, useRef, useState } from "react";
import { FiBriefcase, FiPlus } from "react-icons/fi";
import { usePagination } from "@/hooks/usePagination";


interface ExperienceListProps {
  experiences: UserExperienceType[];
  onEdit?: (exp: UserExperienceType, id: string) => void;
  onDelete?: (id: string) => void;
  onAdd?: () => void;
  readOnly?: boolean;
}

const MS_IN_MONTH = 30.4375 * 24 * 60 * 60 * 1000;

const plural = (n: number, forms: [string, string, string]): string => {
  const mod10 = n % 10;
  const mod100 = n % 100;
  if (mod10 === 1 && mod100 !== 11) return forms[0];
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return forms[1];
  return forms[2];
};

const formatDuration = (totalMonths: number): string => {
  if (totalMonths < 1) return "меньше месяца";
  const years = Math.floor(totalMonths / 12);
  const months = totalMonths % 12;

  const parts: string[] = [];
  if (years > 0)
    parts.push(`${years} ${plural(years, ["год", "года", "лет"])}`);
  if (months > 0)
    parts.push(`${months} ${plural(months, ["месяц", "месяца", "месяцев"])}`);
  return parts.join(" ");
};

const calcTotalMonths = (list: UserExperienceType[]): number => {
  const now = Date.now();

  const intervals = list
    .map((e) => ({
      start: new Date(e.startDate).getTime(),
      end: e.isCurrent || !e.endDate ? now : new Date(e.endDate).getTime(),
    }))
    .filter(
      ({ start, end }) =>
        Number.isFinite(start) && Number.isFinite(end) && end >= start,
    )
    .sort((a, b) => a.start - b.start);

  let total = 0;
  let curStart: number | null = null;
  let curEnd = 0;

  for (const { start, end } of intervals) {
    if (curStart === null) {
      curStart = start;
      curEnd = end;
    } else if (start <= curEnd) {
      curEnd = Math.max(curEnd, end);
    } else {
      total += curEnd - curStart;
      curStart = start;
      curEnd = end;
    }
  }
  if (curStart !== null) total += curEnd - curStart;

  return Math.floor(total / MS_IN_MONTH);
};

const PAGE_SIZE = 3;

export const ExperienceList = ({
  experiences,
  onEdit,
  onDelete,
  onAdd,
  readOnly = false,
}: ExperienceListProps) => {
  const listRef = useRef<HTMLUListElement>(null);

  const pagination = usePagination({ initialLimit: PAGE_SIZE });
  const { page, limit, totalPages, goToPage, setTotalItems, resetPage } =
    pagination;

  const totalMonths = useMemo(() => calcTotalMonths(experiences), [experiences]);
  const companiesCount = useMemo(
    () =>
      new Set(experiences.map((e) => e.companyName.trim().toLowerCase())).size,
    [experiences],
  );

  useEffect(() => {
    setTotalItems(experiences.length);
  }, [experiences.length, setTotalItems]);

  useEffect(() => {
    resetPage();
  }, [experiences.length, resetPage]);

  const visible = useMemo(
    () => experiences.slice((page - 1) * limit, page * limit),
    [experiences, page, limit],
  );

  const from = experiences.length === 0 ? 0 : (page - 1) * limit + 1;
  const to = Math.min(page * limit, experiences.length);

  const handlePageChange = (target: number) => {
    goToPage(target);
    listRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  if (experiences.length === 0) {
    return (
      <div className="flex flex-col items-center text-center gap-3 py-10 px-4 rounded-xl border border-dashed border-gray-800 bg-gray-900/30">
        <div className="w-12 h-12 rounded-full bg-gray-800/70 flex items-center justify-center">
          <FiBriefcase className="w-5 h-5 text-gray-500" />
        </div>
        <div>
          <p className="text-sm font-medium text-gray-200">
            Опыт работы пока не добавлен
          </p>
          <p className="text-xs text-gray-500 mt-1 max-w-xs">
            {readOnly
              ? "Пользователь ещё не добавил записи об опыте работы"
              : "Добавьте места работы, чтобы другие видели ваш путь и стек"}
          </p>
        </div>
        {!readOnly && onAdd && (
          <button
            type="button"
            onClick={onAdd}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 mt-1 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium transition"
          >
            <FiPlus className="w-4 h-4" />
            Добавить место работы
          </button>
        )}
      </div>
    );
  }

  return (
    <section aria-label="Опыт работы" className="space-y-5">
      {/* ============ Сводка ============ */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-x-5 gap-y-1 text-sm">
          <div>
            <span className="text-gray-500">Общий опыт: </span>
            <span className="font-medium text-white">
              {formatDuration(totalMonths)}
            </span>
          </div>
          <div>
            <span className="text-gray-500">
              {plural(companiesCount, ['Компания', 'Компании', 'Компаний'])}:{' '}
            </span>
            <span className="font-medium text-white tabular-nums">
              {companiesCount}
            </span>
          </div>
        </div>

        {totalPages > 1 && (
          <span className="text-xs text-gray-500 tabular-nums">
            Показано {from}–{to} из {experiences.length}
          </span>
        )}
      </div>

      {/* ============ Список текущей страницы ============ */}
      <ul ref={listRef} className="space-y-3 scroll-mt-4">
        {visible.map((exp) => (
          <li key={exp.id}>
            <ExperienceCard
              experience={exp}
              onEdit={onEdit}
              onDelete={onDelete}
            />
          </li>
        ))}
      </ul>

      {/* ============ Пагинация ============ */}
      {totalPages > 1 && (
        <div className="flex justify-center">
          <Pagination
            page={page}
            totalPages={totalPages}
            onPageChange={handlePageChange}
            disabled={false}
          />
        </div>
      )}
    </section>
  );
};