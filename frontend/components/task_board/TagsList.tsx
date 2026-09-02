import { Task } from "@/app/types";
import React from "react";

const TagsList = ({ task }: { task: Task }) => {
  return (
    <>
      {task.tags.length > 0 && (
        <div className="flex flex-wrap gap-1.5 mb-3">
          {task.tags.map((tag) => (
            <span
              key={tag}
              className="px-1.5 py-0.5 text-[16px] bg-gray-800 text-muted  rounded-full"
            >
              {tag}
            </span>
          ))}
        </div>
      )}
    </>
  );
};

export default TagsList;
