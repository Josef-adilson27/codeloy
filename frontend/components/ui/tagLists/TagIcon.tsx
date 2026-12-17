"use client";
import { getTagIcon, shouldInvertTagIcon, TagItem } from "@/constants/tags";
import Image from "next/image";
import { useState } from "react";
import { FiTag } from "react-icons/fi";

interface TagIconProps {
  tag: TagItem | string;
  size?: number;
  showLabel?: boolean;
  className?: string;
  labelClassName?: string;
}

export const TagIcon = ({
  tag,
  size = 14,
  showLabel = false,
  className = "",
  labelClassName = "text-xs text-gray-300",
}: TagIconProps) => {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);

  const rawName = (typeof tag === "string" ? tag : tag.name).replace(/^#/, "");
  const resolved = getTagIcon(rawName);
  const displayName = resolved?.name ?? rawName;
  const rawIconUrl =
    typeof tag === "string"
      ? resolved?.icon ?? ""
      : tag.icon || resolved?.icon || "";
  const iconUrl = rawIconUrl.trim();

  const invertOnDark = shouldInvertTagIcon(displayName);
  const showImage = Boolean(iconUrl) && failedSrc !== iconUrl;

  return (
    <span
      className={`inline-flex items-center gap-1 shrink-0 ${className}`}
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
          className={`object-contain shrink-0 ${invertOnDark ? "invert opacity-85" : ""}`}
          style={{ width: size, height: size }}
        />
      ) : (
        <FiTag
          aria-hidden="true"
          className="text-current opacity-80 shrink-0"
          style={{ width: Math.max(11, size - 1), height: Math.max(11, size - 1) }}
        />
      )}
      {showLabel && <span className={labelClassName}>#{displayName}</span>}
    </span>
  );
};
