import { FiFileText, FiPaperclip, FiX } from "react-icons/fi";
import { formatFileSize } from "./utils";


interface PendingFilePreviewProps {
  file: File;
  onRemove: () => void;
}

export const PendingFilePreview = ({
  file,
  onRemove,
}: PendingFilePreviewProps) => (
  <div className="flex items-start gap-2 p-2 mx-5 bg-gray-800/50 border border-gray-700 rounded-xl">
    <div className="relative flex-shrink-0 w-16 h-16 rounded-lg bg-gray-900/60 flex items-center justify-center">
      <FiFileText className="w-6 h-6 text-gray-400" />
      <button
        type="button"
        onClick={onRemove}
        className="absolute -top-2 -right-2 w-5 h-5 bg-red-500 hover:bg-red-600 text-white rounded-full flex items-center justify-center transition"
        title="Удалить"
      >
        <FiX className="w-3 h-3" />
      </button>
    </div>

    <div className="flex-1 min-w-0">
      <div className="flex items-center gap-1.5 text-xs text-gray-400">
        <FiPaperclip className="w-3 h-3" />
        <span className="truncate">{file.name}</span>
      </div>
      <p className="text-xs text-gray-500 mt-0.5">{formatFileSize(file.size)}</p>
      <p className="text-xs text-gray-500 mt-1">
        Добавьте подпись (необязательно)
      </p>
    </div>
  </div>
);
