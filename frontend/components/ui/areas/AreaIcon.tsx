"use client";

import { getAreaIcon, getAreaLabel } from "@/constants/areas";
import { AreaItem } from "@/constants/types";
import { useState } from "react";
import { FiLayers } from "react-icons/fi";


interface AreaIconProps {
  area: AreaItem | string;
  size?: number;
  showLabel?: boolean;
  className?: string;
  labelClassName?: string;
}

export const AreaIcon = ({
  area,
  size = 14,
  showLabel = false,
  className = "",
  labelClassName = "text-xs text-gray-300",
}: AreaIconProps) => {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);

  const rawName = typeof area === "string" ? area : area.name;
  const resolved = getAreaIcon(rawName);
  const displayLabel = getAreaLabel(rawName);
  const iconUrl =
    typeof area === "string"
      ? (resolved?.icon ?? "")
      : area.icon || resolved?.icon || "";

  const showImage = Boolean(iconUrl) && failedSrc !== iconUrl;

  return (
    <span
      className={`inline-flex items-center gap-1.5 shrink-0 ${className}`}
      title={displayLabel}
    >
      {showImage ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={iconUrl}
          alt={displayLabel}
          width={size}
          height={size}
          loading="lazy"
          decoding="async"
          onError={() => setFailedSrc(iconUrl)}
          className="object-contain shrink-0 invert brightness-95 opacity-80"
          style={{ width: size, height: size }}
        />
      ) : (
        <FiLayers
          aria-hidden="true"
          className="text-blue-400 shrink-0"
          style={{
            width: Math.max(12, size),
            height: Math.max(12, size),
          }}
        />
      )}
      {showLabel && <span className={labelClassName}>{displayLabel}</span>}
    </span>
  );
};
