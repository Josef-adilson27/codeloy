import { usePathname } from "next/navigation";
import NavItem from "./NavItem";
import { useModal } from "@/contexts/ModalContext";
import Github from "../../../public/header_svg/github..svg";
import Meassage from "../../../public/header_svg/message.svg";
import Rating from "../../../public/header_svg/rating.svg";
import Search from "../../../public/header_svg/search.svg";
import Polygon from "../../../public/header_svg/polygon.svg";
import Vacancy from "../../../public/header_svg/vacancy.svg";
import Home from "../../../public/header_svg/home.svg";
import Voting from "../../../public/header_svg/voting.svg";
import { useSidebar } from "@/contexts/SidebarBagesContext";
import { useEffect } from "react";


export const DesktopSideBar = () => {
  
  const { openModal } = useModal();
  const pathname = usePathname();
  const { data,refetch } = useSidebar();

  const handleOpen = () => {
    openModal('question', {});
  };
  
 useEffect(() => {
    refetch();
  }, [pathname, refetch]);

  return (
    <div
      className={`
        w-24
        flex flex-col items-center 
        max-md:hidden
        transition-all duration-300
        rounded-none p-0
      `}
    >
      <nav className="flex flex-col gap-2 py-6 flex-1 w-full px-2.5">
        <NavItem
          href="/profile"
          iconSrc={Home.src}
          label="Обзор"
          isActive={pathname === '/profile/'}
        />
        <NavItem
          href="/profile/search"
          iconSrc={Search.src}
          label="Поиск"
          isActive={pathname === '/profile/search'}
        />

        {/* ✅ Сообщения с бейджем */}
        <NavItem
          href="/profile/chat"
          iconSrc={Meassage.src}
          label="Сообщения"
          isActive={pathname === '/profile/chat'}
          badge={data.allNotificationsCount > 0 ? data.allNotificationsCount : undefined}
        />

        <NavItem
          href="/profile/ratings"
          iconSrc={Rating.src}
          label="Рейтинг"
          isActive={pathname === '/profile/ratings'}
        />

        {/* ✅ Вакансии с бейджем */}
        <NavItem
          href="/profile/vacancies_list"
          iconSrc={Vacancy.src}
          label="Вакансии"
          isActive={pathname === '/profile/vacancies_list'}
          badge={data.vacanciesCount > 0 ? data.vacanciesCount : undefined}
        />

        {/* ✅ Полигон с бейджем */}
        <NavItem
          href="/profile/polygon"
          iconSrc={Polygon.src}
          label="Полигон"
          isActive={pathname === '/profile/polygon'}
          badge={data.polygonCount > 0 ? data.polygonCount : undefined}
        />

        {/* ✅ Голосование с бейджем */}
        <NavItem
          href="/profile/votes"
          iconSrc={Voting.src}
          label="Голосование"
          isActive={pathname === '/profile/votes'}
          badge={data.votesCount > 0 ? data.votesCount : undefined}
        />

        <NavItem href="#" iconSrc={Github.src} label="GitHub" />
      </nav>

      <small
        onClick={handleOpen}
        className="text-[14px] pb-3 text-center text-gray-400 cursor-pointer hover:text-white transition"
      >
        Вопросы?
      </small>
    </div>
  );
};
