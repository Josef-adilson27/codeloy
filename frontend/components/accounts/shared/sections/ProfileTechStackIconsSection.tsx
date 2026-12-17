"use client";

import { useMemo } from "react";
import { FiCode } from "react-icons/fi";
import { TechIcon } from "@/components/ui/techStackLists/TechIcon";
import {
  getTechEntry,
  normalizeTechnolgiesList,
} from "@/constants/technologies";
import { TechDefinition } from "@/constants/types";
import { ProfileEmptyState } from "../layout/ProfileEmptyState";
import { ProfileSection } from "../layout/ProfileSection";

interface ProfileTechStackIconsSectionProps {
  techStack: readonly string[] | string | null | undefined;
  isOwner?: boolean;
  className?: string;
}

interface ResolvedTechItem {
  key: string;
  label: string;
  tech: TechDefinition | string;
}

const formatTechCountLabel = (count: number): string => {
  const mod10 = count % 10;
  const mod100 = count % 100;

  if (mod10 === 1 && mod100 !== 11) return `${count} технология`;
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) {
    return `${count} технологии`;
  }
  return `${count} технологий`;
};

export const ProfileTechStackIconsSection = ({
  techStack,
  isOwner = false,
  className = "",
}: ProfileTechStackIconsSectionProps) => {
  const items = useMemo<ResolvedTechItem[]>(() => {
    const normalized = normalizeTechnolgiesList(techStack);
    const seen = new Set<string>();
    const result: ResolvedTechItem[] = [];

    for (const rawName of normalized) {
      const entry = getTechEntry(rawName);
      const label = entry?.name ?? rawName;
      const dedupeKey = label.toLowerCase();

      if (seen.has(dedupeKey)) continue;
      seen.add(dedupeKey);

      result.push({
        key: dedupeKey,
        label,
        tech: entry ?? rawName,
      });
    }

    return result;
  }, [techStack]);

  const headerAction =
    items.length > 0 ? (
      <span className="inline-flex items-center px-2.5 py-1 rounded-lg bg-gray-900/70 border border-gray-800 text-xs font-medium text-gray-300 tabular-nums">
        {formatTechCountLabel(items.length)}
      </span>
    ) : null;

  return (
    <ProfileSection
      title="Стек технологий"
      subtitle="Полный список технологий и инструментов профиля"
      icon={FiCode}
      headerAction={headerAction}
      className={className}
    >
      {items.length === 0 ? (
        <ProfileEmptyState
          icon={FiCode}
          title="Технологии не указаны"
          subtitle={
            isOwner
              ? "Добавьте технологии в профиле, чтобы показать весь ваш стек"
              : "Пользователь ещё не указал используемые технологии"
          }
        />
      ) : (
        <ul
          className="flex flex-wrap items-center gap-2.5 sm:gap-3"
          aria-label="Стек технологий"
        >
          {items.map((item) => (
            <li key={item.key}>
              <div
                title={item.label}
                aria-label={item.label}
                className="flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 rounded-xl bg-gray-900/70 border border-gray-800/90 hover:border-blue-500/40 hover:bg-gray-800/80 transition-[transform,background-color,border-color] duration-150 hover:-translate-y-0.5"
              >
                <TechIcon tech={item.tech} size={26} />
              </div>
            </li>
          ))}
        </ul>
      )}
    </ProfileSection>
  );
};
