"use client";

import { memo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { FiArrowUpRight, FiMessageCircle, FiStar } from "react-icons/fi";
import { LuShieldCheck } from "react-icons/lu";
import { User } from "@/api/auth/types";
import { useAppUserData } from "@/contexts/AppUserDataContext";

interface AdminCardProps {
  admin: User;
  className?: string;
}

const getUserInitials = (name?: string): string => {
  const trimmed = name?.trim();
  if (!trimmed) return "А";
  const parts = trimmed.split(/\s+/).filter(Boolean);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0] ?? ""}${parts[1][0] ?? ""}`.toUpperCase();
};

export const AdminCard = memo(({ admin, className = "" }: AdminCardProps) => {
  const router = useRouter();
  const { user: currentUser } = useAppUserData();
  const [failedAvatarUrl, setFailedAvatarUrl] = useState<string | null>(null);

  const avatarSrc = admin.avatar?.trim() || "";
  const showAvatarImage = Boolean(avatarSrc) && failedAvatarUrl !== avatarSrc;

  const allowDirectMessage = Boolean(currentUser?.id) && admin.id !== currentUser?.id;
  const specialization = admin.specialization?.trim();
  const ratingValue = Number(admin.rating ?? 0);

  const handleDirectMessage = () => {
    router.push(`/profile/chat?dm=${encodeURIComponent(admin.id)}`);
  };

  return (
    <div
      className={`group relative rounded-xl border border-amber-500/25 bg-gradient-to-r from-amber-950/20 via-[var(--card-primary)] to-[var(--card-primary)] hover:border-amber-400/45 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3.5 transition-all duration-200 ${className}`}
    >
      <div className="flex items-center gap-3.5 min-w-0">
        <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-full overflow-hidden bg-white/[0.06] ring-2 ring-amber-400/35 shrink-0 flex items-center justify-center">
          {showAvatarImage ? (
            <Image
              width={48}
              height={48}
              src={avatarSrc}
              alt={admin.name || "Администратор"}
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
              onError={() => setFailedAvatarUrl(avatarSrc)}
              unoptimized
            />
          ) : (
            <div
              className="w-full h-full flex items-center justify-center bg-gradient-to-br from-amber-500/25 to-orange-500/20 text-amber-200 font-semibold text-sm select-none"
              aria-hidden="true"
            >
              {getUserInitials(admin.name)}
            </div>
          )}
        </div>

        <div className="min-w-0 flex-1 space-y-1">
          <div className="flex items-center gap-2 flex-wrap">
            <h4 className="text-sm sm:text-base font-semibold text-white truncate">
              {admin.name || "Администратор"}
            </h4>
            <span className="inline-flex items-center gap-1 text-[11px] font-medium px-2 py-0.5 rounded-md border bg-amber-500/15 text-amber-300 border-amber-500/30 whitespace-nowrap">
              <LuShieldCheck className="w-3 h-3 text-amber-400 shrink-0" />
              Администратор
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-gray-400">
            <span className="text-gray-300 truncate max-w-full">
              {specialization || "Администрация платформы"}
            </span>
            {ratingValue > 0 && (
              <>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1 text-gray-300 tabular-nums shrink-0">
                  <FiStar className="w-3 h-3 text-amber-400 fill-amber-400" />
                  {ratingValue}
                </span>
              </>
            )}
            {admin.location && (
              <>
                <span aria-hidden="true">·</span>
                <span className="truncate">{admin.location}</span>
              </>
            )}
          </div>
        </div>
      </div>

      <div className="flex flex-wrap sm:flex-nowrap items-center gap-2 shrink-0 w-full sm:w-auto justify-end">
        {allowDirectMessage && (
          <button
            type="button"
            onClick={handleDirectMessage}
            title="Написать личное сообщение"
            aria-label={`Написать личное сообщение ${admin.name}`}
            className="inline-flex items-center justify-center gap-1.5 min-h-[38px] px-3 py-1.5 rounded-lg bg-blue-600/15 border border-blue-500/30 text-blue-300 hover:bg-blue-600/25 hover:text-blue-100 hover:border-blue-400/50 transition text-xs font-medium cursor-pointer whitespace-nowrap flex-1 sm:flex-initial"
          >
            <FiMessageCircle className="w-4 h-4 shrink-0" />
            <span>Написать</span>
          </button>
        )}

        <Link
          href={`/profile/search/user/${admin.id}`}
          className="inline-flex items-center justify-center gap-1 min-h-[38px] bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.1] text-gray-200 py-1.5 px-3 rounded-lg transition text-xs font-medium whitespace-nowrap flex-1 sm:flex-initial"
        >
          <span>Профиль</span>
          <FiArrowUpRight className="w-3.5 h-3.5 text-gray-400 shrink-0" />
        </Link>
      </div>
    </div>
  );
});

AdminCard.displayName = "AdminCard";

export default AdminCard;
