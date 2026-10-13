import Link from "next/link";
import Image from "next/image";
import { ReactNode } from "react";

interface EntityCardProps {

  href: string;
  avatar: string;
  name: string;
  isProcessing?: boolean;
  subtitle?: ReactNode;
  badge?: ReactNode;
  message: string | null;
  actions?: ReactNode;
}

export const EntityCard = ({
  href,
  avatar,
  name,
  isProcessing,
  subtitle = "",
  message,
  actions,
}: EntityCardProps) => {
  return (
    <div
      className={`bg-gray-800/40 border-b border-t border-gray-700/50 p-4 transition-all duration-200 ${
        isProcessing
          ? "opacity-60 pointer-events-none"
          : "hover:border-gray-600/70"
      }`}
    >
      <div className="flex items-start gap-3">
        <Link href={""} className="flex-shrink-0">
          <Image
            width={54}
            height={54}
            unoptimized
            src={avatar || "/default-avatar.png"}
            className="w-14 h-14 rounded-full object-cover border-2 border-gray-700 hover:border-gray-500 transition"
            alt={name}
          />
        </Link>

        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <Link href={""}>
                <p className="font-medium text-white hover:text-gray-300 transition truncate">
                  {name || "Пользователь"}
                </p>
              </Link>
              {subtitle && (
                <div className="flex items-center gap-2 mt-0.5 flex-wrap text-xs text-gray-400">
                  {subtitle}
                </div>
              )}
            </div>
          </div>

          <p className="text-sm text-gray-300 italic ">{message}</p>
          {href && <a href={href}>ссылка</a>}
        </div>
      </div>

      {actions && (
        <div className="flex gap-2 mt-4 pt-3 border-t border-gray-700/40">
          {actions}
        </div>
      )}
    </div>
  );
};
