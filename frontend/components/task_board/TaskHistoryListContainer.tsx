import { useTasksHistory } from "@/api/taskboard/taskboard.hooks";
import { usePagination } from "../filter_searching/usePagination";
import { TaskHistoryList } from "./TaskHistoryList";
import { useEffect } from "react";

interface TaskHistoryListContainerProps {
  projectId: string;
}

export const TaskHistoryListContainer = ({
  projectId,
}: TaskHistoryListContainerProps) => {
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
    <div className="card-primary">

        <TaskHistoryList
          items={data?.items ?? []}
          page={historyPagination.page}
          totalPages={historyPagination.totalPages} // теперь можно обратно взять из хука — он будет верным
          onPageChange={historyPagination.goToPage}
          isLoading={isLoading}
          isFetching={isFetching}
        />
    </div>
  );
};
