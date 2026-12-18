import {
  AccountExperienceSkeleton,
  AccountPhotosSkeleton,
  AccountProjectsSkeleton,
  AccountVideosSkeleton,
} from "./AccountSectionSkeletons";
import AdminDashboardSkeleton from "./AdminDashboardSkeleton";
import { AdminUsersSkeleton } from "./AdminUsersSkeleton";
import ArticlesPageSkeleton, {
  ArticleDetailSkeleton,
  ArticleEditorSkeleton,
  ArticlesSkeleton,
} from "./ArticlesSkeleton";
import ChatPageSkeleton, {
  ChatMessagesSkeleton,
  ChatSidebarSkeleton,
} from "./ChatPageSkeleton";
import CommentThreadSkeleton from "./CommentThreadSkeleton";
import DashboardSkeleton from "./DashboardSkeletons";
import { IdeaDetailSkeleton, IdeaEditorSkeleton } from "./IdeasGridSkeleton";
import IdeasPageSkeleton, { IdeasGridSkeleton } from "./IdeasSkeleton";
import JoinRequestsSkeleton from "./JoinRequestsSkeleton";
import PolygonPagesSkeleton from "./PolygonPagesSkeleton";
import { ProjectDetailSkeleton } from "./ProjectDetailSkeleton";
import ProjectFormSkeleton from "./ProjectFormSkeleton";
import ProjectPageSketeton from "./ProjectPageSketeton";
import ProjectRequirementsSkeleton from "./ProjectRequirementsSkeleton";
import SearchPageSkeleton from "./SearchPageSkeleton";
import SearchSkeleton from "./SearchSkeleton";
import {
  EditTaskModalSkeleton,
  TaskBoardSkeleton,
  TaskHistorySkeleton,
} from "./TaskBoardSkeleton";
import { TeamDetailSkeleton, TeamsListSkeleton } from "./TeamsListSkeleton";

import UserAccountPageSkeleton from "./UserAccountPageSkeleton";
import UsersRatingPageGrid, {
  RatingsFiltersSkeleton,
  RatingsPageSkeleton,
} from "./UsersRatingPageSkeleton";
import VotesPagesSkeleton, {
  VoteDetailSkeleton,
  VoteEditorSkeleton,
  VotesGridSkeleton,
} from "./VotesPagesSkeleton";

// Центральный реестр скелетонов: чтобы добавить новый, достаточно дописать одну строку сюда
export const SKELETON_REGISTRY = {
  dashboard: DashboardSkeleton,

  "account.user": UserAccountPageSkeleton, //
  "account.experience": AccountExperienceSkeleton,
  "account.projects": AccountProjectsSkeleton,
  "account.videos": AccountVideosSkeleton,
  "account.photos": AccountPhotosSkeleton,
  "account.projectDetail": ProjectDetailSkeleton,

  "admin.dashboard": AdminDashboardSkeleton,
  "admin.users": AdminUsersSkeleton,

  "articles.page": ArticlesPageSkeleton, //
  "articles.grid": ArticlesSkeleton, //
  "articles.detail": ArticleDetailSkeleton, //
  "articles.editor": ArticleEditorSkeleton,

  "chat.page": ChatPageSkeleton,
  "chat.sidebar": ChatSidebarSkeleton,
  "chat.messages": ChatMessagesSkeleton,

  "comments.thread": CommentThreadSkeleton,

  "ideas.page": IdeasPageSkeleton,
  "ideas.grid": IdeasGridSkeleton,
  "ideas.detail": IdeaDetailSkeleton,
  "ideas.editor": IdeaEditorSkeleton,

  joinRequests: JoinRequestsSkeleton,

  "polygon.page": PolygonPagesSkeleton,

  "project.page": ProjectPageSketeton,
  "project.form": ProjectFormSkeleton,
  "project.requirements": ProjectRequirementsSkeleton,

  "editor.markdown": ProjectRequirementsSkeleton, // создать  MarkdownEditorSkeleton

  "ratings.page": RatingsPageSkeleton,
  "ratings.filters": RatingsFiltersSkeleton,
  "ratings.grid": UsersRatingPageGrid,

  "search.page": SearchSkeleton,
  "search.results": SearchPageSkeleton,

  "taskBoard.grid": TaskBoardSkeleton,
  "taskBoard.history": TaskHistorySkeleton,
  "taskBoard.editModal": EditTaskModalSkeleton,

  "teams.list": TeamsListSkeleton,
  "teams.detail": TeamDetailSkeleton,

  "votes.page": VotesPagesSkeleton,
  "votes.grid": VotesGridSkeleton,
  "votes.detail": VoteDetailSkeleton,
  "votes.editor": VoteEditorSkeleton,
} as const;

export type SkeletonKey = keyof typeof SKELETON_REGISTRY;
