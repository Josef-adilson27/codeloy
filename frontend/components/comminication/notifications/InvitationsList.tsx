import {
  useAcceptInvitationByDeveloper,
  useRejectInvitationByDeveloper,
} from "@/api/join_invitations/inviting.hooks";
import { InvitationResponse } from "@/api/join_invitations/types";

import { PrimaryButton } from "@/components/ui/PrimaryButton";

import Image from "next/image";
import Link from "next/link";
import React from "react";

const InvitationsList = ({
  invitations,
}: {
  invitations: InvitationResponse[];
}) => {
  const acceptMutation = useAcceptInvitationByDeveloper();
  const rejectMutation = useRejectInvitationByDeveloper();

  const handleAccept = async (requestId: string) => {
    await acceptMutation.mutateAsync(requestId);
  };

  const handleReject = async (requestId: string) => {
    await rejectMutation.mutateAsync(requestId);
  };

  return (
    <div>
      {invitations.map((invitation: InvitationResponse) => {
        const isAccepting = acceptMutation.isPending;
        const isRejecting = rejectMutation.isPending;

        const isProcessing = isAccepting || isRejecting;

        return (
          <div
            key={invitation.id}
            className={`
                bg-card border-b   p-3  transition-all duration-200 
                ${isProcessing ? "opacity-60 pointer-events-none" : "hover:border-primary/20"}
              `}
          >
            {/* Пользователь */}
            <Link href={`search/user/${invitation.sender.id}`}>
              <div className="flex items-start gap-3 min-w-0">
                <div className="flex w-full items-center gap-2">
                  <Image
                    width={100}
                    height={100}
                    unoptimized
                    src={invitation.sender.avatar}
                    className="w-9 h-9 rounded-full object-cover"
                    alt={invitation.sender.name}
                  />

                  <p className="font-medium text-sm truncate">
                    {invitation.sender.name}
                  </p>
                </div>
              </div>
            </Link>
            {/* Сообщение к заявке */}
            {invitation.message && (
              <p className="text-sm mt-2.5   ">{invitation.message}</p>
            )}

            {/* Кнопки действий — в ряд, во всю ширину карточки */}
            <div className="flex gap-2 mt-3">
              <PrimaryButton
                onClick={() => handleAccept(invitation.id)}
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
                onClick={() => handleReject(invitation.id)}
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
  );
};

export default InvitationsList;
