
import { UserAvatar } from "@/components/ui/UserAvatar";
import type { MemberWorkloadRow } from "./types";
import { getRoleLabel } from "@/components/ui/chat/input/utils";


interface MemberWorkloadCardProps {
  row: MemberWorkloadRow;
  maxLoad: number;
}

export const MemberWorkloadCard = ({
  row,
  maxLoad,
}: MemberWorkloadCardProps) => {
  const barPercent = (count: number) => `${(count / maxLoad) * 100}%`;

  return (
    <div className="rounded-lg border border-gray-800/60 bg-black/20 p-3 space-y-2.5">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 min-w-0">
          <UserAvatar
            src={row.avatar ?? undefined}
            name={row.name}
            size={32}
            className="w-8 h-8 shrink-0"
          />

          <div className="min-w-0">
            <div className="text-sm font-medium text-white truncate">
              {row.name}
            </div>

            <div className="text-[11px] text-gray-500">
              {getRoleLabel(row.role)}
              {row.estimatedHours > 0
                ? ` · оценка ${row.estimatedHours} ч`
                : ""}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3 text-xs tabular-nums shrink-0">
          <div className="text-right">
            <div className="font-semibold text-emerald-400">
              {row.completed}
            </div>
            <div className="text-[10px] text-gray-500">готово</div>
          </div>

          <div className="text-right">
            <div className="font-semibold text-amber-400">
              {row.totalActive}
            </div>
            <div className="text-[10px] text-gray-500">в работе</div>
          </div>

          {row.overdue > 0 && (
            <div className="text-right">
              <div className="font-semibold text-rose-400">
                {row.overdue}
              </div>
              <div className="text-[10px] text-gray-500">просроч.</div>
            </div>
          )}
        </div>
      </div>

      {/* Stacked progress bar */}
      <div className="h-2 w-full rounded-full bg-gray-800/80 overflow-hidden flex">
        {row.completed > 0 && (
          <div
            className="h-full bg-emerald-500 transition-all"
            style={{ width: barPercent(row.completed) }}
            title={`Завершено: ${row.completed}`}
          />
        )}

        {row.review > 0 && (
          <div
            className="h-full bg-purple-500 transition-all"
            style={{ width: barPercent(row.review) }}
            title={`На ревью: ${row.review}`}
          />
        )}

        {row.inProgress > 0 && (
          <div
            className="h-full bg-amber-500 transition-all"
            style={{ width: barPercent(row.inProgress) }}
            title={`В работе: ${row.inProgress}`}
          />
        )}

        {row.todo > 0 && (
          <div
            className="h-full bg-blue-500 transition-all"
            style={{ width: barPercent(row.todo) }}
            title={`К выполнению: ${row.todo}`}
          />
        )}

        {row.backlog > 0 && (
          <div
            className="h-full bg-gray-500 transition-all"
            style={{ width: barPercent(row.backlog) }}
            title={`Бэклог: ${row.backlog}`}
          />
        )}
      </div>

      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-gray-400 tabular-nums">
        <span>Готово: {row.completed}</span>
        <span>Ревью: {row.review}</span>
        <span>В работе: {row.inProgress}</span>
        <span>К выполнению: {row.todo}</span>
        <span>Бэклог: {row.backlog}</span>
      </div>
    </div>
  );
};