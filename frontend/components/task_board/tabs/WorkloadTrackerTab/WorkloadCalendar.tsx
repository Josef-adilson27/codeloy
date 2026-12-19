import { FiCalendar, FiChevronLeft, FiChevronRight } from "react-icons/fi";

import type { CalendarCell, DayCalendarEntry } from "./types";

import { CalendarGrid } from "./CalendarGrid";
import { SelectedDayDetails } from "./SelectedDayDetails";
import { MONTH_NAMES_RU } from "./utils";

interface WorkloadCalendarProps {
  calendarMonth: Date;
  calendarCells: CalendarCell[];
  calendarIndex: Map<string, DayCalendarEntry>;
  todayKey: string;
  selectedDayKey: string;
  selectedDayEntry: DayCalendarEntry;
  formattedSelectedDay: string;
  onGoToToday: () => void;
  onShiftMonth: (delta: number) => void;
  onSelectDay: (dateKey: string) => void;
}

export const WorkloadCalendar = ({
  calendarMonth,
  calendarCells,
  calendarIndex,
  todayKey,
  selectedDayKey,
  selectedDayEntry,
  formattedSelectedDay,
  onGoToToday,
  onShiftMonth,
  onSelectDay,
}: WorkloadCalendarProps) => {
  return (
    <section className="rounded-xl border border-gray-800/70 bg-gray-900/40 p-4 space-y-4">
      <div className="flex items-center justify-between gap-2 pb-2 border-b border-gray-800/60">
        <h4 className="text-sm font-semibold text-white flex items-center gap-2">
          <FiCalendar className="w-4 h-4 text-sky-400" />
          {MONTH_NAMES_RU[calendarMonth.getMonth()]}{" "}
          {calendarMonth.getFullYear()}
        </h4>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={onGoToToday}
            className="px-2.5 py-1 text-xs rounded-lg border border-gray-700 text-gray-300 hover:text-white hover:bg-gray-800/60 transition cursor-pointer"
          >
            Сегодня
          </button>

          <button
            type="button"
            onClick={() => onShiftMonth(-1)}
            aria-label="Предыдущий месяц"
            className="p-1.5 rounded-lg border border-gray-700 text-gray-300 hover:text-white hover:bg-gray-800/60 transition cursor-pointer"
          >
            <FiChevronLeft className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={() => onShiftMonth(1)}
            aria-label="Следующий месяц"
            className="p-1.5 rounded-lg border border-gray-700 text-gray-300 hover:text-white hover:bg-gray-800/60 transition cursor-pointer"
          >
            <FiChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      <CalendarGrid
        calendarCells={calendarCells}
        calendarIndex={calendarIndex}
        todayKey={todayKey}
        selectedDayKey={selectedDayKey}
        onSelectDay={onSelectDay}
      />

      <SelectedDayDetails
        date={formattedSelectedDay}
        entry={selectedDayEntry}
      />
    </section>
  );
};