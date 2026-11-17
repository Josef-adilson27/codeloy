import React, { ReactNode } from "react";
import { PrimaryButton } from "../ui/PrimaryButton";
import { MdOutlineClose } from "react-icons/md";
import { IconType } from "react-icons";


interface ModalWrapperProps {
  children: ReactNode;
  onClose: () => void;
  title: string;
  desc?: string;
  icon?: IconType;
}

const ModalWrapper = ({
  children,
  onClose,
  title,
  desc,
  icon: Icon, // 👈 Переименовываем в Icon (с большой буквы)
}: ModalWrapperProps) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="card-modal relative animate-fade-zoom">
        {/* Header */}
        <div className="flex gap-3 items-center justify-between pb-4 mb-3 border-b border-gray-800">
          <div className="flex items-center gap-3">
            {/* Иконка */}
            {Icon && (
              <div className="p-2 bg-blue-500/10 rounded-lg">
                <Icon className="w-5 h-5 text-blue-400" />
              </div>
            )}

            {/* Заголовок */}
            <div>
              <h2 className="text-xl font-semibold text-white">{title}</h2>
              {desc && (
                <p className="text-sm  whitespace-pre-line text-gray-400 mt-0.5">{desc}</p>
              )}
            </div>
          </div>

          {/* Кнопка закрытия */}
          <PrimaryButton onClick={onClose}>
            <MdOutlineClose className="w-5 h-5" />
          </PrimaryButton>
        </div>

        {/* Контент */}
        <div>{children}</div>
      </div>
    </div>
  );
};

export default ModalWrapper;
