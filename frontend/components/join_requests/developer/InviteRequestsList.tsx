"use client";
import {
  useAcceptInvitationByDeveloper,
  useGetJoinInvitations,
  useRejectInvitationByDeveloper,
} from "@/api/join-invitations/inviting.hooks";
import { PrimaryButton } from "@/components/ui/PrimaryButton";
import { NotificationType } from "@/types/notification";
import { toast } from "sonner";
import SkeletonFactory from "@/components/skeletons/SkeletonFactory";
import CardTechStackList from "@/components/ui/techStackLists/CardTechStackList";
import { UserAvatar } from "@/components/ui/UserAvatar";


export function InviteRequestsList() {
  const {
    data: requests,
    isLoading,
    refetch,
  } = useGetJoinInvitations();

  const rejectMutation = useRejectInvitationByDeveloper();
  const acceptMutation = useAcceptInvitationByDeveloper();

 const pendingRequests =
    requests?.filter(
      (request: NotificationType) => request.status == "PENDING",
    ) || [];

  const handleAccept = (requestId: string) => {
    acceptMutation.mutate(requestId, {
      onSuccess: () => {
        toast.success("Заявка принята");
        refetch();
      },
      onError: () => {
        toast.error("Ошибка");
      },
    });
  };

  const handleReject = (requestId: string) => {
    rejectMutation.mutate(requestId, {
      onSuccess: () => {
        toast.info(" Заявка отклонена");
        refetch();
      },
      onError: () => {
        toast.error("Не удалось отклонить заявку");
      },
    });
  };

  if (isLoading) {
    return <SkeletonFactory type="joinRequests" count={3} />;
  }


  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold">
          {pendingRequests.length > 0 && (
            <p>Заявки на вступление ({pendingRequests.length})</p>
          )}
        </h3>
      </div>

      {pendingRequests.map((request: NotificationType) => {
        return (
          <div
            key={request.id}
            className={`
              primaryCard
            border rounded-lg p-4 transition-all duration-200
            ${isLoading ? "opacity-60" : ""}
          `}
          >
            <div className="flex items-center justify-between ">
              <div className="flex items-center gap-3">
                <UserAvatar
                  src={request.user.avatar}
                  name={request.user.name}
                  size={40}
                  className="w-10 h-10"
                />
                <div>
                  <div className="flex items-center gap-2">
                    <p className="font-medium">{request.user.name}</p>

                    {/* Статус-бейдж */}
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 text-xs font-medium bg-yellow-500/20 text-yellow-600 rounded-full">
                      <span className="w-1.5 h-1.5 rounded-full bg-yellow-500 animate-pulse" />
                      Ожидает
                    </span>
                  </div>

                  <CardTechStackList
                    techStack={request.user.techStack}
                    maxVisible={4}
                    size={15}
                    showLabels
                    singleLine={false}
                    emptyText="Стек не указан"
                    className="mt-1.5"
                  />

                  {request.message && (
                    <p className="text-sm mt-1 text-foreground/80 italic">
                      {request.message}
                    </p>
                  )}

                  {/* Время подачи */}
                  <p className="text-xs text-muted-foreground mt-1">
                    Подано:{" "}
                    {new Date(request.createdAt).toLocaleDateString("ru-RU", {
                      day: "numeric",
                      month: "long",
                      year: "numeric",
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </p>
                </div>
              </div>

              {/* Кнопки действий */}
              <div className="flex flex-col gap-2">
                <PrimaryButton
                  onClick={() => handleAccept(request.id)}
                  disabled={isLoading}
                  variant="success"
                  fullWidth
                >
                  {acceptMutation.isPending &&
                  acceptMutation.variables === request.id ? (
                    <>
                      <span className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent" />
                      Принятие...
                    </>
                  ) : (
                    "Принять"
                  )}
                </PrimaryButton>
                <PrimaryButton
                  onClick={() => handleReject(request.id)}
                  disabled={isLoading}
                  variant="danger"
                >
                  {rejectMutation.isPending &&
                  rejectMutation.variables === request.id ? (
                    <>
                      <span className="animate-spin rounded-full h-4 w-4 border-2 border-red-500 border-t-transparent" />
                      Отклонение...
                    </>
                  ) : (
                    "Отклонить"
                  )}
                </PrimaryButton>

                {isLoading && (
                  <div className="text-sm text-muted-foreground px-4 py-2">
                    <span className="animate-pulse">Обработка...</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
