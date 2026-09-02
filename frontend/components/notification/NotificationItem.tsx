// components/notifications/NotificationItem.tsx
import { NotificationType } from '@/types/notification';
import { FiTrash } from 'react-icons/fi';



interface NotificationItemProps {
  notification: NotificationType;
  onDelete: (id: string) => void;
  isLoading: boolean;
  getNotificationIcon: (type: string) => React.ReactNode;
}

export const NotificationItem = ({
  notification,
  onDelete,
  isLoading,
  getNotificationIcon,
}: NotificationItemProps) => {
  
  const isDeleting = isLoading && notification.id === notification.id;

  return (
    <div
      className={`group relative p-4 border-b border-gray-800/50 hover:bg-gray-800/30 transition-all duration-200 cursor-pointer 
        ${!notification.isRead ? 'bg-blue-500/5' : ''}
        ${isDeleting ? 'opacity-50' : ''}
      `}
    >
      <div className="flex items-start gap-3">
        <div className="flex-shrink-0 mt-0.5">
          {getNotificationIcon(notification.type)}
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-0.5 flex-wrap">
            {!notification.isRead && (
              <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
            )}
          </div>
          <p className="text-gray-400 text-sm mb-1 line-clamp-2">
            {notification.message}
          </p>
          <div className="flex items-center gap-2">
            {notification.priority === 'HIGH' && (
              <span className="text-xs text-red-400">• Важно</span>
            )}
            <span className="text-xs text-gray-600">
              {new Date(notification.createdAt).toLocaleDateString('ru-RU', {
                day: 'numeric',
                month: 'short',
                hour: '2-digit',
                minute: '2-digit',
              })}
            </span>
          </div>
        </div>

        <button
          title="удалить"
          onClick={(e) => {
            e.stopPropagation();
            onDelete(notification.id);
          }}
          disabled={isDeleting}
          className="flex-shrink-0 p-1.5 rounded-lg text-gray-500 hover:text-red-400 hover:bg-red-500/10 transition-all duration-200 disabled:opacity-50"
        >
       
            <FiTrash className="w-3.5 h-3.5" />
     
        </button>
      </div>
    </div>
  );
};