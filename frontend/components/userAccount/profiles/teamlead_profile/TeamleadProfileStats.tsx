import { User } from "@/types/user";
import { FiBarChart, FiCheckCircle, FiGitPullRequest, FiUsers } from "react-icons/fi";


export const TeamleadProfileStats = ({ user }: { user: User }) => {
  const stats = [
    {
      label: "Проектов завершено",
      value: user.completedProjectsCount || 0,
      icon: FiCheckCircle,
      color: "text-green-400",
    },
    {
      label: "Всего задач",
      value: user.totalTasks || 0,
      icon: FiBarChart,
      color: "text-blue-400",
    },
    {
      label: "PR проверено",
      value: user.totalPRsChecked || 0,
      icon: FiGitPullRequest,
      color: "text-purple-400",
    },
    {
      label: "Встреч проведено",
      value: user.meetingsConducted || 0,
      icon: FiUsers,
      color: "text-yellow-400",
    },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {stats.map((stat) => (
        <div
          key={stat.label}
          className="card-primary "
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
