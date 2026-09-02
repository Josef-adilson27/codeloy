
import { User } from '@/types/user';

import React from 'react';
import { FiBarChart, FiCheckCircle, FiGitPullRequest, FiMessageSquare } from 'react-icons/fi';
 
const DeveloperProfileStats = ({ user }: { user: User }) => {
  const stats = [
    {
      label: 'Проектов завершено',
      value: user.completedProjectsCount || 0,
      icon: FiCheckCircle,
      color: 'text-green-400',
    },
    {
      label: 'Задач выполнено',
      value: user.tasksCompleted || 0,
      icon: FiBarChart,
      color: 'text-blue-400',
    },
    {
      label: 'PR создано',
      value: user.totalPRsCreated || 0,
      icon: FiGitPullRequest,
      color: 'text-purple-400',
    },
    {
      label: 'Код-ревью проведено',
      value: user.codeReviewsDone || 0,
      icon: FiMessageSquare,
      color: 'text-yellow-400',
    },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-2 xl:gap-5">
      {stats.map((stat) => (
        <div
          key={stat.label}
          className="card-primary"
        >
          <div className="flex items-center gap-3">
            <div className={`p-2 rounded-lg bg-gray-700/30 ${stat.color}`}>
              <stat.icon className="w-4 h-4" />
            </div>
            <div>
              <p className="text-xl font-bold text-white">{stat.value}</p>
              <p className="text-xs text-gray-500">{stat.label}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

 
 export default DeveloperProfileStats;
 