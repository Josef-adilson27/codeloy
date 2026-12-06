"use client";

import { useEffect, useMemo, useRef } from "react";
import { Pagination } from "@/components/ui/Pagination";
import { usePagination } from "@/hooks/usePagination";
import { ExperienceCard } from "./ExperienceCard";
import { UserExperienceType } from "./types";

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

  const { page, limit, totalPages, goToPage, setTotalItems, resetPage } =
    usePagination({ initialLimit: PAGE_SIZE });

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
      <ul ref={listRef} className="space-y-3 scroll-mt-4">
        {visible.map((exp, index) => (
          <li key={exp.id ?? `${exp.companyName}-${exp.startDate}-${index}`}>
            <ExperienceCard
              experience={exp}
              onEdit={onEdit}
              onDelete={onDelete}
            />
          </li>
        ))}
      </ul>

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