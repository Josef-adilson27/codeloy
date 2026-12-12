"use client";
import Image from "next/image";
import { TechItem } from "./consts";

interface TechIconProps {
  tech: TechItem;
  size?: number;
  showLabel?: boolean;
  className?: string;
}

export const TechIcon = ({
  tech,
  size = 24,
  showLabel = false,
  className = "",
}: TechIconProps) => {
  return (
    <span
      className={`inline-flex items-center gap-1.5 ${className}`}
      title={tech.name}
    >
      <Image
        src={tech.icon}
        alt={tech.name}
        width={size}
        height={size}
        unoptimized 
        className="object-contain flex-shrink-0"
      />
      {showLabel && <span className="text-sm text-gray-300">{tech.name}</span>}
    </span>
  );
};
