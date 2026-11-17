"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { MdClose } from "react-icons/md";
import { CommentNode } from "../ui/comments/types";
import { useTaskBoard } from "@/contexts/TaskBoardContext";
import { useAppUserData } from "@/contexts/AppUserDataContext";
import {
  useCreateTaskComment,
  useDeleteTaskComment,
  useMarkCommentsAsRead,
  useTaskCommentsById,
  useUpdateTaskComment,
} from "@/api/task_chat/task_chat.hooks";
import { flattenComments } from "../ui/comments/utils";
import { CommentThread } from "../ui/comments/CommentThread";

const EMPTY: CommentNode[] = [];

const TaskSideMessageMenu = () => {
  const { isTaskMenuOpen, setIsTaskMenuOpen, taskId, task } = useTaskBoard();
  const { user, activeProject } = useAppUserData();

  const menuRef = useRef<HTMLDivElement>(null);
  const attemptedRef = useRef<string | null>(null);

  const [newIds, setNewIds] = useState<ReadonlySet<string>>(new Set());

  const currentTaskId = taskId ?? "";

  // Опрос идёт только пока панель открыта
  const { data, isLoading, isError, refetch } =
    useTaskCommentsById(currentTaskId);
  const createComment = useCreateTaskComment();
  const updateComment = useUpdateTaskComment();
  const deleteComment = useDeleteTaskComment();
  const { mutate: markAsRead } = useMarkCommentsAsRead();

  const comments: CommentNode[] = data ?? EMPTY;
  const flat = useMemo(() => flattenComments(comments), [comments]);

  const isTeamlead =
    activeProject?.participants.find(
      (p) => p.userId === user?.id && p.status === "ACTIVE",
    )?.role === "TEAMLEAD";
  const isAdmin = user?.role === "ADMIN";


  // Запоминаем чужие непрочитанные, в том числе пришедшие при открытой панели
  useEffect(() => {
        if (!taskId) return;
    if (!isTaskMenuOpen) return;
    const unread = flat
      .filter((c) => c.isUnread && c.authorId !== user?.id)
      .map((c) => c.id);

    setNewIds((prev) =>
      unread.every((id) => prev.has(id)) ? prev : new Set([...prev, ...unread]),
    );
        markAsRead(taskId);
  }, [isTaskMenuOpen, flat, user?.id,markAsRead,taskId]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        isTaskMenuOpen &&
        menuRef.current &&
        !menuRef.current.contains(event.target as Node)
      ) {
        setIsTaskMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isTaskMenuOpen, setIsTaskMenuOpen]);

  return (
    <aside
      ref={menuRef}
      aria-label="Обсуждение задачи"
      aria-hidden={!isTaskMenuOpen}
      className={`
        fixed right-0 top-0 z-40 flex h-full w-full flex-col
        border-l border-gray-800 bg-gray-900 shadow-2xl
        transition-all duration-300 ease-in-out
        sm:w-[420px] lg:w-[40%]
        ${
          isTaskMenuOpen
            ? "translate-x-0 opacity-100"
            : "invisible translate-x-full opacity-0 pointer-events-none"
        }
      `}
    >
      <header className="flex items-center justify-between gap-3 border-b border-gray-800 px-4 py-3">
        <div className="min-w-0">
          <h3 className="truncate text-sm font-semibold text-gray-100">
            Обсуждение задачи{task?.taskNumber ? ` #${task.taskNumber}` : ""}
          </h3>
          {task?.title && (
            <p className="truncate text-[11px] text-gray-500">{task.title}</p>
          )}
        </div>
        <button
          type="button"
          onClick={() => setIsTaskMenuOpen(false)}
          aria-label="Закрыть обсуждение"
          className="shrink-0 rounded-md p-1.5 text-gray-400 transition hover:bg-gray-800 hover:text-white"
        >
          <MdClose className="h-5 w-5" />
        </button>
      </header>

      {taskId && (
        // key: черновик и режим ответа принадлежат задаче и не переезжают в другую
        <CommentThread
          key={taskId}
          className="flex-1"
          listClassName="flex-1 px-4 py-3"
          composerClassName="border-t border-gray-800 bg-gray-900 p-3"
          comments={comments}
          currentUserId={user?.id ?? ""}
          isLoading={isLoading}
          isError={isError}
          onRetry={() => refetch()}
          newIds={newIds}
          scrollKey={isTaskMenuOpen ? "open" : "closed"}
          emptyText="Пока нет сообщений. Обсудите задачу с командой."
          onCreate={async (text, parentId) => {
            await createComment.mutateAsync({
              taskId: currentTaskId,
              text,
              parentId,
            });
          }}
          onUpdate={async (commentId, text) => {
            await updateComment.mutateAsync({ commentId, text });
          }}
          onDelete={async (commentId) => {
            await deleteComment.mutateAsync(commentId);
          }}
          canDelete={(c) => c.authorId === user?.id || isTeamlead || isAdmin}
        />
      )}
    </aside>
  );
};

export default TaskSideMessageMenu;

// const { mutate: markAsRead } = useMarkCommentsAsRead();
// const markedRef = useRef<string | null>(null);

// useEffect(() => {
//   if (!isTaskMenuOpen) return;
//   if (!taskId) return;
//   if (markedRef.current === taskId) return;

//   markedRef.current = taskId;
//   markAsRead(taskId);
// }, [isTaskMenuOpen, taskId, markAsRead]);
