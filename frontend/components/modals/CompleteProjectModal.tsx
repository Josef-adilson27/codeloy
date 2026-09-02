// components/CompleteProjectModal.tsx
import Link from "next/link";

import { PrimaryButton } from "../ui/PrimaryButton";
import { FiCheckCircle } from "react-icons/fi";
import { ModalPropsMap } from "@/contexts/ModalContext";

type Props = ModalPropsMap["createTask"] & { onClose: () => void };
export const CompleteProjectModal = ({ onClose }: Props) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center  backdrop-blur-sm">
      <div className="card-modal animate-fade-zoom flex flex-col gap-5 rounded-2xl p-6 max-w-md w-full mx-4 border border-gray-800">
        <h3 className="text-lg font-semibold text-white mb-2">Подтверждение</h3>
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
    </div>
  );
};
