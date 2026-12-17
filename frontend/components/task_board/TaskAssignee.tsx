"use client"
import { Task } from '@/api/taskboard/types';
import { UserAvatar } from '@/components/ui/UserAvatar';
import React from 'react';
import { FaUser } from 'react-icons/fa';

const TaskAssignee = ({task}:{task:Task}) => {
    return (
        <>
             {task.assignee ? (
            <div className="flex items-center gap-1.5 group/assignee">
              <UserAvatar
                src={task.assignee.user.avatar}
                name={task.assignee.user.name}
                alt={task.assignee.user.name || 'avatar'}
                size={40}
                className="w-10 h-10 border border-gray-500"
              />
              {/* <span className="text-md text-muted  group-hover/assignee:text-white transition">
                {task.assignee.user.name}
              </span> */}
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