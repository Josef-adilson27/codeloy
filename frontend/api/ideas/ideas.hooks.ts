import {
  useMutation,
  useQuery,
  useQueryClient,
  type UseQueryResult,
} from "@tanstack/react-query";
import { toast } from "sonner";
import { ideasApi } from "./ideas.api";
import {
  CreateIdeaCommentDto,
  CreateIdeaDto,
  GetIdeasParams,
  GetIdeasResponse,
  IdeaComment,
  IdeaProject,
  UpdateIdeaDto,
} from "./types";
import { authKeys, ideasKeys } from "../react-query-keys";

export const useGetIdeas = (
  params: GetIdeasParams = {},
  options?: { enabled?: boolean },
): UseQueryResult<GetIdeasResponse, Error> => {
  return useQuery({
    queryKey: ideasKeys.list(params),
    queryFn: () => ideasApi.getIdeas(params),
    enabled: options?.enabled ?? true,
    placeholderData: (prev) => prev,
    //  Данные считаются свежими 5 минут
    staleTime: 5 * 60 * 1000,

    // Хранить в кеше 10 минут после размонтирования
    gcTime: 10 * 60 * 1000,

    // Не делать повторный запрос при фокусе окна
    refetchOnWindowFocus: false,

    //  Не делать повторный запрос при монтировании, если данные свежие
    refetchOnMount: false,

    // Повторять при ошибке 1 раз
    retry: 1,
  });
};

export const useGetIdeaById = (
  id: string,
): UseQueryResult<IdeaProject, Error> => {
  const queryClient = useQueryClient();

  return useQuery({
    queryKey: ideasKeys.detail(id),
    queryFn: () => ideasApi.getIdeaById(id),
    enabled: Boolean(id),

    //  Пока грузится — показать данные из списка (если есть)
    placeholderData: () => {
      const listData = queryClient.getQueryData<GetIdeasResponse>(
        ideasKeys.list({}),
      );
      return listData?.items?.find((idea) => idea.id === id);
    },
    //  Данные считаются свежими 5 минут
    staleTime: 5 * 60 * 1000,

    // Хранить в кеше 10 минут после размонтирования
    gcTime: 10 * 60 * 1000,

    // Не делать повторный запрос при фокусе окна
    refetchOnWindowFocus: false,

    //  Не делать повторный запрос при монтировании, если данные свежие
    refetchOnMount: false,

    // Повторять при ошибке 1 раз
    retry: 1,
  });
};

export const useCreateIdea = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreateIdeaDto) => ideasApi.createIdea(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ideasKeys.all() });
      queryClient.invalidateQueries({ queryKey: authKeys.currentUser() });
      toast.success("Идея опубликована");
    },
  });
};

export const useUpdateIdea = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdateIdeaDto }) =>
      ideasApi.updateIdea(id, data),
    onSuccess: (_res, variables) => {
      queryClient.invalidateQueries({ queryKey: ideasKeys.all() });
      queryClient.invalidateQueries({
        queryKey: ideasKeys.detail(variables.id),
      });
      queryClient.invalidateQueries({ queryKey: authKeys.currentUser() });
      toast.success("Идея обновлена");
    },
  });
};

export const useDeleteIdea = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => ideasApi.deleteIdea(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ideasKeys.all() });
      queryClient.invalidateQueries({ queryKey: authKeys.currentUser() });
      toast.success("Идея удалена");
    },
  });
};

export const useRateProjectIdea = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, value }: { id: string; value: number }) =>
      ideasApi.rateIdea(id, value),
    onSuccess: (res) => {
      queryClient.invalidateQueries({ queryKey: ideasKeys.all() });
      queryClient.invalidateQueries({ queryKey: ideasKeys.detail(res.ideaId) });
      toast.success(`Оценка ${res.myRating} ★ сохранена`);
    },
  });
};

export const useRateIdea = useRateProjectIdea;

export const useRemoveIdeaRating = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => ideasApi.removeRating(id),
    onSuccess: (res) => {
      queryClient.invalidateQueries({ queryKey: ideasKeys.all() });
      queryClient.invalidateQueries({ queryKey: ideasKeys.detail(res.ideaId) });
      toast.success("Оценка снята");
    },
  });
};

export const useIdeaComments = (
  ideaId: string,
  enabled = true,
): UseQueryResult<IdeaComment[], Error> => {
  return useQuery({
    queryKey: ideasKeys.comments(ideaId),
    queryFn: () => ideasApi.getComments(ideaId),
    enabled: Boolean(ideaId) && enabled,
    staleTime: 30_000,
  });
};

export const useCreateIdeaComment = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      ideaId,
      data,
    }: {
      ideaId: string;
      data: CreateIdeaCommentDto;
    }) => ideasApi.createComment(ideaId, data),
    onSuccess: (_res, variables) => {
      queryClient.invalidateQueries({
        queryKey: ideasKeys.comments(variables.ideaId),
      });
      queryClient.invalidateQueries({
        queryKey: ideasKeys.detail(variables.ideaId),
      });
      queryClient.invalidateQueries({ queryKey: ideasKeys.all() });
    },
  });
};

export const useUpdateIdeaComment = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      commentId,
      text,
    }: {
      ideaId: string;
      commentId: string;
      text: string;
    }) => ideasApi.updateComment(commentId, { text }),
    onSuccess: (_res, variables) => {
      queryClient.invalidateQueries({
        queryKey: ideasKeys.comments(variables.ideaId),
      });
    },
  });
};

export const useDeleteIdeaComment = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ commentId }: { ideaId: string; commentId: string }) =>
      ideasApi.deleteComment(commentId),
    onSuccess: (_res, variables) => {
      queryClient.invalidateQueries({
        queryKey: ideasKeys.comments(variables.ideaId),
      });
      queryClient.invalidateQueries({
        queryKey: ideasKeys.detail(variables.ideaId),
      });
      queryClient.invalidateQueries({ queryKey: ideasKeys.all() });
    },
  });
};
