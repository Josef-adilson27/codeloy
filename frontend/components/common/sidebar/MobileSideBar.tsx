"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { FiHelpCircle, FiX } from "react-icons/fi";
import { useAppUserData } from "@/contexts/AppUserDataContext";
import { useHeaderNavbar } from "@/contexts/HeaderNavbarContext";
import { useModal } from "@/contexts/ModalContext";
import { useSidebar } from "@/contexts/SidebarBagesContext";
import NavItem from "./NavItem";
import {
  formatBadgeCount,
  isSidebarRouteActive,
  SIDEBAR_NAV_ITEMS,
} from "./sidebarConfig";

export function MobileSideBar() {
  const { user } = useAppUserData();
  const pathname = usePathname();
  const { isNavbarOpen, closeNavbar } = useHeaderNavbar();
  const { data } = useSidebar();
  const { openModal } = useModal();

  const touchStartX = useRef(0);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    const swipeDistance = e.changedTouches[0].clientX - touchStartX.current;
    if (swipeDistance < -50) {
      closeNavbar();
    }
  };

  useEffect(() => {
    if (!isNavbarOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeNavbar();
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isNavbarOpen, closeNavbar]);

  if (!isNavbarOpen) return null;



  return (
    <>
      <div
        className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm md:hidden"
        onClick={closeNavbar}
        aria-hidden="true"
      />

      <aside
        aria-label="Мобильное меню"
        className="fixed inset-y-0 left-0 z-50 w-72 max-w-[82vw] h-full flex flex-col md:hidden bg-[var(--card-primary)] backdrop-blur-xl border-r border-[var(--border-card)] shadow-2xl"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <div className="shrink-0 flex items-center justify-between px-4 py-3.5 border-b border-white/[0.08]">
          <div className="flex items-center gap-2">
            <span className="text-sm font-semibold text-white tracking-wide">
              Навигация
            </span>
         
        
          </div>

          <button
            type="button"
            onClick={closeNavbar}
            aria-label="Закрыть меню"
            className="w-10 h-10 flex items-center justify-center rounded-xl text-white/70 hover:text-white hover:bg-white/[0.06] transition cursor-pointer"
          >
            <FiX className="w-5 h-5" />
          </button>
        </div>

        <nav className="flex-1 min-h-0 overflow-y-auto custom-scroll px-3 py-3 flex flex-col gap-1">
          {SIDEBAR_NAV_ITEMS.map((item) => (
            <NavItem
              key={item.href}
              href={item.href}
              iconSrc={item.iconSrc}
              label={item.label}
              external={item.external}
              variant="mobile"
              isActive={isSidebarRouteActive(pathname, item)}
          
              onClick={closeNavbar}
            />
          ))}
        </nav>

        <div className="shrink-0 p-3 border-t border-white/[0.08] space-y-2.5">
          <button
            type="button"
            onClick={() => {
              closeNavbar();
              openModal("question", {});
            }}
            className="w-full min-h-[40px] flex items-center justify-center gap-2 px-3 py-2 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] text-xs font-medium text-white/75 hover:text-white transition cursor-pointer"
          >
            <FiHelpCircle className="w-4 h-4 text-indigo-400" />
            <span>Вопросы?</span>
          </button>

          {user && (
            <Link
              href="/profile/account"
              onClick={closeNavbar}
              className="flex items-center gap-3 p-2 rounded-xl hover:bg-white/[0.06] transition"
            >
              <div className="relative w-10 h-10 shrink-0 rounded-full overflow-hidden bg-gray-800 border border-white/15 flex items-center justify-center">
                {user.avatar ? (
                  <Image
                    src={user.avatar}
                    alt={user.name || "Аватар"}
                    width={40}
                    height={40}
                    className="w-full h-full object-cover"
                    unoptimized
                  />
                ) : (
                  <span className="text-xs font-semibold text-white/80">
                    {(user.name?.[0] || "U").toUpperCase()}
                  </span>
                )}
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-medium text-white truncate">
                  {user.name || "Профиль"}
                </p>
                <p className="text-[11px] text-white/45 truncate">
                  Настройки аккаунта
                </p>
              </div>
            </Link>
          )}
        </div>
      </aside>
    </>
  );
}
