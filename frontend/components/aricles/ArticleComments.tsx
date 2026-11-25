"use client";

import { useMemo, useState } from "react";
import { FiChevronDown, FiChevronUp, FiMessageSquare } from "react-icons/fi";
import {
  useArticleComments,
  useCreateArticleComment,
  useDeleteArticleComment,
  useUpdateArticleComment,
} from "@/api/articles/articles.hooks";
import type { ArticleComment } from "@/api/articles/types";
import { CommentThread } from "@/components/ui/comments/CommentThread";
import type { CommentNode } from "@/components/ui/comments/types";
import { countComments } from "@/components/ui/comments/utils";
import { useAppUserData } from "@/contexts/AppUserDataContext";

const EMPTY_COMMENTS: CommentNode[] = [];

const toCommentNode = (c: ArticleComment): CommentNode => ({
  id: c.id,
  authorId: c.userId,
  text: c.text,
  createdAt: c.createdAt,
  updatedAt: c.updatedAt,
  parentId: c.parentId,
  user: {
    id: c.user.id,
    name: c.user.name,
    avatar: c.user.avatar,
  },
  replyTo: c.replyTo,
  replies: (c.replies ?? []).map(toCommentNode),
});

interface ArticleCommentsProps {
  articleId: string;
  commentsCount?: number;
  defaultOpen?: boolean;
  collapsible?: boolean;
}

export const ArticleComments = ({
  articleId,
  commentsCount = 0,
  defaultOpen = false,
  collapsible = true,
}: ArticleCommentsProps) => {
  const { user } = useAppUserData();
  const [isOpen, setIsOpen] = useState(defaultOpen);

  const effectiveOpen = collapsible ? isOpen : true;

  const { data, isLoading, isError, refetch } = useArticleComments(
    articleId,
    effectiveOpen,
  );
  const createComment = useCreateArticleComment();
  const updateComment = useUpdateArticleComment();
  const deleteComment = useDeleteArticleComment();

  const comments = useMemo(
    () => (data ? data.map(toCommentNode) : EMPTY_COMMENTS),
    [data],
  );

  const total = data ? countComments(comments) : commentsCount;
  const isAdmin = user?.role === "ADMIN";

  return (
    <section
      aria-label="Комментарии к статье"
      className="mt-1 border-t border-white/[0.08] pt-3"
    >
      {collapsible ? (
        <button
          type="button"
          onClick={() => setIsOpen((v) => !v)}
          aria-expanded={isOpen}
          className="group flex w-full items-center justify-between py-1 cursor-pointer"
        >
          <span className="flex items-center gap-2 text-xs font-medium text-gray-400 transition group-hover:text-gray-200">
            <FiMessageSquare className="h-4 w-4" />
            <span>Комментарии</span>
            {total > 0 && (
              <span className="tabular-nums text-[11px] text-gray-400">
                · {total}
              </span>
            )}
          </span>
          {isOpen ? (
            <FiChevronUp className="h-4 w-4 text-gray-500 group-hover:text-gray-300 transition" />
          ) : (
            <FiChevronDown className="h-4 w-4 text-gray-500 group-hover:text-gray-300 transition" />
          )}
        </button>
      ) : (
        <div className="flex items-center gap-2 mb-3">
          <FiMessageSquare className="h-4 w-4 text-blue-400" />
          <h2 className="text-base font-semibold text-white">
            Комментарии
          </h2>
          {total > 0 && (
            <span className="tabular-nums text-xs text-gray-400">
              · {total}
            </span>
          )}
        </div>
      )}

      {effectiveOpen && (
        <CommentThread
          className="mt-3"
          listClassName={collapsible ? "max-h-80 pr-1" : "max-h-[480px] pr-1"}
          composerClassName="mt-3"
          comments={comments}
          currentUserId={user?.id ?? ""}
          isLoading={isLoading}
          isError={isError}
          onRetry={() => refetch()}
          onCreate={async (text, parentId) => {
            await createComment.mutateAsync({
              articleId,
              data: { text, parentId },
            });
          }}
          onUpdate={async (commentId, text) => {
            await updateComment.mutateAsync({ articleId, commentId, text });
          }}
          onDelete={async (commentId) => {
            await deleteComment.mutateAsync({ articleId, commentId });
          }}
          canDelete={(c) => c.authorId === user?.id || isAdmin}
        />
      )}
    </section>
  );
};
