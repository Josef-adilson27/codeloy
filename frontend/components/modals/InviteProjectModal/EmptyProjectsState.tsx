"use client";

import { FiUsers } from "react-icons/fi";
import { PrimaryButton } from "@/components/ui/PrimaryButton";
import ModalWrapper from "../ModalWrapper";

export const EmptyProjectsState = ({ onClose }: { onClose: () => void }) => (
  <ModalWrapper
    title="Пригласить в проект"
    icon={FiUsers}
    size="sm"
    onClose={onClose}
  >
    <div className="flex flex-col gap-5">
      <div className="text-center py-6 text-gray-400">
        <p className="text-sm font-medium text-gray-300">
          У вас нет активных проектов
        </p>
        <p className="text-xs sm:text-sm mt-1">
          Создайте проект, чтобы приглашать участников
        </p>
      </div>
      <PrimaryButton
        type="button"
        variant="gray_800"
        fullWidth
        onClick={onClose}
      >
        Закрыть
      </PrimaryButton>
    </div>
  </ModalWrapper>
);