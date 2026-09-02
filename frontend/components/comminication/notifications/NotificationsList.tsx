import { useAcceptJoinRequest, useRejectJoinRequest } from '@/api/join_requests/requests.hooks';
import { useDeleteAllNotifications as useDeleteNotifications, useDeleteNotification } from '@/api/notification/notification.hooks';
import { NotificationResponce } from '@/api/notification/types';
import { PrimaryButton } from '@/components/ui/PrimaryButton';

import Image from 'next/image';
import Link from 'next/link';
import React from 'react';

const NotificationsList = ({notifications}:{notifications:NotificationResponce[]}) => {


  const deleteNotification = useDeleteNotification();
   const deleteNotifications = useDeleteNotifications();
const  isProcessing = deleteNotification.isPending || deleteNotification.isPending

  const handleDeleteNotifition = async (notificationtId: string) => {
    await deleteNotification.mutateAsync(notificationtId);
  };
  const handleDeleteNotifitions = async () => {
    await deleteNotifications.mutateAsync();
  };

  return (
    <div className="flex flex-col h-full max-h-[calc(100vh-200px)]">
      <div className="space-y-3 ">

        {notifications.map((notification: NotificationResponce) => {

      

          return (
            <div
              key={notification.id}
              className={`
                bg-card border-b   p-3  transition-all duration-200 
                ${isProcessing ? "opacity-60 pointer-events-none" : "hover:border-primary/20"}
              `}
            >
              {/* Пользователь */}
              <Link href={`search/user/${notification.senderId}`}>
                <div className="flex items-start gap-3 min-w-0">
                  <div className="flex w-full items-center gap-2">
                    <Image
                      width={100}
                      height={100}
                      unoptimized
                      src={notification.sender.avatar}
                      className="w-9 h-9 rounded-full object-cover"
                      alt={notification.sender.name}
                    />

                    <p className="font-medium text-sm truncate">
                      {notification.sender.name}
                    </p>
                  </div>

                </div>
              </Link>
              {/* Сообщение к заявке */}
              {notification.message && (
                <p className="text-sm mt-2.5   ">{notification.message}</p>
              )}

              <div className="flex gap-2 mt-3">

                <PrimaryButton
                  onClick={() =>handleDeleteNotifition(notification.id)}
                  disabled={isProcessing}
                  variant="danger"
                  size="sm"
                  className="flex-1"
                >
                Удалить уведомление
                </PrimaryButton>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default NotificationsList;
