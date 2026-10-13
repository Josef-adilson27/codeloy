import { useLogoutUser } from "@/api/auth/auth.hooks";
import { useDeleteUserAccount } from "@/api/user/user.hooks";
import { useModal } from "@/contexts/ModalContext";
import React from "react";
import { FiLogOut, FiTrash2 } from "react-icons/fi";

export const AccountActionsButtons = () => {
  const { openModal } = useModal();

  const logout = useLogoutUser();

  const handleLogout = async () => {
    if (confirm("Вы хотите выйти и завершить сессию?")) {
      await logout.mutateAsync();
    }
  };

  const handleDeleteAccount = async () => {
    openModal("confirmAccountDeleting", {});
    // await deleteAccount.mutateAsync();
  };

  return (
    <div className="flex flex-col w-full gap-2 py-2">
      {/* Кнопка выхода */}
      <button
        onClick={handleLogout}
        disabled={logout.isPending}
        className="flex items-center gap-3 w-full px-4 py-3 rounded-xl 
          bg-gray-800/30 hover:bg-gray-800/50 
          text-gray-300 hover:text-white
          border border-gray-700/30 hover:border-gray-600/50
          transition-all duration-200 disabled:opacity-50"
      >
        {logout.isPending ? (
          <>
            <span className="animate-spin rounded-full h-4 w-4 border-2 border-gray-400 border-t-transparent" />
            <span>Выход...</span>
          </>
        ) : (
          <>
            <FiLogOut className="w-5 h-5 text-gray-400" />
            <span>Выйти из аккаунта</span>
          </>
        )}
      </button>

      {/* Кнопка удаления аккаунта */}
      <button
        onClick={handleDeleteAccount}
        className="flex items-center gap-3 w-full px-4 py-3 rounded-xl 
          bg-red-500/5 hover:bg-red-500/10 
          text-red-400 hover:text-red-300
          border border-red-500/10 hover:border-red-500/30
          transition-all duration-200 disabled:opacity-50"
      >
        <FiTrash2 className="w-5 h-5 text-red-400" />
        <span>Удалить аккаунт</span>
      </button>
    </div>
  );
};

export default AccountActionsButtons;
