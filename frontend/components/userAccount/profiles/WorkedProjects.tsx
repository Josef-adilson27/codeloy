import { FiExternalLink } from "react-icons/fi";

interface WorkedProjectsProps {
  participatedUrls?: string; // Проекты, в которых участвовал
  createdUrls?: string; // Проекты, которые создавал
}

// Моковые данные по умолчанию
const defaultParticipatedUrls = 'https://github.com/project1, https://github.com/project2, https://example.com';
const defaultCreatedUrls = 'https://github.com/my-project1, https://github.com/my-project2';

export const WorkedProjects = ({ 
  participatedUrls = defaultParticipatedUrls,
  createdUrls = defaultCreatedUrls 
}: WorkedProjectsProps) => {

  // Функция для обработки строки URL
  const parseUrls = (urls: string) => {
    return urls
      .split(",")
      .map(url => url.trim())
      .filter(url => url.length > 0);
  };

  // Функция для извлечения имени домена из URL
  const getDomainName = (url: string) => {
    try {
      const urlObj = new URL(url);
      return urlObj.hostname.replace("www.", "");
    } catch {
      return url;
    }
  };

  const participatedProjects = parseUrls(participatedUrls);
  const createdProjects = parseUrls(createdUrls);

  // Если нет ни одного проекта
  if (participatedProjects.length === 0 && createdProjects.length === 0) {
    return null;
  }

  // Компонент для рендера списка проектов
  const ProjectList = ({ 
    projects, 
    title, 
    emptyText 
  }: { 
    projects: string[]; 
    title: string; 
    emptyText: string;
  }) => {
    if (projects.length === 0) return null;

    return (
      <div className="flex-1">
        <h4 className="text-gray-300 font-medium text-sm mb-2 flex items-center gap-2">
          <span>{title}</span>
          <span className="text-xs text-gray-400 font-normal">
            ({projects.length})
          </span>
        </h4>
        <div className="flex flex-col gap-1.5">
          {projects.map((url, index) => (
            <a
              key={index}
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className="group/link flex items-center justify-between px-3 py-2 rounded-lg border border-gray-700/30 hover:border-gray-600/50 hover:bg-gray-800/30 transition-all duration-300"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="text-gray-500 text-[10px] font-medium min-w-[16px]">
                  #{index + 1}
                </span>
                <span className="text-gray-300 text-sm group-hover/link:text-white transition-colors truncate">
                  {getDomainName(url)}
                </span>
              </div>
              <FiExternalLink className="w-3.5 h-3.5 text-gray-400 group-hover/link:text-blue-400 transition-colors flex-shrink-0 ml-2" />
            </a>
          ))}
        </div>
      </div>
    );
  };

  return (
    <div className="card-primary p-4 relative overflow-hidden group">
      {/* Декоративные градиентные круги */}
      <div className="absolute -top-24 -right-24 w-48 h-48 bg-gradient-to-bl from-purple-500/10 to-transparent rounded-full blur-3xl" />
      <div className="absolute -bottom-24 -left-24 w-48 h-48 bg-gradient-to-tr from-blue-500/10 to-transparent rounded-full blur-3xl" />

      <div className="relative z-10">
        <h3 className="text-white font-semibold text-base mb-3">
          Мои проекты созданные вне платформы.
        </h3>

        <div className="flex flex-col md:flex-row gap-4">
          {/* Проекты, в которых участвовал */}
          <ProjectList 
            projects={participatedProjects}
            title="Я участвовал"
            emptyText="Нет проектов с моим участием"
          />

          {/* Проекты, которые создавал */}
          <ProjectList 
            projects={createdProjects}
            title="Я создавал"
            emptyText="Нет созданных проектов"
          />
        </div>
      </div>
    </div>
  );
};