"use client";
"use client";

import { useMemo } from "react";
import { FiCode } from "react-icons/fi";
import { User } from "@/api/auth/types";
import { TechIcon } from "@/components/ui/techStackLists/TechIcon";
import {
  getTechEntry,
  normalizeTechnolgiesList,
} from "@/constants/technologies";
import { TechDefinition } from "@/constants/types";

interface ProfileTechStackCardProps {
  user: User;
}

interface ResolvedTechItem {
  key: string;
  label: string;
  tech: TechDefinition | string;
}

export const ProfileTechStackCard = ({ user }: ProfileTechStackCardProps) => {
  const items = useMemo<ResolvedTechItem[]>(() => {
    const normalized = normalizeTechnolgiesList(user.techStack);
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
  }, [user.techStack]);

  if (items.length === 0) return null;

  return (
    <section
      aria-label="Стек технологий"
      className="rounded-2xl border card-primary p-0 overflow-hidden"
    >
      <div className="px-5 py-3.5 border-b border-gray-800/80 flex items-center justify-between gap-2">
        <h3 className="text-sm font-semibold text-white flex items-center gap-2 min-w-0">
          <FiCode className="w-4 h-4 text-blue-400 shrink-0" />
          <span className="truncate">Стек технологий</span>
        </h3>
        <span className="text-xs font-medium text-gray-400 tabular-nums shrink-0">
          {items.length}
        </span>
      </div>

      <div className="p-4 sm:p-5">
        <ul className="flex flex-wrap">
          {items.map((item) => (
            <li
              key={item.key}
              title={item.label}
              className="flex cursor-pointer items-center gap-2 min-w-0 px-2 py-1.5 rounded-lg hover:bg-white/[0.04] transition-colors"
            >
              <TechIcon tech={item.tech} size={18} />
              <span className="text-xs sm:text-[13px] font-medium text-gray-200 truncate">
                {item.label}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};