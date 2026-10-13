import {
  useAcceptJoinRequest,
  useRejectJoinRequest,
} from "@/api/join_requests/requests.hooks";
import { JoinRequestResponce } from "@/api/join_requests/types.ts/JoinRequestResponse";

import { FiUsers, FiCheck, FiX } from "react-icons/fi";
import { EntityCard } from "./ui/EntityCard";
import { PendingBadge } from "./ui/PendingBadge";
import { CardActionButton } from "./ui/CardActionButton";

interface RequestListsProps {
  requests: JoinRequestResponce[];
}

export const RequestLists = ({ requests }: RequestListsProps) => {
  const acceptMutation = useAcceptJoinRequest();
  const rejectMutation = useRejectJoinRequest();

  const handleAccept = async (requestId: string) => {
    await acceptMutation.mutateAsync(requestId);
  };

  const handleReject = async (requestId: string) => {
    await rejectMutation.mutateAsync(requestId);
  };


  return (
    <div className="space-y-2.5">
      {requests.map((request) => {
        const isAccepting =
          acceptMutation.isPending && acceptMutation.variables === request.id;
        const isRejecting =
          rejectMutation.isPending && rejectMutation.variables === request.id;
        const isProcessing = isAccepting || isRejecting;

        return (
          <EntityCard
            key={request.id}
            href={`search/user/${request.sender.id}`}
            avatar={request.sender.avatar}
            name={request.sender.name}
            isProcessing={isProcessing}
            subtitle={<span>{request.senderDeveloperPosition}</span>}
            badge={<PendingBadge />}
            message={request.message}
            actions={
              <>
                <CardActionButton
                  onClick={() => handleAccept(request.id)}
                  disabled={isProcessing}
                  loading={isAccepting}
                  loadingText="Принятие..."
                  icon={<FiCheck className="w-4 h-4" />}
                >
                  Принять
                </CardActionButton>
                <CardActionButton
                  onClick={() => handleReject(request.id)}
                  disabled={isProcessing}
                  loading={isRejecting}
                  loadingText="Отклонение..."
                  icon={<FiX className="w-4 h-4" />}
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

export default RequestLists;
