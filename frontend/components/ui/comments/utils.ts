import type { CommentNode } from "./types";

export const getTimeAgo = (date: string): string => {
  const time = new Date(date).getTime();
  if (Number.isNaN(time)) return "";

  const minutes = Math.floor((Date.now() - time) / 60_000);
  if (minutes < 1) return "только что";
  if (minutes < 60) return `${minutes} мин. назад`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours} ч. назад`;
  const days = Math.floor(hours / 24);
  if (days < 7) return `${days} д. назад`;
  return new Date(date).toLocaleDateString("ru-RU");
};

export const formatFullDate = (date: string): string =>
  new Date(date).toLocaleString("ru-RU", {
    day: "numeric",
    month: "long",
    hour: "2-digit",
    minute: "2-digit",
  });

export const flattenComments = (list: CommentNode[]): CommentNode[] =>
  list.flatMap((c) => [c, ...flattenComments(c.replies ?? [])]);

export const countComments = (list: CommentNode[]): number =>
  flattenComments(list).length;

export const wasEdited = (c: CommentNode): boolean =>
  !!c.updatedAt &&
  new Date(c.updatedAt).getTime() - new Date(c.createdAt).getTime() > 1000;