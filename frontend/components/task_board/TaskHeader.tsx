
import { Task } from "@/api/taskboard/types";
import React from "react";

const TaskHeader = ({
  task,
  status,
}: {
  task: Task;
  status: {
    label: string;
    icon: React.ReactNode;
    color: string;
    bgColor: string;
    borderColor: string;
  };
}) => {
  return (
    <div className="flex items-center max-[500px]:items-start max-[500px]:flex-col justify-between gap-2 ">
      <span className="text-sm font-mono text-muted ">
        TASK-{(task as { taskNumber?: number }).taskNumber ?? task.id}. type{": "}
        {/* <span className="text-red-500">
          {task.type.toLocaleUpperCase()}{" "}
        </span>{" "} */}
      </span>

      <div className="flex items-center gap-2">
        <div
          className={`flex items-center   gap-2 px-3 py-0.5 rounded-full text-ls ${status.color} ${status.bgColor}`}
        >
          {status.icon}
          <span>{status.label}</span>
        </div>

      </div>
    </div>
  );
};

export default TaskHeader;