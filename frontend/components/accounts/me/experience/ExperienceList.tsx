"use client";
import { Pagination } from "@/components/ui/Pagination";

import { useEffect, useMemo, useRef } from "react";

import { usePagination } from "@/hooks/usePagination";
import { UserExperienceType } from "./types";
import { ExperienceCard } from "./ExperienceCard";


interface ExperienceListProps {
  experiences: UserExperienceType[];
  onEdit?: (exp: UserExperienceType, id: string) => void;
  onDelete?: (id: string) => void;
}



const PAGE_SIZE = 3;

export const ExperienceList = ({
  experiences,
  onEdit,
  onDelete,
}: ExperienceListProps) => {
  const listRef = useRef<HTMLUListElement>(null);

  const pagination = usePagination({ initialLimit: PAGE_SIZE });
  const { page, limit, totalPages, goToPage, setTotalItems, resetPage } =
    pagination;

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

  const handlePageChange = (target: number) => {
    goToPage(target);
    listRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section>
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
