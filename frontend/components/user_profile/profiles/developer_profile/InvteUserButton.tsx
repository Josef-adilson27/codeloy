"use client";

import { FiUserPlus } from "react-icons/fi";
import { useAppUserData } from "@/contexts/AppUserDataContext";
import { useModal } from "@/contexts/ModalContext";

interface InviteUserButtonProps {
  userId?: string;
}

const InviteUserButton = ({ userId }: InviteUserButtonProps) => {
  const { openModal } = useModal();
  const { user: currentUser } = useAppUserData();

  return (
    <button
      type="button"
      onClick={() =>
        openModal("invite", {
          userId: userId ?? "",
          teamleadProjects: currentUser?.teamleadProjectsDetails ?? [],
        })
      }
      className="flex w-full items-center justify-center gap-2 rounded-lg px-3 py-2.5 text-sm font-medium transition-all duration-200 bg-blue-600 hover:bg-blue-700 text-white whitespace-nowrap"
    >
      <FiUserPlus className="h-4 w-4 shrink-0" />
      Пригласить в проект
    </button>
  );
};

export default InviteUserButton;
