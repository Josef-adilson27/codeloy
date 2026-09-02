
import { Task } from '@/types/project';
import Image from 'next/image';
import React from 'react';
import { FaUser } from 'react-icons/fa';

const TaskAssignee = ({task}:{task:Task}) => {
    return (
        <>
             {task.assignee ? (
            <div className="flex items-center gap-1.5 group/assignee">
              <Image
                className="w-10 h-10 rounded-full"
                alt="avatar"
                width="30"
                height="30"
                unoptimized
                src={task.assignee.avatar}
              />
              <span className="text-md text-muted  group-hover/assignee:text-white transition">
                {task.assignee.name}
              </span>
            </div>
          ) : (
            <div className="flex items-center gap-1 text-xs text-muted ">
              <FaUser className="w-3 h-3" />
              <span>Не назначен</span>
            </div>
          )}
        </>
    );
}

export default TaskAssignee;
