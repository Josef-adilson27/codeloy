import type {
  GetAdminProjectsParams,
  GetAdminUsersParams,
  GetAdminVacanciesParams,
} from "./admin/types";
import type { GetArticlesParams } from "./articles/types";
import type { GetIdeasParams } from "./ideas/types";
import { GetVotingProjectsParams } from "./project-votes/types";

import type { GetFilteredProjects } from "./project/types";

import type { GetFilteredUsers } from "./user/types";

export const authKeys = {
  all: () => ["auth"] as const,
  currentUser: () => ["currentUser"] as const,
  validateResetToken: (token: string | null) =>
    ["validate_reset_token", token] as const,
};

export const userKeys = {
  all: () => ["users"] as const,
  filtered: (
    filters?: GetFilteredUsers,
    page: number = 1,
    limit: number = 10,
  ) => [...userKeys.all(), "filtered", filters ?? {}, page, limit] as const,
  byId: (id: string) => ["find_user_by_id", id] as const,
  byName: (username: string, role?: string) =>
    ["find_user_by_name", username, role ?? null] as const,
  dmPeer: (userId: string | null | undefined) =>
    [...userKeys.all(), "dm-peer", userId] as const,
  notifications: () => ["get_user_notifications"] as const,
  experienceAll: () => ["experience"] as const,
  experienceByUser: (userId: string) =>
    [...userKeys.experienceAll(), "user", userId] as const,
  experienceDetail: (id: string) =>
    [...userKeys.experienceAll(), "detail", id] as const,
};

export const projectKeys = {
  all: () => ["projects"] as const,
  filtered: (
    filters?: GetFilteredProjects,
    page: number = 1,
    limit: number = 10,
  ) => [...projectKeys.all(), "filtered", filters ?? {}, page, limit] as const,
  userProjects: (userId?:string) => ["get_user_projects",userId] as const,
  detailRoot: () => ["project"] as const,
  detail: (id: string) => [...projectKeys.detailRoot(), id] as const,
  byId: (id: string) => ["get_project_by_Id", id] as const,
  participants: () => ["project_participants"] as const,
  personalAll: () => ["personal_projects"] as const,
  personalByUser: (userId: string) =>
    [...projectKeys.personalAll(), "user", userId] as const,
  personalDetail: (id: string) =>
    [...projectKeys.personalAll(), "detail", id] as const,
};


export const projectChatKeys = {
  all: () => ["chats"] as const,
  projects: () => [...projectChatKeys.all(), "projects"] as const,
  messagesAll: () => [...projectChatKeys.all(), "messages"] as const,
  messages: (projectId: string, limit?: number) =>
    limit !== undefined
      ? ([...projectChatKeys.messagesAll(), projectId, limit] as const)
      : ([...projectChatKeys.messagesAll(), projectId] as const),
  counts: () => [...projectChatKeys.all(), "counts"] as const,
  pinnedAll: () => [...projectChatKeys.all(), "pinned"] as const,
  pinnedMessagesAll: () =>
    [...projectChatKeys.pinnedAll(), "messages"] as const,
  pinned: (projectId: string) =>
    [...projectChatKeys.pinnedMessagesAll(), projectId] as const,
};

export const commandChatKeys = {
  all: () => ["command_chat"] as const,
  groups: () => [...commandChatKeys.all(), "groups"] as const,
  invitations: () => [...commandChatKeys.all(), "invitations"] as const,
  usersSearchAll: () => [...commandChatKeys.all(), "users"] as const,
  usersSearch: (query: string, groupId?: string) =>
    [...commandChatKeys.usersSearchAll(), query, groupId ?? null] as const,
  messages: (groupId: string, limit?: number) =>
    limit !== undefined
      ? ([...commandChatKeys.all(), "messages", groupId, limit] as const)
      : ([...commandChatKeys.all(), "messages", groupId] as const),
  pinned: (groupId: string) =>
    [...commandChatKeys.all(), "pinned", groupId] as const,
};

export const directChatKeys = {
  all: () => ["direct_chat"] as const,
  conversations: () => [...directChatKeys.all(), "conversations"] as const,
  messages: (peerId: string, limit?: number) =>
    limit !== undefined
      ? ([...directChatKeys.all(), "messages", peerId, limit] as const)
      : ([...directChatKeys.all(), "messages", peerId] as const),
  unread: () => [...directChatKeys.all(), "unread"] as const,
};

export const taskboardKeys = {
  all: () => ["taskboard"] as const,
  tasks: (projectId: string) =>
    [...taskboardKeys.all(), "tasks", projectId] as const,
  tasksByStatus: (projectId: string, status: string) =>
    [...taskboardKeys.tasks(projectId), status] as const,
  task: (taskId: string) => [...taskboardKeys.all(), "task", taskId] as const,
  stats: (projectId: string) =>
    [...taskboardKeys.all(), "stats", projectId] as const,
  history: (
    projectId: string,
    page?: number,
    limit?: number,
    fieldName?: string,
    search?: string,
  ) =>
    page !== undefined && limit !== undefined
      ? ([
          ...taskboardKeys.all(),
          "history",
          projectId,
          page,
          limit,
          fieldName ?? "ALL",
          search ?? "",
        ] as const)
      : ([...taskboardKeys.all(), "history", projectId] as const),
  retrospective: (projectId: string, weekStart?: string) =>
    weekStart !== undefined
      ? ([...taskboardKeys.all(), "retrospective", projectId, weekStart] as const)
      : ([...taskboardKeys.all(), "retrospective", projectId] as const),
};

export const taskCommentKeys = {
  all: () => ["task_comments"] as const,
  thread: (taskId: string) => [...taskCommentKeys.all(), taskId] as const,
  unreadAll: () => ["task_comments_unread"] as const,
  unread: (projectId: string) =>
    [...taskCommentKeys.unreadAll(), projectId] as const,
};
export const joinRequestKeys = {
  all: () => ["join_requests"] as const,
  single: () => ["join_request"] as const,
};

export const joinInvitationKeys = {
  all: () => ["join_invitations"] as const,
  projectJoinRequest: () => ["project_join_request"] as const,
  projectJoinRequestsList: () => ["get_project_join_requests"] as const,
};

export const notificationKeys = {
  all: () => ["notifications"] as const,
};

export const photoKeys = {
  all: () => ["user-photos"] as const,
  byUser: (userId?: string) => [...photoKeys.all(), "user", userId] as const,
};

export const youtubeKeys = {
  all: () => ["user_videos"] as const,
  byUser: (userId?: string) => [...youtubeKeys.all(), userId] as const,
};

export const githubKeys = {
  all: () => ["github"] as const,
  repo: (owner: string, repo: string) =>
    [...githubKeys.all(), "repo", owner, repo] as const,
  commits: (owner: string, repo: string, limit: number) =>
    [...githubKeys.all(), "commits", owner, repo, limit] as const,
  pulls: (
    owner: string,
    repo: string,
    state: "open" | "closed" | "all",
    limit: number,
  ) => [...githubKeys.all(), "pulls", owner, repo, state, limit] as const,
  stats: (owner: string, repo: string) =>
    [...githubKeys.all(), "stats", owner, repo] as const,
  branches: (owner: string, repo: string) =>
    [...githubKeys.all(), "branches", owner, repo] as const,
  full: (owner: string, repo: string) =>
    [...githubKeys.all(), "full", owner, repo] as const,
};

export const ideasKeys = {
  all: () => ["ideas"] as const,
  list: (params: GetIdeasParams) =>
    [...ideasKeys.all(), "list", params] as const,
  detail: (id: string) => [...ideasKeys.all(), "detail", id] as const,
  comments: (ideaId: string) =>
    [...ideasKeys.all(), "comments", ideaId] as const,
  userIdeas: (userId?: string) =>
    [...ideasKeys.all(), "userIdeas", userId] as const,
};

export const articlesKeys = {
  all: () => ["articles"] as const,
  list: (params: GetArticlesParams) =>
    [...articlesKeys.all(), "list", params] as const,
  detail: (id: string) => [...articlesKeys.all(), "detail", id] as const,
  comments: (articleId: string) =>
    [...articlesKeys.all(), "comments", articleId] as const,
};

export const adminKeys = {
  all: () => ["admin"] as const,
  dashboard: () => [...adminKeys.all(), "dashboard"] as const,
  users: (params: GetAdminUsersParams) =>
    [...adminKeys.all(), "users", params] as const,
  projects: (params: GetAdminProjectsParams) =>
    [...adminKeys.all(), "projects", params] as const,
  vacancies: (params: GetAdminVacanciesParams) =>
    [...adminKeys.all(), "vacancies", params] as const,
};

export const projectVoteKeys = {
  all: () => ["votes"] as const,
  list: (params: GetVotingProjectsParams) =>
    [...projectVoteKeys.all(), "list", params] as const,
  detail: (id: string) => [...projectVoteKeys.all(), "detail", id] as const,
  projects: () => ["voting__projects"] as const,
  stats: () => [...projectVoteKeys.projects(), "stats"] as const,
  legacyStats: () => ["stats"] as const,
};

export const projectVoteCommentKeys = {
  all: () => ["project_comments"] as const,
  byProject: (projectId: string) =>
    [...projectVoteCommentKeys.all(), projectId] as const,
};

export const backendHealthKeys = {
  all: () => ["backend", "health"] as const,
  detailed: () => [...backendHealthKeys.all(), "detailed"] as const,
};

export const teamKeys = {
  all: () => ["teams"] as const,
  list: () => [...teamKeys.all(), "list"] as const,
  detail: (teamId: string) => [...teamKeys.all(), "detail", teamId] as const,
  invitations: () => [...teamKeys.all(), "invitations"] as const,
  usersSearchAll: () => [...teamKeys.all(), "users"] as const,
  usersSearch: (query: string, teamId?: string) =>
    [...teamKeys.usersSearchAll(), query, teamId ?? null] as const,
  messages: (teamId: string, limit?: number) =>
    limit !== undefined
      ? ([...teamKeys.all(), "messages", teamId, limit] as const)
      : ([...teamKeys.all(), "messages", teamId] as const),
  pinned: (teamId: string) => [...teamKeys.all(), "pinned", teamId] as const,
};

export const queryKeys = {
  auth: authKeys,
  user: userKeys,
  project: projectKeys,
  projectChat: projectChatKeys,
  commandChat: commandChatKeys,
  teams: teamKeys,
  directChat: directChatKeys,
  taskboard: taskboardKeys,
  taskComments: taskCommentKeys,
  joinRequests: joinRequestKeys,
  joinInvitations: joinInvitationKeys,
  notifications: notificationKeys,
  photos: photoKeys,
  youtube: youtubeKeys,
  github: githubKeys,
  ideas: ideasKeys,
  articles: articlesKeys,
  admin: adminKeys,
  projectVotes: projectVoteKeys,
  projectVoteComments: projectVoteCommentKeys,
  backendHealth: backendHealthKeys,
};