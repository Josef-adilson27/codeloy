// components/ideas/IdeaProjectCard.tsx
'use client';

import { IdeaProject } from '@/api/ideas/types';
import { getRoleColor, getRoleText } from '@/helpers/helpers';
import Image from 'next/image';
import { useState } from 'react';
import {
  FiGithub,
  FiExternalLink,
  FiStar,
  FiMessageSquare,
  FiChevronRight,
} from 'react-icons/fi';


interface IdeaProjectCardProps {
  project: IdeaProject;
  onOpen?: (project: IdeaProject) => void;
  onRate?: (projectId: string, rating: number) => void;
}

// ============================================
// ЗВЁЗДЫ РЕЙТИНГА
// ============================================
const StarRating = ({
  rating,
  myRating,
  onRate,
  interactive = false,
}: {
  rating: number;
  myRating: number | null;
  onRate?: (rating: number) => void;
  interactive?: boolean;
}) => {
  const [hovered, setHovered] = useState<number | null>(null);

  const displayRating = hovered ?? myRating ?? Math.round(rating);

  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((star) => (
        <button
          key={star}
          type="button"
          disabled={!interactive}
          onClick={(e) => {
            e.stopPropagation();
            onRate?.(star);
          }}
          onMouseEnter={() => interactive && setHovered(star)}
          onMouseLeave={() => interactive && setHovered(null)}
          className={`transition ${
            interactive ? 'cursor-pointer hover:scale-110' : 'cursor-default'
          }`}
        >
          <FiStar
            className={`w-3.5 h-3.5 ${
              star <= displayRating
                ? 'fill-yellow-400 text-yellow-400'
                : 'text-gray-600'
            }`}
          />
        </button>
      ))}
    </div>
  );
};

// ============================================
// КАРТОЧКА
// ============================================

export const IdeaProjectCard = ({
  project,
  onOpen,
  onRate,
}: IdeaProjectCardProps) => {
  const [imageError, setImageError] = useState(false);

  const handleOpen = () => {
    onOpen?.(project);
  };

  return (
    <article
      onClick={handleOpen}
      className="group bg-gray-800/30 border border-gray-700/30 rounded-xl overflow-hidden hover:border-gray-600/50 hover:-translate-y-0.5 transition-all duration-200 cursor-pointer flex flex-col"
    >
      {/* ============================================
      ПРЕВЬЮ
      ============================================ */}
      <div className="relative aspect-video bg-gray-900 overflow-hidden">
        {project.imageUrl && !imageError ? (
          <Image
            src={project.imageUrl}
            alt={project.title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
            onError={() => setImageError(true)}
            unoptimized
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-blue-500/10 to-purple-500/10">
            <span className="text-4xl">💡</span>
          </div>
        )}

        {/* Категория */}
        {project.category && (
          <span className="absolute top-2 left-2 px-2 py-0.5 bg-black/70 backdrop-blur-sm text-xs text-white rounded-full">
            {project.category}
          </span>
        )}

        {/* Рейтинг */}
        <div className="absolute top-2 right-2 px-2 py-0.5 bg-black/70 backdrop-blur-sm rounded-full flex items-center gap-1">
          <FiStar className="w-3 h-3 fill-yellow-400 text-yellow-400" />
          <span className="text-xs text-white font-medium">
            {project.averageRating.toFixed(1)}
          </span>
        </div>
      </div>

      {/* ============================================
      КОНТЕНТ
      ============================================ */}
      <div className="flex-1 p-4 flex flex-col gap-3">
        {/* Заголовок */}
        <div>
          <h3 className="text-base font-semibold text-white line-clamp-2 group-hover:text-blue-400 transition">
            {project.title}
          </h3>
          <p className="text-sm text-gray-400 line-clamp-2 mt-1">
            {project.description}
          </p>
        </div>

        {/* Технологии */}
        {project.techStack.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {project.techStack.slice(0, 4).map((tech) => (
              <span
                key={tech}
                className="px-2 py-0.5 bg-blue-500/10 border border-blue-500/20 rounded text-xs text-blue-400"
              >
                {tech}
              </span>
            ))}
            {project.techStack.length > 4 && (
              <span className="px-2 py-0.5 text-xs text-gray-500">
                +{project.techStack.length - 4}
              </span>
            )}
          </div>
        )}

        {/* Ссылки */}
        <div className="flex items-center gap-2">
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="flex items-center gap-1 px-2 py-1 text-xs text-gray-400 hover:text-white bg-gray-700/30 hover:bg-gray-700/50 rounded transition"
            >
              <FiGithub className="w-3 h-3" />
              GitHub
            </a>
          )}
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="flex items-center gap-1 px-2 py-1 text-xs text-gray-400 hover:text-white bg-gray-700/30 hover:bg-gray-700/50 rounded transition"
            >
              <FiExternalLink className="w-3 h-3" />
              Демо
            </a>
          )}
        </div>

        {/* Рейтинг (интерактивный) */}
        <div className="flex items-center gap-2 pt-2 border-t border-gray-700/30">
          <StarRating
            rating={project.averageRating}
            myRating={project.myRating}
            onRate={(rating) => onRate?.(project.id, rating)}
            interactive={!!onRate}
          />
          <span className="text-xs text-gray-500">
            {project.averageRating.toFixed(1)} ({project.ratingsCount})
          </span>
        </div>

        {/* Автор */}
        <div className="flex items-center justify-between gap-2 mt-auto pt-2 border-t border-gray-700/30">
      <div className="w-9 h-9 rounded-full overflow-hidden bg-gray-800 border border-white/10 shrink-0 flex items-center justify-center">
                {project.author?.avatar ? (
                  <Image
                    src={project.author.avatar}
                    alt={project.author.name || "Автор"}
                    width={36}
                    height={36}
                    className="w-full h-full object-cover"
                    unoptimized
                  />
                ) : (
                  <span className="text-xs font-semibold text-gray-300">
                    {(project.author?.name?.[0] || "U").toUpperCase()}
                  </span>
                )}
              </div>

          {/* Комментарии */}
          <div className="flex items-center gap-1 text-xs text-gray-500 flex-shrink-0">
            <FiMessageSquare className="w-3.5 h-3.5" />
            {project.commentsCount}
          </div>
        </div>
      </div>
    </article>
  );
};