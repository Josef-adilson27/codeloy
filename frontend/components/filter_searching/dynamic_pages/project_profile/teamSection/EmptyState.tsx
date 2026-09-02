export function EmptyState({ onInvite }: { onInvite?: () => void }) {
  return (
    <div className="text-center py-8 text-gray-500">
      <p>В команде пока нет участников</p>
      <button
        onClick={onInvite}
        className="mt-2 text-sm text-blue-400 hover:text-blue-300 transition"
      >
        Пригласить первым
      </button>
    </div>
  );
}
