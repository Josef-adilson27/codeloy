"use client";

import React, { useState } from "react";
import { FiAlertTriangle, FiCheckCircle, FiTrash2, FiUser } from "react-icons/fi";
import { useDeleteUserAccount } from "@/api/user/user.hooks";
import { ModalPropsMap } from "@/contexts/ModalContext";
import { PrimaryButton } from "../ui/PrimaryButton";
import { useAppUserData } from "@/contexts/AppUserDataContext";
import ModalWrapper from "./ModalWrapper";
import { PrimaryInput } from "../ui/inputs/PrimaryInput";


type Props = ModalPropsMap["confirmAccountDeleting"] & { onClose: () => void };

export const ConfirmAccountDeletingModal = ({ onClose }: Props) => {
  const [inputName, setInputName] = useState("");
  const deleteAccount = useDeleteUserAccount();

  const { user } = useAppUserData();
  const userName = user.name;
  const isNameMatch = inputName.trim() === user.name;
  const isPending = deleteAccount.isPending;

  const handleDeleteAccount = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isNameMatch || isPending) return;

    await deleteAccount.mutateAsync({
      username: inputName.trim(),
    });
  };

  return (
    <ModalWrapper
      title="Удаление аккаунта"
      icon={FiAlertTriangle}
      tone="danger"
      size="md"
      disableClose={isPending}
      desc={
        <>
          <span className="text-red-400 font-medium block">
            Это действие необратимо!
          </span>
          <span className="text-gray-400 block mt-0.5">
            Все ваши данные, проекты и настройки будут удалены без возможности
            восстановления.
          </span>
        </>
      }
      onClose={onClose}
    >
      <form onSubmit={handleDeleteAccount} className="flex flex-col gap-4">
        <div className="p-3 bg-gray-800/40 rounded-xl border border-gray-700/40">
          <div className="flex items-center gap-2 text-sm text-gray-400 min-w-0">
            <FiUser className="w-4 h-4 text-gray-500 shrink-0" />
            <span className="shrink-0">Ваше имя:</span>
            <span className="text-white font-medium truncate">{userName}</span>
          </div>
        </div>

        <div>
          <PrimaryInput
            label="Введите ваше имя для подтверждения"
            type="text"
            value={inputName}
            disabled={isPending}
            onChange={(e) => setInputName(e.target.value)}
            placeholder={`Введите "${userName}"`}
            error={
              inputName && !isNameMatch ? "Имена не совпадают" : undefined
            }
            className="focus:border-red-500/70 focus:ring-red-500/20"
          />

          {isNameMatch && (
            <p className="text-emerald-400 text-xs mt-1.5 pl-0.5 flex items-center gap-1.5">
              <FiCheckCircle className="w-3.5 h-3.5 shrink-0" />
              <span>Имя совпадает</span>
            </p>
          )}
        </div>

        <div className="flex flex-col-reverse sm:flex-row gap-2.5 pt-2">
          <PrimaryButton
            type="button"
            variant="gray_800"
            fullWidth
            onClick={onClose}
            disabled={isPending}
          >
            Отмена
          </PrimaryButton>

          <PrimaryButton
            type="submit"
            variant="danger"
            fullWidth
            disabled={!isNameMatch || isPending}
            loading={isPending}
          >
            <FiTrash2 className="w-4 h-4 shrink-0" />
            <span>Удалить навсегда</span>
          </PrimaryButton>
        </div>
      </form>
    </ModalWrapper>
  );
};

export default ConfirmAccountDeletingModal;