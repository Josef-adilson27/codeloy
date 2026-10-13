import { FiChevronLeft, FiChevronRight } from "react-icons/fi";

interface PaginationProps {
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  disabled?: boolean;
}

// Строит список страниц для отображения: первая, последняя, текущая ±1,
// остальное схлопывается в "..."
const getPageItems = (page: number, totalPages: number): (number | "dots")[] => {
  const items: (number | "dots")[] = [];
  const addPage = (p: number) => items.push(p);

  addPage(1);

  if (page > 3) items.push("dots");

  for (let p = Math.max(2, page - 1); p <= Math.min(totalPages - 1, page + 1); p++) {
    addPage(p);
  }

  if (page < totalPages - 2) items.push("dots");

  if (totalPages > 1) addPage(totalPages);

  return items;
};

export const Pagination = ({
  page,
  totalPages,
  onPageChange,
  disabled,
}: PaginationProps) => {
  if (totalPages <= 1) return null;

  const items = getPageItems(page, totalPages);

  return (
    <div className="flex items-center justify-center gap-1.5">
      <button
        type="button"
        onClick={() => onPageChange(page - 1)}
        disabled={disabled || page <= 1}
        className="w-8 h-8 flex items-center justify-center rounded-lg bg-gray-800/50 border border-gray-700 text-gray-400 hover:text-white hover:bg-gray-700 transition disabled:opacity-40 disabled:cursor-not-allowed"
      >
        <FiChevronLeft className="w-4 h-4" />
      </button>

      {items.map((item, idx) =>
        item === "dots" ? (
          <span key={`dots-${idx}`} className="w-8 h-8 flex items-center justify-center text-gray-600 text-sm">
            …
          </span>
        ) : (
          <button
            key={item}
            type="button"
            onClick={() => onPageChange(item)}
            disabled={disabled}
            className={`w-8 h-8 flex items-center justify-center rounded-lg text-sm font-medium transition disabled:cursor-not-allowed ${
              item === page
                ? "bg-blue-600 text-white"
                : "bg-gray-800/50 border border-gray-700 text-gray-400 hover:text-white hover:bg-gray-700"
            }`}
          >
            {item}
          </button>
        ),
      )}

      <button
        type="button"
        onClick={() => onPageChange(page + 1)}
        disabled={disabled || page >= totalPages}
        className="w-8 h-8 flex items-center justify-center rounded-lg bg-gray-800/50 border border-gray-700 text-gray-400 hover:text-white hover:bg-gray-700 transition disabled:opacity-40 disabled:cursor-not-allowed"
      >
        <FiChevronRight className="w-4 h-4" />
      </button>
    </div>
  );
};