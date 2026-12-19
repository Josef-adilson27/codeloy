import { FiUsers } from "react-icons/fi";

import type { MemberWorkloadRow } from "./types";
import { MemberWorkloadCard } from "./MemberWorkloadCard";

interface MemberWorkloadSectionProps {
  memberRows: MemberWorkloadRow[];
  maxLoad: number;
  selectedMemberId: string;
  unassignedCount: number;
}

export const MemberWorkloadSection = ({
  memberRows,
  maxLoad,
  selectedMemberId,
  unassignedCount,
}: MemberWorkloadSectionProps) => {
  return (
    <section className="rounded-xl border border-gray-800/70 bg-gray-900/40 p-4 space-y-3">
      <div className="flex items-center justify-between gap-2 pb-2 border-b border-gray-800/60">
        <h4 className="text-sm font-semibold text-white flex items-center gap-2">
          <FiUsers className="w-4 h-4 text-blue-400" />
          Загрузка участников
        </h4>

        <span className="text-xs text-gray-500 tabular-nums">
          {memberRows.length} чел.
        </span>
      </div>

      {selectedMemberId === "UNASSIGNED" ? (
        <div className="py-6 text-sm text-gray-400 text-center">
          Задач без исполнителя:{" "}
          <span className="text-white font-semibold tabular-nums">
            {unassignedCount}
          </span>
        </div>
      ) : memberRows.length === 0 ? (
        <div className="py-10 text-center text-sm text-gray-500">
          Нет данных по участникам команды
        </div>
      ) : (
        <div className="space-y-3">
          {memberRows.map((row) => (
            <MemberWorkloadCard
              key={row.userId}
              row={row}
              maxLoad={maxLoad}
            />
          ))}
        </div>
      )}

      <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-gray-800/50 text-[11px] text-gray-500">
        <span className="inline-flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-emerald-500" />
          Завершено
        </span>

        <span className="inline-flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-purple-500" />
          Ревью
        </span>

        <span className="inline-flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-amber-500" />
          В работе
        </span>

        <span className="inline-flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-blue-500" />
          К выполнению
        </span>

        <span className="inline-flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-gray-500" />
          Бэклог
        </span>
      </div>
    </section>
  );
};