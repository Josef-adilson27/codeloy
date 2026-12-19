"use client";

import { useEffect, useState } from "react";
import { FiChevronDown, FiChevronUp, FiClock, FiSearch } from "react-icons/fi";
import { useTasksHistory } from "@/api/taskboard/taskboard.hooks";
import { PrimaryInput } from "@/components/ui/inputs/PrimaryInput";
import PrimaryComboBox, {
  type Option,
} from "@/components/ui/selects/PrimaryComboBox";
import { useDebounce } from "@/hooks/data/useDebounce";
import { usePagination } from "../../../../hooks/usePagination";
import { TaskHistoryList } from "./TaskHistoryList";

const HISTORY_FIELD_OPTIONS: Option[] = [
  { value: "ALL", label: "Все изменения" },
  { value: "status", label: "Статус" },
  { value: "assignee", label: "Исполнитель" },
  { value: "priority", label: "Приоритет" },
  { value: "dueDate", label: "Срок" },
  { value: "area", label: "Область" },
  { value: "title", label: "Название" },
  { value: "description", label: "Описание" },
  { value: "estimatedHours", label: "Оценка времени" },
];

interface TaskHistoryListContainerProps {
  projectId: string;
  defaultOpen?: boolean;
  variant?: "collapsible" | "tab";
}

export const TaskHistoryTab = ({
  projectId,
  defaultOpen = false,
  variant = "collapsible",
}: TaskHistoryListContainerProps) => {
  const [isOpen, setIsOpen] = useState(defaultOpen || variant === "tab");
  const [fieldFilter, setFieldFilter] = useState<string>("ALL");
  const [searchInput, setSearchInput] = useState<string>("");
  const debouncedSearch = useDebounce(searchInput.trim(), 300);

  const historyPagination = usePagination({
    initialLimit: variant === "tab" ? 12 : 5,
  });

  useEffect(() => {
    historyPagination.resetPage();
  }, [fieldFilter, debouncedSearch]); // eslint-disable-line react-hooks/exhaustive-deps

  const { data, isLoading, isFetching } = useTasksHistory(
    projectId,
    historyPagination.page,
    historyPagination.limit,
    fieldFilter,
    debouncedSearch,
  );

  useEffect(() => {
    if (data?.total !== undefined) {
      historyPagination.setTotalItems(data.total);
    }
  }, [data?.total, historyPagination]);

  const filterBar = (
    <div className="flex flex-col sm:flex-row gap-2 mb-3">
      <PrimaryInput
        type="text"
        startIcon={<FiSearch className="w-4 h-4" />}
        value={searchInput}
        onChange={(e) => setSearchInput(e.target.value)}
        placeholder="Поиск по участнику, названию или #номеру задачи..."
        aria-label="Поиск в истории задач"
        className="flex-1"
      />
      <PrimaryComboBox
        fieldName="fieldFilter"
        data={HISTORY_FIELD_OPTIONS}
        value={{ fieldFilter }}
        onChange={(patch) => setFieldFilter(String(patch.fieldFilter || "ALL"))}
        placeholder="Все изменения"
        className="w-full sm:w-52 shrink-0"
      />
    </div>
  );

  if (variant === "tab") {
    return (
      <div className="p-5 max-sm:p-3 space-y-3">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <FiClock className="w-4 h-4 text-blue-400 shrink-0" />
            <h3 className="text-base font-semibold text-white truncate">
              История изменений задач
            </h3>
            {data?.total !== undefined && (
              <span className="text-xs text-gray-400 tabular-nums">
                · {data.total}
              </span>
            )}
          </div>
          {isFetching && (
            <span className="w-3.5 h-3.5 border-2 border-blue-500 border-t-transparent rounded-full animate-spin shrink-0" />
          )}
        </div>

        {filterBar}

        <TaskHistoryList
          items={data?.items ?? []}
          page={historyPagination.page}
          totalPages={historyPagination.totalPages}
          onPageChange={historyPagination.goToPage}
          isLoading={isLoading}
          isFetching={isFetching}
        />
      </div>
    );
  }

  return (
    <div className="card-primary overflow-hidden">
      <button
        onClick={() => setIsOpen((prev) => !prev)}
        className="w-full flex items-center justify-between gap-3 px-4 py-3 hover:bg-gray-800/30 transition-colors cursor-pointer"
        aria-expanded={isOpen}
        aria-controls="task-history-content"
      >
        <div className="flex items-center gap-2 min-w-0">
          <FiClock className="w-4 h-4 text-blue-400 flex-shrink-0" />
          <h3 className="text-white font-medium truncate">История задач</h3>
          {data?.total !== undefined && (
            <span className="text-xs text-gray-500 px-2 py-0.5 bg-gray-800 rounded-full flex-shrink-0 tabular-nums">
              {data.total}
            </span>
          )}
          {isFetching && (
            <span className="w-3 h-3 border-2 border-blue-500 border-t-transparent rounded-full animate-spin flex-shrink-0" />
          )}
        </div>

        <div className="flex items-center gap-2 flex-shrink-0 text-gray-400">
          <span className="text-xs hidden sm:inline">
            {isOpen ? "Свернуть" : "Развернуть"}
          </span>
          {isOpen ? (
            <FiChevronUp className="w-4 h-4" />
          ) : (
            <FiChevronDown className="w-4 h-4" />
          )}
        </div>
      </button>

      <div
        id="task-history-content"
        className={`
          grid transition-[grid-template-rows] duration-300 ease-in-out
          ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}
        `}
      >
        <div className="overflow-hidden">
          <div className="px-4 pb-4 pt-2 border-t border-gray-700/30">
            {filterBar}
            <TaskHistoryList
              items={data?.items ?? []}
              page={historyPagination.page}
              totalPages={historyPagination.totalPages}
              onPageChange={historyPagination.goToPage}
              isLoading={isLoading}
              isFetching={isFetching}
            />
          </div>
        </div>
      </div>
    </div>
  );
};