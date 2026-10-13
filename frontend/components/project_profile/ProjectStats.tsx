// components/project/ProjectStats.tsx

import { formatDate } from "@/helpers/helpers";
import { Project } from "@/types/project";
import { FiCalendar, FiClock, FiTarget, FiUsers } from "react-icons/fi";

export const ProjectStats = ({ project }: { project: Project }) => {
  const stats = [
    {
      id: "created",
      label: "Дата создания",
      value: formatDate(project.createdAt),
      icon: FiCalendar,
      iconColor: "text-blue-400",
      iconBg: "bg-blue-500/10",
    },
    {
      id: "team",
      label: "Команда",
      value: `${project.teamSize} / ${project.maxTeamCount}`,
      subtext:
        project.maxTeamCount < (project.teamSize ?? 0)
          ? `Свободно ${project.maxTeamCount - (project.teamSize ?? 0)} мест`
          : null,
      icon: FiUsers,
      iconColor: "text-purple-400",
      iconBg: "bg-purple-500/10",
    },
    {
      id: "progress",
      label: "Прогресс",
      value: `${Math.round(project.progress)}%`,
      progress: project.progress,
      icon: FiTarget,
      iconColor: "text-emerald-400",
      iconBg: "bg-emerald-500/10",
    },
    {
      id: "tasks",
      label: "Выполнено задач",
      value: `${project.tasksCompleted} / ${project.tasksTotal}`,
      icon: FiClock,
      iconColor: "text-yellow-400",
      iconBg: "bg-yellow-500/10",
    },
  ];

  return (
    <div className="space-y-3">
      {/* Основная статистика */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3  xl:grid-cols-4  gap-3">
        {stats.map((stat) => (
          <div
            key={stat.id}
            className="bg-gray-800/30 rounded-lg border border-gray-700/50 p-4 transition-all duration-300 hover:border-gray-600/50"
          >
            <div className="flex items-start gap-3">
              <div className={`p-2 rounded-lg ${stat.iconBg} flex-shrink-0`}>
                <stat.icon className={`w-4 h-4 ${stat.iconColor}`} />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="text-gray-500 text-[10px] sm:text-xs uppercase tracking-wider truncate">
                  {stat.label}
                </h3>

                {stat.progress !== undefined ? (
                  <>
                    <p className="text-white font-semibold text-base sm:text-lg mt-1 truncate">
                      {stat.value}
                    </p>
                    <div className="w-full bg-gray-800 rounded-full h-1 mt-2">
                      <div
                        className={`bg-gradient-to-r ${stat.iconColor.replace("text", "to")} from-${stat.iconColor.replace("text-", "")} to-${stat.iconColor.replace("text-", "")} h-1 rounded-full transition-all duration-500`}
                        style={{ width: `${stat.progress}%` }}
                      />
                    </div>
                  </>
                ) : (
                  <p className="text-white font-semibold text-base sm:text-lg mt-1 truncate">
                    {stat.value}
                  </p>
                )}

                {stat.subtext && (
                  <p className="text-[10px] sm:text-xs text-green-400 mt-1 truncate">
                    {stat.subtext}
                  </p>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
