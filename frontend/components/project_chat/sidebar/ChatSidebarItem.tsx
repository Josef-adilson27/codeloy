
import { useProjectChat } from "@/api/project-chat/project_chat.hooks";
import { ProjectWithChatDto } from "@/api/project-chat/types";
import { ChatSidebarItem } from "@/components/ui/chat/input/ChatSidebarItem";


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

  const { messages } = useProjectChat(project.id);
  const lastMessage = messages.length > 0 ? messages.at(-1) : null;
 
  return (
    <ChatSidebarItem
      title={project.name}
      isActive={isActive}
      lastMessageAuthor={lastMessage?.author?.name}
      lastMessageText={lastMessage ? lastMessage.text || "📎 Вложение" : null}
      lastMessageTime={lastMessage?.createdAt}
      onClick={onClick}
    />
  );
};