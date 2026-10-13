"use client";
import { FiUserPlus } from "react-icons/fi";

import { useModal } from "@/contexts/ModalContext";

const InviteUserButton = () => {
  const { openModal} = useModal();


  return (
    <>
      {/* Кнопка открытия модалки */}
      <button
        type="button"
        onClick={()=>openModal("invite", {})}
        className="
          flex w-full items-center justify-center gap-2 rounded-lg px-3 py-2.5 font-medium
          transition-all duration-200 bg-blue-600 hover:bg-blue-700 text-white"
      >
        <FiUserPlus className="h-4 w-4" />
        Пригласить в проект
      </button>
    </>
  );
};

export default InviteUserButton;
