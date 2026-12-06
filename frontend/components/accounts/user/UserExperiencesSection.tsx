"use client";

import { FiBriefcase } from "react-icons/fi";
import { User } from "@/api/auth/types";

import { ProfileEmptyState } from "../shared/layout/ProfileEmptyState";
import { ProfileSection } from "../shared/layout/ProfileSection";
import { ExperienceList } from "../shared/experince/ExperienceList";

export const UserExperiencesSection = ({ user }: { user: User }) => {
  const experiences = user.userExperience ?? [];

  return (
    <ProfileSection
      title="Опыт работы"
      subtitle={
        experiences.length > 0
          ? `Добавлено мест работы: ${experiences.length}`
          : "Компании, должности и ключевые проекты"
      }
      icon={FiBriefcase}
    >
      {experiences.length === 0 ? (
        <ProfileEmptyState icon={FiBriefcase} title="Опыт пока не добавлен" />
      ) : (
        <ExperienceList experiences={experiences} />
      )}
    </ProfileSection>
  );
};
