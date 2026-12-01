import Github from "../../../public/header_svg/github..svg";
import Home from "../../../public/header_svg/home.svg";
import Message from "../../../public/header_svg/message.svg";
import Polygon from "../../../public/header_svg/polygon.svg";
import Rating from "../../../public/header_svg/rating.svg";
import Search from "../../../public/header_svg/search.svg";
import Vacancy from "../../../public/header_svg/vacancy.svg";
import Voting from "../../../public/header_svg/voting.svg";
import Ideas from "../../../public/header_svg/ideas.svg";
import Articles from "../../../public/header_svg/articles.svg";
export type SidebarBadgeKey =
  | "unreadMessagesCount"
  | "vacanciesCount"
  | "polygonCount"
  | "votesCount"
  | "allNotificationsCount";

export interface SidebarNavItemConfig {
  href: string;
  label: string;
  iconSrc: string;
  exact?: boolean;
  hideForRole?:boolean,
  external?: boolean;
  badgeKey?: SidebarBadgeKey;
}

export const SIDEBAR_NAV_ITEMS: SidebarNavItemConfig[] = [
  {
    href: "/profile",
    label: "Обзор",
    iconSrc: Home.src,
    exact: true,
  },
  {
    href: "/profile/search",
    label: "Поиск",
    iconSrc: Search.src,
  },
  {
    href: "/profile/chat",
    label: "Сообщения",
    iconSrc: Message.src,
    badgeKey: "unreadMessagesCount",
  },
  {
    href: "/profile/ratings",
    label: "Рейтинг",
    iconSrc: Rating.src,
  },

  // {
  //   href: "/profile/polygon",
  //   label: "Полигон",
  //   iconSrc: Polygon.src,
  //   badgeKey: "polygonCount",
  // },
  {
    href: "/profile/votes",
    label: "Голосование",
    iconSrc: Voting.src,
    badgeKey: "votesCount",
  },
  
   {
    href: "/profile/ideas",
    label: "Идеи",
    iconSrc: Ideas.src,
  },
    {
    href: "/profile/articles",
    label: "Статьи",
    iconSrc: Articles.src,
  },
  {
    href: "https://github.com",
    label: "GitHub",
    iconSrc: Github.src,
    external: true,
  },
];

export const isSidebarRouteActive = (
  pathname: string,
  item: SidebarNavItemConfig,
): boolean => {
  if (item.external) return false;
  if (item.exact) return pathname === item.href;
  return pathname === item.href || pathname.startsWith(`${item.href}/`);
};

export const formatBadgeCount = (count?: number): string | null => {
  if (!count || count <= 0) return null;
  return count > 99 ? "99+" : String(count);
};
