// components/employer/user/UserProjectCard.tsx
"use client";

import { Project } from "@/types/project";


interface UserProjectCardProps {
  project: Project
  isExpanded: boolean;
  onToggle: () => void;
}

export const UserProjectCard = ({
  teamleadProjectsDetails,
  isExpanded,
  onToggle,
}: UserProjectCardProps) => {
  return (
    <div className="bg-gray-800/30 border border-gray-700/30 rounded-xl overflow-hidden">
      <button
        onClick={onToggle}
        className="w-full text-left p-4 hover:bg-gray-800/50 transition"
      >
        <div className="flex items-center justify-between">
          <div className="flex-1 min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <h4 className="text-white font-medium">{project.}</h4>
              <span className="px-2 py-0.5 bg-green-500/20 text-green-400 text-xs rounded-full">
                {project.status}
              </span>
              <span className="px-2 py-0.5 bg-gray-700/50 text-gray-400 text-xs rounded-full">
                {project.myRole}
              </span>
            </div>
            <p className="text-sm text-gray-400 mt-1">
              {project.project.description}
            </p>
            <div className="flex flex-wrap gap-1 mt-2">
              {project.project.techStack.slice(0, 4).map((tech) => (
                <span
                  key={tech}
                  className="px-2 py-0.5 bg-gray-700/30 text-gray-400 text-xs rounded"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
          <div className="flex items-center gap-4 ml-4 flex-shrink-0">
            <span className="text-sm text-gray-400">
              {project.myContributions.tasksCompleted}/
              {project.myContributions.tasksTotal} задач
            </span>
            <span className="text-sm text-emerald-400 font-medium">
              {project.completionRate}%
            </span>
          </div>
        </div>
      </button>

      {isExpanded && (
        <div className="p-4 border-t border-gray-700/30 space-y-4">
          {/* Ссылки */}
          <div className="flex flex-wrap gap-2">
            {project.project.githubUrl && (
              <a
                href="#"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 bg-gray-800 hover:bg-gray-700 text-gray-300 rounded-lg transition text-sm font-medium border border-gray-700"
              >
                GitHub Repo
              </a>
            )}

            <a
              href="#"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600/20 hover:bg-blue-600/30 text-blue-400 rounded-lg transition text-sm font-medium border border-blue-500/20"
            >
              <ExternalLink className="w-4 h-4" />
              Live Demo
            </a>
          </div>

          {/* Метрики */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-sm">
            <div className="bg-gray-800/30 rounded-lg p-2 text-center">
              <p className="text-gray-400">Задач</p>
              <p className="text-white font-medium">
                {project.myContributions.tasksCompleted}/
                {project.myContributions.tasksTotal}
              </p>
            </div>
            <div className="bg-gray-800/30 rounded-lg p-2 text-center">
              <p className="text-gray-400">Коммитов</p>
              <p className="text-white font-medium">
                {project.myContributions.commitsCount}
              </p>
            </div>
            <div className="bg-gray-800/30 rounded-lg p-2 text-center">
              <p className="text-gray-400">Ревью</p>
              <p className="text-white font-medium">
                {project.myContributions.codeReviewsDone}
              </p>
            </div>
            <div className="bg-gray-800/30 rounded-lg p-2 text-center">
              <p className="text-gray-400">Оценка тимлида</p>
              <p className="text-yellow-400 font-medium">
                {project.teamleadMark}
              </p>
            </div>
          </div>

          {/* Достижения */}
          <div>
            <p className="text-sm text-gray-400">Основные достижения:</p>
            <ul className="list-disc list-inside text-gray-300 text-sm mt-1">
              {project.myContributions.accomplishments.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          </div>

          {/* Отзыв тимлида */}
          {project.teamleadReview && (
            <div className="bg-blue-500/5 border border-blue-500/20 rounded-lg p-3">
              <p className="text-sm text-gray-400">💬 Отзыв тимлида:</p>
              <p className="text-gray-300 text-sm mt-1">
                {project.teamleadReview}
              </p>
            </div>
          )}

          {/* Отзывы коллег */}
          {project.reviews.fromColleagues.length > 0 && (
            <div>
              <p className="text-sm text-gray-400 mb-2">Отзывы коллег:</p>
              {project.reviews.fromColleagues.map((review) => (
                <div
                  key={review.id}
                  className="bg-gray-800/30 rounded-lg p-3 mb-2"
                >
                  <div className="flex items-center gap-2">
                    <img src={review.avatar} className="w-6 h-6 rounded-full" />
                    <span className="text-white text-sm font-medium">
                      {review.name}
                    </span>
                    <span className="text-yellow-400 text-sm">
                      {review.rating} ⭐
                    </span>
                  </div>
                  <p className="text-gray-300 text-sm mt-1">{review.text}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};