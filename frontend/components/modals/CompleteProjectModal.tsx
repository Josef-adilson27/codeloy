// components/CompleteProjectModal.tsx
import Link from "next/link";

import { PrimaryButton } from "../ui/PrimaryButton";
import { FiCheckCircle } from "react-icons/fi";
import { ModalPropsMap } from "@/contexts/ModalContext";
import ModalWrapper from "./ModalWrapper";

type Props = ModalPropsMap["createTask"] & { onClose: () => void };

export const CompleteProjectModal = ({ onClose }: Props) => {
  return (
    <ModalWrapper title="Подтверждение"  onClose={onClose}>
      <div className=" flex flex-col gap-5  max-w-md w-full ">
        <p className="text-md text-gray-300 mb-2">
          Прежде чем завершить проект, нужно оценить разработчиков и поставить
          им оценки
        </p>
        <div className="flex gap-3">
          <PrimaryButton
            variant="gray_800"
            className="w-full"
            onClick={onClose}
          >
            <>
              <p>Отмена</p>
            </>
          </PrimaryButton>
          <Link href="/profile/marks">
            <PrimaryButton
              variant="success"
              className="w-full"
              onClick={onClose}
            >
              <>
                <FiCheckCircle className="w-4 h-4" />
                <p>Оценить разработчиков</p>
              </>
            </PrimaryButton>
          </Link>
        </div>
      </div>
    </ModalWrapper>
  );
};
