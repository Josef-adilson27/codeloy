"use client";

interface ProfileErrorStateProps {
  onRetry: () => void;
}

export function ProfileErrorState({onRetry }: ProfileErrorStateProps) {
  return (
    <div className="flex flex-col items-center justify-center gap-8 p-6 bg-red-500/10 border border-red-500/20 rounded-xl text-center">
      <p className="text-red-400 text-sm">Не удалось загрузить данные</p>
      <button
        type="button"
        onClick={onRetry}
        className="px-4 py-2 bg-red-500/20 hover:bg-red-500/30 text-red-400 rounded-lg transition text-sm"
      >
        Попробовать снова
      </button>
    </div>
  );
}