// components/ui/Pagination.tsx
'use client';

import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  totalItems?: number;
  itemsPerPage?: number;
  className?: string;
}

export const Pagination = ({
  currentPage,
  totalPages,
  onPageChange,
  totalItems,
  itemsPerPage,
  className = '',
}: PaginationProps) => {
  if (totalPages <= 1) return null;

  // Генерируем номера страниц для отображения
  const getPageNumbers = () => {
    const pages: number[] = [];
    const maxVisible = 5;

    if (totalPages <= maxVisible) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      pages.push(1);

      const start = Math.max(2, currentPage - 1);
      const end = Math.min(totalPages - 1, currentPage + 1);

      if (start > 2) pages.push(-1); // ... слева
      for (let i = start; i <= end; i++) {
        pages.push(i);
      }
      if (end < totalPages - 1) pages.push(-1); // ... справа

      pages.push(totalPages);
    }

    return pages;
  };

  return (
    <div className={`flex items-center justify-between flex-col gap-4 flex-wrap ${className}`}>


      {/* Кнопки пагинации */}
      <div className="flex items-center gap-1">
        {/* Назад */}
        <button
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage <= 1}
          className="p-2 rounded-lg bg-gray-800/50 hover:bg-gray-700/50 disabled:opacity-40 disabled:cursor-not-allowed transition text-gray-400 hover:text-white"
        >
          <FiChevronLeft className="w-4 h-4" />
        </button>

        {/* Номера страниц */}
        {getPageNumbers().map((page, index) =>
          page === -1 ? (
            <span key={`ellipsis-${index}`} className="px-2 text-gray-500">
              …
            </span>
          ) : (
            <button
              key={page}
              onClick={() => onPageChange(page)}
              className={`
                min-w-[36px] h-9 px-3 rounded-lg text-sm font-medium transition
                ${
                  currentPage === page
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-800/50 text-gray-400 hover:bg-gray-700/50 hover:text-white'
                }
              `}
            >
              {page}
            </button>
          ),
        )}

        {/* Вперед */}
        <button
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage >= totalPages}
          className="p-2 rounded-lg bg-gray-800/50 hover:bg-gray-700/50 disabled:opacity-40 disabled:cursor-not-allowed transition text-gray-400 hover:text-white"
        >
          <FiChevronRight className="w-4 h-4" />
        </button>
      </div>
            {/* Информация о количестве */}
      {totalItems !== undefined && itemsPerPage && (
        <span className="text-sm text-gray-400">
           {Math.min(currentPage * itemsPerPage, totalItems)} из {totalItems}
        </span>
      )}
    </div>
  );
};