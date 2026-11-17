// components/account/AccountActionsDropdown.tsx
'use client';

import { useState, useRef, useEffect } from 'react';
import { FiLogOut, FiTrash2, FiSettings, FiChevronDown } from 'react-icons/fi';
import { useLogoutUser } from '@/api/auth/auth.hooks';
import { useDeleteUserAccount } from '@/api/user/user.hooks';
import { useModal } from '@/contexts/ModalContext';

export const AccountActionsButtons = () => {
  const { openModal } = useModal();
  const logout = useLogoutUser();
  const deleteAccount = useDeleteUserAccount();

  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // 👇 Закрытие при клике вне
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLogout = async () => {
    if (confirm('Вы хотите выйти и завершить сессию?')) {
      await logout.mutateAsync();
    }
    setIsOpen(false);
  };

  const handleDeleteAccount = async () => {
    openModal('confirmAccountDeleting', {});
    // await deleteAccount.mutateAsync();
    setIsOpen(false);
  };

  return (
    <div className="relative inline-block" ref={dropdownRef}>
      {/* ============================================
          ТРИГГЕР (иконка настроек)
          ============================================ */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        className="
          flex items-center gap-2 px-3 py-2 rounded-lg
          bg-gray-800/30 hover:bg-gray-800/50
          text-gray-300 hover:text-white
          border border-gray-700/30 hover:border-gray-600/50
          transition-all duration-200
        "
        title="Настройки аккаунта"
        aria-label="Настройки аккаунта"
        aria-expanded={isOpen}
      >
        <FiSettings className="w-4 h-4" />
        <FiChevronDown
          className={`w-3 h-3 transition-transform ${
            isOpen ? 'rotate-180' : ''
          }`}
        />
      </button>

      {/* ============================================
          ВЫПАДАЮЩИЙ СПИСОК
          ============================================ */}
      {isOpen && (
        <div
          className="
            absolute left-0 mt-2 z-50
            w-56 min-w-max
            card-primary p-0
            shadow-2xl shadow-black/50 overflow-hidden
            animate-slide-down
          "
        >
          {/* Выйти */}
          <button
            type="button"
            onClick={handleLogout}
            disabled={logout.isPending}
            className="
              w-full flex items-center gap-3 px-4 py-3
              text-left text-sm
               hover:bg-gray-800/50
              text-gray-300 hover:text-white
              transition-all duration-200
              disabled:opacity-50 disabled:cursor-not-allowed
              border-b border-gray-700/30
            "
          >
            {logout.isPending ? (
              <>
                <span className="w-4 h-4 border-2 border-gray-300 border-t-transparent rounded-full animate-spin block" />
                <span>Выход...</span>
              </>
            ) : (
              <>
                <FiLogOut className="w-4 h-4 text-gray-400 flex-shrink-0" />
                <span>Выйти из аккаунта</span>
              </>
            )}
          </button>

          {/* Удалить аккаунт */}
          <button
            type="button"
            onClick={handleDeleteAccount}
            className="
              w-full flex items-center gap-3 px-4 py-3
              text-left text-sm
               hover:bg-red-500/10
              text-red-400 hover:text-red-300
              transition-all duration-200
            "
          >
            <FiTrash2 className="w-4 h-4 flex-shrink-0" />
            <span>Удалить аккаунт</span>
          </button>
        </div>
      )}
    </div>
  );
};

export default AccountActionsButtons;