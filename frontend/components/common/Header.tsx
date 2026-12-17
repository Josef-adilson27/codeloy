"use client";
import { FiMenu } from "react-icons/fi";
import Link from "next/link";
import { useAppUserData } from "@/contexts/AppUserDataContext";
import { useHeaderNavbar } from "@/contexts/HeaderNavbarContext";
import { Notifications } from "../notification/Notifications";
import { UserAvatar } from "../ui/UserAvatar";
import { AssigneeTeamSelect } from "../task_board/AssigneeTeamSelect";

interface HeaderProps {
  children?: React.ReactNode;
}

const Header = ({ children }: HeaderProps) => {
  const { user } = useAppUserData();
  const { isNavbarOpen, toggleNavbar } = useHeaderNavbar();

  if (!user) {
    return (
      <div className=" flex justify-end items-center p-[15px] 12 h-[100px]  w-full">
        <div className=" bg-gray-300/12 w-[50px] h-[50px] rounded-full" />
      </div>
    );
  }

  return (
    <div className="w-full z-50   flex items-center justify-between py-3 ">
      <button
        type="button"
        onClick={toggleNavbar}
        aria-label="Открыть меню"
        aria-expanded={isNavbarOpen}
        className="cursor-pointer hidden max-md:inline-flex items-center justify-center p-2 -ml-2 rounded-xl hover:bg-white/[0.06] transition"
      >
        <FiMenu className="w-7 h-7" />
      </button>
      <div className="">{children}</div>
      <div className="flex items-center gap-5">
        <Notifications />

        <div className="flex gap-3 items-center">
          <Link href="/profile/account">
            <UserAvatar
              src={user.avatar}
              name={user.name}
              alt={user.name || "Аватар"}
              size={56}
              priority
              className="w-14 h-14 max-sm:w-12 max-sm:h-12 hover:scale-105 transition-all cursor-pointer"
            />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Header;
