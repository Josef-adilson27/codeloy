"use client";

import Image from "next/image";
import React, { useState } from "react";
import { FiUser } from "react-icons/fi";

interface UserAvatarProps {
  src?: string | null;
  name?: string | null;
  alt?: string;
  size?: number;
  className?: string;
  imgClassName?: string;
  fallbackClassName?: string;
  priority?: boolean;
  iconFallback?: boolean;
  referrerPolicy?: React.HTMLAttributeReferrerPolicy;
}

const getInitials = (name?: string | null): string => {
  if (!name) return "";
  const trimmed = name.trim();
  if (!trimmed) return "";
  const parts = trimmed.split(/\s+/);
  if (parts.length === 1) {
    return parts[0].slice(0, 2).toUpperCase();
  }
  return `${parts[0][0] ?? ""}${parts[1][0] ?? ""}`.toUpperCase();
};

export const UserAvatar = ({
  src,
  name,
  alt,
  size = 36,
  className = "w-9 h-9",
  imgClassName = "",
  fallbackClassName = "bg-gray-800 text-gray-300",
  priority = false,
  iconFallback = false,
  referrerPolicy = "no-referrer",
}: UserAvatarProps) => {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);

  const normalizedSrc = typeof src === "string" ? src.trim() : "";
  const canRenderImage = Boolean(normalizedSrc) && failedSrc !== normalizedSrc;
  const resolvedAlt = alt ?? (name?.trim() || "Аватар пользователя");
  const initials = getInitials(name);

  return (
    <span
      className={`relative inline-flex items-center justify-center rounded-full overflow-hidden shrink-0 select-none ${fallbackClassName} ${className}`}
    >
      {canRenderImage ? (
        <Image
          src={normalizedSrc}
          alt={resolvedAlt}
          width={size}
          height={size}
          unoptimized
          priority={priority}
          loading={priority ? undefined : "lazy"}
          decoding="async"
          referrerPolicy={referrerPolicy}
          onError={() => setFailedSrc(normalizedSrc)}
          className={`w-full h-full object-cover ${imgClassName}`}
        />
      ) : iconFallback || !initials ? (
        <FiUser
          aria-hidden="true"
          className="w-[45%] h-[45%] text-gray-400"
        />
      ) : (
        <span
          aria-hidden="true"
          className="font-semibold leading-none tracking-tight"
          style={{
            fontSize: `${Math.max(9, Math.round(size * 0.34))}px`,
          }}
        >
          {initials}
        </span>
      )}
    </span>
  );
};
