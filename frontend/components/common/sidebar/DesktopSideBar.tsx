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

export const DesktopSideBar = () => {
  const { openModal } = useModal();

  const handleOpen = () => {
    openModal("question", {});
  };

  const pathname = usePathname();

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
      {/* Логотип */}
      <nav className="flex flex-col gap-2 py-6 flex-1 w-full px-2.5">
        <NavItem
          href="/profile"
          iconSrc={Home.src}
          label="Обзор"
          isActive={pathname === "/profile/"}
        />
        <NavItem
          href="/profile/search"
          iconSrc={Search.src}
          label="Поиск"
          isActive={pathname === "/profile/search"}
        />
        <NavItem
          href="/profile/chat"
          iconSrc={Meassage.src}
          label="Сообщения"
          isActive={pathname === "/profile/chat"}
          badge={3}
        />
        <NavItem
          href="/profile/ratings"
          iconSrc={Rating.src}
          label="Рейтинг"
          isActive={pathname === "/profile/ratings"}
        />
        <NavItem
          href="/profile/vacancies_list"
          iconSrc={Vacancy.src}
          label="Вакансии"
          isActive={pathname === "/profile/vacancies_list"}
        />
        <NavItem
          href="/profile/polygon"
          iconSrc={Polygon.src}
          label="Полигон"
          isActive={pathname === "/profile/polygon"}
        />
        <NavItem
          href="/profile/votes"
          iconSrc={Voting.src}
          label="Голосование"
          isActive={pathname === "/profile/votes"}
        />
        <NavItem href="#" iconSrc={Github.src} label="GitHub" />
      </nav>
      <small
        onClick={handleOpen}
        className="text-[14px] pb-3 text-center text-gray-400 cursor-pointer"
      >
        Вопросы?
      </small>
    </div>
  );
};
