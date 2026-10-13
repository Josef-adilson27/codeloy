"use client";


import { MobileSideBar } from "./MobileSideBar";
import { DesktopSideBar } from "./DesktopSideBar";
import { MobileEmployerSideBar } from "./MobileEmployerSideBar";
import { DesktopEmployerSideBar } from "./DesktopEmployerSideBar";



import { useHeaderNavbar } from "@/contexts/HeaderNavbarContext";
import { useAppUserData } from "@/contexts/AppUserDataContext";

export const Sidebar = () => {
   const { isNavbarOpen, toggleNavbar, closeNavbar } = useHeaderNavbar();
const { user } = useAppUserData();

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
