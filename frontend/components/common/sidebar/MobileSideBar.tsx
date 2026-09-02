"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  FiChevronLeft,
  FiClock,
  FiGithub,
  FiLayout,
  FiMessageCircle,
  FiSearch,
  FiStar,
} from "react-icons/fi";
import NavItem from "./NavItem";
import { useCurrentProfileUser } from "@/contexts/CurrentUserContext";
import { useHeaderNavbar } from "@/contexts/HeaderNavbarContext";
import { FaChevronLeft } from "react-icons/fa6";

export function MobileSideBar() {
  const { user } = useCurrentProfileUser();

  const pathname = usePathname();

  const { isNavbarOpen, toggleNavbar, closeNavbar } = useHeaderNavbar();

  const touchStartX = useRef<number>(0);
  const touchEndX = useRef<number>(0);

  // Обработка свайпа для закрытия
  const handleTouchStart = (e: React.TouchEvent) => {
    e.stopPropagation();
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    e.stopPropagation();
    touchEndX.current = e.changedTouches[0].clientX;
    const swipeDistance = touchEndX.current - touchStartX.current;

    // Свайп влево больше 50px — закрываем
    if (swipeDistance < -50) {
      closeNavbar();
    }
  };

  // Закрытие по Escape
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isNavbarOpen) {
        closeNavbar();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isNavbarOpen, closeNavbar]);

  // Блокировка скролла body
  useEffect(() => {
    if (isNavbarOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isNavbarOpen]);

  if (!isNavbarOpen) return null;

  if (!user) {
    return (
      <div className=" flex justify-end items-center p-[15px] 12 h-[100px] w-full">
        <div className=" bg-gray-300/12 w-[50px] h-[50px] rounded-full"></div>
      </div>
    );
  }

  return (
    <>
      <div
        className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm  animate-fade-in md:hidden"
        onClick={closeNavbar}
      />
      <div
        className="fixed flex flex-col card-primary rounded-none h-full items-center  justify-between top-0 left-0  z-50  w-35 bg-primary-card shadow-xl md:hidden animate-slide-in"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <div className="flex justify-center p-4">
          <button
            onClick={(e) => {
              e.stopPropagation();
              closeNavbar();
            }}
            className=" rounded-lg hover:bg-secondary transition "
            aria-label="Закрыть меню"
          >
            <FaChevronLeft className="w-6 h-6" />
          </button>
        </div>

        <nav className="flex flex-col justify-between gap-2 py-6 flex-1 w-full px-2.5">
          <Link onClick={closeNavbar} className="text-center" href="/profile">
            Обзор
          </Link>
          <Link
            onClick={closeNavbar}
            className="text-center"
            href="/profile/search"
          >
            Поиск
          </Link>
          <Link
            onClick={closeNavbar}
            className="text-center"
            href="/profile/chat"
          >
            Чаты
          </Link>
          <Link
            onClick={closeNavbar}
            className="text-center"
            href="/profile/chat"
          >
            Чаты
          </Link>
          <Link
            onClick={closeNavbar}
            className="text-center"
            href="/profile/ratings"
          >
            Рейтинг
          </Link>
          <Link onClick={closeNavbar} className="text-center" href="/#">
            GitHub
          </Link>
        </nav>
        <Link href="/profile/account" onClick={closeNavbar}>
          <div className="relative w-14 h-14 rounded-full  border-3  hover:scale-105 transition-all cursor-pointer overflow-hidden bg-gray-800">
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
    </>
  );
}
