"use client";

import { useGetAllJoinRequests } from "@/api/project/project.hooks";
import { NotificationType } from "@/types/notification";
import { toast } from "sonner";
import { FiLoader } from "react-icons/fi";
import { PrimaryButton } from "@/components/ui/PrimaryButton";
import {
  useAcceptJoinRequest,
  useRejectJoinRequest,
} from "@/api/join_requests/requests.hooks";

export function JoinRequestsList() {

  const {
    data: requests = [],
    isLoading,
    refetch,
  } = useGetAllJoinRequests();

  const acceptMutation = useAcceptJoinRequest();
  const rejectMutation = useRejectJoinRequest();

  // Фильтруем только ожидающие заявки
  const pendingRequests = requests.filter(
    (request: NotificationType) => request.status === "PENDING",
  );

  // Обработка загрузки
  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-8">
        <FiLoader className="animate-spin h-6 w-6 text-primary" />
        <span className="ml-3 text-muted-foreground">Загрузка заявок...</span>
      </div>
    );
  }

  // Нет заявок
  if (pendingRequests.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="text-4xl mb-3">📭</div>
        <p className="text-lg font-medium text-foreground">
          Нет заявок на вступление
        </p>
        <p className="text-sm text-muted-foreground mt-1">
          Когда разработчики подадут заявки, они появятся здесь
        </p>
      </div>
    );
  }

  // Обработка принятия заявки
  const handleAccept = async (requestId: string) => {
    await acceptMutation.mutateAsync(requestId);
    toast.success("Заявка принята");
    await refetch();
  };

  // Обработка отклонения заявки
  const handleReject = async (requestId: string) => {
    await rejectMutation.mutateAsync(requestId);
    await refetch();
  };

  return (
    <div className="space-y-4">
 
      <div className="space-y-3">
        {pendingRequests.map((request: NotificationType) => {
          const isAccepting =
            acceptMutation.isPending && acceptMutation.variables === request.id;
          const isRejecting =
            rejectMutation.isPending && rejectMutation.variables === request.id;
          const isProcessing = isAccepting || isRejecting;

          return (
            <div
              key={request.id}
              className={`
                bg-card border rounded-lg p-4 transition-all duration-200
                ${isProcessing ? "opacity-60 pointer-events-none" : "hover:border-primary/20"}
              `}
            >
              <div className="flex items-start justify-between gap-4">
                {/* Информация о пользователе */}
                <div className="flex items-start gap-3 flex-1 min-w-0">
                  {/* Аватар */}
                  <div className="flex-shrink-0">
                    {request.user?.avatar ? (
                      <img
                        src={request.user.avatar}
                        className="w-10 h-10 rounded-full object-cover"
                        alt={request.user.name}
                      />
                    ) : (
                      <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-medium">
                        {request.user?.name?.charAt(0) || "?"}
                      </div>
                    )}
                  </div>

                  {/* Данные */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <p className="font-medium truncate">
                        {request.user?.name || "Пользователь"}
                      </p>
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 text-xs font-medium bg-yellow-500/20 text-yellow-600 rounded-full">
                        <span className="w-1.5 h-1.5 rounded-full bg-yellow-500 animate-pulse" />
                        Ожидает
                      </span>
                    </div>

                    {request.user?.email && (
                      <p className="text-sm text-muted-foreground truncate">
                        {request.user.email}
                      </p>
                    )}

                    {request.user?.techStack?.length > 0 && (
                      <div className="flex flex-wrap gap-1 mt-1">
                        {request.user.techStack
                          .split(", ")
                          .slice(0, 3)
                          .map((tech: string) => (
                            <span
                              key={tech}
                              className="px-2 py-0.5 text-xs bg-secondary rounded-full text-secondary-foreground"
                            >
                              {tech}
                            </span>
                          ))}
                        {request.user.techStack.length > 3 && (
                          <span className="px-2 py-0.5 text-xs text-muted-foreground">
                            +{request.user.techStack.length - 3}
                          </span>
                        )}
                      </div>
                    )}

                    {request.message && (
                      <p className="text-sm mt-1 text-muted-foreground italic line-clamp-2">
                        {request.message}
                      </p>
                    )}
                  </div>
                </div>

                {/* Кнопки действий */}
                <div className="flex flex-col gap-2 flex-shrink-0">
                  <PrimaryButton
                    onClick={() => handleAccept(request.id)}
                    disabled={isProcessing}
                    variant="success"
                    size="sm"
                    className="min-w-[100px]"
                  >
                    {isAccepting ? (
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
                    disabled={isProcessing}
                    variant="danger"
                    size="sm"
                    className="min-w-[100px]"
                  >
                    {isRejecting ? (
                      <>
                        <span className="animate-spin rounded-full h-4 w-4 border-2 border-red-500 border-t-transparent" />
                        Отклонение...
                      </>
                    ) : (
                      "Отклонить"
                    )}
                  </PrimaryButton>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
