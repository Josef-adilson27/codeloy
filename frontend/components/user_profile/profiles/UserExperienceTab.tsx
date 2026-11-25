"use client";

import { useGetUserExperience } from "@/api/user/user.hooks";
import { ExperienceList } from "@/components/account/experience/ExperienceList";
import { UserExperienceType } from "@/components/account/experience/types";
import { EditableSection } from "@/components/common/form/EditableSection";
import { AccountExperienceSkeleton } from "@/components/skeletons/AccountSectionSkeletons";
import { FiBriefcase } from "react-icons/fi";

interface UserExperienceTabProps {
  userId: string;
  initialExperience?: UserExperienceType[];
}

export const UserExperienceTab = ({
  userId,
  initialExperience,
}: UserExperienceTabProps) => {
  const { data: fetchedExperience, isLoading } = useGetUserExperience(userId);
  const experiences = fetchedExperience ?? initialExperience ?? [];

  return (
    <EditableSection
      title="Опыт работы"
      subtitle="Места работы, должности и стек технологий"
      icon={FiBriefcase}
      headerAction={
        experiences.length > 0 ? (
          <span className="text-xs text-gray-500 tabular-nums">
            {experiences.length}
          </span>
        ) : null
      }
    >
      {isLoading && !initialExperience ? (
        <AccountExperienceSkeleton />
      ) : (
        <ExperienceList experiences={experiences} readOnly />
      )}
    </EditableSection>
  );
};
