import Image from "next/image";
import Link from "next/link";

export const NavItem = ({
  href,
  iconSrc,
  label,
  isActive = false,
  badge,
  onClick ,
}: {
  href: string;
  iconSrc: string;
  label: string;
  isActive?: boolean;
  badge?: number;
  onClick?: () => void;
}) => {
  return (
    <Link href={href} className="relative group block">
      {/* Индикатор активной вкладки */}
      {isActive && (
        <div className="absolute left-0 top-1/2 -translate-y-1/2 w-[2px] h-6 bg-gradient-to-b from-indigo-400 to-purple-400 rounded-full shadow-[0_0_12px_rgba(99,102,241,0.5)]" />
      )}

      <div
        className={`
          relative flex flex-col items-center justify-center
          w-full py-3.5 px-2 rounded-xl
          transition-all duration-300 ease-out
          ${
            isActive
              ? "text-indigo-300 bg-white/5 shadow-[inset_0_1px_1px_rgba(255,255,255,0.05)]"
              : "text-white/40 hover:text-white/80"
          }
          hover:bg-white/[0.06]
          hover:shadow-[inset_0_1px_1px_rgba(255,255,255,0.05)]
          cursor-pointer
        `}
      >
        {/* Бейдж */}
        {badge && (
          <div className="absolute -top-1 right-2 min-w-[18px] h-[18px] flex items-center justify-center bg-gradient-to-r from-rose-500 to-orange-500 rounded-full px-1.5 shadow-[0_0_12px_rgba(244,63,94,0.4)] z-10">
            <span className="text-[10px] font-bold text-white leading-none">
              {badge}
            </span>
          </div>
        )}

        {/* Иконка - теперь строго по центру */}
        <div
          onClick={ onClick}
          className={`
          flex items-center justify-center
          transition-all duration-300 
          ${
            isActive
              ? "scale-110 -translate-y-0.5"
              : "group-hover:scale-110 group-hover:-translate-y-0.5"
          }
          ${isActive ? "text-indigo-300" : "group-hover:text-white"}
        `}
        >
              <Image
              unoptimized
              width={30}
              height={30}
              src={iconSrc}
              alt="Logo"
            />
        </div>

        {/* Подпись */}
        <span
          className={`
          text-[10px] font-medium tracking-wide
          transition-all duration-300
          ${
            isActive
              ? "opacity-100 text-indigo-200/80"
              : "opacity-0 group-hover:opacity-100"
          }
          ${!isActive && "group-hover:text-white/70"}
          whitespace-nowrap
          mt-1
        `}
        >
          {label}
        </span>
      </div>
    </Link>
  );
};

export default NavItem;
