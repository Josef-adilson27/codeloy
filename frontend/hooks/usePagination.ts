import { useCallback, useMemo, useState } from "react";

interface UsePaginationOptions {
  initialPage?: number;
  initialLimit?: number;
}

export const usePagination = ({
  initialPage = 1,
  initialLimit = 10,
}: UsePaginationOptions = {}) => {
  const [page, setPage] = useState(initialPage);
  const [limit, setLimit] = useState(initialLimit);
  const [totalItems, setTotalItems] = useState(0);

  const totalPages = useMemo(
    () => Math.max(1, Math.ceil(totalItems / limit)),
    [totalItems, limit],
  );

  const goToPage = useCallback(
    (target: number) => {
      setPage(Math.min(Math.max(1, target), totalPages));
    },
    [totalPages],
  );

  const nextPage = useCallback(() => {
    setPage((p) => Math.min(p + 1, totalPages));
  }, [totalPages]);

  const prevPage = useCallback(() => {
    setPage((p) => Math.max(p - 1, 1));
  }, []);

  // Сбросить на первую страницу — вызывать при смене фильтров/таба,
  // иначе можно застрять на странице 5, когда после фильтра всего 2 страницы
  const resetPage = useCallback(() => setPage(1), []);

  return {
    page,
    limit,
    totalPages,
    setLimit,
    setTotalItems,
    goToPage,
    nextPage,
    prevPage,
    resetPage,
  };
};