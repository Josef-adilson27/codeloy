import { FiPlus } from "react-icons/fi";

export function EmptyState({
  onSelectFile,
}: {
  onSelectFile: (e: React.ChangeEvent<HTMLInputElement>) => void;
}) {
  return (
    <div className="flex flex-col items-center justify-center gap-4 py-16 rounded-2xl border border-dashed border-gray-800 bg-gray-900/30">
      <div className="w-14 h-14 rounded-full bg-gray-800/60 flex items-center justify-center">
        <FiPlus className="w-6 h-6 text-gray-500" />
      </div>
      <div className="text-center">
        <p className="text-gray-300 font-medium">Пока нет фото</p>
        <p className="text-sm text-gray-500 mt-0.5">
          Добавьте первое, чтобы начать галерею
        </p>
      </div>
      <label className="cursor-pointer">
        <div className="px-4 py-2 bg-white text-gray-900 text-sm font-medium rounded-lg hover:bg-gray-100 transition">
          Загрузить фото
        </div>
        <input
          type="file"
          accept="image/*"
          onChange={onSelectFile}
          className="hidden"
        />
      </label>
    </div>
  );
}