// components/chat/EmptyChatState.tsx
import { FiMessageCircle } from 'react-icons/fi';

export const EmptyChatState = () => (
  <div className="flex-1 flex flex-col items-center justify-center text-gray-400">
    <FiMessageCircle className="w-16 h-16 text-gray-600 mb-4" />
    <h3 className="text-lg font-medium text-white">Выберите чат</h3>
    <p className="text-sm">Начните общение с коллегой</p>
  </div>
);