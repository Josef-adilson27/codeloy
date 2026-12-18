"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { useModal } from "@/contexts/ModalContext";
import { useSidebar } from "@/contexts/SidebarBagesContext";
import NavItem from "./NavItem";
import {
  isSidebarRouteActive,
  SIDEBAR_NAV_ITEMS,
} from "./sidebarConfig";

export const DesktopSideBar = () => {
  
  const { openModal } = useModal();
  const pathname = usePathname();
  const { data, refetch } = useSidebar();

  useEffect(() => {
    refetch();
  }, [pathname, refetch]);

  return (
    <aside className="hidden md:flex flex-col items-center w-24 h-full shrink-0 border-r border-[var(--border-card)] transition-all duration-300 select-none">
      <nav
        aria-label="Основная навигация"
        className="flex-1 min-h-0 w-full overflow-y-auto custom-scroll flex flex-col gap-1.5 py-4 px-2"
      >
        {SIDEBAR_NAV_ITEMS.map((item) => (
          <NavItem
            key={item.href}
            href={item.href}
            iconSrc={item.iconSrc}
            label={item.label}
            external={item.external}
            isActive={isSidebarRouteActive(pathname, item)}
            badge={
              item.badgeKey === "teamInvitationsCount"
                ? data.teamInvitationsCount
                : undefined
            }
          />
        ))}
      </nav>

      <div className="shrink-0 w-full py-3 px-2 border-t border-white/[0.06] flex justify-center">
        <button
          type="button"
          onClick={() => openModal("question", {})}
          className="text-[13px] text-gray-400 hover:text-white transition cursor-pointer"
        >
          Вопросы?
        </button>
      </div>
    </aside>
  );
};