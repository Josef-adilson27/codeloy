

import React from "react";
import { EntityCard } from "./ui/EntityCard";
import { CardActionButton } from "./ui/CardActionButton";
import { InvitationResponse } from "@/api/join-invitations/types";
import { CommandChatInvitationDto } from "@/api/comand-chat_api/types";
import { useAcceptInvitationByDeveloper, useRejectInvitationByDeveloper } from "@/api/join-invitations/inviting.hooks";
import { useAcceptCommandInvite, useRejectCommandInvite } from "@/api/comand-chat_api/command-chat.hooks";

const InvitationsList = ({
  invitations,
  commandInvitations = [],
}: {
  invitations: InvitationResponse[];
  commandInvitations?: CommandChatInvitationDto[];
}) => {
  const acceptMutation = useAcceptInvitationByDeveloper();
  const rejectMutation = useRejectInvitationByDeveloper();

  const acceptCommandMutation = useAcceptCommandInvite();
  const rejectCommandMutation = useRejectCommandInvite();

  const handleAccept = async (requestId: string) => {
    await acceptMutation.mutateAsync(requestId);
  };

  const handleReject = async (requestId: string) => {
    await rejectMutation.mutateAsync(requestId);
  };

  return (
    <div className="space-y-2.5">
      {commandInvitations.map((inv) => {
        const isAccepting = acceptCommandMutation.isPending;
        const isRejecting = rejectCommandMutation.isPending;
        const isProcessing = isAccepting || isRejecting;

        return (
          <EntityCard
            key={`cmd-${inv.id}`}
            href="/profile/chat?mode=groups"
            avatar={inv.sender.avatar || ""}
            name={inv.sender.name}
            subtitle={`Групповой чат «${inv.group.name}»`}
            isProcessing={isProcessing}
            message={
              inv.message ||
              `Приглашение в групповой чат «${inv.group.name}»`
            }
            actions={
              <>
                <CardActionButton
                  onClick={() => acceptCommandMutation.mutate(inv.id)}
                  disabled={isProcessing}
                  loading={isAccepting}
                  loadingText="Принятие..."
                >
                  Принять
                </CardActionButton>
                <CardActionButton
                  onClick={() => rejectCommandMutation.mutate(inv.id)}
                  disabled={isProcessing}
                  loading={isRejecting}
                  loadingText="Отклонение..."
                  variant="danger"
                >
                  Отклонить
                </CardActionButton>
              </>
            }
          />
        );
      })}

      {invitations.map((invitation: InvitationResponse) => {
        const isAccepting = acceptMutation.isPending;
        const isRejecting = rejectMutation.isPending;
        const isProcessing = isAccepting || isRejecting;

        return (
          <EntityCard
            key={invitation.id}
            href={`search/user/${invitation.sender.id}`}
            avatar={invitation.sender.avatar}
            name={invitation.sender.name}
            isProcessing={isProcessing}
            message={invitation.message}
            actions={
              <>
                <CardActionButton
                  onClick={() => handleAccept(invitation.id)}
                  disabled={isProcessing}
                  loading={isAccepting}
                  loadingText="Принятие..."
                >
                  Принять
                </CardActionButton>
                <CardActionButton
                  onClick={() => handleReject(invitation.id)}
                  disabled={isProcessing}
                  loading={isRejecting}
                  loadingText="Отклонение..."
                  variant="danger"
                >
                  Отклонить
                </CardActionButton>
              </>
            }
          />
        );
      })}
    </div>
  );
};

export default InvitationsList;
