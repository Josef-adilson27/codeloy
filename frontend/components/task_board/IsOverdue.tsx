
import { Task } from '@/types/project';
import React from 'react';
import { FiAlertCircle } from 'react-icons/fi';

const IsOverdue = ({isOverdue,task}:{isOverdue: boolean | "" | undefined, task:Task}) => {


  const getDaysLeft = () => {
    if (!task.dueDate) return null;
    const due = new Date(task.dueDate);
    const today = new Date();
    const diffTime = due.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays < 0) return `Просрочена на ${Math.abs(diffDays)} дн.`;
    if (diffDays === 0) return "Сегодня";
    return `${diffDays} дн. осталось`;
  };


    return (
        <>
        {isOverdue && (
        <div className="flex items-center gap-2">
          <FiAlertCircle className="w-4 h-4 text-red-400" />
          <span className={isOverdue ? "text-red-400" : ""}>
            {task.dueDate
              ? getDaysLeft()
              : new Date(task.createdAt).toLocaleDateString("ru-RU", {
                  day: "numeric",
                  month: "short",
                })}
          </span>
        </div>
      )}
        </>
    );
}

export default IsOverdue;
