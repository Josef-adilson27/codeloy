"use client";

import Link from "next/link";
import { FiCheckCircle } from "react-icons/fi";
import { PrimaryButton } from "../ui/PrimaryButton";
import { ModalPropsMap } from "@/contexts/ModalContext";
import ModalWrapper from "./ModalWrapper";

type Props = ModalPropsMap["complete"] & { onClose: () => void };

export const CompleteProjectModal = ({ onClose }: Props) => {
  return (
    <ModalWrapper
      title="Завершение проекта"
      icon={FiCheckCircle}
      tone="success"
      size="lg"
      onClose={onClose}
    >
      <div className="flex  flex-col gap-5">
        <p className="text-sm text-gray-300 leading-relaxed">
          Прежде чем завершить проект, нужно оценить разработчиков и поставить им
          оценки.
        </p>

        <div className="flex  flex-col-reverse sm:flex-row gap-2.5 pt-1">
          <PrimaryButton
            type="button"
            variant="gray_800"
            fullWidth
            onClick={onClose}
          >
            Отмена
          </PrimaryButton>
          <Link href="/profile/marks" className="w-full" onClick={onClose}>
            <PrimaryButton  type="button" variant="success" fullWidth>
              <FiCheckCircle className="w-4 h-4 shrink-0" />
              <span>Оценить разработчиков</span>
            </PrimaryButton>
          </Link>
        </div>
      </div>
    </ModalWrapper>
  );
};