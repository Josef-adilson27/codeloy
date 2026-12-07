"use client";
import { TeamleadProjectsDetails } from "@/api/auth/types";
import {
  CreatePersonalProject,
  PersonalProjectResponse,
  UpdatePersonalProject,
} from "@/api/project/types";
import { VotingProject } from "@/api/project-votes_api/types/types";

import { YouTubeVideoResponse } from "@/api/youTube_api/types";

import { ExperienceFormValues } from "@/schemas/experience.schema";
// modals/ModalContext.tsx

import {
  createContext,
  useContext,
  useState,
  ReactNode,
  useCallback,
} from "react";
import { Article } from "@/api/articles/types";
import { UserExperienceType } from "@/components/accounts/shared/experince/types";
import { IdeaProject } from "@/api/ideas/types";

export type ModalPropsMap = {
  invite: { userId: string; teamleadProjects: TeamleadProjectsDetails[] };
  complete: object;
  voting: object;
  createProjectOnVote: { votingProject: VotingProject };
  leaveVotingProject: { projectId: string };
  pauseProject: object;
  confirmAccountDeleting: object;
  createLink: object;
  leaveProjectAsDeveloper: object;
  leaveProjectAsTeamlead: object;
  kickOut: { memberId: string };
  question: object;
  createTask: {
    projectId: string;
    defaultArea: string;
    taskId: string | undefined;
  };
  editTask: {
    taskId: string | undefined;
  };
  experienceFormModal: {
    experience?: UserExperienceType | null;
    onSave: (data: ExperienceFormValues) => Promise<void> | void;
    isSaving?: boolean;
  };
  youTubeVideoAddModal: {
    editingVideo: YouTubeVideoResponse | null;
  };
  personalProjectModal: {
    project?: PersonalProjectResponse | null;
  };
  articleFormModal: {
    editingArticle: Article | null;
  };
  ideaFormModal: {
    editingIdea: IdeaProject | null;
  };
  ideaDetailModal: {
      idea: IdeaProject;
  };
};

export type ModalKey = keyof ModalPropsMap;
type OpenModalState = {
  [K in ModalKey]?: ModalPropsMap[K];
};

interface ModalContextType {
  openModals: OpenModalState;
  openModal: <K extends ModalKey>(
    key: K,
    ...args: ModalPropsMap[K] extends Record<string, never>
      ? []
      : [ModalPropsMap[K]]
  ) => void;
  closeModal: (key: ModalKey) => void;
  isModalOpen: (key: ModalKey) => boolean;
}

const ModalContext = createContext<ModalContextType | undefined>(undefined);

export const ModalProvider = ({ children }: { children: ReactNode }) => {
  const [openModals, setOpenModals] = useState<OpenModalState>({});

  const openModal = useCallback((key: ModalKey, props?: unknown) => {
    setOpenModals((prev) => ({ ...prev, [key]: props ?? {} }));
  }, []);

  const closeModal = useCallback((key: ModalKey) => {
    setOpenModals((prev) => {
      const next = { ...prev };
      delete next[key];
      return next;
    });
  }, []);

  const isModalOpen = useCallback(
    (key: ModalKey) => key in openModals,
    [openModals],
  );

  return (
    <ModalContext.Provider
      value={{ openModals, openModal, closeModal, isModalOpen }}
    >
      {children}
    </ModalContext.Provider>
  );
};

export const useModal = () => {
  const ctx = useContext(ModalContext);
  if (!ctx) throw new Error("useModal must be used within ModalProvider");
  return ctx;
};
