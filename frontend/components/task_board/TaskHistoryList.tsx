import Image from "next/image";
import { Pagination } from "../filter_searching/Pagination";
import { TaskHistoryItem } from "@/api/taskboard/types";

interface TaskHistoryListProps {
  items: TaskHistoryItem[];
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  isFetching?: boolean;
  isLoading?: boolean;
}

const FIELD_LABELS: Record<string, string> = {
  status: "Статус",
  priority: "Приоритет",
  assigneeId: "Исполнитель",
  title: "Название",
  description: "Описание",
  dueDate: "Срок",
  area: "Область",
  type: "Тип",
};

const STATUS_LABELS: Record<string, string> = {
  BACKLOG: "Бэклог",
  TODO: "К выполнению",
  IN_PROGRESS: "В работе",
  REVIEW: "На проверке",
  COMPLETED: "Завершено",
};

const formatValue = (fieldName: string, value: string | null): string => {
  if (value === null) return "—";
  if (fieldName === "status") return STATUS_LABELS[value] || value;
  if (fieldName === "dueDate") {
    const date = new Date(value);
    return Number.isNaN(date.getTime()) ? value : date.toLocaleDateString("ru-RU");
  }
  return value;
};

const getFieldLabel = (fieldName: string): string => FIELD_LABELS[fieldName] || fieldName;

const getTimeAgo = (date: string): string => {
  const diff = Date.now() - new Date(date).getTime();
  const minutes = Math.floor(diff / (1000 * 60));
  if (minutes < 1) return "только что";
  if (minutes < 60) return `${minutes} мин. назад`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours} ч. назад`;
  const days = Math.floor(hours / 24);
  if (days < 7) return `${days} д. назад`;
  return new Date(date).toLocaleDateString("ru-RU");
};

export const TaskHistoryList = ({
  items,
  page,
  totalPages,
  onPageChange,
  isFetching = false,
  isLoading = false,
}: TaskHistoryListProps) => {
  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-8 text-gray-500">
        <span className="w-4 h-4 border-2 border-blue-500 border-t-transparent rounded-full animate-spin mr-2" />
        Загрузка истории...
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <p className="text-sm text-gray-500 text-center py-8">
        История изменений пока пуста
      </p>
    );
  }

  return (
    <div className={`flex flex-col gap-1 transition-opacity ${isFetching ? "opacity-50" : ""}`}>
      {items.map((item) => (
        <div
          key={item.id}
          className="flex items-start gap-2.5 px-3 py-2.5 rounded-lg hover:bg-gray-800/40 transition"
        >
          <Image
            width={28}
            height={28}
            unoptimized
            src={item.user.avatar || "/default-avatar.png"}
            alt={item.user.name}
            className="w-7 h-7 rounded-full object-cover flex-shrink-0 mt-0.5"
          />
          <div className="flex-1 min-w-0">
            <p className="text-xs text-gray-300">
              <span className="font-medium text-gray-100">{item.user.name}</span>{" "}
              изменил{item.user.role === "TEAMLEAD" ? "" : "а"} поле{" "}
              <span className="font-medium">{getFieldLabel(item.fieldName)}</span>
            </p>
            <p className="text-xs text-gray-500 mt-0.5">
              <span className="line-through text-gray-600">
                {formatValue(item.fieldName, item.oldValue)}
              </span>
              {" → "}
              <span className="text-gray-300">
                {formatValue(item.fieldName, item.newValue)}
              </span>
            </p>
          </div>
          <span className="text-[10px] text-gray-500 flex-shrink-0 whitespace-nowrap mt-0.5">
            {getTimeAgo(item.changedAt)}
          </span>
        </div>
      ))}

      {totalPages > 1 && (
        <div className="mt-2 pt-2 border-t border-gray-700/30">
          <Pagination
            page={page}
            totalPages={totalPages}
            onPageChange={onPageChange}
            disabled={isFetching}
          />
        </div>
      )}
    </div>
  );
};