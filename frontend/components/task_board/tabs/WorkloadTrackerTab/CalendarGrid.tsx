
import type { CalendarCell, DayCalendarEntry } from "./types";
import { WEEKDAYS_RU } from "./utils";


interface CalendarGridProps {
  calendarCells: CalendarCell[];
  calendarIndex: Map<string, DayCalendarEntry>;
  todayKey: string;
  selectedDayKey: string;
  onSelectDay: (dateKey: string) => void;
}

export const CalendarGrid = ({
  calendarCells,
  calendarIndex,
  todayKey,
  selectedDayKey,
  onSelectDay,
}: CalendarGridProps) => {
  return (
    <div>
      <div className="grid grid-cols-7 gap-1 mb-1.5">
        {WEEKDAYS_RU.map((day) => (
          <div
            key={day}
            className="text-center text-[11px] font-medium text-gray-500 py-1"
          >
            {day}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-1">
        {calendarCells.map((cell) => {
          const entry = calendarIndex.get(cell.dateKey);
          const dueCount = entry?.dueTasks.length ?? 0;
          const doneCount = entry?.completedTasks.length ?? 0;

          const hasOverdue = Boolean(
            entry?.dueTasks.some(
              (task) => task.isOverdue && task.status !== "COMPLETED",
            ),
          );

          const isToday = cell.dateKey === todayKey;
          const isSelected = cell.dateKey === selectedDayKey;

          return (
            <button
              key={cell.dateKey}
              type="button"
              onClick={() => onSelectDay(cell.dateKey)}
              className={`min-h-[54px] p-1.5 rounded-lg border text-left flex flex-col justify-between transition cursor-pointer ${
                isSelected
                  ? "border-blue-500 bg-blue-500/15"
                  : isToday
                    ? "border-sky-500/50 bg-sky-500/10"
                    : cell.inCurrentMonth
                      ? "border-gray-800/60 bg-black/20 hover:bg-gray-800/40"
                      : "border-transparent bg-transparent opacity-40 hover:opacity-70"
              }`}
            >
              <span
                className={`text-xs tabular-nums ${
                  isSelected || isToday
                    ? "text-white font-semibold"
                    : "text-gray-300"
                }`}
              >
                {cell.day}
              </span>

              {(dueCount > 0 || doneCount > 0) && (
                <div className="flex flex-wrap items-center gap-1 mt-1">
                  {doneCount > 0 && (
                    <span
                      className="px-1 rounded text-[10px] font-medium bg-emerald-500/20 text-emerald-300 tabular-nums"
                      title={`Завершено: ${doneCount}`}
                    >
                      ✓{doneCount}
                    </span>
                  )}

                  {dueCount > 0 && (
                    <span
                      className={`px-1 rounded text-[10px] font-medium tabular-nums ${
                        hasOverdue
                          ? "bg-rose-500/25 text-rose-300"
                          : "bg-amber-500/20 text-amber-300"
                      }`}
                      title={`Срок задач: ${dueCount}`}
                    >
                      {dueCount}
                    </span>
                  )}
                </div>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};