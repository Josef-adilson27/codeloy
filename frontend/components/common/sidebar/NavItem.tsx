"use client"
import Image from "next/image";
import Link from "next/link";
import { formatBadgeCount } from "./sidebarConfig";


interface NavItemProps {
  href: string;
  iconSrc: string;
  label: string;
  isActive?: boolean;
  badge?: number;
  external?: boolean;
  variant?: "desktop" | "mobile";
  onClick?: () => void;
}

export const NavItem = ({
  href,
  iconSrc,
  label,
  isActive = false,
  badge,
  external = false,
  variant = "desktop",
  onClick,
}: NavItemProps) => {
  const formattedBadge = formatBadgeCount(badge);

  const linkContent =
    variant === "mobile" ? (
      <div
        className={`relative flex items-center justify-between gap-3 w-full min-h-[44px] px-3.5 py-2.5 rounded-xl transition-all duration-200 ${
          isActive
            ? "bg-indigo-500/15 text-indigo-200 border border-indigo-400/25 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]"
            : "text-white/70 hover:text-white hover:bg-white/[0.06] border border-transparent"
        }`}
      >
        {isActive && (
          <span className="absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-5 bg-gradient-to-b from-indigo-400 to-purple-400 rounded-full" />
        )}

        <div className="flex items-center gap-3 min-w-0">
          <Image
            unoptimized
            decoding="async"
            width={22}
            height={22}
            src={iconSrc}
            alt={label}
            className="w-[22px] h-[22px] shrink-0 object-contain"
          />
          <span className="text-sm font-medium truncate">{label}</span>
        </div>

        {formattedBadge && (
          <span className="shrink-0 min-w-[22px] h-[22px] px-1.5 inline-flex items-center justify-center rounded-full bg-gradient-to-r from-rose-500 to-orange-500 text-[11px] font-bold text-white leading-none shadow-[0_0_10px_rgba(244,63,94,0.4)]">
            {formattedBadge}
          </span>
        )}
      </div>
    ) : (
      <div
        className={`relative flex flex-col items-center justify-center w-full py-3 px-2 rounded-xl transition-all duration-200 ease-out cursor-pointer ${
          isActive
            ? "text-indigo-200 bg-white/[0.07] shadow-[inset_0_1px_1px_rgba(255,255,255,0.06)]"
            : "text-white/50 hover:text-white/90 hover:bg-white/[0.06] hover:shadow-[inset_0_1px_1px_rgba(255,255,255,0.05)]"
        }`}
      >
        {isActive && (
          <span className="absolute left-0 top-1/2 -translate-y-1/2 w-[2px] h-6 bg-gradient-to-b from-indigo-400 to-purple-400 rounded-full shadow-[0_0_12px_rgba(99,102,241,0.5)]" />
        )}

        {formattedBadge && (
          <span className="absolute top-1.5 right-2 min-w-[18px] h-[18px] px-1.5 inline-flex items-center justify-center bg-gradient-to-r from-rose-500 to-orange-500 rounded-full text-[10px] font-bold text-white leading-none shadow-[0_0_12px_rgba(244,63,94,0.45)] z-10">
            {formattedBadge}
          </span>
        )}

        <div
          className={`flex items-center justify-center transition-transform duration-200 ${
            isActive
              ? "scale-105 -translate-y-0.5"
              : "group-hover:scale-105 group-hover:-translate-y-0.5"
          }`}
        >
          <Image
            unoptimized
            decoding="async"
            width={28}
            height={28}
            src={iconSrc}
            alt={label}
            className="w-7 h-7 object-contain"
          />
        </div>

        <span
          className={`text-[10px] font-medium tracking-wide whitespace-nowrap mt-1 transition-opacity duration-200 ${
            isActive
              ? "opacity-100 text-indigo-200"
              : "opacity-75 group-hover:opacity-100"
          }`}
        >
          {label}
        </span>
      </div>
    );

  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        onClick={onClick}
        className="relative group block shrink-0"
      >
        {linkContent}
      </a>
    );
  }

  return (
    <Link href={href} onClick={onClick} className="relative group block shrink-0">
      {linkContent}
    </Link>
  );
};

export default NavItem;
