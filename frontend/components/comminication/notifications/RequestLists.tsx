
import { useAcceptJoinRequest, useRejectJoinRequest } from '@/api/join_requests/requests.hooks';
import { JoinRequestResponce } from '@/api/join_requests/types.ts/JoinRequestResponse';
import { PrimaryButton } from '@/components/ui/PrimaryButton';

import Image from 'next/image';
import Link from 'next/link';
import React from 'react';

const RequestLists = ({requests}:{requests: JoinRequestResponce[]}) => {
 
  const acceptMutation = useAcceptJoinRequest();
  const rejectMutation = useRejectJoinRequest();

  const handleAccept = async (requestId: string) => {
    await acceptMutation.mutateAsync(requestId);
  };

  const handleReject = async (requestId: string) => {
    await rejectMutation.mutateAsync(requestId);
  };

  return (
    <div className="flex flex-col">
      <div className="space-y-3 ">
        {requests.map((request: JoinRequestResponce) => {
          const isAccepting =
            acceptMutation.isPending && acceptMutation.variables === request.id;
          const isRejecting =
            rejectMutation.isPending && rejectMutation.variables === request.id;
          const isProcessing = isAccepting || isRejecting;

          const techList = request.sender?.techStack
     

          return (
            <div
              key={request.id}
              className={`
                bg-card border-b   p-3  transition-all duration-200 
                ${isProcessing ? "opacity-60 pointer-events-none" : "hover:border-primary/20"}
              `}
            >
              {/* Пользователь */}
              <Link href={`search/user/${request.sender.id}`}>
                <div className="flex items-start gap-3 min-w-0">
                  <div className="flex w-full items-center gap-2">
                    <Image
                      width={100}
                      height={100}
                      unoptimized
                      src={request.sender.avatar}
                      className="w-9 h-9 rounded-full object-cover"
                      alt={request.sender.name}
                    />

                    <p className="font-medium text-sm truncate">
                      {request.sender.name || "Пользователь"}
                    </p>
                  </div>

                  <div className="flex-1 min-w-0 ">
                    {techList.length > 0 && (
                      <div className="flex flex-wrap gap-1 mt-1.5 ">
                        {techList.slice(0, 3).map((tech: string) => (
                          <span
                            key={tech}
                            className="px-2 py-0.5 text-xs bg-secondary rounded-full text-secondary-foreground"
                          >
                            {tech}
                          </span>
                        ))}
                        {techList.length > 3 && (
                          <span className="px-1.5 py-0.5 text-xs text-muted-foreground">
                            +{techList.length - 3}
                          </span>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </Link>
              {/* Сообщение к заявке */}
              {request.message && (
                <p className="text-sm mt-2.5   ">{request.message}</p>
              )}

              {/* Кнопки действий — в ряд, во всю ширину карточки */}
              <div className="flex gap-2 mt-3">
                <PrimaryButton
                  onClick={() => handleAccept(request.id)}
                  disabled={isProcessing}
                  variant="success"
                  size="sm"
                  className="flex-1"
                >
                  {isAccepting ? (
                    <span className="flex items-center justify-center gap-2">
                      <span className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent" />
                      Принятие...
                    </span>
                  ) : (
                    "Принять"
                  )}
                </PrimaryButton>

                <PrimaryButton
                  onClick={() => handleReject(request.id)}
                  disabled={isProcessing}
                  variant="danger"
                  size="sm"
                  className="flex-1"
                >
                  {isRejecting ? (
                    <span className="flex items-center justify-center gap-2">
                      <span className="animate-spin rounded-full h-4 w-4 border-2 border-red-500 border-t-transparent" />
                      Отклонение...
                    </span>
                  ) : (
                    "Отклонить"
                  )}
                </PrimaryButton>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};


export default RequestLists;
