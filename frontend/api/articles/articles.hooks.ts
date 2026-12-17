import {
  useMutation,
  useQuery,
  useQueryClient,
  type UseQueryResult,
} from "@tanstack/react-query";
import { toast } from "sonner";
import { articlesApi } from "./articles.api";
import {
  Article,
  ArticleComment,
  CreateArticleCommentDto,
  CreateArticleDto,
  GetArticlesParams,
  GetArticlesResponse,
  UpdateArticleDto,
} from "./types";
import { articlesKeys, authKeys } from "../react-query-keys";

export { articlesKeys };

export const useGetArticles = (
  params: GetArticlesParams = {},
  options?: { enabled?: boolean },
): UseQueryResult<GetArticlesResponse, Error> => {
  return useQuery({
    queryKey: articlesKeys.list(params),
    queryFn: () => articlesApi.getArticles(params),
    enabled: options?.enabled ?? true,
    placeholderData: (prev) => prev,
    staleTime: 5 * 60 * 1000,
    gcTime: 60 * 60 * 1000,
    refetchOnMount: false,
    refetchOnWindowFocus: false,
    refetchOnReconnect: false,
  });
};

export const useGetArticleById = (
  id: string,
): UseQueryResult<Article, Error> => {
  return useQuery({
    queryKey: articlesKeys.detail(id),
    queryFn: () => articlesApi.getArticleById(id),
    enabled: Boolean(id),
    staleTime: 30_000,
  });
};

export const useCreateArticle = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreateArticleDto) => articlesApi.createArticle(data),
    onSuccess: (created) => {
      queryClient.invalidateQueries({ queryKey: articlesKeys.all() });
      queryClient.invalidateQueries({ queryKey: authKeys.currentUser() });
      toast.success(
        created.isPublished ? "Статья опубликована" : "Черновик сохранён",
      );
    },
  });
};

export const useUpdateArticle = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdateArticleDto }) =>
      articlesApi.updateArticle(id, data),
    onSuccess: (_res, variables) => {
      queryClient.invalidateQueries({ queryKey: articlesKeys.all() });
      queryClient.invalidateQueries({
        queryKey: articlesKeys.detail(variables.id),
      });
      queryClient.invalidateQueries({ queryKey: authKeys.currentUser() });
      toast.success("Статья обновлена");
    },
  });
};

export const useDeleteArticle = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => articlesApi.deleteArticle(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: articlesKeys.all() });
      queryClient.invalidateQueries({ queryKey: authKeys.currentUser() });
      toast.success("Статья удалена");
    },
  });
};

export const useToggleArticleLike = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => articlesApi.toggleLike(id),
    onSuccess: (res) => {
      queryClient.invalidateQueries({ queryKey: articlesKeys.all() });
      queryClient.invalidateQueries({
        queryKey: articlesKeys.detail(res.articleId),
      });
    },
  });
};

export const useRecordArticleView = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => articlesApi.recordView(id),
    onSuccess: (res) => {
      queryClient.setQueryData<Article | undefined>(
        articlesKeys.detail(res.articleId),
        (prev) => (prev ? { ...prev, viewsCount: res.viewsCount } : prev),
      );
      queryClient.invalidateQueries({ queryKey: articlesKeys.all() });
    },
  });
};

export const useArticleComments = (
  articleId: string,
  enabled = true,
): UseQueryResult<ArticleComment[], Error> => {
  return useQuery({
    queryKey: articlesKeys.comments(articleId),
    queryFn: () => articlesApi.getComments(articleId),
    enabled: Boolean(articleId) && enabled,
    staleTime: 30_000,
  });
};

export const useCreateArticleComment = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      articleId,
      data,
    }: {
      articleId: string;
      data: CreateArticleCommentDto;
    }) => articlesApi.createComment(articleId, data),
    onSuccess: (_res, variables) => {
      queryClient.invalidateQueries({
        queryKey: articlesKeys.comments(variables.articleId),
      });
      queryClient.invalidateQueries({ queryKey: articlesKeys.all() });
      queryClient.invalidateQueries({
        queryKey: articlesKeys.detail(variables.articleId),
      });
    },
  });
};

export const useUpdateArticleComment = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      commentId,
      text,
    }: {
      articleId: string;
      commentId: string;
      text: string;
    }) => articlesApi.updateComment(commentId, { text }),
    onSuccess: (_res, variables) => {
      queryClient.invalidateQueries({
        queryKey: articlesKeys.comments(variables.articleId),
      });
    },
  });
};

export const useDeleteArticleComment = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ commentId }: { articleId: string; commentId: string }) =>
      articlesApi.deleteComment(commentId),
    onSuccess: (_res, variables) => {
      queryClient.invalidateQueries({
        queryKey: articlesKeys.comments(variables.articleId),
      });
      queryClient.invalidateQueries({ queryKey: articlesKeys.all() });
      queryClient.invalidateQueries({
        queryKey: articlesKeys.detail(variables.articleId),
      });
    },
  });
};
