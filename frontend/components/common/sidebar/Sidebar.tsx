"use client";


import { MobileSideBar } from "./MobileSideBar";
import { DesktopSideBar } from "./DesktopSideBar";
import { MobileEmployerSideBar } from "./MobileEmployerSideBar";
import { DesktopEmployerSideBar } from "./DesktopEmployerSideBar";


import { useCurrentProfileUser } from "@/contexts/CurrentUserContext";
import { useHeaderNavbar } from "@/contexts/HeaderNavbarContext";

export const Sidebar = () => {
   const { isNavbarOpen, toggleNavbar, closeNavbar } = useHeaderNavbar();
const { user } = useCurrentProfileUser();

  const sideBar = <>{isNavbarOpen ? <MobileSideBar /> : <DesktopSideBar />}</>;
  const employerSideBar = (
    <>{isNavbarOpen ? <MobileEmployerSideBar /> : <DesktopEmployerSideBar />}</>
  );

  return (
    <div className=" flex justify-center  min-h-[calc(100vh)]">
      {user?.role !== "ADMIN" && sideBar}
    </div>
  );
};
