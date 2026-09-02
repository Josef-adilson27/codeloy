// components/developer/DeveloperProjectCard.tsx
'use client';

import { DeveloperProjectsDetails } from '@/api/auth/types';
import Link from 'next/link';
import { FiCode, FiExternalLink, FiMessageSquare } from 'react-icons/fi';


interface DeveloperProjectCardProps {
  project: DeveloperProjectsDetails;
  onViewDetails?: (projectId: number) => void;
}

 const DeveloperProjectCard = ({
  project,
  onViewDetails,
}: DeveloperProjectCardProps) => {
  const handleViewDetails = () => {
    if (onViewDetails) {
      onViewDetails(project.developer_ProjectId);
    }
  };

  return (
    <div className="card-primary">
      {/* ============================================
      ЗАГОЛОВОК
      ============================================ */}
      <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="text-lg font-semibold text-white truncate">
              {project.developer_ProjectName}
            </h3>

            <span className="px-2 py-0.5 bg-blue-500/20 text-blue-400 text-xs rounded-full">
              {project.developer_ProjectLevel}
            </span>

            <span className="px-2 py-0.5 bg-green-500/20 text-green-400 text-xs rounded-full">
              {project.developer_ProjectStatus === 'active'
                ? 'Активен'
                : project.developer_ProjectStatus === 'completed'
                ? 'Завершен'
                : 'На паузе'}
            </span>
          </div>

          <p className="text-gray-400 text-sm mt-1 line-clamp-2">
            {project.developer_ProjectDescpription}
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <Link href={`/profile/search/user/completed_project/${project.developer_ProjectId}`}>

          <button
            onClick={handleViewDetails}
            className="px-3 py-1.5 bg-gray-800/50 hover:bg-gray-700/50 text-gray-300 text-sm rounded-lg transition flex items-center gap-1.5"
          >
            <FiExternalLink className="w-3.5 h-3.5" />
            Детали
          </button>
          </Link>
          {project.developer_GithubRepo && (
            <a
              href={project.developer_GithubRepo}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 py-1.5 bg-gray-800/50 hover:bg-gray-700/50 text-gray-300 text-sm rounded-lg transition flex items-center gap-1.5"
            >
              GitHub
            </a>
          )}
        </div>
      </div>

      {/* ============================================
      ТЕХНОЛОГИИ
      ============================================ */}
      {project.developer_TechStack && project.developer_TechStack.length > 0 && (
        <div className="flex flex-wrap gap-1.5 mt-3">
          {project.developer_TechStack.map((tech, i) => (
            <span
              key={i}
              className="px-2 py-0.5 bg-gray-700/30 text-gray-300 text-xs rounded-full"
            >
              {tech}
            </span>
          ))}
        </div>
      )}

      {/* ============================================
      МЕТРИКИ
      ============================================ */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-4 pt-4 border-t border-gray-700/30">
        <div>
          <p className="text-xs text-gray-500">Завершено задач</p>
          <p className="text-sm font-medium text-white">
            {project.developer_TasksCompleted}
          </p>
        </div>
        <div>
          <p className="text-xs text-gray-500">Коммитов</p>
          <p className="text-sm font-medium text-white">
            {project.developer_CommitsCount}
          </p>
        </div>
        <div>
          <p className="text-xs text-gray-500">Качество кода</p>
          <p className="text-sm font-medium text-white">
            ⭐ {project.developer_CodeQualityScore || 0}
          </p>
        </div>
        <div>
          <p className="text-xs text-gray-500">Комментариев</p>
          <p className="text-sm font-medium text-white">
            {project.developer_CommentsCount}
          </p>
        </div>
      </div>

      {/* ============================================
      ДОСТИЖЕНИЯ
      ============================================ */}
      {project.developer_Accomplishments &&
        project.developer_Accomplishments.length > 0 && (
          <div className="mt-3 pt-3 border-t border-gray-700/30">
            <p className="text-xs text-gray-500 mb-2">Ключевые достижения</p>
            <div className="flex flex-wrap gap-2">
              {project.developer_Accomplishments.slice(0, 3).map((item, i) => (
                <span
                  key={i}
                  className="px-2 py-1 bg-blue-500/10 text-blue-400 text-xs rounded-lg"
                >
                  {item}
                </span>
              ))}
              {project.developer_Accomplishments.length > 3 && (
                <span className="text-xs text-gray-500 flex items-center">
                  +{project.developer_Accomplishments.length - 3} еще
                </span>
              )}
            </div>
          </div>
        )}

      {/* ============================================
      ОТЗЫВ ТИМЛИДА
      ============================================ */}
      {project.developer_TeamleadReview && (
        <div className="mt-3 pt-3 border-t border-gray-700/30">
          <div className="flex items-center gap-2 text-sm text-gray-400">
            <FiMessageSquare className="w-4 h-4" />
            <span>Отзыв тимлида</span>
          </div>
          <div className="mt-1 px-3 py-2 bg-gray-800/40 rounded-lg text-sm text-gray-300">
            {typeof project.developer_TeamleadReview === 'string'
              ? project.developer_TeamleadReview
              : project.developer_TeamleadReview.content ||
                'Отзыв отсутствует'}
          </div>
        </div>
      )}

      {/* ============================================
      ДАТЫ
      ============================================ */}
      <div className="flex flex-wrap items-center gap-4 mt-3 pt-3 border-t border-gray-700/30 text-xs text-gray-500">
        <span>
          Создан:{' '}
          {new Date(project.developer_CreatedAt).toLocaleDateString('ru-RU')}
        </span>
        {project.developer_CompletedAt && (
          <span>
            Завершен:{' '}
            {new Date(project.developer_CompletedAt).toLocaleDateString(
              'ru-RU'
            )}
          </span>
        )}
        <span>Коммитов: {project.developer_CommitsCount}</span>
      </div>
    </div>
  );
};





interface DeveloperProfileProjectsListProps {
  projects: DeveloperProjectsDetails[];
  onViewDetails?: (projectId: number) => void;
}

export const DeveloperProfileProjectsList = ({
  projects,
  onViewDetails,
}: DeveloperProfileProjectsListProps) => {
  if (!projects || projects.length === 0) {
    return (
      <div className="card-primary text-center">
        <FiCode className="w-12 h-12 mx-auto text-gray-600 mb-3" />
        <p className="text-gray-400">Нет завершенных проектов</p>
        <p className="text-sm text-gray-500">
          Проекты появятся после их завершения
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {projects.map((project, index) => (
        <DeveloperProjectCard
          key={project.developer_ProjectId}
          project={project}
          onViewDetails={onViewDetails}
        />
      ))}
    </div>
  );
};

export default DeveloperProfileProjectsList;