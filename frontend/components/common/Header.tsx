"use client";
import { FiMenu } from "react-icons/fi";
import Image from "next/image";
import Link from "next/link";
import { useAppUserData } from "@/contexts/AppUserDataContext";
import { Notifications } from "../notification/Notifications";

interface HeaderProps {
  children?: React.ReactNode;
}

const Header = ({ children }: HeaderProps) => {
  const { user } = useAppUserData();

  if (!user) {
    return (
      <div className=" flex justify-end items-center p-[15px] 12 h-[100px]  w-full">
        <div className=" bg-gray-300/12 w-[50px] h-[50px] rounded-full" />
      </div>
    );
  }

  return (
    <div className="w-full z-50   flex items-center justify-between py-3 ">
      <div onClick={() => {}} className="cursor-pointer hidden max-md:block">
        <FiMenu className="w-8 h-8 " />
      </div>
      <div className="">{children}</div>
      <div className="flex items-center gap-5">
        <Notifications />

        <div className="flex gap-3 items-center">
          <p className="max-sm:hidden ">{user.name}</p>

          <Link href="/profile/account">
            <div className="relative w-14 h-14 max-sm:w-12  max-sm:h-12 rounded-full    hover:scale-105 transition-all cursor-pointer overflow-hidden bg-gray-800">
              <Image
                src={user.avatar}
                alt={user.name || "Аватар"}
                width={56}
                height={56}
                className="w-full h-full object-cover"
                unoptimized
              />
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Header;
