import { useTasksHistory } from "@/api/taskboard/taskboard.hooks";
import { usePagination } from "../filter_searching/usePagination";
import { TaskHistoryList } from "./TaskHistoryList";
import { useEffect, useState } from "react";
import { FiChevronDown, FiChevronUp, FiClock } from "react-icons/fi";

interface TaskHistoryListContainerProps {
  projectId: string;
  defaultOpen?: boolean;
}

export const TaskHistoryListContainer = ({
  projectId,
  defaultOpen = false,
}: TaskHistoryListContainerProps) => {
  const [isOpen, setIsOpen] = useState(defaultOpen);
  
  const historyPagination = usePagination({ initialLimit: 5 });

  const { data, isLoading, isFetching } = useTasksHistory(
    projectId,
    historyPagination.page,
    historyPagination.limit,
  );

  useEffect(() => {
    if (data?.total !== undefined) {
      historyPagination.setTotalItems(data.total);
    }
  }, [data?.total, historyPagination]);

  return (
    <div className="card-primary overflow-hidden">
      {/* ============================================
          ЗАГОЛОВОК (кликабельный)
          ============================================ */}
      <button
        onClick={() => setIsOpen((prev) => !prev)}
        className="w-full flex items-center justify-between gap-3 px-4 py-3 hover:bg-gray-800/30 transition-colors"
        aria-expanded={isOpen}
        aria-controls="task-history-content"
      >
        <div className="flex items-center gap-2 min-w-0">
          <FiClock className="w-4 h-4 text-blue-400 flex-shrink-0" />
          <h3 className="text-white font-medium truncate">
            История задач
          </h3>
          {data?.total !== undefined && (
            <span className="text-xs text-gray-500 px-2 py-0.5 bg-gray-800 rounded-full flex-shrink-0">
              {data.total}
            </span>
          )}
          {isFetching && (
            <span className="w-3 h-3 border-2 border-blue-500 border-t-transparent rounded-full animate-spin flex-shrink-0" />
          )}
        </div>

        <div className="flex items-center gap-2 flex-shrink-0 text-gray-400">
          <span className="text-xs hidden sm:inline">
            {isOpen ? 'Свернуть' : 'Развернуть'}
          </span>
          {isOpen ? (
            <FiChevronUp className="w-4 h-4" />
          ) : (
            <FiChevronDown className="w-4 h-4" />
          )}
        </div>
      </button>

      {/* ============================================
          СОДЕРЖИМОЕ (сворачиваемое)
          ============================================ */}
      <div
        id="task-history-content"
        className={`
          grid transition-[grid-template-rows] duration-300 ease-in-out
          ${isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}
        `}
      >
        <div className="overflow-hidden">
          <div className="px-4 pb-4 pt-2 border-t border-gray-700/30">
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