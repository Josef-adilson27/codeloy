"use client";
import { PrimaryButton } from "../ui/PrimaryButton";
import CreateLinkModal from "../modals/CreateLinkModal";
import { Project, ProjectSideLink } from "@/types/project";
import { useState } from "react";
import { FiArrowDownRight, FiPlus } from "react-icons/fi";
import { useModal } from "@/contexts/ModalContext";

export const LinksNav = ({ activeProject }: { activeProject: Project }) => {

  const { toggleCreateLinkModal,changeProjectStatusModalState } = useModal();

  const sideLinks = (activeProject.links as unknown as ProjectSideLink[]) || [];

  return (
    <>
      <div className="flex justify-between card-primary rounded-sm text-md p-2">
        <div className="flex flex-wrap items-center text-foreground-muted max-md:justify-around gap-3 min-h-[40px]">
          {sideLinks.length === 0 ? (
            <p className="text-sm text-gray-500">Нет ссылок. Добавьте.</p>
          ) : (
            sideLinks.map((item, index) => (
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
              </div>
            ))
          )}
        </div>

   
      </div>

      <CreateLinkModal
        isOpen={changeProjectStatusModalState.isPauseModalOpen}
        onClose={toggleCreateLinkModal}
        activProjectId={activeProject.id}
      />
    </>
  );
};