import { FiUsers } from "react-icons/fi";

export function EmptyState() {
  return (
    <div className="card-primary p-8 text-center space-y-2">
      <FiUsers className="w-8 h-8 text-gray-600 mx-auto" />
      <p className="text-sm text-gray-400">В команде пока нет участников</p>
    </div>
  );
}
