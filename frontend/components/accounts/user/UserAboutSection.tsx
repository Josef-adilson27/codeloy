"use client";

import { FiUser } from "react-icons/fi";
import { User } from "@/api/auth/types";
import { ProfileSection } from "../shared/layout/ProfileSection";
import { ProfileAboutView } from "../shared/sections/ProfileAboutView";

export const UserAboutSection = ({ user }: { user: User }) => {
  return (
    <ProfileSection
      title="Основная информация"
      subtitle="Сведения о пользователе"
      icon={FiUser}
    >
      <ProfileAboutView user={user} />
    </ProfileSection>
  );
};
