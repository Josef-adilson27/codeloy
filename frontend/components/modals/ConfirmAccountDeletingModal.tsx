import { useDeleteUserAccount } from "@/api/user/user.hooks";
import { ModalPropsMap } from "@/contexts/ModalContext";
import React, { useState } from "react";
import { FiAlertTriangle, FiTrash2, FiUser, FiX } from "react-icons/fi";
import { PrimaryButton } from "../ui/PrimaryButton";
import { useAppUserData } from "@/contexts/AppUserDataContext";
import ModalWrapper from "./ModalWrapper";
import { PrimaryInput } from "../ui/PrimaryInput";

type Props = ModalPropsMap["confirmAccountDeleting"] & { onClose: () => void };

export const ConfirmAccountDeletingModal = ({ onClose }: Props) => {
  const [inputName, setInputName] = useState("");
  const deleteAccount = useDeleteUserAccount();

  const { user } = useAppUserData();
  const userName = user.name;
  const isNameMatch = inputName.trim() === user.name;
  const isPending = deleteAccount.isPending;

  const handleDeleteAccount = async () => {
    if (!isNameMatch) return;

    await deleteAccount.mutateAsync({
      username: inputName.trim(),
    });
  };

  return (
    <ModalWrapper title="Удаление аккаунта" desc={
      <>
          <p className="text-red-400 text-sm font-medium">
            Это действие необратимо!
          </p>
          <p className="text-gray-400 text-sm mt-1">
            Все ваши данные, проекты и настройки будут удалены без возможности
            восстановления.
          </p>
      </>
    } onClose={onClose} >
      <div className="w-full mx-auto ">


        {/* Информация о пользователе */}
        <div className="mb-4 p-3 bg-gray-800/30 rounded-lg border border-gray-700/30">
          <div className="flex items-center gap-2 text-sm text-gray-400">
            <FiUser className="w-4 h-4 text-gray-500" />
            <span>Ваше имя: </span>
            <span className="text-white font-medium">{userName}</span>
          </div>
        </div>

        {/* Поле ввода */}
        <div className="mb-6 ">

          <PrimaryInput
          label="Введите ваше имя для подтверждения"
          type="text"
          value={inputName}
          onChange={(e) => setInputName(e.target.value)}
          placeholder={`Введите "${userName}"`}
          className="w-full px-4 py-2.5 bg-gray-800/50 border border-gray-700 rounded-xl text-white placeholder-gray-500  focus:border-2 focus:border-red-500/50 transition"
  
          />
    
      
          {inputName && !isNameMatch && (
            <p className="text-red-400 text-xs mt-1.5 flex items-center gap-1">
              <FiAlertTriangle className="w-3 h-3" />
              Имена не совпадают
            </p>
          )}
          {isNameMatch && (
            <p className="text-green-400 text-xs mt-1.5 flex items-center gap-1">
              ✅ Имя совпадает
            </p>
          )}
        </div>

        {/* Кнопки */}
        <div className="flex gap-3">
          <PrimaryButton
            variant="gray_800"
            className="flex-1"
            onClick={onClose}
            disabled={isPending}
          >
            Отмена
          </PrimaryButton>

          <button
            onClick={handleDeleteAccount}
            disabled={!isNameMatch || isPending}
            className={`
              flex-1 flex items-center justify-center gap-2
              px-4 py-2.5 rounded-xl font-medium text-sm
              transition-all duration-200
              ${
                isNameMatch && !isPending
                  ? "bg-red-600 hover:bg-red-700 text-white shadow-lg shadow-red-500/20"
                  : "bg-gray-700/50 text-gray-400 cursor-not-allowed"
              }
            `}
          >
            {isPending ? (
              <>
                <span className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent" />
                Удаление...
              </>
            ) : (
              <>
                <FiTrash2 className="w-4 h-4" />
                Удалить навсегда
              </>
            )}
          </button>
        </div>
      </div>
    </ModalWrapper>
  );
};

export default ConfirmAccountDeletingModal;
