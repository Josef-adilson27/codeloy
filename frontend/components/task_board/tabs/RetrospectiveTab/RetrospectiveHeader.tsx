import PrimaryComboBox, { Option } from "@/components/ui/selects/PrimaryComboBox";
import { FiCalendar, FiChevronLeft, FiChevronRight } from "react-icons/fi";
import { shiftWeekIso } from "./utils";

interface RetrospectiveHeaderProps {
  selectedWeek: string;
  currentWeekIso: string;
  weekOptions: Option[];
  onWeekChange: (week: string) => void;
}

export const RetrospectiveHeader = ({
  selectedWeek,
  currentWeekIso,
  weekOptions,
  onWeekChange,
}: RetrospectiveHeaderProps) => {
  const isCurrentWeek = selectedWeek === currentWeekIso;

  return (
    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
      <div>
        <h3 className="text-base font-semibold text-white">
          Ретроспектива команды
        </h3>
        <p className="text-xs text-gray-400">
          Еженедельный разбор: фиксируйте сильные стороны, идеи улучшений и
          следующие шаги
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => onWeekChange(shiftWeekIso(selectedWeek, -1))}
            aria-label="Предыдущая неделя"
            className="h-[42px] w-[42px] flex items-center justify-center rounded-xl border border-gray-700 bg-gray-900/60 text-gray-300 hover:text-white hover:bg-gray-800/60 transition cursor-pointer"
          >
            <FiChevronLeft className="w-4 h-4" />
          </button>

          <div className="min-w-[230px] max-sm:min-w-[180px] flex-1">
            <PrimaryComboBox
              fieldName="weekStart"
              data={weekOptions}
              value={{ weekStart: selectedWeek }}
              onChange={(patch) => {
                if (patch.weekStart) {
                  onWeekChange(String(patch.weekStart));
                }
              }}
              placeholder="Выберите неделю"
            />
          </div>

          <button
            type="button"
            onClick={() => onWeekChange(shiftWeekIso(selectedWeek, 1))}
            aria-label="Следующая неделя"
            className="h-[42px] w-[42px] flex items-center justify-center rounded-xl border border-gray-700 bg-gray-900/60 text-gray-300 hover:text-white hover:bg-gray-800/60 transition cursor-pointer"
          >
            <FiChevronRight className="w-4 h-4" />
          </button>
        </div>

        {!isCurrentWeek && (
          <button
            type="button"
            onClick={() => onWeekChange(currentWeekIso)}
            className="h-[42px] px-3 rounded-xl border border-gray-700 bg-gray-900/60 text-xs font-medium text-gray-300 hover:text-white hover:bg-gray-800/60 inline-flex items-center gap-1.5 transition cursor-pointer whitespace-nowrap"
          >
            <FiCalendar className="w-3.5 h-3.5 text-blue-400" />
            Текущая неделя
          </button>
        )}
      </div>
    </div>
  );
};
