import { TeamleadProjectsDetails } from "@/types/user";
import { FiCheckCircle, FiCode, FiExternalLink, FiGitPullRequest, FiMessageSquare, FiStar, FiUsers } from "react-icons/fi";


 export const TeamleadProfileProjectsList = ({
  projects,
}: {
  projects: TeamleadProjectsDetails[];
}) => {
  if (!projects || projects.length === 0) {
    return (
      <div className="card-primary p-8 text-center">
        <FiCode className="w-12 h-12 mx-auto text-gray-600 mb-3" />
        <p className="text-gray-400">Нет завершенных проектов</p>
        <p className="text-sm text-gray-500">Проекты появятся после их завершения</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">


      {projects.map((project) => (
        <div
          key={project.teamlead_ProjectId}
          className="card-primary"
        >
          <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
            <div className="flex-1 min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="text-lg font-semibold text-white truncate">
                  {project.teamlead_ProjectName}
                </h3>
                <span className="px-2 py-0.5 bg-green-500/20 text-green-400 text-xs rounded-full">
                  {project.teamlead_ProjectStatus}
                </span>
                <span className="px-2 py-0.5 bg-blue-500/20 text-blue-400 text-xs rounded-full">
                  {project.teamlead_ProjectLevel}
                </span>
              </div>

              <p className="text-gray-400 text-sm mt-1 line-clamp-2">
                {project.teamlead_ProjectDescription}
              </p>

              <div className="flex flex-wrap items-center gap-4 mt-3 text-sm text-gray-500">
                <span className="flex items-center gap-1.5">
                  <FiUsers className="w-4 h-4" />
                  {project.teamlead_ProjectTeamSize} участников
                </span>
                <span className="flex items-center gap-1.5">
                  <FiCheckCircle className="w-4 h-4 text-green-400" />
                  {project.teamlead_ProjectTasksCompleted}/
                  {project.teamlead_ProjectTasksCount} задач
                </span>
                <span className="flex items-center gap-1.5">
                  <FiStar className="w-4 h-4 text-yellow-400" />
                  {project.teamlead_ProjectMentorMark}
                </span>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              <button className="px-3 py-1.5 bg-gray-800/50 hover:bg-gray-700/50 text-gray-300 text-sm rounded-lg transition flex items-center gap-1.5">
                <FiExternalLink className="w-3.5 h-3.5" />
                Детали
              </button>
              {project.teamlead_ProjectGitHubUrl && (
                <a
                  href={project.teamlead_ProjectGitHubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1.5 bg-gray-800/50 hover:bg-gray-700/50 text-gray-300 text-sm rounded-lg transition flex items-center gap-1.5"
                >
                  <FiGitPullRequest className="w-3.5 h-3.5" />
                  GitHub
                </a>
              )}
            </div>
          </div>

          {/* Метрики проекта */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-4 pt-4 border-t border-gray-700/30">
            <div>
              <p className="text-xs text-gray-500">Завершено</p>
              <p className="text-sm font-medium text-white">
                {Math.round(project.teamlead_ProjectCompletionRate)}%
              </p>
            </div>
            <div>
              <p className="text-xs text-gray-500">PR проверено</p>
              <p className="text-sm font-medium text-white">
                {project.teamlead_ProjectTotalCheckedPR}
              </p>
            </div>
            <div>
              <p className="text-xs text-gray-500">Код-ревью</p>
              <p className="text-sm font-medium text-white">
                {project.teamlead_ProjectCodeReviewsDone}
              </p>
            </div>
            <div>
              <p className="text-xs text-gray-500">Встреч</p>
              <p className="text-sm font-medium text-white">
                {project.teamlead_ProjectMeetingsConducted}
              </p>
            </div>
          </div>

          {/* Отзывы */}
          {project.teamlead_ProjectTeamReviews?.length > 0 && (
            <div className="mt-3 pt-3 border-t border-gray-700/30">
              <div className="flex items-center gap-2 text-sm text-gray-400">
                <FiMessageSquare className="w-4 h-4" />
                <span>Отзывы команды ({project.teamlead_ProjectTeamReviews.length})</span>
              </div>
              <div className="flex flex-wrap gap-2 mt-2">
                {project.teamlead_ProjectTeamReviews.slice(0, 3).map((review, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-2 px-3 py-1.5 bg-gray-800/40 rounded-lg text-sm"
                  >
                    <span className="text-gray-400">⭐ {review.mark}</span>
                    <span className="text-gray-500 line-clamp-1">{review.content}</span>
                  </div>
                ))}
                {project.teamlead_ProjectTeamReviews.length > 3 && (
                  <span className="text-xs text-gray-500 flex items-center">
                    +{project.teamlead_ProjectTeamReviews.length - 3} еще
                  </span>
                )}
              </div>
            </div>
          )}
        </div>
      ))}
    </div>
  );
};