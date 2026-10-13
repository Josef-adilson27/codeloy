import { PrimaryButton } from "@/components/ui/PrimaryButton";
import { FiUsers } from "react-icons/fi";
import { MdOutlineClose } from "react-icons/md";

export const EmptyProjectsState = ({ onClose }: { onClose: () => void }) => (
  <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm">
    <div className="card-modal max-w-md w-full mx-4">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-white flex items-center gap-2">
          <FiUsers className="w-5 h-5 text-blue-400" />
          Пригласить в проект
        </h3>
        <button
          onClick={onClose}
          className="text-gray-400 hover:text-white transition p-1"
        >
          <MdOutlineClose className="w-5 h-5" />
        </button>
      </div>
      <div className="text-center py-8 text-gray-400">
        <p>У вас нет активных проектов</p>
        <p className="text-sm mt-1">
          Создайте проект, чтобы приглашать участников
        </p>
      </div>
      <PrimaryButton variant="gray_800" className="w-full" onClick={onClose}>
        Закрыть
      </PrimaryButton>
    </div>
  </div>
);