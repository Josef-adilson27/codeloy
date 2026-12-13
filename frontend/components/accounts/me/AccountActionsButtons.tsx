"use client";

import { useState, useRef, useEffect } from "react";
import { FiLogOut, FiTrash2, FiSettings, FiChevronDown } from "react-icons/fi";
import { useLogoutUser } from "@/api/auth/auth.hooks";
import { useModal } from "@/contexts/ModalContext";
import ModalWrapper from "@/components/modals/ModalWrapper";
import { PrimaryButton } from "@/components/ui/PrimaryButton";

export const AccountActionsButtons = () => {
  const { openModal } = useModal();
  const logout = useLogoutUser();

  const [isOpen, setIsOpen] = useState(false);
  const [confirmLogoutOpen, setConfirmLogoutOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleConfirmLogout = async () => {
    await logout.mutateAsync();
    setConfirmLogoutOpen(false);
  };

  const handleDeleteAccount = () => {
    openModal("confirmAccountDeleting", {});
    setIsOpen(false);
  };

  return (
    <>
      <div className="relative inline-block" ref={dropdownRef}>
        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          className="
            flex items-center gap-1.5 px-2.5 py-2 rounded-lg min-h-[38px]
            bg-gray-800/50 hover:bg-gray-800
            text-gray-300 hover:text-white
            border border-gray-700/50 hover:border-gray-600
            transition-colors
          "
          title="Настройки аккаунта"
          aria-label="Настройки аккаунта"
          aria-expanded={isOpen}
        >
          <FiSettings className="w-4 h-4" />
          <FiChevronDown
            className={`w-3.5 h-3.5 transition-transform ${
              isOpen ? "rotate-180" : ""
            }`}
          />
        </button>

        {isOpen && (
          <div
            className="
              absolute right-0 mt-2 z-50
              w-56 card-primary p-0
              shadow-2xl shadow-black/50 overflow-hidden
              animate-slide-down
            "
          >
            <button
              type="button"
              onClick={() => {
                setIsOpen(false);
                setConfirmLogoutOpen(true);
              }}
              className="
                w-full flex items-center gap-3 px-4 py-3
                text-left text-sm
                hover:bg-gray-800/60
                text-gray-300 hover:text-white
                transition-colors
                border-b border-gray-800
              "
            >
              <FiLogOut className="w-4 h-4 text-gray-400 shrink-0" />
              <span>Выйти из аккаунта</span>
            </button>

            <button
              type="button"
              onClick={handleDeleteAccount}
              className="
                w-full flex items-center gap-3 px-4 py-3
                text-left text-sm
                hover:bg-red-500/10
                text-red-400 hover:text-red-300
                transition-colors
              "
            >
              <FiTrash2 className="w-4 h-4 shrink-0" />
              <span>Удалить аккаунт</span>
            </button>
          </div>
        )}
      </div>

      {confirmLogoutOpen && (
        <ModalWrapper
          title="Выйти из аккаунта?"
          desc="Текущая сессия будет завершена на этом устройстве."
          icon={FiLogOut}
          size="sm"
          disableClose={logout.isPending}
          onClose={() => !logout.isPending && setConfirmLogoutOpen(false)}
        >
          <div className="flex flex-col-reverse sm:flex-row gap-2.5 pt-2">
            <PrimaryButton
              type="button"
              variant="gray_800"
              fullWidth
              onClick={() => setConfirmLogoutOpen(false)}
              disabled={logout.isPending}
            >
              Отмена
            </PrimaryButton>
            <PrimaryButton
              type="button"
              variant="primary"
              fullWidth
              onClick={handleConfirmLogout}
              disabled={logout.isPending}
              loading={logout.isPending}
            >
              Выйти
            </PrimaryButton>
          </div>
        </ModalWrapper>
      )}
    </>
  );
};

export default AccountActionsButtons;