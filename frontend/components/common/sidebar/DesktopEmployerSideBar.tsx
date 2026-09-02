
import { FiLayout,FiSearch,FiMessageCircle,FiStar} from "react-icons/fi";
import { usePathname } from "next/navigation";
import { FiGithub } from "react-icons/fi";

import NavItem from "./NavItem";

export const DesktopEmployerSideBar = () => {
  const pathname = usePathname();

  return (
    <div
      className={`
        w-24
        flex flex-col items-center 
       max-md:hidden
        transition-all duration-300
      `}
    >
      {/* Логотип */}
      <nav className="flex flex-col gap-2 py-6 flex-1 w-full px-2.5">
        <NavItem
          href="/profile"
          icon={<FiLayout className="w-5 h-5" strokeWidth={1.5} />}
          label="Обзор"
          isActive={pathname === "/teamlead-profile/"}
        />
        <NavItem
          href="/profile/search"
          icon={<FiSearch className="w-5 h-5" strokeWidth={1.5} />}
          label="Поиск"
          isActive={pathname === "/profile/search"}
        />
        <NavItem
          href="/profile/chat"
          icon={<FiMessageCircle className="w-5 h-5" strokeWidth={1.5} />}
          label="Чаты"
          isActive={pathname === "/profile/chat"}
          badge={3}
        />
        <NavItem
          href="/profile/ratings"
          icon={<FiStar className="w-5 h-5" strokeWidth={1.5} />}
          label="Рейтинг"
          isActive={pathname === "/profile/ratings"}
        />

        <NavItem
          href="/profile/vacancies"
          icon={<FiStar className="w-5 h-5" strokeWidth={1.5} />}
          label="Вакансии"
          isActive={pathname === "/profile/vacancies"}
        />
        <NavItem
          href="/profile/create_employer_project"
          icon={<FiStar className="w-5 h-5" strokeWidth={1.5} />}
          label="Проекты"
          isActive={pathname === "/profile/create_employer_projec"}
        />
        <NavItem
          href="#"
          icon={<FiGithub className="w-5 h-5" strokeWidth={1.5} />}
          label="GitHub"
        />
      </nav>
      <div className="w-8 h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent mb-4" />
    </div>
  );
};
