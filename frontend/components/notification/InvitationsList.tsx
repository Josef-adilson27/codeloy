import {
  useAcceptInvitationByDeveloper,
  useRejectInvitationByDeveloper,
} from "@/api/join_invitations/inviting.hooks";
import { InvitationResponse } from "@/api/join_invitations/types";
import React from "react";
import { EntityCard } from "./ui/EntityCard";
import { CardActionButton } from "./ui/CardActionButton";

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
    <div className="space-y-2.5">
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
