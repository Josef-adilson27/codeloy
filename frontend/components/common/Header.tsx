"use client";
import { FiMenu } from "react-icons/fi";
import Image from "next/image";
import Link from "next/link";

import { useCurrentProfileUser } from "@/contexts/CurrentUserContext";


const Header = () => {

  const { user  } = useCurrentProfileUser();

  if (!user) {
    return (
      <div className=" flex justify-end items-center p-[15px] 12 h-[100px]  w-full">
        <div className=" bg-gray-300/12 w-[50px] h-[50px] rounded-full" />
      </div>
    );
  }

  return (
    <div className="w-full z-50 w-[150px]  flex items-center justify-between pt-4 pb-5 ">
      <div
        onClick={()=>{}}
        className="cursor-pointer"
      >
        <FiMenu className="w-8 h-8 hidden max-md:block" />
      </div>

      <div className="flex items-center gap-5">
     

        <div className="flex gap-3 max-sm:hidden items-center">
          <p>{user.name}</p>

          <Link href="/profile/account">
            <div className="relative w-14 h-14   rounded-full    hover:scale-105 transition-all cursor-pointer overflow-hidden bg-gray-800">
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
