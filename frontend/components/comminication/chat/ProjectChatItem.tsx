import { ProjectWithChatDto } from "@/api/project_chat/types";
import { FiUsers } from "react-icons/fi";

const statusStyles: Record<
  ProjectWithChatDto["status"], // Тип ключей
  { dot: string; badgeBg: string; badgeText: string; label: string } // Тип значений
> = {
  ACTIVE: {
    dot: "bg-green-500",
    badgeBg: "bg-green-500/20",
    badgeText: "text-green-400",
    label: "Активен",
  },
  PAUSED: {
    dot: "bg-yellow-500",
    badgeBg: "bg-yellow-500/20",
    badgeText: "text-yellow-400",
    label: "На паузе",
  },
};

interface ProjectChatItemProps {
  project: ProjectWithChatDto;
  isActive: boolean;
  onClick: () => void;
}


export const ProjectChatItem = ({
  project,
  isActive,
  onClick,
}: ProjectChatItemProps) => {
  const status = statusStyles[project.status];
  const initials = project.name.slice(0, 2).toUpperCase();

  return (
    <button
      onClick={onClick}
      className={`w-full flex items-center gap-3 px-4 py-3 transition-all hover:bg-gray-800/30 ${
        isActive ? "bg-gray-800/50 border-l-2 border-blue-500" : ""
      }`}
    >
      <div className="relative flex-shrink-0">
        <div className="w-11 h-11 rounded-full bg-gray-700 flex items-center justify-center text-sm font-medium text-gray-200">
          {initials}
        </div>
        <div
          className={`absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 rounded-full border-2 border-gray-900 ${status.dot}`}
        />
      </div>

      <div className="flex-1 min-w-0 text-left">
        <div className="flex items-center justify-between">
          <p className="text-sm font-medium text-white truncate">
            {project.name}
          </p>
          {project.chat.lastMessageTime && (
            <span className="text-[10px] text-gray-500 flex-shrink-0">
              {project.chat.lastMessageTime}
            </span>
          )}
        </div>

        <div className="flex items-center justify-between">
          <p className="text-xs text-gray-400 truncate">
            {project.chat.lastMessage || "Сообщений пока нет"}
          </p>
          <span className="text-[10px] text-gray-500 flex items-center gap-0.5 flex-shrink-0">
            <FiUsers className="w-3 h-3" />
            {project.participantsCount}/{project.maxParticipants}
          </span>
        </div>

        <span
          className={`inline-block mt-1 text-[9px] px-1.5 py-0.5 rounded-full ${status.badgeBg} ${status.badgeText}`}
        >
          {status.label}
        </span>
      </div>
    </button>
  );
};