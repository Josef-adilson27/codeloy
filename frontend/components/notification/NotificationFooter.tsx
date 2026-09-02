// components/notifications/NotificationFooter.tsx
interface NotificationFooterProps {
  onDeleteAll: () => void;
  isDeletingAll: boolean;
}

export const NotificationFooter = ({
  onDeleteAll,
  isDeletingAll,
}: NotificationFooterProps) => {
  return (
    <div className="px-5 py-3 border-t border-gray-800 bg-gray-900/50">
      <button
        onClick={onDeleteAll}
        disabled={isDeletingAll}
        className="w-full text-center text-sm text-gray-500 hover:text-gray-400 transition-colors disabled:opacity-50"
      >
        {isDeletingAll ? 'Удаление...' : 'Очистить все'}
      </button>
    </div>
  );
};