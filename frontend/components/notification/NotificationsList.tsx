import {
  useDeleteAllNotifications as useDeleteNotifications,
  useDeleteNotification,
} from "@/api/notification/notification.hooks";
import { NotificationResponce } from "@/api/notification/types";
import React from "react";

import { EntityCard } from "./ui/EntityCard";
import { CardActionButton } from "./ui/CardActionButton";
import { FiTrash2 } from "react-icons/fi";

const NotificationsList = ({
  notifications,
}: {
  notifications: NotificationResponce[];
}) => {
  const deleteNotification = useDeleteNotification();
  const deleteNotifications = useDeleteNotifications();
  const isProcessing =  deleteNotification.isPending || deleteNotification.isPending;

  const handleDeleteNotifition = async (notificationtId: string) => {
    await deleteNotification.mutateAsync(notificationtId);
  };
  
  const handleDeleteNotifitions = async () => {
    await deleteNotifications.mutateAsync();
  };

  return (
    <div className="flex flex-col h-full  overflow-y-auto">
      <div className="space-y-2.5">
        {notifications.map((notification: NotificationResponce) => (
          <EntityCard
            key={notification.id}
            senderId={notification.senderId}
            avatar={notification.sender.avatar}
            name={notification.sender.name}
            isProcessing={isProcessing}
            message={notification.message}
            url={notification.url}
            actions={
              <CardActionButton
                onClick={() => handleDeleteNotifition(notification.id)}
                disabled={isProcessing}
                variant="danger"
              >
                Удалить уведомление
              </CardActionButton>
            }
          />
        ))}
      </div>
      {notifications.length > 0 && (
        <div className="flex  justify-center">
          <button
            onClick={handleDeleteNotifitions}
            disabled={deleteNotifications.isPending}
            className="flex items-center gap-2  text-xs py-5 text-gray-400   hover:text-red-400 transition-all disabled:opacity-50"
          >
            {deleteNotifications.isPending ? (
              <>
                <span className="animate-spin rounded-full h-3.5 w-3.5 border-2 border-gray-400 border-t-transparent" />
                Удаление...
              </>
            ) : (
              <>
                <FiTrash2 className="w-3.5 h-3.5" />
                Удалить все уведомления
              </>
            )}
          </button>
        </div>
      )}
    </div>
  );
};

export default NotificationsList;