"use client";
import { PrimaryButton } from "../ui/PrimaryButton";
import {
  FiArrowDownRight,
  FiGitPullRequest,
  FiMessageCircle,
  FiPlus,
  FiTrash2,
} from "react-icons/fi";

import { useModal } from "@/contexts/ModalContext";
import { LuFolderGit } from "react-icons/lu";
import { UseDeleteProjectLink } from "@/api/project/project.hooks";
import { Project, ProjectSideLink } from "@/api/project/types";
import ForCertainRole from "../common/ForCertainRole";

export const LinksNav = ({ activeProject }: { activeProject: Project }) => {
  
  const { openModal } = useModal();

  const handleOpen = () => {
    openModal("createLink", {});
  };

  const sideLinks = (activeProject.links as unknown as ProjectSideLink[]) || [];

  const deleteProjectLink = UseDeleteProjectLink();

  const handleDelete = async (id: string, name: string) => {
    if (confirm(`Вы уверены, что хотите удалить ссылку "${name}"?`)) {
      try {
        await deleteProjectLink.mutateAsync(id);
      } catch (error) {
        console.error("Ошибка при удалении ссылки:", error);
      }
    }
  };

  return (
    <>
      <div className="flex justify-between card-primary rounded-sm text-md p-2">
        <div className="flex flex-wrap items-center text-foreground-muted max-md:justify-around gap-3 min-h-[40px]">
          <button className="flex items-center gap-3 h-[40px]  btn-blue-secondary rounded-sm max-md:px-4 px-7 rounded  transition-all">
            <FiGitPullRequest className="w-5 h-5" />
            <span className="max-md:hidden">Проверить PR</span>
          </button>
          <button className="flex items-center gap-3 h-[40px] btn-blue-secondary rounded-sm max-md:px-4 px-7  transition-all">
            <FiMessageCircle className="w-5 h-5" />
            <span className="max-md:hidden">Написать в чат</span>
          </button>
          <button className="flex items-center gap-3 h-[40px] btn-blue-secondary rounded-sm  max-md:px-4 px-7 transition-all">
            <LuFolderGit className="w-5 h-5" />
            <span className="max-md:hidden">Репозиторий</span>
          </button>
          {sideLinks.map((item, index) => (
            <div
              key={`${item.link}-${index}`}
              className="group relative flex items-center gap-2 h-[40px] px-3 md:px-4 btn-blue-secondary rounded-sm transition-all hover:bg-blue-600/20"
            >
              {/* Ссылка */}
              <a
                href={item.link}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm text-gray-300 hover:text-white transition"
              >
                <FiArrowDownRight className="w-4 h-4 flex-shrink-0" />
                <span className="max-md:hidden">{item.name}</span>
                <span className="md:hidden text-xs">{item.name}</span>
              </a>

              {/* Кнопки управления (появляются при наведении) */}
              <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                <ForCertainRole role="TEAMLEAD">
                  <button
                    onClick={() => handleDelete(item.id, item.name)}
                    className="p-1 rounded text-gray-400 hover:text-red-400 hover:bg-red-500/10 transition"
                    title="Удалить"
                  >
                    <FiTrash2 className="w-3.5 h-3.5" />
                  </button>
                </ForCertainRole>
              </div>
            </div>
          ))}
        </div>

        <ForCertainRole role="TEAMLEAD">
          <PrimaryButton variant="primary" onClick={handleOpen}>
            <FiPlus className="w-4 h-4" />
            <p>Добавить</p>
          </PrimaryButton>
        </ForCertainRole>
      </div>
    </>
  );
};
