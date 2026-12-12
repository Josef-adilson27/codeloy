import React, { ReactNode } from "react";
import { PrimaryButton } from "../ui/PrimaryButton";
import { MdOutlineClose } from "react-icons/md";
import { IconType } from "react-icons";


interface ModalWrapperProps {
  children: ReactNode;
  onClose: () => void;
  title: string;
   desc?: ReactNode;
  icon?: IconType;
  className?:string
}
const ModalWrapper = ({
  children,
  onClose,
  title,
  desc,
  icon: Icon,
  className
}: ModalWrapperProps) => {
  return (
    <div className="fixed max-h-full  inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal */}
      <div className={`card-modal  relative animate-fade-zoom  flex flex-col overflow-hidden ${className}`}>
        {/* Header */}
        <div className="flex gap-3 items-start justify-between pb-4 mb-3 border-b border-gray-800 flex-shrink-0">
          <div className="flex items-start gap-3 flex-1 min-w-0">
            {Icon && (
              <div className="p-2 bg-blue-500/10 rounded-lg flex-shrink-0">
                <Icon className="w-5 h-5 text-blue-400" />
              </div>
            )}

            <div className="flex-1 min-w-0">
              <h2 className="text-xl font-semibold text-white break-words line-clamp-2">
                {title}
              </h2>
              {desc && (
                <div className="text-sm whitespace-pre-line text-gray-400 mt-0.5 break-words line-clamp-3">
                  {desc}
                </div>
              )}
            </div>
          </div>

          <PrimaryButton
            onClick={onClose}
            className="flex-shrink-0 !p-2 !w-9 !h-9"
          >
            <MdOutlineClose className="w-5 h-5" />
          </PrimaryButton>
        </div>

        {/* Контент — только вертикальный скролл */}
        <div className="overflow-y-auto overflow-x-hidden custom-scroll flex-1 min-h-0">
          {children}
        </div>
      </div>
    </div>
  );
};
export default ModalWrapper;
