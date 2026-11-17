import { useMemo, useState } from "react";
import { FiChevronDown, FiChevronUp, FiMessageSquare } from "react-icons/fi";
import { CommentNode } from "./types";
import { VotingProjectComment } from "@/api/project_votes_api/chat/types";
import { useAppUserData } from "@/contexts/AppUserDataContext";
import {
  useCreateVotingProjectComment,
  useUpdateVotingProjectComment,
  useVotingProjectCommentsById,
} from "@/api/project_votes_api/chat/project_votes_comments.hooks";

import { countComments } from "./utils";
import { CommentThread } from "./CommentThread";
import { useDeleteComment } from "@/api/photosApi/photos.hooks";

const EMPTY: CommentNode[] = [];

// У голосований автор лежит в userId, общий компонент ждёт authorId
const toNode = (c: VotingProjectComment): CommentNode => ({
  id: c.id,
  authorId: c.userId,
  text: c.text,
  createdAt: c.createdAt,
  updatedAt: c.updatedAt,
  parentId: c.parentId,
  user: c.user,
  replyTo: c.replyTo,
  replies: (c.replies ?? []).map(toNode),
});

interface ProjectCommentsProps {
  projectId: string;
  /** Число комментариев из данных проекта: показывается на кнопке, пока список не загружен */
  commentsCount?: number;
  defaultOpen?: boolean;
}

export const ProjectComments = ({
  projectId,
  commentsCount,
  defaultOpen = false,
}: ProjectCommentsProps) => {
  const { user } = useAppUserData();
  const [isOpen, setIsOpen] = useState(defaultOpen);

  // Запрос идёт только пока блок раскрыт: иначе каждая карточка в списке
  // опрашивала бы сервер даже со свёрнутыми комментариями
  const { data, isLoading, isError, refetch } =
    useVotingProjectCommentsById(projectId);
    
  const createComment = useCreateVotingProjectComment();
  const updateComment = useUpdateVotingProjectComment();
  const deleteComment = useDeleteComment();

  const comments = useMemo(() => data?.map(toNode) ?? EMPTY, [data]);
  const total = data ? countComments(comments) : (commentsCount ?? 0);
  const isAdmin = user?.role === "ADMIN";

  return (
    <section
      aria-label="Комментарии"
      className="mt-4 border-t border-gray-700/30 pt-3"
    >
      <button
        type="button"
        onClick={() => setIsOpen((v) => !v)}
        aria-expanded={isOpen}
        className="group flex w-full items-center justify-between"
      >
        <span className="flex items-center gap-2 text-xs text-gray-400 transition group-hover:text-gray-200">
          <FiMessageSquare className="h-4 w-4" />
          Комментарии
          {total > 0 && (
            <span className="rounded-full bg-gray-700/50 px-1.5 py-0.5 text-[10px] text-gray-300">
              {total}
            </span>
          )}
        </span>
        {isOpen ? (
          <FiChevronUp className="h-4 w-4 text-gray-500" />
        ) : (
          <FiChevronDown className="h-4 w-4 text-gray-500" />
        )}
      </button>

      {isOpen && (
        <CommentThread
          className="mt-3"
          listClassName="max-h-96 pr-1"
          composerClassName="mt-3"
          comments={comments}
          currentUserId={user?.id ?? ""}
          isLoading={isLoading}
          isError={isError}
          onRetry={() => refetch()}
          onCreate={async (text, parentId) => {
            await createComment.mutateAsync({ projectId, text, parentId });
          }}
          onUpdate={async (commentId, text) => {
            await updateComment.mutateAsync({ commentId, text });
          }}
          onDelete={async (commentId) => {
            await deleteComment.mutateAsync(commentId);
          }}
          canDelete={(c) => c.authorId === user?.id || isAdmin}
        />
      )}
    </section>
  );
};
