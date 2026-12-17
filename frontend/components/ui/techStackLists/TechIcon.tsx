"use client";

import { getTechIcon, shouldInvertTechIcon } from "@/constants/technologies";
import { TechItem } from "@/constants/types";
import Image from "next/image";
import { useState } from "react";
import { FiCode } from "react-icons/fi";

interface TechIconProps {
  tech: TechItem | string;
  size?: number;
  showLabel?: boolean;
  className?: string;
  labelClassName?: string;
}

export const TechIcon = ({
  tech,
  size = 20,
  showLabel = false,
  className = "",
  labelClassName = "text-xs text-gray-300",
}: TechIconProps) => {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);

  const rawName = typeof tech === "string" ? tech : tech.name;
  const resolved = getTechIcon(rawName);
  const displayName = resolved?.name ?? rawName;
  const rawIconUrl =
    typeof tech === "string"
      ? resolved?.icon ?? ""
      : tech.icon || resolved?.icon || "";
  const iconUrl = rawIconUrl.trim();

  const invertOnDark = shouldInvertTechIcon(displayName);
  const showImage = Boolean(iconUrl) && failedSrc !== iconUrl;

  return (
    <span
      className={`inline-flex items-center gap-1.5 shrink-0 ${className}`}
      title={displayName}
    >
      {showImage ? (
        <Image
          src={iconUrl}
          alt={displayName}
          width={size}
          height={size}
          unoptimized
          loading="lazy"
          decoding="async"
          onError={() => setFailedSrc(iconUrl)}
          className={`object-contain shrink-0 ${invertOnDark ? "invert brightness-95" : ""}`}
          style={{ width: size, height: size }}
        />
      ) : (
        <FiCode
          aria-hidden="true"
          className="text-blue-400 shrink-0"
          style={{ width: Math.max(12, size - 2), height: Math.max(12, size - 2) }}
        />
      )}
      {showLabel && <span className={labelClassName}>{displayName}</span>}
    </span>
  );
};
