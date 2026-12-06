"use client";

import { LuGraduationCap } from "react-icons/lu";
import { User } from "@/api/auth/types";
import { ProfileEmptyState } from "../shared/layout/ProfileEmptyState";
import { ProfileSection } from "../shared/layout/ProfileSection";
import { ProfileEducationView } from "../shared/sections/ProfileEducationView";
import { hasEducationData, toEducationValues } from "../shared/utils";

export const UserEducationSection = ({ user }: { user: User }) => {
  const educationValues = toEducationValues(user.education);
  const hasEducation = hasEducationData(user.education);

  return (
    <ProfileSection
      title="Образование"
      subtitle="Вуз, направление подготовки и сроки обучения"
      icon={LuGraduationCap}
    >
      {hasEducation ? (
        <ProfileEducationView education={educationValues} />
      ) : (
        <ProfileEmptyState
          icon={LuGraduationCap}
          title="Образование пока не добавлено"
        />
      )}
    </ProfileSection>
  );
};
