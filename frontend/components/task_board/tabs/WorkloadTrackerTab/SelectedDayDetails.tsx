import { FiCheckCircle } from "react-icons/fi";
import { DayCalendarEntry } from "./types";
import { statusConfig } from "../../taskCard/card.config";


interface SelectedDayDetailsProps {
  date: string;
  entry: DayCalendarEntry;
}

export const SelectedDayDetails = ({
  date,
  entry,
}: SelectedDayDetailsProps) => {
  return (
    <div className="rounded-lg border border-gray-800/70 bg-black/25 p-3 space-y-2.5">
      <div className="flex items-center justify-between text-xs">
        <span className="font-medium text-white">{date}</span>

        <span className="text-gray-500 tabular-nums">
          Срок: {entry.dueTasks.length} · Завершено:{" "}
          {entry.completedTasks.length}
        </span>
      </div>

      {entry.dueTasks.length === 0 &&
      entry.completedTasks.length === 0 ? (
        <p className="text-xs text-gray-500 py-2">
          На эту дату нет запланированных сроков или завершённых задач.
        </p>
      ) : (
        <div className="space-y-2 max-h-52 overflow-y-auto custom-scrollbar pr-1">
          {entry.completedTasks.map((task) => (
            <div
              key={`done-${task.id}`}
              className="flex items-center justify-between gap-2 text-xs rounded-md bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-1.5"
            >
              <div className="flex items-center gap-2 min-w-0">
                <FiCheckCircle className="w-3.5 h-3.5 text-emerald-400 shrink-0" />

                <span className="text-emerald-200 font-mono shrink-0">
                  #{task.taskNumber}
                </span>

                <span className="text-gray-200 truncate">
                  {task.title}
                </span>
              </div>

              <span className="text-[11px] text-gray-400 shrink-0">
                {task.assignee?.user.name ?? "Без исп."}
              </span>
            </div>
          ))}

          {entry.dueTasks.map((task) => {
            const cfg = statusConfig[task.status];

            return (
              <div
                key={`due-${task.id}`}
                className={`flex items-center justify-between gap-2 text-xs rounded-md border px-2.5 py-1.5 ${
                  task.isOverdue
                    ? "bg-rose-500/10 border-rose-500/25"
                    : "bg-gray-800/40 border-gray-700/40"
                }`}
              >
                <div className="flex items-center gap-2 min-w-0">
                  <span
                    className={`w-2 h-2 rounded-full shrink-0 ${cfg.dot}`}
                  />

                  <span className="text-gray-400 font-mono shrink-0">
                    #{task.taskNumber}
                  </span>

                  <span className="text-gray-200 truncate">
                    {task.title}
                  </span>
                </div>

                <span className="text-[11px] text-gray-400 shrink-0">
                  {task.assignee?.user.name ?? "Без исп."}
                </span>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};