import React, { useState } from "react";
import { ProfileSection } from "../layout/ProfileSection";
import { FaRegLightbulb } from "react-icons/fa6";
import { User } from "@/api/auth/types";
import { useAppUserData } from "@/contexts/AppUserDataContext";
import { useRateProjectIdea } from "@/api/ideas/ideas.hooks";
import { IdeaProjectCard } from "./IdeasCard";
import { IdeaProject } from "@/api/ideas/types";
import { ProfileEmptyState } from "../layout/ProfileEmptyState";

const IdeasSection = ({ user }: { user?: User }) => {
  const { user: currentUser } = useAppUserData();

  const targetUser = user ?? currentUser;
  const ideasProjects = targetUser.ideaProjects ?? user?.ideaProjects;
  const [selected, setSelected] = useState<IdeaProject | null>(null);
  const rateProject = useRateProjectIdea();

  return (
    <ProfileSection
      title="Личные статьи"
      subtitle="Pet-проекты, ссылки на репозитории и демо"
      icon={FaRegLightbulb}
      headerAction={""}
    >
      <div className="">
        {ideasProjects?.length === 0 ? (
          <ProfileEmptyState
            icon={FaRegLightbulb}
            title="Фотографии пока не добавлены"
          />
        ) : (
          ideasProjects?.map((project) => (
            <IdeaProjectCard
              key={project.id}
              project={project}
              onOpen={setSelected}
              onRate={(id, rating) => rateProject.mutate({ id, value: rating })}
            />
          ))
        )}
      </div>
    </ProfileSection>
  );
};

export default IdeasSection;
