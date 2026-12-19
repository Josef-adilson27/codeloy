"use client"
import { UserAvatar } from '../../../ui/UserAvatar';
import {
  FiEdit2,
  FiUser,
  FiFlag,
  FiCalendar,
  FiFolder,
  FiTag,
  FiType,
  FiActivity,
} from 'react-icons/fi';
import { Pagination } from '../../../ui/Pagination';
import { TaskHistoryItem } from '@/api/taskboard/types';
import SkeletonFactory from '@/components/skeletons/SkeletonFactory';
import { getAreaLabel } from '@/constants/areas';

// ============================================
// КОНСТАНТЫ (без изменений)
// ============================================
const FIELD_LABELS: Record<string, string> = {
  status: 'Статус',
  priority: 'Приоритет',
  assignee: 'Исполнитель',
  title: 'Название',
  description: 'Описание',
  dueDate: 'Срок',
  area: 'Область',
  type: 'Тип',
  estimatedHours: 'Оценка (ч)',
};

const STATUS_LABELS: Record<string, string> = {
  BACKLOG: 'Бэклог',
  TODO: 'К выполнению',
  IN_PROGRESS: 'В работе',
  REVIEW: 'На проверке',
  COMPLETED: 'Завершено',
  OVERDUE: 'Просрочено',
  DEFERRED: 'Отложено',
};

const PRIORITY_LABELS: Record<string, string> = {
  LOW: 'Низкий',
  MEDIUM: 'Средний',
  HIGH: 'Высокий',
  URGENT: 'Критический',
};

// ============================================
// ИКОНКИ ПО ПОЛЯМ
// ============================================
const FIELD_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  status: FiActivity,
  priority: FiFlag,
  assignee: FiUser,
  title: FiType,
  description: FiType,
  dueDate: FiCalendar,
  area: FiFolder,
  type: FiTag,
};

// ============================================
// ЦВЕТА ПО ПОЛЯМ
// ============================================
const FIELD_COLORS: Record<string, string> = {
  status: 'text-blue-400 bg-blue-500/10 border-blue-500/20',
  priority: 'text-amber-400 bg-amber-500/10 border-amber-500/20',
  assignee: 'text-purple-400 bg-purple-500/10 border-purple-500/20',
  title: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20',
  description: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20',
  dueDate: 'text-rose-400 bg-rose-500/10 border-rose-500/20',
  area: 'text-sky-400 bg-sky-500/10 border-sky-500/20',
  type: 'text-violet-400 bg-violet-500/10 border-violet-500/20',
};

// ============================================
// УТИЛИТЫ (без изменений)
// ============================================
const formatValue = (fieldName: string, value: string | null): string => {
  if (value === null) return '—';
  if (fieldName === 'status') return STATUS_LABELS[value] || value;
  if (fieldName === 'priority') return PRIORITY_LABELS[value] || value;
  if (fieldName === 'area') return getAreaLabel(value, '—');
  if (fieldName === 'estimatedHours') return `${value} ч`;
  if (fieldName === 'dueDate') {
    const date = new Date(value);
    return Number.isNaN(date.getTime())
      ? value
      : date.toLocaleDateString('ru-RU');
  }
  return value;
};

const getFieldLabel = (fieldName: string): string =>
  FIELD_LABELS[fieldName] || fieldName;

const getTimeAgo = (date: string): string => {
  const diff = Date.now() - new Date(date).getTime();
  const minutes = Math.floor(diff / (1000 * 60));
  if (minutes < 1) return 'только что';
  if (minutes < 60) return `${minutes} мин. назад`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours} ч. назад`;
  const days = Math.floor(hours / 24);
  if (days < 7) return `${days} д. назад`;
  return new Date(date).toLocaleDateString('ru-RU');
};

// ============================================
// КОМПОНЕНТ
// ============================================
interface TaskHistoryListProps {
  items: TaskHistoryItem[];
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  isFetching?: boolean;
  isLoading?: boolean;
}

export const TaskHistoryList = ({
  items,
  page,
  totalPages,
  onPageChange,
  isFetching = false,
  isLoading = false,
}: TaskHistoryListProps) => {
  // ============================================
  // ЗАГРУЗКА
  // ============================================
  if (isLoading) {
    return <SkeletonFactory type="taskBoard.history" />;
  }

  // ============================================
  // ПУСТО
  // ============================================
  if (items.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-12 gap-2">
        <FiEdit2 className="w-8 h-8 text-gray-600" />
        <p className="text-sm text-gray-500">История изменений пока пуста</p>
        <p className="text-xs text-gray-600">
          Здесь появятся все изменения задачи
        </p>
      </div>
    );
  }

  return (
    <div className="flex flex-col">
      {/* ============================================
          СПИСОК
          ============================================ */}
      <div
        className={`
          flex flex-col gap-1 transition-opacity duration-200
          ${isFetching ? 'opacity-50 pointer-events-none' : ''}
        `}
      >
        {items.map((item, index) => {
          const FieldIcon = FIELD_ICONS[item.fieldName] || FiEdit2;
          const fieldColor = FIELD_COLORS[item.fieldName] || 'text-gray-400 bg-gray-500/10 border-gray-500/20';
          const isLast = index === items.length - 1;

          return (
            <div
              key={item.id}
              className="
                group relative flex items-start gap-3 px-3 py-2.5 rounded-lg
                hover:bg-gray-800/40 transition-colors
              "
            >
              {/* Вертикальная линия (timeline) */}
              {!isLast && (
                <span className="absolute left-[26px] top-[44px] bottom-0 w-px bg-gray-700/30" />
              )}

              {/* Аватар */}
              <div className="relative flex-shrink-0">
                <UserAvatar
                  src={item.user.avatar}
                  name={item.user.name}
                  size={28}
                  className="w-7 h-7 ring-2 ring-gray-900"
                />
              </div>

              {/* Контент */}
              <div className="flex-1 min-w-0">
                {/* Заголовок */}
                <div className="flex items-center gap-1.5 flex-wrap text-xs">
                  <span className="font-medium text-gray-100">
                    {item.user.name}
                  </span>

                  <span className="text-gray-500">обновил(а)</span>

                  {/* Бейдж поля */}
                  <span
                    className={`
                      inline-flex items-center gap-1 px-1.5 py-0.5 rounded
                      text-[10px] font-medium border
                      ${fieldColor}
                    `}
                  >
                    <FieldIcon className="w-3 h-3" />
                    {getFieldLabel(item.fieldName)}
                  </span>

                  <span className="text-gray-500">
                    у задачи{' '}
                    <span
                      className="font-medium text-gray-300"
                      title={item.task.title}
                    >
                      #{item.task.taskNumber}
                    </span>
                  </span>
                </div>

                {/* Изменение */}
                <div className="flex items-center gap-1.5 mt-1 text-xs">
                  <span className="line-through text-gray-600 truncate max-w-[150px]">
                    {formatValue(item.fieldName, item.oldValue)}
                  </span>
                  <span className="text-gray-500 flex-shrink-0">→</span>
                  <span className="text-gray-300 font-medium truncate max-w-[200px]">
                    {formatValue(item.fieldName, item.newValue)}
                  </span>
                </div>
              </div>

              {/* Время */}
              <span className="text-[10px] text-gray-500 flex-shrink-0 whitespace-nowrap mt-0.5">
                {getTimeAgo(item.changedAt)}
              </span>
            </div>
          );
        })}
      </div>

      {/* ============================================
          ПАГИНАЦИЯ
          ============================================ */}
      {totalPages > 1 && (
        <div className="mt-3 pt-3 border-t border-gray-700/30">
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